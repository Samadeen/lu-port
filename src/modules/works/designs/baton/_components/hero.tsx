import { BATON_HERO, BATON_PROTOTYPE_URL } from "../constants";
import {
  DesignSection,
  designCaptionClassName,
  designKickerClassName,
  designMetaLabelClassName,
} from "./section-shell";
import { BatonShot } from "./shot";

export default function BatonHero() {
  return (
    <DesignSection className="pb-0 pt-8 lg:pt-10">
      <p className={designKickerClassName}>{BATON_HERO.kicker}</p>
      <h1 className="mt-4 max-w-[1000px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]">
        {BATON_HERO.title}
      </h1>
      <p className="mt-6 max-w-[760px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
        {BATON_HERO.lede}
      </p>

      <div className="mt-10 h-px w-full bg-[#d9d4cc] lg:mt-12" />

      <dl className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {BATON_HERO.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2.5">
            <dt className={designMetaLabelClassName}>{fact.label}</dt>
            <dd className="max-w-[288px] text-[17px] font-normal leading-[1.55] text-[#1a1714]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      <a
        href={BATON_PROTOTYPE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center rounded-full bg-[#1a1714] px-[22px] py-[13px] text-[16px] font-bold leading-none text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c2363c]"
      >
        {BATON_HERO.cta}
      </a>

      <div className="mt-8">
        <BatonShot
          src={BATON_HERO.shot.src}
          alt={BATON_HERO.shot.alt}
          width={1280}
          height={910}
          radius={20}
          sizes="(max-width: 1023px) calc(100vw - 48px), 1280px"
          className="w-full"
          preload
        />
        <p className={`mt-4 max-w-[1000px] ${designCaptionClassName}`}>
          {BATON_HERO.shot.caption}
        </p>
      </div>
    </DesignSection>
  );
}
