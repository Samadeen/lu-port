import { NextResponse } from "next/server";
import { getSpotifyNowPlaying } from "@/src/lib/spotify";

export async function GET() {
  try {
    const payload = await getSpotifyNowPlaying();
    return NextResponse.json(payload, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      {
        connected: false,
        isPlaying: false,
        progressMs: 0,
        track: null,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }
}
