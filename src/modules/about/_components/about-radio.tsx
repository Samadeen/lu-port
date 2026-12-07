"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { prefersReducedMotion } from "@/src/animations";
import { ABOUT_RADIO_HOLES, ABOUT_RADIO_TICKS } from "../constants";

function RadioKnob({
  playing,
  outerLeft,
  innerLeft,
  markerLeft,
  duration,
  swing,
}: {
  playing: boolean;
  outerLeft: number;
  innerLeft: number;
  markerLeft: number;
  duration: number;
  swing: number;
}) {
  return (
    <>
      <div
        className="absolute top-[262px] h-[84px] w-[84px] rounded-full bg-[#1a1714]"
        style={{ left: outerLeft }}
      />
      <motion.div
        className="absolute top-[274px] h-[60px] w-[60px] rounded-full bg-[#2c2824]"
        style={{ left: innerLeft }}
        initial={false}
        animate={playing ? { rotate: [-swing, swing, -swing] } : { rotate: 0 }}
        transition={
          playing
            ? { duration, ease: "easeInOut", repeat: Infinity }
            : { duration: 0.4, ease: "easeOut" }
        }
      >
        <div
          className="absolute top-[2px] h-5 w-[3px] rounded-[2px] bg-[#fbf1c9]"
          style={{ left: markerLeft - innerLeft }}
        />
      </motion.div>
    </>
  );
}

const AboutRadio = ({
  status = "ON AIR",
  playing = false,
}: {
  status?: string;
  playing?: boolean;
}) => {
  const [motionOk, setMotionOk] = useState(false);

  useEffect(() => {
    setMotionOk(!prefersReducedMotion());
  }, []);

  const live = playing && motionOk;

  return (
    <div
      aria-hidden="true"
      className="@container relative mx-auto aspect-[600/380] w-full max-w-[600px]"
    >
      <div
        className="absolute left-0 top-0 h-[380px] w-[600px] origin-top-left"
        style={{ transform: "scale(min(1, calc(100cqw / 600px)))" }}
      >
        <div className="absolute left-[150px] top-0 h-[80px] w-[300px] rounded-[36px] border-[14px] border-solid border-[#1a1714]" />
        <motion.div
          className="absolute left-0 top-10 h-[340px] w-[600px] rounded-[36px] bg-[#e5484d] shadow-[0px_20px_40px_0px_rgba(102,26,26,0.22)]"
          initial={false}
          animate={
            live
              ? {
                  boxShadow: [
                    "0px 20px 40px 0px rgba(102,26,26,0.22)",
                    "0px 24px 48px 0px rgba(102,26,26,0.34)",
                    "0px 20px 40px 0px rgba(102,26,26,0.22)",
                  ],
                }
              : {
                  boxShadow: "0px 20px 40px 0px rgba(102,26,26,0.22)",
                }
          }
          transition={
            live
              ? { duration: 2.4, ease: "easeInOut", repeat: Infinity }
              : { duration: 0.35 }
          }
        />

        <motion.div
          className="absolute left-10 top-[110px] h-[230px] w-[230px] origin-center rounded-full bg-[#c93a3f]"
          initial={false}
          animate={live ? { scale: [1, 1.035, 0.99, 1.02, 1] } : { scale: 1 }}
          transition={
            live
              ? { duration: 1.8, ease: "easeInOut", repeat: Infinity }
              : { duration: 0.35 }
          }
        />
        {ABOUT_RADIO_HOLES.map(([left, top], index) => (
          <motion.div
            key={`${left}-${top}`}
            className="absolute h-3 w-3 rounded-full bg-[#8e2228]"
            style={{ left, top }}
            initial={false}
            animate={
              live
                ? {
                    scale: [1, 1.35, 0.92, 1.2, 1],
                    opacity: [1, 0.75, 1, 0.85, 1],
                  }
                : { scale: 1, opacity: 1 }
            }
            transition={
              live
                ? {
                    duration: 1.1 + (index % 5) * 0.12,
                    ease: "easeInOut",
                    repeat: Infinity,
                    delay: (index % 7) * 0.05,
                  }
                : { duration: 0.3 }
            }
          />
        ))}

        <div className="absolute left-[300px] top-[110px] h-[120px] w-[260px] overflow-clip rounded-[14px] bg-[#fbf1c9]">
          <p className="absolute left-4 top-[18px] whitespace-pre font-[family-name:var(--font-dm-mono)] text-[11px] font-medium leading-none text-[#8a6a10]">
            {"88   92   96   100   104   108"}
          </p>
          {ABOUT_RADIO_TICKS.map((tick) => (
            <div
              key={tick.x}
              className="absolute top-10 w-[1.5px] bg-[#8a6a10]"
              style={{ left: tick.x, height: tick.height }}
            />
          ))}
          <motion.div
            className="absolute top-[30px] h-12 w-[3px] rounded-[2px] bg-[#e5484d]"
            style={{ left: 168 }}
            initial={false}
            animate={live ? { x: [-18, 22, -12, 16, -18] } : { x: 0 }}
            transition={
              live
                ? { duration: 3.6, ease: "easeInOut", repeat: Infinity }
                : { duration: 0.4, ease: "easeOut" }
            }
          />
          <motion.p
            className="absolute left-4 top-[88px] w-[230px] whitespace-pre-wrap text-[15px] font-normal leading-[1.5] text-[#1a1714]"
            initial={false}
            animate={live ? { opacity: [1, 0.55, 1] } : { opacity: 1 }}
            transition={
              live
                ? { duration: 1.6, ease: "easeInOut", repeat: Infinity }
                : { duration: 0.3 }
            }
          >
            {`NWA FM  ·  ${status}`}
          </motion.p>
        </div>

        <RadioKnob
          playing={live}
          outerLeft={320}
          innerLeft={332}
          markerLeft={361}
          duration={4.2}
          swing={28}
        />
        <RadioKnob
          playing={live}
          outerLeft={450}
          innerLeft={462}
          markerLeft={491}
          duration={3.1}
          swing={38}
        />
      </div>
    </div>
  );
};

export default AboutRadio;
