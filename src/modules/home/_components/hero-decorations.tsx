"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ASSETS, STICKER_FLOAT } from "@/src/constants";
import FleeSticker from "./flee-sticker";

export default function HeroDecorations() {
  return (
    <div className="pointer-events-none absolute top-0 left-[calc(50%-720px)] hidden h-full w-[1440px] lg:block">
      <div
        data-hero-animate
        data-hero-note
        className="absolute left-[894px] top-[125px] opacity-0"
      >
        <p className="rotate-[6deg] font-[family-name:var(--font-passions)] text-[20px] leading-normal text-[#1a1714]">
          literally the best fr
        </p>
      </div>

      <div
        data-hero-animate
        data-hero-note
        className="absolute left-[800px] top-[144px] h-[90px] w-[150px] opacity-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ASSETS.arrow} alt="" />
      </div>

      <motion.div
        data-hero-animate
        data-hero-sticker
        className="absolute left-[1117px] top-[78px] opacity-0"
        animate={{ y: [0, STICKER_FLOAT.makeIt.y, 0] }}
        transition={{
          duration: STICKER_FLOAT.makeIt.duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <FleeSticker>
          <div className="-rotate-[8deg] drop-shadow-[0px_5px_10px_rgba(26,20,15,0.16)]">
            <Image
              src={ASSETS.stickerMakeIt}
              alt="Make it make sense"
              width={509}
              height={360}
              className="h-[141.454px] w-[200px] object-contain"
            />
          </div>
        </FleeSticker>
      </motion.div>

      <motion.div
        data-hero-animate
        data-hero-sticker
        className="absolute left-[46px] top-[559px] opacity-0"
        animate={{ y: [0, STICKER_FLOAT.softLife.y, 0] }}
        transition={{
          duration: STICKER_FLOAT.softLife.duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: STICKER_FLOAT.softLife.delay,
        }}
      >
        <FleeSticker>
          <div className="-rotate-[6deg] drop-shadow-[0px_5.455px_10.909px_rgba(26,20,15,0.16)]">
            <Image
              src={ASSETS.stickerSoftLife}
              alt="Soft life. Sharp eye."
              width={527}
              height={406}
              className="h-[154.08px] w-[200px] object-contain"
            />
          </div>
        </FleeSticker>
      </motion.div>
    </div>
  );
}
