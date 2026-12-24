import { EARLY_LOGISTICS_HERO } from "../constants";
import {
  CaseSection,
  caseKickerClassName,
  caseMetaLabelClassName,
} from "./section-shell";

export default function EarlyLogisticsHero() {
  return (
    <CaseSection className="pb-0 pt-8 lg:pt-10">
      <p className={caseKickerClassName}>{EARLY_LOGISTICS_HERO.kicker}</p>
      <h1 className="mt-4 max-w-[1000px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]">
        {EARLY_LOGISTICS_HERO.title}
      </h1>
      <p className="mt-6 max-w-[760px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
        {EARLY_LOGISTICS_HERO.lede}
      </p>

      <div className="mt-10 h-px w-full bg-[#d9d4cc] lg:mt-12" />

      <dl className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {EARLY_LOGISTICS_HERO.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2.5">
            <dt className={caseMetaLabelClassName}>{fact.label}</dt>
            <dd className="max-w-[288px] text-[17px] font-normal leading-[1.55] text-[#1a1714]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </CaseSection>
  );
}
