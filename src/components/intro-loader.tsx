"use client";

import { useLayoutEffect, useRef } from "react";
import {
  finishIntro,
  playIntroAnimation,
  prefersReducedMotion,
} from "@/src/animations";
import { ASSETS, INTRO_FALLBACK_MS } from "@/src/constants";

export { onIntroComplete } from "@/src/animations";

export default function IntroLoader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const logoWrap = logoWrapRef.current;
    const underline = underlineRef.current;
    const headerLogo = document.querySelector<HTMLElement>("[data-header-logo]");

    if (!overlay || !logoWrap || !underline) {
      finishIntro();
      return;
    }

    document.documentElement.style.overflow = "hidden";

    if (prefersReducedMotion()) {
      overlay.style.display = "none";
      finishIntro();
      return;
    }

    const ctx = playIntroAnimation(
      { overlay, logoWrap, underline, headerLogo },
      () => {
        overlay.style.display = "none";
        finishIntro();
      },
    );

    const fallback = window.setTimeout(() => {
      if (!window.__nwaIntroDone) {
        overlay.style.display = "none";
        finishIntro();
      }
    }, INTRO_FALLBACK_MS);

    return () => {
      window.clearTimeout(fallback);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      data-intro-loader
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#f6f2ec]"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4">
        <div ref={logoWrapRef}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.logo} alt="" />
        </div>
        <div
          ref={underlineRef}
          className="h-[6px] w-[82px] rounded-full bg-[#c2363c]"
        />
        <span className="sr-only">Loading nwa</span>
      </div>
    </div>
  );
}
