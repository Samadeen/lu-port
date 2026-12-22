import { COUNTERSIGN_RESEARCH } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignSecondaryResearch() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_RESEARCH.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_RESEARCH.title}</h2>
        {COUNTERSIGN_RESEARCH.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="w-full max-w-[1200px] overflow-hidden rounded-[24px] border border-solid border-[#e4ded5] bg-white">
        <div className="hidden gap-8 bg-[#efe9e0] px-7 py-5 font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#1a1714] lg:flex">
          <p className="w-[240px] shrink-0">Source</p>
          <p className="w-[340px] shrink-0">What the source supports</p>
          <p className="min-w-0 flex-1">Implication for Countersign</p>
        </div>

        {COUNTERSIGN_RESEARCH.rows.map((row) => (
          <div
            key={row.href}
            className="flex flex-col gap-4 border-t border-solid border-[#e4ded5] px-5 py-5 first:border-t-0 lg:flex-row lg:gap-8 lg:px-7"
          >
            <a
              href={row.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full shrink-0 text-[17px] font-bold leading-[1.55] text-[#1a1714] underline decoration-solid [text-underline-position:from-font] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#c2363c] lg:w-[240px]"
            >
              <span className="block">{row.sourceName}</span>
              <span className="block">{row.sourceDetail}</span>
            </a>
            <p className="w-full text-[15px] font-normal leading-[1.5] text-[#1a1714] lg:w-[340px] lg:shrink-0">
              <span className="mb-1 block font-[family-name:var(--font-geist-mono)] text-[11px] font-medium uppercase tracking-[0.96px] text-[#8a857e] lg:hidden">
                What the source supports
              </span>
              {row.supports}
            </p>
            <p className="min-w-0 flex-1 text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
              <span className="mb-1 block font-[family-name:var(--font-geist-mono)] text-[11px] font-medium uppercase tracking-[0.96px] text-[#8a857e] lg:hidden">
                Implication for Countersign
              </span>
              {row.implication}
            </p>
          </div>
        ))}
      </div>

      <div className="w-full max-w-[1200px] rounded-[20px] bg-[#fbf1c9] px-5 py-[22px] lg:px-7">
        <p className="font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#5f5a55]">
          {COUNTERSIGN_RESEARCH.nextStepLabel}
        </p>
        <p className="mt-2.5 font-[family-name:var(--font-schibsted)] text-[20px] font-bold leading-[1.25] tracking-[-0.2px] text-[#1a1714] sm:text-[22px] sm:tracking-[-0.22px]">
          {COUNTERSIGN_RESEARCH.nextStep}
        </p>
      </div>

      <div className="grid w-full max-w-[1200px] grid-cols-1 gap-5 lg:grid-cols-2">
        {COUNTERSIGN_RESEARCH.cards.map((card) => (
          <div
            key={card.title}
            className="flex flex-col items-start gap-2.5 rounded-[20px] border border-solid border-[#e4ded5] bg-white p-6"
          >
            <span
              className={`rounded-[8px] px-2.5 py-1 font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#1a1714] ${
                card.tagTone === "blue" ? "bg-[#dcebf7]" : "bg-[#fbf1c9]"
              }`}
            >
              {card.tag}
            </span>
            <p className="font-[family-name:var(--font-schibsted)] text-[22px] font-bold leading-[1.25] tracking-[-0.22px] text-[#1a1714]">
              {card.title}
            </p>
            <p className="text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
              {card.body}
            </p>
          </div>
        ))}
      </div>

      <p className="w-full max-w-[1200px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
        {COUNTERSIGN_RESEARCH.footnote}
      </p>
    </CaseSection>
  );
}
