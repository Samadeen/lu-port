import { COVERLINE_PROBLEM } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CoverlineTheProblem() {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COVERLINE_PROBLEM.kicker}</p>
        <h2 className={caseTitleClassName}>{COVERLINE_PROBLEM.title}</h2>
        {COVERLINE_PROBLEM.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>
    </CaseSection>
  );
}
