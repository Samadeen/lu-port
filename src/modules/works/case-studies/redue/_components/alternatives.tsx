import { REDUE_ALTERNATIVES } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function RedueAlternatives() {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{REDUE_ALTERNATIVES.kicker}</p>
        <h2 className={caseTitleClassName}>{REDUE_ALTERNATIVES.title}</h2>
        {REDUE_ALTERNATIVES.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-[760px] flex-col gap-2 text-[13px] font-medium leading-[1.4]">
        {REDUE_ALTERNATIVES.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c2363c] underline decoration-solid [text-underline-position:from-font] transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c2363c]"
          >
            {link.label}
          </a>
        ))}
        <p className="text-[#5f5a55]">{REDUE_ALTERNATIVES.note}</p>
      </div>
    </CaseSection>
  );
}
