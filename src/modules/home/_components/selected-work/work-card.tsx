'use client';

import Link from 'next/link';
import { useEffect, useRef, type PointerEvent } from 'react';
import { motion, useSpring } from 'motion/react';
import { prefersReducedMotion } from '@/src/animations';
import { CARD_TILT } from '@/src/constants';
import type { WorkCardProps } from '@/src/types';

export default function WorkCard({
  href,
  rotate,
  height,
  radius,
  pad,
  tag,
  meta,
  title,
  description,
  action,
  preview,
}: WorkCardProps) {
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

    window.addEventListener('pointermove', resetWhenPointerLeaves);
    return () =>
      window.removeEventListener('pointermove', resetWhenPointerLeaves);
  }, [rotateX, rotateY]);

  return (
    <div
      className={`flex w-full items-center justify-center lg:w-auto ${rotate}`}
    >
      <div className="w-full max-w-[600px] [perspective:1000px] lg:w-[600px]">
        <motion.div
          ref={tiltRef}
          data-work-card-tilt
          className="origin-center"
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          onPointerMove={tiltTowardCursor}
          onPointerLeave={resetTilt}
          onPointerCancel={resetTilt}
        >
          <Link
            href={href}
            className={`relative block w-full overflow-clip bg-white shadow-[0px_22px_44px_0px_rgba(31,23,15,0.14),0px_4px_10px_0px_rgba(31,23,15,0.1)] ${height} ${radius}`}
          >
            <div className={`flex flex-col items-start gap-3.5 ${pad}`}>
              {preview}
              <div className="flex items-center gap-[7px]">
                <span className="rounded-full bg-[#e9e1f7] px-[10.5px] py-[5.25px] font-[family-name:var(--font-gelasio)] text-[10.5px] font-medium uppercase leading-[1.3] tracking-[0.84px] text-[#1a1714]">
                  {tag}
                </span>
                <p className="font-[family-name:var(--font-gelasio)] text-[10.5px] font-medium uppercase leading-[1.3] tracking-[0.84px] text-[#5f5a55]">
                  {meta}
                </p>
              </div>
              <h3 className="font-[family-name:var(--font-schibsted)] text-[31.5px] font-bold leading-[1.1] tracking-[-0.63px] text-[#1a1714]">
                {title}
              </h3>
              <p className="text-[14.875px] leading-[1.55] text-[#5f5a55]">
                {description}
              </p>
              <p className="text-[14.875px] font-bold leading-[1.55] text-[#1a1714]">
                {action}
              </p>
            </div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
