"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/src/animations";
import { KIND_WORDS } from "@/src/constants";
import type { KindWord } from "@/src/types";
import KindWordCard from "./kind-word-card";

const SLIDES: readonly KindWord[] = [
  ...KIND_WORDS,
  KIND_WORDS[0],
  KIND_WORDS[1],
];

const AUTOPLAY_MS = 4200;

export default function KindWordsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [step, setStep] = useState(904);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const card = track.querySelector("article");
      if (!card) return;
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 24;
      setStep(card.getBoundingClientRect().width + gap);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (animate) return;
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  const goTo = (nextIndex: number) => {
    if (prefersReducedMotion()) {
      setAnimate(false);
      setIndex(
        ((nextIndex % KIND_WORDS.length) + KIND_WORDS.length) % KIND_WORDS.length,
      );
      return;
    }
    setAnimate(true);
    setIndex(nextIndex);
  };

  const next = () => {
    if (index >= KIND_WORDS.length) return;
    goTo(index + 1);
  };

  const previous = () => {
    if (index > 0) {
      goTo(index - 1);
      return;
    }
    if (prefersReducedMotion()) {
      setIndex(KIND_WORDS.length - 1);
      return;
    }
    setAnimate(false);
    setIndex(KIND_WORDS.length);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimate(true);
        setIndex(KIND_WORDS.length - 1);
      });
    });
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const timer = window.setInterval(() => {
      if (pausedRef.current || document.hidden) return;
      setAnimate(true);
      setIndex((current) =>
        current >= KIND_WORDS.length ? current : current + 1,
      );
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, []);

  const pause = () => {
    pausedRef.current = true;
  };

  const resume = () => {
    pausedRef.current = false;
  };

  const active =
    KIND_WORDS[index === KIND_WORDS.length ? 0 : index % KIND_WORDS.length];

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 lg:gap-12">
      <div className="flex items-end justify-between px-6 lg:px-20">
        <h2 className="font-[family-name:var(--font-schibsted)] text-[36px] font-bold leading-[1.05] tracking-[-0.96px] text-[#1a1714] lg:text-[48px]">
          Kind words
        </h2>
        <button
          type="button"
          aria-label="Next kind word"
          onClick={next}
          className="flex size-14 shrink-0 items-center justify-center rounded-[28px] border-[1.5px] border-solid border-[#1a1714] bg-[#1a1714] text-[20px] font-bold leading-none text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c2363c]"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div
        className="overflow-clip lg:h-[470px]"
        onPointerDown={(event) => {
          pause();
          dragStartX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (dragStartX.current == null) {
            resume();
            return;
          }
          const delta = event.clientX - dragStartX.current;
          dragStartX.current = null;
          if (delta <= -40) next();
          if (delta >= 40) previous();
          resume();
        }}
        onPointerCancel={() => {
          dragStartX.current = null;
          resume();
        }}
      >
        <div
          ref={trackRef}
          className={`flex w-max gap-6 pl-6 lg:pl-20 ${
            animate
              ? "transition-transform duration-500 ease-out motion-reduce:transition-none"
              : ""
          }`}
          style={{ transform: `translateX(-${index * step}px)` }}
          onTransitionEnd={(event) => {
            if (event.target !== event.currentTarget) return;
            if (index !== KIND_WORDS.length) return;
            setAnimate(false);
            setIndex(0);
          }}
        >
          {SLIDES.map((item, slideIndex) => (
            <KindWordCard
              key={`${item.name}-${slideIndex}`}
              item={item}
              hidden={slideIndex >= KIND_WORDS.length}
            />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {active.name}. {active.quote}
        </p>
      </div>
    </div>
  );
}
