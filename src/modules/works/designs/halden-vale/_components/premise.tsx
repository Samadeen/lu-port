import { HALDEN_PREMISE } from "../constants";
import { DesignSection, designKickerClassName } from "./section-shell";

export default function HaldenPremise() {
  return (
    <DesignSection className="pt-16 lg:pt-[87px]">
      <p className={designKickerClassName}>{HALDEN_PREMISE.kicker}</p>
      <div className="mt-3.5 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-0">
        <h2 className="max-w-[560px] font-[family-name:var(--font-schibsted)] text-[32px] font-bold leading-[1.05] tracking-[-0.64px] text-[#1a1714] sm:text-[40px] sm:tracking-[-0.8px] lg:text-[48px] lg:tracking-[-0.96px]">
          {HALDEN_PREMISE.title}
        </h2>
        <div className="flex flex-col gap-5 lg:pl-20">
          <p className="text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
            {HALDEN_PREMISE.body}
          </p>
          <p className="text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
            {HALDEN_PREMISE.note}
          </p>
        </div>
      </div>
    </DesignSection>
  );
}
