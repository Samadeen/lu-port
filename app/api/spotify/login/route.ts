import { NextRequest, NextResponse } from "next/server";
import {
  SPOTIFY_SCOPES,
  spotifyConfigured,
  spotifyRedirectUri,
} from "@/src/lib/spotify";

function base64Url(bytes: Uint8Array) {
  return Buffer.from(bytes).toString("base64url");
}

export async function GET(request: NextRequest) {
  if (!spotifyConfigured()) {
    return NextResponse.json(
      { error: "Spotify client ID is missing" },
      { status: 500 },
    );
  }

  const verifier = base64Url(crypto.getRandomValues(new Uint8Array(32)));
  const challenge = base64Url(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)),
    ),
  );
  const state = base64Url(crypto.getRandomValues(new Uint8Array(16)));
  const redirectUri = spotifyRedirectUri();
  const authorize = new URL("https://accounts.spotify.com/authorize");

  authorize.searchParams.set("response_type", "code");
  authorize.searchParams.set("client_id", process.env.SPOTIFY_CLIENT_ID ?? "");
  authorize.searchParams.set("redirect_uri", redirectUri);
  authorize.searchParams.set("scope", SPOTIFY_SCOPES);
  authorize.searchParams.set("state", state);
  authorize.searchParams.set("code_challenge_method", "S256");
  authorize.searchParams.set("code_challenge", challenge);

  const response = NextResponse.redirect(authorize);
  const secure = request.nextUrl.protocol === "https:";
  const cookie = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: 600,
  };

  response.cookies.set("spotify_verifier", verifier, cookie);
  response.cookies.set("spotify_state", state, cookie);
  response.cookies.set("spotify_redirect_uri", redirectUri, cookie);
  return response;
}
