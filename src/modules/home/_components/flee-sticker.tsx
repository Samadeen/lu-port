"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { prefersReducedMotion } from "@/src/animations";
import { STICKER_FLEE } from "@/src/constants";

export default function FleeSticker({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, STICKER_FLEE.spring);
  const springY = useSpring(y, STICKER_FLEE.spring);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const lastDir = { x: 1, y: 0 };
    const pointer = { x: Number.NaN, y: Number.NaN };

    function settle() {
      x.set(0);
      y.set(0);
    }

    function fleeFromPointer() {
      const node = ref.current;
      if (!node || Number.isNaN(pointer.x)) {
        return;
      }

      const rect = node.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        settle();
        return;
      }

      const restX = rect.left + rect.width / 2 - springX.get();
      const restY = rect.top + rect.height / 2 - springY.get();
      const dx = restX - pointer.x;
      const dy = restY - pointer.y;
      const dist = Math.hypot(dx, dy);
      const reach = Math.hypot(rect.width, rect.height) / 2 + STICKER_FLEE.gap;

      if (dist >= reach) {
        settle();
        return;
      }

      const nx = dist === 0 ? lastDir.x : dx / dist;
      const ny = dist === 0 ? lastDir.y : dy / dist;
      lastDir.x = nx;
      lastDir.y = ny;
      const push = reach - dist;
      x.set(nx * push);
      y.set(ny * push);
    }

    function onPointerMove(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      fleeFromPointer();
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("scroll", fleeFromPointer, { passive: true });
    window.addEventListener("blur", settle);
    document.addEventListener("pointerleave", settle);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", fleeFromPointer);
      window.removeEventListener("blur", settle);
      document.removeEventListener("pointerleave", settle);
    };
  }, [springX, springY, x, y]);

  return (
    <motion.div ref={ref} data-sticker-flee style={{ x: springX, y: springY }}>
      {children}
    </motion.div>
  );
}
