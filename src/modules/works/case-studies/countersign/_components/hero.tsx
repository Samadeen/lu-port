import Image from "next/image";
import {
  COUNTERSIGN_ASSETS,
  COUNTERSIGN_HERO,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  CaseSection,
} from "./section-shell";

export default function CountersignHero() {
  return (
    <CaseSection wide className="pb-12 pt-12 lg:pb-16 lg:pt-[87px]">
      <div className="flex w-full max-w-[1040px] flex-col items-start gap-6 lg:gap-8">
        <p className={caseKickerClassName}>{COUNTERSIGN_HERO.kicker}</p>
        <h1 className="max-w-[1040px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]">
          {COUNTERSIGN_HERO.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="max-w-[1040px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
          {COUNTERSIGN_HERO.lede}
        </p>
        <p className={`max-w-[1040px] ${caseBodyClassName}`}>
          {COUNTERSIGN_HERO.role}
        </p>
      </div>

      <figure className="mt-8 w-full max-w-[1200px] lg:mt-8">
        <div className="relative aspect-[1200/880] w-full overflow-hidden rounded-[20px]">
          <Image
            src={COUNTERSIGN_ASSETS.heroMockup}
            alt="Countersign sign-off queue on desktop and phone, with sample refund requests sorted by risk"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
            priority
          />
        </div>
        <figcaption className="mt-4 max-w-[1200px] text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
          {COUNTERSIGN_HERO.caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
