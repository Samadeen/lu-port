import { DOGEAR_DECISIONS } from "../constants";
import { DesignSection, designKickerClassName } from "./section-shell";
import { DogearShot } from "./shot";

export default function DogearDecisions() {
  return (
    <DesignSection className="pt-16 lg:pt-[120px]">
      <p className={designKickerClassName}>{DOGEAR_DECISIONS.kicker}</p>

      <div className="mt-8 flex flex-col">
        {DOGEAR_DECISIONS.rows.map((row, index) => (
          <article
            key={row.number}
            className={`grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-0 ${
              index === 0 ? "" : "pt-16 lg:pt-[120px]"
            }`}
          >
            <div className="max-w-[520px]">
              <p className={designKickerClassName}>{row.number}</p>
              <h2 className="mt-3 font-[family-name:var(--font-schibsted)] text-[28px] font-bold leading-[1.1] tracking-[-0.56px] text-[#1a1714] lg:text-[36px] lg:tracking-[-0.72px]">
                {row.title}
              </h2>
              <p className="mt-4 text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
                {row.body}
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:pl-[min(146px,calc(100%-614px))]">
              {row.shots.map((shot) => (
                <DogearShot
                  key={`${row.number}-${shot.src}`}
                  src={shot.src}
                  alt={shot.alt}
                  width={295}
                  height={641}
                  radius={28}
                  sizes="295px"
                  className="w-full max-w-[295px]"
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </DesignSection>
  );
}
