import { NextRequest, NextResponse } from "next/server";
import { exchangeSpotifyCode, spotifyRedirectUri } from "@/src/lib/spotify";

export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const error = url.searchParams.get("error");
  const about = new URL("/about", url.origin);

  const clearAuthCookies = (response: NextResponse) => {
    response.cookies.delete("spotify_verifier");
    response.cookies.delete("spotify_state");
    response.cookies.delete("spotify_redirect_uri");
    return response;
  };

  const fail = (reason: string) => {
    about.searchParams.set("spotify", "denied");
    about.searchParams.set("reason", reason);
    return clearAuthCookies(NextResponse.redirect(about));
  };

  if (error) {
    return fail(error);
  }

  if (!code || !state) {
    return fail("missing_code");
  }

  const verifier = request.cookies.get("spotify_verifier")?.value;
  const expectedState = request.cookies.get("spotify_state")?.value;
  const redirectUri =
    request.cookies.get("spotify_redirect_uri")?.value ?? spotifyRedirectUri();

  if (!verifier || !expectedState || expectedState !== state) {
    return fail("start_fresh_login");
  }

  try {
    await exchangeSpotifyCode(code, verifier, redirectUri);
    about.searchParams.set("spotify", "connected");
    if (process.env.VERCEL) {
      about.searchParams.set("spotify_note", "set_refresh_env");
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "token_exchange";
    about.searchParams.set("spotify", "failed");
    about.searchParams.set(
      "reason",
      message.replace(/[^\w:.\- ]+/g, " ").slice(0, 180),
    );
  }

  return clearAuthCookies(NextResponse.redirect(about));
}
