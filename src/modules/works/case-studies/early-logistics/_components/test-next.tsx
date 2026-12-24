import { EARLY_LOGISTICS_TEST_NEXT } from "../constants";
import {
  CaseSection,
  caseCaptionClassName,
  caseKickerClassName,
  caseTitleClassName,
} from "./section-shell";

export default function EarlyLogisticsTestNext() {
  return (
    <CaseSection className="pb-16 pt-16 lg:pb-20 lg:pt-[174px]">
      <p className={caseKickerClassName}>{EARLY_LOGISTICS_TEST_NEXT.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${caseTitleClassName}`}>
        {EARLY_LOGISTICS_TEST_NEXT.title}
      </h2>
      <div className="mt-10 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-3">
        {EARLY_LOGISTICS_TEST_NEXT.items.map((item) => (
          <article
            key={item.title}
            className="flex flex-col gap-3 rounded-[16px] border border-[#d9d4cc] px-[27px] py-8 lg:h-[208px] lg:py-[27px]"
          >
            <h3 className="font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]">
              {item.title}
            </h3>
            <p className="text-[17px] font-normal leading-[1.55] text-[#5f5a55]">
              {item.body}
            </p>
          </article>
        ))}
      </div>
      <p className={`mt-10 max-w-[900px] ${caseCaptionClassName}`}>
        {EARLY_LOGISTICS_TEST_NEXT.note}
      </p>
    </CaseSection>
  );
}
