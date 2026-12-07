"use client";

import Image from "next/image";
import FleeSticker from "@/src/modules/home/_components/flee-sticker";
import { ABOUT_SKILLS } from "../constants";
import AboutPolaroidTilt from "./about-polaroid-tilt";
import {
  playAboutHero,
  prepareAboutHero,
  useAboutReveal,
} from "./about-reveal";

const AboutHero = () => {
  const rootRef = useAboutReveal<HTMLDivElement>(
    prepareAboutHero,
    playAboutHero,
  );

  return (
    <div ref={rootRef}>
      <section className="bg-[#f6f2ec] px-6 pt-8 lg:px-20 lg:pt-[39px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start lg:flex-row">
          <div className="w-full max-w-[760px] pt-8 lg:pt-[48px]">
            <p
              data-about-hero="kicker"
              className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#e5484d]"
            >
              About
            </p>
            <h1
              data-about-hero="title"
              className="mt-4 max-w-[760px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]"
            >
              Some people collect sneakers.
              <br />
              I collect skills.
            </h1>
            <p
              data-about-hero="lede"
              className="mt-8 max-w-[640px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]"
            >
              I’m Ugonwa Ohagwasi, a product designer who turns scattered ideas
              and tangled workflows into products, websites and emails that make
              sense to the people using them.
            </p>
            <p
              data-about-hero="lede"
              className="mt-5 max-w-[640px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]"
            >
              I work across product thinking, UX research, interaction and visual
              design, design systems, web and email, so the experience holds
              together from the first screen to the last message. I care about
              the details, and just as much about the bigger picture: why a
              product exists, who it is for and what makes it worth using. I am
              also curious about how AI can make products, and the work behind
              them, better.
            </p>
          </div>

          <div className="relative mx-auto mt-10 h-[400px] w-full max-w-[340px] origin-top scale-[0.86] lg:mx-0 lg:mt-0 lg:h-[593px] lg:w-[538px] lg:max-w-none lg:scale-100 lg:pl-5">
            <div
              data-about-hero="polaroid"
              className="absolute left-1/2 top-8 h-[456px] w-[380px] -translate-x-1/2 -rotate-3 lg:left-[70px] lg:top-[48px] lg:translate-x-0"
            >
              <AboutPolaroidTilt />
            </div>
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-10 h-[34px] w-[120px] -translate-x-1/2 rotate-6 bg-[rgba(250,235,158,0.75)] lg:left-[186px] lg:top-[54px] lg:translate-x-0"
            />
            <div className="absolute right-2 top-2 h-[122px] w-[130px] -rotate-[8deg] lg:left-0 lg:right-auto lg:top-0">
              <FleeSticker>
                <div
                  data-about-hero="sticker"
                  className="flex h-[122px] w-[130px] items-center justify-center"
                >
                  <Image
                    src="/images/exploration/stickers/9db9e.png"
                    alt="Small details. Big feelings."
                    width={498}
                    height={375}
                    className="h-[92px] w-[122px] object-contain"
                  />
                </div>
              </FleeSticker>
            </div>
            <div className="absolute bottom-2 right-0 h-[141px] w-[150px] rotate-[10deg] lg:bottom-auto lg:left-[366px] lg:right-auto lg:top-[428px]">
              <FleeSticker>
                <div
                  data-about-hero="sticker"
                  className="flex h-[141px] w-[150px] items-center justify-center"
                >
                  <Image
                    src="/images/about/sticker-pixels.png"
                    alt="Pixels with purpose"
                    width={525}
                    height={340}
                    className="h-[91px] w-[141px] object-contain"
                  />
                </div>
              </FleeSticker>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f2ec] px-6 pt-6 lg:px-20 lg:pt-[11px]">
        <ul className="mx-auto flex w-full max-w-[1440px] flex-wrap gap-2">
          {ABOUT_SKILLS.map((skill) => (
            <li
              key={skill}
              data-about-hero="chip"
              className="rounded-full border border-[#e4ded5] bg-white px-[14px] py-2 text-[15px] font-normal leading-[1.5] text-[#3a3632]"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AboutHero;
