import { LEMME_FLOW } from "../constants";
import { LemmeSection, lemmeKickerClassName } from "./section-shell";

export default function LemmeTheFlow() {
  return (
    <LemmeSection className="pt-16 lg:pt-20">
      <p className={lemmeKickerClassName}>{LEMME_FLOW.kicker}</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        {LEMME_FLOW.steps.map((step) => (
          <article
            key={step.n}
            className={`flex min-h-[148px] flex-col overflow-clip rounded-[14px] px-4 pb-[5px] pt-4 ${
              step.dark ? "bg-[#1a1714]" : "bg-white"
            }`}
          >
            <p
              className={`font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] ${
                step.dark ? "text-white" : "text-[#e5484d]"
              }`}
            >
              {step.n}
            </p>
            <h3
              className={`mt-2.5 text-[17px] font-bold leading-[1.55] ${
                step.dark ? "text-white" : "text-[#1a1714]"
              }`}
            >
              {step.title}
            </h3>
            <p
              className={`mt-auto pt-6 text-[15px] font-normal leading-[1.5] ${
                step.dark ? "text-[#d9d4cc]" : "text-[#5f5a55]"
              }`}
            >
              {step.body}
            </p>
          </article>
        ))}
      </div>
      <p className="mt-4 max-w-[600px] text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
        {LEMME_FLOW.caption}
      </p>
    </LemmeSection>
  );
}
