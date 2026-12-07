"use client";

import { useLayoutEffect, useRef } from "react";
import {
  onIntroComplete,
  playSelectedWorkHeaderReveal,
  prepareSelectedWorkHeaderReveal,
  prefersReducedMotion,
} from "@/src/animations";
import SitFigure from "./sit-figure";

export default function SelectedWorkHeader() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    let ctx: ReturnType<typeof playSelectedWorkHeaderReveal>;
    let played = false;
    let introDone = false;
    let inView = false;

    if (prefersReducedMotion()) {
      playSelectedWorkHeaderReveal(root);
      return;
    }

    prepareSelectedWorkHeaderReveal(root);

    const tryPlay = () => {
      if (played || !introDone || !inView) {
        return;
      }

      played = true;
      ctx = playSelectedWorkHeaderReveal(root);
    };

    const unsubscribe = onIntroComplete(() => {
      introDone = true;
      tryPlay();
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        inView = true;
        tryPlay();
        observer.disconnect();
      },
      { threshold: 0.4 },
    );

    observer.observe(root);

    return () => {
      unsubscribe();
      observer.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative flex flex-col gap-8 lg:h-[256.616px] lg:flex-row lg:items-start lg:gap-[154px]"
    >
      <div className="flex flex-col gap-[27px] pt-0 lg:pt-[37px]">
        <h2
          data-work-header-animate
          data-work-header-title
          className="font-[family-name:var(--font-schibsted)] text-[40px] font-bold leading-[1.05] tracking-[-0.96px] text-[#1a1714] lg:text-[48px]"
        >
          Selected work
        </h2>
        <div className="pl-[13px]">
          <div data-work-header-animate data-work-header-script>
            <p className="-rotate-[0.23deg] font-[family-name:var(--font-passions)] text-[32px] leading-normal text-[#e5484d] lg:text-[42px]">
              messy problems, made clear
            </p>
          </div>
        </div>
      </div>
      <div data-work-header-animate data-work-header-figure>
        <SitFigure />
      </div>

      <div
        data-work-header-animate
        data-work-header-arrow
        className="pointer-events-none absolute left-[625.77px] top-[70px] hidden h-[90px] w-[150px] lg:block"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/selected-work/header/b00e4.svg" alt="" />
      </div>
      <p
        data-work-header-animate
        data-work-header-note
        className="pointer-events-none absolute left-[719.77px] top-[51px] hidden max-w-[170px] rotate-[6deg] font-[family-name:var(--font-passions)] text-[20px] leading-normal text-[#1a1714] lg:block"
      >
        oh she&apos;s goooood, go take a look
      </p>
    </div>
  );
}
