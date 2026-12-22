import { COUNTERSIGN_WHO } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignWhoItsFor() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_WHO.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_WHO.title}</h2>
        <p className={caseBodyClassName}>{COUNTERSIGN_WHO.lede}</p>
      </div>

      <div className="grid w-full max-w-[1200px] grid-cols-1 gap-5 md:grid-cols-3">
        {COUNTERSIGN_WHO.roles.map((role) => (
          <article
            key={role.title}
            className="flex flex-col gap-3 rounded-[20px] p-7"
            style={{ backgroundColor: role.background }}
          >
            <h3 className="font-[family-name:var(--font-schibsted)] text-[20px] font-bold leading-[1.25] tracking-[-0.2px] text-[#1a1714] sm:text-[22px] sm:tracking-[-0.22px]">
              {role.title}
            </h3>
            <p className="text-[17px] font-normal leading-[1.6] text-[#1a1714]">
              {role.body}
            </p>
          </article>
        ))}
      </div>

      <article className="flex w-full max-w-[1200px] flex-col gap-2.5 rounded-[20px] bg-[#1a1714] px-7 py-6 text-white">
        <p className="font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px]">
          {COUNTERSIGN_WHO.briefLabel}
        </p>
        <p className="font-[family-name:var(--font-schibsted)] text-[20px] font-bold leading-[1.25] tracking-[-0.2px] sm:text-[22px] sm:tracking-[-0.22px]">
          {COUNTERSIGN_WHO.brief}
        </p>
      </article>
    </CaseSection>
  );
}
