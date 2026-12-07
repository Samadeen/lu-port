import { NextRequest, NextResponse } from "next/server";
import { exchangeSpotifyCode, takePkceChallenge } from "@/src/lib/spotify";

export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const error = url.searchParams.get("error");
  const about = new URL("/about", url.origin);

  const fail = (reason: string) => {
    about.searchParams.set("spotify", "denied");
    about.searchParams.set("reason", reason);
    return NextResponse.redirect(about);
  };

  if (error) {
    return fail(error);
  }

  if (!code || !state) {
    return fail("missing_code");
  }

  const pkce = await takePkceChallenge(state);
  if (!pkce) {
    return fail("start_fresh_login");
  }

  try {
    await exchangeSpotifyCode(code, pkce.verifier, pkce.redirectUri);
    about.searchParams.set("spotify", "connected");
  } catch (error) {
    const message = error instanceof Error ? error.message : "token_exchange";
    about.searchParams.set("spotify", "failed");
    about.searchParams.set(
      "reason",
      message.replace(/[^\w:.\- ]+/g, " ").slice(0, 180),
    );
  }

  return NextResponse.redirect(about);
}
