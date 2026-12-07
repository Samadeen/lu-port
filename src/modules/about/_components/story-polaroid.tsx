"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { prefersReducedMotion } from "@/src/animations";
import { ABOUT_POLAROID_SHAKE, type AboutPolaroid } from "../constants";

const StoryPolaroid = ({
  src,
  alt,
  caption,
  rotate,
  left,
  top,
  tape,
  border = "#dbd1c4",
  captionTop = 186,
  captionTracking,
}: AboutPolaroid) => {
  const [shakeKey, setShakeKey] = useState(0);

  function flick() {
    if (prefersReducedMotion()) {
      return;
    }

    setShakeKey((key) => key + 1);
  }

  return (
    <figure
      className="relative z-0 aspect-[180/250] w-full max-w-[156px] rounded-[4px] max-lg:!left-auto max-lg:!top-auto lg:absolute lg:aspect-auto lg:h-[250px] lg:w-[180px] lg:max-w-none"
      style={{
        rotate: `${rotate}deg`,
        left,
        top,
      }}
      onPointerEnter={flick}
      onPointerDown={flick}
    >
      <motion.div
        key={shakeKey}
        data-about-polaroid
        className="relative h-full w-full rounded-[4px] bg-white drop-shadow-[0px_12px_14px_rgba(26,20,15,0.16)]"
        initial={false}
        animate={
          shakeKey === 0
            ? { y: 0, rotate: 0, scale: 1 }
            : {
                y: [0, ABOUT_POLAROID_SHAKE.y, -4, 0],
                rotate: [...ABOUT_POLAROID_SHAKE.rotate],
                scale: [1, 1.04, 1],
              }
        }
        transition={{
          duration: ABOUT_POLAROID_SHAKE.duration,
          ease: "easeOut",
        }}
      >
        <div
          className="absolute left-[5.5%] top-[4%] h-[64%] w-[89%] border border-solid lg:left-[10px] lg:top-[10px] lg:h-[160px] lg:w-[160px]"
          style={{ borderColor: border }}
        >
          <Image src={src} alt={alt} fill sizes="160px" className="object-cover" />
        </div>
        <figcaption
          className="absolute left-1/2 w-[92%] -translate-x-1/2 text-center font-[family-name:var(--font-passions)] text-[26px] leading-normal text-[#1a1714] max-lg:!top-[72%] lg:w-[164px] lg:text-[32px]"
          style={{ top: captionTop, letterSpacing: captionTracking }}
        >
          {caption}
        </figcaption>
        {tape ? (
          <div
            aria-hidden="true"
            className="absolute h-[22px] w-[70px] bg-[rgba(250,235,158,0.75)]"
            style={{
              left: tape.left,
              top: tape.top,
              rotate: `${tape.rotate}deg`,
            }}
          />
        ) : null}
      </motion.div>
    </figure>
  );
};

export default StoryPolaroid;
