import { JUMIA_MEASURE } from "../constants";
import {
  JumiaSection,
  jumiaKickerClassName,
  jumiaTitleClassName,
} from "./section-shell";

export default function JumiaWhatMeasure() {
  return (
    <JumiaSection className="pb-16 pt-16 lg:pb-20 lg:pt-[119px]">
      <p className={jumiaKickerClassName}>{JUMIA_MEASURE.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${jumiaTitleClassName}`}>
        {JUMIA_MEASURE.title}
      </h2>
      <div className="mt-10">
        {JUMIA_MEASURE.rows.map((row) => (
          <div key={row.label}>
            <div className="h-px w-full bg-[#d9d4cc]" />
            <div className="flex flex-col gap-2 py-[19px] lg:flex-row lg:gap-5">
              <p className="w-full shrink-0 text-[17px] font-bold leading-[1.55] text-[#1a1714] lg:w-[320px]">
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

      <p className={`mt-10 ${jumiaKickerClassName}`}>
        {JUMIA_MEASURE.assumptionsKicker}
      </p>
      <ul className="mt-5 flex max-w-[1000px] list-none flex-col gap-2.5 p-0">
        {JUMIA_MEASURE.assumptions.map((item) => (
          <li
            key={item}
            className="flex gap-2 text-[17px] font-normal leading-[1.55] text-[#5f5a55]"
          >
            <span aria-hidden="true">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <p className="mt-10 max-w-[900px] text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
        {JUMIA_MEASURE.note}
      </p>
    </JumiaSection>
  );
}
