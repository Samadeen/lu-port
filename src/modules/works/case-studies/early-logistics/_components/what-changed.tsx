import Image from "next/image";
import { EARLY_LOGISTICS_CHANGED } from "../constants";
import { CaseSection, caseKickerClassName } from "./section-shell";

export default function EarlyLogisticsWhatChanged() {
  return (
    <CaseSection className="pt-16 lg:pt-[120px]">
      <p className={caseKickerClassName}>{EARLY_LOGISTICS_CHANGED.kicker}</p>

      <div className="mt-8 flex flex-col">
        {EARLY_LOGISTICS_CHANGED.rows.map((row, index) => (
          <article
            key={row.number}
            className={`grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-0 ${
              index === 0 ? "lg:pt-8" : "pt-16 lg:pt-[120px]"
            }`}
          >
            <div className="max-w-[520px]">
              <p className={caseKickerClassName}>{row.number}</p>
              <h2 className="mt-3 font-[family-name:var(--font-schibsted)] text-[28px] font-bold leading-[1.1] tracking-[-0.56px] text-[#1a1714] lg:text-[36px] lg:tracking-[-0.72px]">
                {row.title}
              </h2>
              <p className="mt-4 text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
                {row.body}
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:pl-[min(146px,calc(100%-614px))]">
              {row.phones.map((phone) => (
                <div
                  key={phone.src}
                  className="relative aspect-[295/639] w-full max-w-[295px] overflow-hidden"
                >
                  <Image
                    src={phone.src}
                    alt={phone.alt}
                    fill
                    sizes="295px"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </CaseSection>
  );
}
