"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "@/src/components/button";
import { ABOUT_PLAYLIST_URL } from "../constants";
import AboutRadio from "./about-radio";

type LiveTrack = {
  id: string;
  title: string;
  artist: string;
  url: string;
  durationMs: number;
};

type NowPlayingResponse = {
  connected: boolean;
  isPlaying: boolean;
  progressMs: number;
  track: LiveTrack | null;
};

const FALLBACK = {
  title: "Stay Down",
  artist: "Brent Faiyaz",
} as const;

export default function AboutNowPlaying() {
  const [live, setLive] = useState<NowPlayingResponse | null>(null);
  const [progressMs, setProgressMs] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch("/api/spotify/now-playing", {
          cache: "no-store",
        });
        const payload = (await response.json()) as NowPlayingResponse;
        if (!cancelled) {
          setLive(payload);
          setProgressMs(payload.progressMs);
        }
      } catch {
        if (!cancelled) {
          setLive(null);
        }
      }
    }

    void load();
    const timer = window.setInterval(() => {
      void load();
    }, 5000);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!live?.isPlaying || !live.track) {
      return;
    }

    const timer = window.setInterval(() => {
      setProgressMs((current) =>
        Math.min(current + 1000, live.track?.durationMs ?? current),
      );
    }, 1000);

    return () => window.clearInterval(timer);
  }, [live]);

  const track = live?.track;
  const title = track?.title ?? FALLBACK.title;
  const artist = track?.artist ?? FALLBACK.artist;
  const playHref = track?.url ?? ABOUT_PLAYLIST_URL;
  const duration = track?.durationMs ?? 0;
  const progress = duration > 0 ? Math.min(progressMs / duration, 1) : 0.36;
  const status = !live?.connected
    ? "ON AIR"
    : live.isPlaying
      ? "ON AIR"
      : track
        ? "LAST PLAYED"
        : "OFF AIR";

  return (
    <div className="mt-10 flex flex-col gap-10 lg:mt-14 lg:flex-row lg:items-start">
      <AboutRadio status={status} playing={Boolean(live?.isPlaying)} />

      <div className="w-full max-w-[560px] lg:pl-20 lg:pt-5">
        <p className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#8a857e]">
          {live?.isPlaying ? "Now playing" : track ? "Last played" : "Now playing"}
        </p>
        <p className="mt-2 font-[family-name:var(--font-schibsted)] text-[36px] font-bold leading-[1.1] tracking-[-0.72px] text-[#1a1714]">
          {title}
        </p>
        <p className="mt-0.5 text-[20px] font-normal leading-[1.5] text-[#5f5a55]">
          {artist}
        </p>
        <div className="relative mt-[14px] h-1 w-full max-w-[560px] rounded-[2px] bg-[#e4ded5]">
          <div
            className="absolute left-0 top-0 h-1 rounded-[2px] bg-[#e5484d]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        {track ? (
          <iframe
            title={`Play ${track.title} on Spotify`}
            src={`https://open.spotify.com/embed/track/${track.id}?utm_source=generator`}
            className="mt-7 h-[80px] w-full rounded-[12px]"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-1">
          <Button
            href={playHref}
            target="_blank"
            rel="noopener noreferrer"
            className="gap-[10px] px-[22px] py-[14px]"
          >
            <Image
              src="/images/about/spotify.svg"
              alt=""
              width={18}
              height={18}
              unoptimized
            />
            Play on Spotify
          </Button>
          <Button
            href={ABOUT_PLAYLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            style="secondary"
            className="border-[#1a1714] px-[22px] py-[14px]"
          >
            Save the playlist
          </Button>
        </div>
      </div>
    </div>
  );
}
