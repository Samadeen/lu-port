import { LEMME_MEASURE } from "../constants";
import { LemmeSection, lemmeKickerClassName, lemmeTitleClassName } from "./section-shell";

export default function LemmeWhatMeasure() {
  return (
    <LemmeSection className="pb-16 pt-16 lg:pb-20 lg:pt-[114px]">
      <p className={lemmeKickerClassName}>{LEMME_MEASURE.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${lemmeTitleClassName}`}>
        {LEMME_MEASURE.title}
      </h2>
      <div className="mt-5">
        {LEMME_MEASURE.rows.map((row) => (
          <div key={row.label}>
            <div className="h-px w-full bg-[#d9d4cc]" />
            <div className="flex flex-col gap-2 py-[23px] lg:flex-row lg:gap-10">
              <p className="w-full shrink-0 text-[17px] font-bold leading-[1.55] text-[#1a1714] lg:w-[300px]">
                {row.label}
              </p>
              <p className="max-w-[860px] text-[17px] font-normal leading-[1.55] text-[#5f5a55]">
                {row.body}
              </p>
            </div>
          </div>
        ))}
        <div className="h-px w-full bg-[#d9d4cc]" />
      </div>
      <p className="mt-10 max-w-[900px] text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
        {LEMME_MEASURE.note}
      </p>
    </LemmeSection>
  );
}
