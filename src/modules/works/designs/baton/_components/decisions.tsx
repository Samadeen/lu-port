import { BATON_DECISIONS } from "../constants";
import { DesignSection, designKickerClassName } from "./section-shell";
import { BatonShot } from "./shot";

export default function BatonDecisions() {
  return (
    <DesignSection className="pt-16 lg:pt-[120px]">
      <p className={designKickerClassName}>{BATON_DECISIONS.kicker}</p>

      <div className="mt-8 flex flex-col">
        {BATON_DECISIONS.rows.map((row, index) => (
          <article
            key={row.number}
            className={`grid grid-cols-1 items-start gap-8 xl:grid-cols-[minmax(0,400px)_minmax(0,840px)] xl:gap-10 ${
              index === 0 ? "" : "pt-16 lg:pt-[110px]"
            }`}
          >
            <div className="max-w-[400px]">
              <p className={designKickerClassName}>{row.number}</p>
              <h2 className="mt-3 font-[family-name:var(--font-schibsted)] text-[28px] font-bold leading-[1.1] tracking-[-0.56px] text-[#1a1714] lg:text-[36px] lg:tracking-[-0.72px]">
                {row.title}
              </h2>
              <p className="mt-4 text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
                {row.body}
              </p>
            </div>

            <BatonShot
              src={row.shot.src}
              alt={row.shot.alt}
              width={840}
              height={598}
              radius={16}
              sizes="(max-width: 1279px) calc(100vw - 48px), 840px"
              className="w-full"
            />
          </article>
        ))}
      </div>
    </DesignSection>
  );
}
