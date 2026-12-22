import { COUNTERSIGN_WHY } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignWhy() {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_WHY.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_WHY.title}</h2>
        {COUNTERSIGN_WHY.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="w-full max-w-[760px]">
        <p className="font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#5f5a55]">
          {COUNTERSIGN_WHY.questionLabel}
        </p>
        <p className="mt-3 font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.25] tracking-[-0.36px] text-[#1a1714] sm:text-[28px] sm:tracking-[-0.42px] lg:text-[30px] lg:tracking-[-0.45px]">
          {COUNTERSIGN_WHY.question}
        </p>
      </div>
    </CaseSection>
  );
}
