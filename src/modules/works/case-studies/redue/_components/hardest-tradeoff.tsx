import { REDUE_HARDEST_TRADEOFF } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function RedueHardestTradeoff() {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{REDUE_HARDEST_TRADEOFF.kicker}</p>
        <h2 className={caseTitleClassName}>{REDUE_HARDEST_TRADEOFF.title}</h2>
        {REDUE_HARDEST_TRADEOFF.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>
    </CaseSection>
  );
}
