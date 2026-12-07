"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { prefersReducedMotion } from "@/src/animations";
import {
  ABOUT_TOOL_EXPAND,
  ABOUT_TOOL_FOLLOW,
  ABOUT_TOOLS,
  type AboutTool,
} from "../constants";
import {
  playAboutTools,
  prepareAboutTools,
  useAboutReveal,
} from "./about-reveal";

function ToolLogo({ tool }: { tool: AboutTool }) {
  if (tool.learning) {
    return (
      <Image
        src={tool.logo}
        alt=""
        width={254}
        height={36}
        unoptimized
        className="absolute right-0 top-0 h-9 w-[254px] max-w-none"
      />
    );
  }

  return (
    <Image
      src={tool.logo}
      alt=""
      width={tool.logoWidth}
      height={tool.logoHeight}
      unoptimized
      className={tool.logoClassName}
    />
  );
}

function ToolRow({ tool }: { tool: AboutTool }) {
  const slotRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, ABOUT_TOOL_FOLLOW.spring);
  const springY = useSpring(y, ABOUT_TOOL_FOLLOW.spring);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion()) {
      return;
    }

    const slot = slotRef.current;
    if (!slot) {
      return;
    }

    const rowRect = event.currentTarget.getBoundingClientRect();
    const slotRect = slot.getBoundingClientRect();
    const restX = slotRect.left + slotRect.width / 2 - springX.get();
    const restY = slotRect.top + slotRect.height / 2 - springY.get();
    const inset = ABOUT_TOOL_FOLLOW.inset;
    const nextX = event.clientX - restX;
    const nextY = event.clientY - restY;

    x.set(
      Math.min(rowRect.right - inset - restX, Math.max(rowRect.left + inset - restX, nextX)),
    );
    y.set(
      Math.min(rowRect.bottom - inset - restY, Math.max(rowRect.top + inset - restY, nextY)),
    );
  }

  function resetFollow() {
    x.set(0);
    y.set(0);
  }

  function openRow() {
    if (!prefersReducedMotion()) {
      setExpanded(true);
    }
  }

  function closeRow() {
    setExpanded(false);
    resetFollow();
  }

  const rest = desktop ? ABOUT_TOOL_EXPAND.desktopRest : ABOUT_TOOL_EXPAND.rest;
  const hover = desktop
    ? ABOUT_TOOL_EXPAND.desktopHover
    : ABOUT_TOOL_EXPAND.hover;

  return (
    <motion.div
      data-about-tools="row"
      className="flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-0"
      initial={false}
      animate={expanded ? hover : rest}
      transition={{ type: "spring", ...ABOUT_TOOL_EXPAND.spring }}
      onPointerEnter={openRow}
      onPointerMove={followPointer}
      onPointerLeave={closeRow}
      onPointerCancel={closeRow}
    >
      <p className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#8a857e] lg:w-[70px] lg:pt-3">
        {tool.number}
      </p>
      <div className="flex min-w-0 items-start gap-3 lg:w-[350px] lg:pt-1">
        <p className="font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]">
          {tool.name}
        </p>
        {tool.learning ? (
          <span className="mt-0.5 rounded-full bg-[#fce38c] px-[10px] py-1 text-[12px] font-bold leading-none text-[#1a1714]">
            Learning
          </span>
        ) : null}
      </div>
      <p className="min-w-0 flex-1 text-[17px] font-normal leading-[1.55] text-[#5f5a55] lg:max-w-[600px] lg:pt-2">
        {tool.detail}
      </p>
      <motion.div
        ref={slotRef}
        data-about-tool-logo
        className="relative z-10 flex h-9 w-9 items-center justify-end overflow-hidden lg:ml-auto"
        initial={false}
        animate={{ scale: expanded ? 1.12 : 1 }}
        transition={{ type: "spring", ...ABOUT_TOOL_EXPAND.spring }}
        style={{ x: springX, y: springY }}
      >
        <ToolLogo tool={tool} />
      </motion.div>
    </motion.div>
  );
}

const AboutTools = () => {
  const rootRef = useAboutReveal<HTMLElement>(
    prepareAboutTools,
    playAboutTools,
    true,
  );

  return (
    <section
      ref={rootRef}
      className="bg-[#f6f2ec] px-6 pb-16 pt-16 lg:px-20 lg:pb-[72px] lg:pt-[130px]"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <p
          data-about-tools="kicker"
          className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#e5484d]"
        >
          Tools
        </p>
        <h2
          data-about-tools="title"
          className="mt-[14px] max-w-[900px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]"
        >
          The tools that do the heavy lifting.
        </h2>

        <div className="mt-12">
          {ABOUT_TOOLS.map((tool) => (
            <div key={tool.number}>
              <div className="h-px w-full bg-[#d9d2c7]" />
              <ToolRow tool={tool} />
            </div>
          ))}
          <div className="h-px w-full bg-[#d9d2c7]" />
        </div>
      </div>
    </section>
  );
};

export default AboutTools;
