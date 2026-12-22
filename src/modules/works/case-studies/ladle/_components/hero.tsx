import Image from "next/image";
import { LADLE_ASSETS, LADLE_HERO } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  CaseSection,
} from "./section-shell";

export default function LadleHero() {
  return (
    <CaseSection wide className="pb-12 pt-8 lg:pb-16 lg:pt-10">
      <div className="flex w-full max-w-[1040px] flex-col items-start gap-6 lg:gap-8">
        <p className={caseKickerClassName}>{LADLE_HERO.kicker}</p>
        <h1 className="max-w-[1040px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]">
          {LADLE_HERO.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="max-w-[1040px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
          {LADLE_HERO.lede}
        </p>
        <p className={`max-w-[1040px] ${caseBodyClassName}`}>{LADLE_HERO.role}</p>
      </div>

      <figure className="mt-8 w-full max-w-[1200px] lg:mt-8">
        <div className="relative aspect-[1200/807] w-full overflow-hidden rounded-[20px]">
          <Image
            src={LADLE_ASSETS.heroMockup}
            alt="Ladle cancel reason, pause length and paused home screens on three phones"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
            preload
          />
        </div>
        <figcaption className="mt-4 max-w-[1040px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {LADLE_HERO.caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
