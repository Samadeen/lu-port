import { COVERLINE_VALIDATION } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CoverlineValidation() {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COVERLINE_VALIDATION.kicker}</p>
        <h2 className={caseTitleClassName}>{COVERLINE_VALIDATION.title}</h2>
        {COVERLINE_VALIDATION.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>
    </CaseSection>
  );
}
