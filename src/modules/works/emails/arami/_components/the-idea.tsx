import { ARAMI_IDEA } from "../constants";
import {
  AramiSection,
  aramiKickerClassName,
  aramiTitleClassName,
} from "./section-shell";

export default function AramiTheIdea() {
  return (
    <AramiSection className="pt-16 lg:pt-[128px]">
      <p className={aramiKickerClassName}>{ARAMI_IDEA.kicker}</p>
      <div className="mt-3.5 flex flex-col gap-8 lg:flex-row lg:gap-20">
        <h2 className={`max-w-[560px] ${aramiTitleClassName}`}>
          {ARAMI_IDEA.title}
        </h2>
        <div className="flex max-w-[640px] flex-col gap-6">
          {ARAMI_IDEA.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </AramiSection>
  );
}
