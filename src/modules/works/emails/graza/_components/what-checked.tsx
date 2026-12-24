import { GRAZA_CHECKED } from "../constants";
import { GrazaSection, grazaKickerClassName } from "./section-shell";

export default function GrazaWhatChecked() {
  return (
    <GrazaSection className="pb-16 pt-16 lg:pb-20 lg:pt-[120px]">
      <div className="flex flex-col gap-8">
        <p className={grazaKickerClassName}>{GRAZA_CHECKED.kicker}</p>
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
          <div className="flex flex-1 flex-col gap-3.5">
            <h2 className="text-[20px] font-bold leading-[1.4] text-[#1a1714]">
              {GRAZA_CHECKED.checkedTitle}
            </h2>
            {GRAZA_CHECKED.checked.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[16px] font-normal leading-[1.55] text-[#5e5954]"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-3.5">
            <h2 className="text-[20px] font-bold leading-[1.4] text-[#1a1714]">
              {GRAZA_CHECKED.uncheckedTitle}
            </h2>
            {GRAZA_CHECKED.unchecked.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[16px] font-normal leading-[1.55] text-[#5e5954]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <p className="max-w-[900px] text-[14px] font-normal leading-[1.55] text-[#5e5954]">
          {GRAZA_CHECKED.credit}
        </p>
      </div>
    </GrazaSection>
  );
}
