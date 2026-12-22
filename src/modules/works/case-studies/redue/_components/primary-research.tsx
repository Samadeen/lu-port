import { REDUE_PRIMARY_RESEARCH } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function ReduePrimaryResearch() {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{REDUE_PRIMARY_RESEARCH.kicker}</p>
        <h2 className={caseTitleClassName}>{REDUE_PRIMARY_RESEARCH.title}</h2>
        {REDUE_PRIMARY_RESEARCH.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-[760px] flex-col gap-4">
        {REDUE_PRIMARY_RESEARCH.findings.map((row) => (
          <div
            key={row.stat}
            className="flex flex-col gap-3 py-4 sm:flex-row sm:gap-6"
          >
            <p className="w-[112px] shrink-0 font-[family-name:var(--font-schibsted)] text-[28px] font-bold leading-[1.1] tracking-[-0.56px] text-[#1a1714] sm:text-[36px] sm:tracking-[-0.72px]">
              {row.stat}
            </p>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <p className="text-[17px] font-bold leading-[1.55] text-[#1a1714]">
                {row.finding}
              </p>
              <p className={caseBodyClassName}>{row.implication}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mx-auto w-full max-w-[760px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
        {REDUE_PRIMARY_RESEARCH.caption}
      </p>
    </CaseSection>
  );
}
