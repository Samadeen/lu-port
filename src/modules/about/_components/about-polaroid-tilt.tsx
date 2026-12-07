"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import { motion, useSpring } from "motion/react";
import { prefersReducedMotion } from "@/src/animations";
import { ASSETS, CARD_TILT } from "@/src/constants";

export default function AboutPolaroidTilt() {
  const tiltRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(0, CARD_TILT.spring);
  const rotateY = useSpring(0, CARD_TILT.spring);

  function tiltTowardCursor(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion()) {
      return;
    }

    const card = tiltRef.current;
    if (!card) {
      return;
    }

    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    rotateY.set(px * CARD_TILT.maxY * 2);
    rotateX.set(py * CARD_TILT.maxX * -2);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  useEffect(() => {
    function resetWhenPointerLeaves(event: globalThis.PointerEvent) {
      const card = tiltRef.current;
      if (!card || card.contains(event.target as Node)) {
        return;
      }

      rotateX.set(0);
      rotateY.set(0);
    }

    window.addEventListener("pointermove", resetWhenPointerLeaves);
    return () => window.removeEventListener("pointermove", resetWhenPointerLeaves);
  }, [rotateX, rotateY]);

  return (
    <div className="[perspective:1000px]">
      <motion.div
        ref={tiltRef}
        data-about-polaroid-tilt
        className="origin-center"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={tiltTowardCursor}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
      >
        <figure className="relative h-[456px] w-[380px] overflow-clip rounded-[6px] bg-white shadow-[0px_18px_40px_0px_rgba(26,20,15,0.16)]">
          <div className="absolute left-5 top-5 h-[360px] w-[340px]">
            <Image
              src={ASSETS.aboutPortrait}
              alt="Ugonwa Ohagwasi"
              fill
              sizes="340px"
              preload
              className="object-cover"
            />
          </div>
          <figcaption className="absolute left-[110px] top-[388px] font-[family-name:var(--font-passions)] text-[40px] leading-normal text-[#1a1714]">
            me, mid-thought
          </figcaption>
        </figure>
      </motion.div>
    </div>
  );
}
