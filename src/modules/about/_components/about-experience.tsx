"use client";

import Image from "next/image";
import { ABOUT_EXPERIENCE } from "../constants";
import {
  playAboutExperience,
  prepareAboutExperience,
  useAboutReveal,
} from "./about-reveal";

const AboutExperience = () => {
  const rootRef = useAboutReveal<HTMLElement>(
    prepareAboutExperience,
    playAboutExperience,
    true,
  );

  return (
    <section
      ref={rootRef}
      className="bg-[#f6f2ec] px-6 pb-16 pt-16 lg:px-16 lg:pb-24 lg:pt-[100px]"
    >
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-12 lg:flex-row lg:gap-16 lg:px-0">
        <div className="w-full max-w-[352px] shrink-0">
          <p
            data-about-experience="kicker"
            className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#1a1714]"
          >
            Experience
          </p>
          <h2
            data-about-experience="title"
            className="mt-6 font-[family-name:var(--font-schibsted)] text-[32px] font-bold leading-[1.1] tracking-[-0.64px] text-[#1a1714] lg:text-[36px] lg:tracking-[-0.72px]"
          >
            Where I’ve
            <br />
            put it to work.
          </h2>
          <p
            data-about-experience="summary"
            className="mt-6 max-w-[340px] whitespace-pre-wrap text-[17px] font-normal leading-[1.55] text-[#5f5a55]"
          >
            {"Product teams, community projects and freelance collaborations.\n\nFreelance practice · 2021–present"}
          </p>
          <div
            data-about-experience="figure"
            className="relative mt-8 h-[255px] w-[214px] overflow-clip"
          >
            <Image
              src="/images/about/nwa-poses.png"
              alt=""
              width={1536}
              height={1024}
              className="absolute left-[-309px] top-[-3px] h-[554px] w-[831px] max-w-none object-cover"
            />
          </div>
        </div>

        <div className="flex w-full flex-col gap-8 lg:w-[896px]">
          {ABOUT_EXPERIENCE.map((item) => (
            <div key={item.company} className="flex flex-col gap-8">
              <article
                data-about-experience="entry"
                className="flex flex-col gap-3"
              >
                <h3 className="font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]">
                  {item.company}
                </h3>
                <p className="text-[15px] font-normal leading-[1.5] text-[#c2363c]">
                  {item.role}
                </p>
                <p className="text-[17px] font-normal leading-[1.55] text-[#5f5a55]">
                  {item.detail}
                </p>
              </article>
              <div
                data-about-experience="divider"
                className="h-px w-full bg-[#e4ded5]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutExperience;
