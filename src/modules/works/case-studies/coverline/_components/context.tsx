import { COVERLINE_CONTEXT } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CoverlineContext() {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COVERLINE_CONTEXT.kicker}</p>
        <h2 className={caseTitleClassName}>{COVERLINE_CONTEXT.title}</h2>
        {COVERLINE_CONTEXT.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>
    </CaseSection>
  );
}
