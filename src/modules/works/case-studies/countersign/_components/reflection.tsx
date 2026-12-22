import { COUNTERSIGN_REFLECTION } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignReflection() {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_REFLECTION.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_REFLECTION.title}</h2>
        {COUNTERSIGN_REFLECTION.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-[760px] flex-col gap-2.5">
        <p className="font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#5f5a55]">
          {COUNTERSIGN_REFLECTION.stillBothersLabel}
        </p>
        <p className="font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.25] tracking-[-0.36px] text-[#1a1714] sm:text-[30px] sm:tracking-[-0.45px]">
          {COUNTERSIGN_REFLECTION.stillBothers}
        </p>
      </div>
    </CaseSection>
  );
}
