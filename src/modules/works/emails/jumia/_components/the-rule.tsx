import { JUMIA_RULE } from "../constants";
import {
  JumiaSection,
  jumiaKickerClassName,
  jumiaTitleClassName,
} from "./section-shell";

export default function JumiaTheRule() {
  return (
    <JumiaSection className="pt-16 lg:pt-[128px]">
      <p className={jumiaKickerClassName}>{JUMIA_RULE.kicker}</p>
      <div className="mt-3.5 flex flex-col gap-8 lg:flex-row lg:gap-20">
        <h2 className={`max-w-[560px] ${jumiaTitleClassName}`}>
          {JUMIA_RULE.title}
        </h2>
        <div className="flex max-w-[640px] flex-col">
          <div className="flex flex-col gap-6">
            {JUMIA_RULE.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-5 text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
            {JUMIA_RULE.note}
          </p>
        </div>
      </div>
    </JumiaSection>
  );
}
