'use client';

import Image from 'next/image';
import { useLayoutEffect, useRef } from 'react';
import { onIntroComplete, playHeroReveal } from '@/src/animations';
import Button from '@/src/components/button';
import { ASSETS, CAL_CHAT_URL, ROUTES } from '@/src/constants';
import HeroDecorations from './_components/hero-decorations';
import Marquee from './marquee';

const Hero = () => {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    let ctx: ReturnType<typeof playHeroReveal>;

    const unsubscribe = onIntroComplete(() => {
      ctx = playHeroReveal(root);
    });

    return () => {
      unsubscribe();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative isolate min-h-[867px] overflow-x-clip bg-[#f6f2ec] pb-16 pt-6"
    >
      <div className="relative mx-auto flex w-full max-w-[900px] flex-col items-center gap-6 px-6 lg:px-0">
        <div
          data-hero-animate
          data-hero-portrait
          className="relative h-[258.977px] w-[232px] overflow-clip opacity-0"
        >
          <Image
            src={ASSETS.portrait}
            alt="Nwa sitting cross-legged with a laptop"
            width={1536}
            height={1024}
            preload
            className="absolute left-[-35.07px] top-0 h-[552.484px] w-[828.726px] max-w-none object-cover"
          />
        </div>

        <div className="flex w-full flex-col items-center gap-5">
          <p
            data-hero-animate
            data-hero-kicker
            className="text-center font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#1a1714] opacity-0"
          >
            UGONWA OHAGWASI / PRODUCT DESIGNER
          </p>

          <div className="relative flex w-full max-w-[900px] flex-col items-center">
            <h1
              data-hero-animate
              data-hero-headline
              className="w-full text-center font-[family-name:var(--font-schibsted)] text-[36px] font-extrabold leading-none tracking-[-1.8px] text-[#1a1714] opacity-0 sm:text-[48px] lg:text-[60px]"
            >
              Products, websites and emails
              <br />
              built for clarity, trust and
              <br />
              repeat customers.
            </h1>
            <div
              data-hero-animate
              data-hero-underline
              className="pointer-events-none absolute left-1/2 top-[calc(100%-10px)] h-[26px] w-[min(504px,90%)] -translate-x-1/2 lg:left-[198px] lg:top-[170px] lg:w-[504px] lg:translate-x-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ASSETS.underline} alt="" />
            </div>
          </div>

          <p
            data-hero-animate
            data-hero-copy
            className="max-w-[900px] text-center text-[18px] font-normal leading-[1.5] text-[#5f5a55] opacity-0 lg:text-[20px]"
          >
            Hi, I&apos;m Nwa. I design the products, websites and emails that
            help brands win customers and keep them. I handle the research, the
            user flows, the screens and the words, so you get one clear
            experience from start to finish.
          </p>

          <div
            data-hero-animate
            data-hero-actions
            className="flex flex-wrap items-start justify-center gap-4 opacity-0"
          >
            <Button href={ROUTES.work} className="w-[174px]" showArrow>
              See the work
            </Button>
            <Button
              href={CAL_CHAT_URL}
              style="secondary"
              showArrow
              target="_self"
            >
              Let&apos;s talk
            </Button>
          </div>
        </div>
      </div>

      <HeroDecorations />
      <Marquee />
    </section>
  );
};

export default Hero;
