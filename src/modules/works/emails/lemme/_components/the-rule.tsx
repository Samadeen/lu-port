import { LEMME_RULE } from "../constants";
import { LemmeSection, lemmeKickerClassName, lemmeTitleClassName } from "./section-shell";

export default function LemmeTheRule() {
  return (
    <LemmeSection className="pt-16 lg:pt-[72px]">
      <p className={lemmeKickerClassName}>{LEMME_RULE.kicker}</p>
      <div className="mt-3.5 flex flex-col gap-8 lg:flex-row lg:gap-20">
        <h2 className={`max-w-[560px] ${lemmeTitleClassName}`}>
          {LEMME_RULE.title}
        </h2>
        <div className="flex max-w-[640px] flex-col gap-6">
          {LEMME_RULE.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </LemmeSection>
  );
}
