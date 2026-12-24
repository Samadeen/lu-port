import { DOGEAR_HERO, DOGEAR_PROTOTYPE_URL } from "../constants";
import {
  DesignSection,
  designKickerClassName,
  designMetaLabelClassName,
} from "./section-shell";
import { DogearShot } from "./shot";

export default function DogearHero() {
  return (
    <DesignSection className="pb-0 pt-8 lg:pt-10">
      <p className={designKickerClassName}>{DOGEAR_HERO.kicker}</p>
      <h1 className="mt-4 max-w-[1000px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]">
        {DOGEAR_HERO.title}
      </h1>
      <p className="mt-6 max-w-[760px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
        {DOGEAR_HERO.lede}
      </p>

      <div className="mt-10 h-px w-full bg-[#d9d4cc] lg:mt-12" />

      <dl className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {DOGEAR_HERO.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2.5">
            <dt className={designMetaLabelClassName}>{fact.label}</dt>
            <dd className="max-w-[288px] text-[17px] font-normal leading-[1.55] text-[#1a1714]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      <a
        href={DOGEAR_PROTOTYPE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center rounded-full bg-[#1a1714] px-[22px] py-[13px] text-[16px] font-bold leading-none text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c2363c]"
      >
        {DOGEAR_HERO.cta}
      </a>

      <div className="mt-8 grid grid-cols-2 items-start gap-4 sm:gap-6 lg:mt-8 lg:grid-cols-4 lg:gap-[33px]">
        {DOGEAR_HERO.shots.map((shot, index) => (
          <DogearShot
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={295}
            height={641}
            radius={28}
            sizes="(max-width: 1023px) calc((100vw - 64px) / 2), 295px"
            className="mx-auto w-full max-w-[295px] lg:mx-0"
            preload={index === 0}
          />
        ))}
      </div>
    </DesignSection>
  );
}
