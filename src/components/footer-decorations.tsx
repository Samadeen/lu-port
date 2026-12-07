"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ASSETS, FOOTER_DECOR_MOTION } from "@/src/constants";

const subscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

export default function FooterDecorations() {
  const isClient = useIsClient();
  const reduceMotion = useReducedMotion();
  const animate = isClient && reduceMotion === false;
  const skaterSlotRef = useRef<HTMLDivElement>(null);
  const skaterInView = useInView(skaterSlotRef, { once: true, amount: 0.35 });
  const [skaterSettled, setSkaterSettled] = useState(false);
  const skaterEnter = FOOTER_DECOR_MOTION.skater.enter;
  const skaterIdleRotate = FOOTER_DECOR_MOTION.skater.restRotate;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden lg:block"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ASSETS.footerGround}
        alt=""
        width={1440}
        height={438}
        className="absolute left-0 top-[632px] h-[438px] w-full"
      />

      <div className="absolute left-1/2 top-0 h-full w-full max-w-[1440px] -translate-x-1/2">
        <div
          data-footer-sun
          className="absolute left-[1250px] top-[96px] flex size-[80px] items-center justify-center overflow-clip"
        >
          <motion.img
            src={ASSETS.footerSun}
            alt=""
            width={68.3003}
            height={67.3004}
            animate={
              animate ? { rotate: 360, scale: [1, 1.08, 1] } : undefined
            }
            transition={
              animate
                ? {
                    rotate: {
                      duration: FOOTER_DECOR_MOTION.sunSpin,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    scale: {
                      duration: FOOTER_DECOR_MOTION.sunPulse,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }
                : undefined
            }
          />
        </div>

        <div className="absolute left-[950.26px] top-[429px] flex h-[116.638px] w-[346.433px] items-center justify-center">
          <p className="rotate-[8deg] whitespace-nowrap font-[family-name:var(--font-passions)] text-[64px] leading-normal text-[#1a1714]">
            race you to my inbox!
          </p>
        </div>

        <div
          ref={skaterSlotRef}
          data-footer-skater
          className="absolute left-[1007.69px] top-[535px] flex h-[389.88px] w-[361.99px] items-center justify-center"
        >
          <motion.div
            data-footer-skater-motion
            className="flex items-center justify-center"
            animate={
              !animate
                ? undefined
                : !skaterInView
                  ? {
                      x: skaterEnter.fromX,
                      y: 0,
                      rotate: skaterEnter.fromRotate,
                    }
                  : skaterSettled
                    ? {
                        x: [0, FOOTER_DECOR_MOTION.skater.x, 0],
                        y: [0, FOOTER_DECOR_MOTION.skater.y, 0],
                        rotate: [
                          skaterIdleRotate,
                          skaterIdleRotate + FOOTER_DECOR_MOTION.skater.rotate,
                          skaterIdleRotate,
                        ],
                      }
                    : {
                        x: [...skaterEnter.x],
                        y: [...skaterEnter.y],
                        rotate: [...skaterEnter.rotate],
                      }
            }
            transition={
              !animate
                ? undefined
                : !skaterInView
                  ? { duration: 0 }
                  : skaterSettled
                    ? {
                        duration: FOOTER_DECOR_MOTION.skater.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                    : {
                        duration: skaterEnter.duration,
                        times: [...skaterEnter.times],
                        ease: [...skaterEnter.ease],
                      }
            }
            onAnimationComplete={() => {
              if (animate && skaterInView && !skaterSettled) {
                setSkaterSettled(true);
              }
            }}
          >
            <div className="relative h-[360px] w-[329px] rotate-[5.5deg]">
              <Image
                src={ASSETS.footerSkater}
                alt=""
                fill
                sizes="329px"
                className="object-contain"
              />
            </div>
          </motion.div>
        </div>

        <div
          data-footer-tulips
          className="absolute left-[661px] top-[722px] h-[170px] w-[130px]"
        >
          <div className="absolute left-0 top-[40px] flex h-[146.99px] w-[78.9px] items-center justify-center">
            <div className="-rotate-[8deg]">
              <motion.img
                src={ASSETS.footerTulipLeft}
                alt=""
                width={60}
                height={140}
                style={{ transformOrigin: "50% 100%" }}
                animate={
                  animate
                    ? {
                        rotate: [
                          0,
                          FOOTER_DECOR_MOTION.tulips.left.sway,
                          0,
                        ],
                      }
                    : undefined
                }
                transition={
                  animate
                    ? {
                        duration: FOOTER_DECOR_MOTION.tulips.left.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                    : undefined
                }
              />
            </div>
          </div>
          <motion.img
            src={ASSETS.footerTulipCenter}
            alt=""
            width={60}
            height={175}
            className="absolute left-[36px] top-0"
            style={{ transformOrigin: "50% 100%" }}
            animate={
              animate
                ? {
                    rotate: [
                      0,
                      FOOTER_DECOR_MOTION.tulips.center.sway,
                      0,
                    ],
                  }
                : undefined
            }
            transition={
              animate
                ? {
                    duration: FOOTER_DECOR_MOTION.tulips.center.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: FOOTER_DECOR_MOTION.tulips.center.delay,
                  }
                : undefined
            }
          />
          <div className="absolute left-[72px] top-[30px] flex h-[157.54px] w-[82.73px] items-center justify-center">
            <div className="rotate-[9deg]">
              <motion.img
                src={ASSETS.footerTulipRight}
                alt=""
                width={60}
                height={150}
                style={{ transformOrigin: "50% 100%" }}
                animate={
                  animate
                    ? {
                        rotate: [
                          0,
                          FOOTER_DECOR_MOTION.tulips.right.sway,
                          0,
                        ],
                      }
                    : undefined
                }
                transition={
                  animate
                    ? {
                        duration: FOOTER_DECOR_MOTION.tulips.right.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: FOOTER_DECOR_MOTION.tulips.right.delay,
                      }
                    : undefined
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
