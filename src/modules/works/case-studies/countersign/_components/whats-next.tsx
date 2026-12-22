import { COUNTERSIGN_WHATS_NEXT } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignWhatsNext() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_WHATS_NEXT.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_WHATS_NEXT.title}</h2>
        <p className={caseBodyClassName}>{COUNTERSIGN_WHATS_NEXT.lede}</p>
      </div>

      <div className="grid w-full max-w-[1200px] grid-cols-1 gap-5 md:grid-cols-3">
        {COUNTERSIGN_WHATS_NEXT.cards.map((card) => (
          <article
            key={card.title}
            className="flex flex-col gap-2.5 rounded-[20px] border border-solid border-[#e4ded5] bg-white p-6"
          >
            <span className="inline-flex w-fit rounded-lg bg-[#e9e1f7] px-2.5 py-1 font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#1a1714]">
              Test
            </span>
            <h3 className="font-[family-name:var(--font-schibsted)] text-[20px] font-bold leading-[1.25] tracking-[-0.2px] text-[#1a1714] sm:text-[22px] sm:tracking-[-0.22px]">
              {card.title}
            </h3>
            <p className="text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
              {card.body}
            </p>
          </article>
        ))}
      </div>

      <p className="mx-auto w-full max-w-[760px] text-[17px] font-normal leading-[1.6] text-[#1a1714]">
        {COUNTERSIGN_WHATS_NEXT.closing}
      </p>
    </CaseSection>
  );
}
