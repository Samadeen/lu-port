import { COUNTERSIGN_KEY_DECISIONS } from "../constants";
import {
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignKeyDecisions() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_KEY_DECISIONS.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_KEY_DECISIONS.title}</h2>
      </div>

      <div className="grid w-full max-w-[1200px] grid-cols-1 gap-5 md:grid-cols-2">
        {COUNTERSIGN_KEY_DECISIONS.cards.map((card) => (
          <article
            key={card.title}
            className="flex flex-col gap-3 rounded-[20px] border border-solid border-[#e4ded5] bg-white p-7"
          >
            <span className="inline-flex w-fit rounded-lg bg-[#1a1714] px-2.5 py-1 font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-white">
              Decision
            </span>
            <h3 className="font-[family-name:var(--font-schibsted)] text-[20px] font-bold leading-[1.25] tracking-[-0.2px] text-[#1a1714] sm:text-[22px] sm:tracking-[-0.22px]">
              {card.title}
            </h3>
            <p className="flex-1 text-[17px] font-normal leading-[1.6] text-[#1a1714]">
              {card.body}
            </p>
            <div className="flex flex-col gap-1 rounded-xl bg-[#fbe3d3] px-4 py-3.5">
              <p className="font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#5f5a55]">
                Trade-off
              </p>
              <p className="text-[15px] font-normal leading-[1.5] text-[#1a1714]">
                {card.tradeoff}
              </p>
            </div>
          </article>
        ))}
      </div>
    </CaseSection>
  );
}
