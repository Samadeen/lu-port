import { SECOND_POST_SOURCES } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function SecondPostSources() {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{SECOND_POST_SOURCES.kicker}</p>
        <h2 className={caseTitleClassName}>{SECOND_POST_SOURCES.title}</h2>
        <div className="flex w-full flex-col">
          {SECOND_POST_SOURCES.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[17px] font-normal leading-[1.55] text-[#5f5a55] underline decoration-solid [text-underline-position:from-font] transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c2363c]"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className={`mt-4 ${caseBodyClassName}`}>{SECOND_POST_SOURCES.note}</p>
      </div>
    </CaseSection>
  );
}
