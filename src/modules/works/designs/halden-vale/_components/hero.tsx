import Image from "next/image";
import { HALDEN_ASSETS, HALDEN_HERO } from "../constants";
import {
  DesignSection,
  designKickerClassName,
  designMetaLabelClassName,
} from "./section-shell";

export default function HaldenHero() {
  return (
    <DesignSection className="pb-0 pt-8 lg:pt-10">
      <p className={designKickerClassName}>{HALDEN_HERO.kicker}</p>
      <h1 className="mt-4 max-w-[1000px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:mt-4 lg:text-[72px] lg:tracking-[-2.16px]">
        {HALDEN_HERO.title}
      </h1>
      <p className="mt-6 max-w-[760px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
        {HALDEN_HERO.lede}
      </p>

      <div className="mt-10 h-px w-full bg-[#d9d4cc] lg:mt-12" />

      <dl className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-[27px] lg:grid-cols-4 lg:gap-0">
        {HALDEN_HERO.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2.5">
            <dt className={designMetaLabelClassName}>{fact.label}</dt>
            <dd className="max-w-[288px] text-[17px] font-normal leading-[1.55] text-[#1a1714]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-[46px] lg:grid-cols-[minmax(0,936fr)_minmax(0,312fr)] lg:gap-8">
        <figure className="flex min-w-0 flex-col gap-5">
          <div className="relative aspect-[936/930] w-full overflow-hidden">
            <Image
              src={HALDEN_ASSETS.heroLandingDesktop}
              alt={HALDEN_HERO.desktopAlt}
              fill
              sizes="(max-width: 1023px) calc(100vw - 48px), 936px"
              className="object-cover object-top"
              preload
            />
          </div>
          <figcaption className="text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
            {HALDEN_HERO.desktopCaption}
          </figcaption>
        </figure>

        <figure className="mx-auto flex w-full max-w-[312px] flex-col gap-5 lg:mx-0 lg:max-w-none">
          <div className="relative aspect-[312/930] w-full overflow-hidden">
            <Image
              src={HALDEN_ASSETS.heroLandingMobile}
              alt={HALDEN_HERO.mobileAlt}
              fill
              sizes="312px"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
            {HALDEN_HERO.mobileCaption}
          </figcaption>
        </figure>
      </div>
    </DesignSection>
  );
}
