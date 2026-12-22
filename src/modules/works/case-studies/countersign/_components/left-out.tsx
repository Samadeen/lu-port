import { COUNTERSIGN_LEFT_OUT } from "../constants";
import {
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignLeftOut() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_LEFT_OUT.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_LEFT_OUT.title}</h2>
      </div>

      <div className="grid w-full max-w-[1200px] grid-cols-1 gap-5 md:grid-cols-2">
        {COUNTERSIGN_LEFT_OUT.cards.map((card) => (
          <article
            key={card}
            className="flex min-h-[170px] flex-col gap-3 rounded-[20px] border border-solid border-[#e4ded5] bg-white p-7"
          >
            <p className="font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#c2363c]">
              Not included
            </p>
            <p className="font-[family-name:var(--font-schibsted)] text-[20px] font-bold leading-[1.25] tracking-[-0.2px] text-[#1a1714] sm:text-[22px] sm:tracking-[-0.22px]">
              {card}
            </p>
          </article>
        ))}
      </div>
    </CaseSection>
  );
}
