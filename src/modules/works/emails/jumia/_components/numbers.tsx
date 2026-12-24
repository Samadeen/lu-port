import { JUMIA_NUMBERS } from "../constants";
import { JumiaSection, jumiaKickerClassName } from "./section-shell";

export default function JumiaNumbers() {
  return (
    <JumiaSection className="pt-16 lg:pt-[120px]">
      <p className={jumiaKickerClassName}>{JUMIA_NUMBERS.kicker}</p>
      <div className="mt-6">
        {JUMIA_NUMBERS.rows.map((row) => (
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
    </JumiaSection>
  );
}
