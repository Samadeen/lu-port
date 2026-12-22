import { HALDEN_DECISIONS } from "../constants";
import { DesignSection, designKickerClassName } from "./section-shell";

export default function HaldenThreeDecisions() {
  return (
    <DesignSection className="pb-16 pt-16 lg:pb-20 lg:pt-20">
      <p className={designKickerClassName}>{HALDEN_DECISIONS.kicker}</p>
      <div className="mt-6 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-3">
        {HALDEN_DECISIONS.items.map((item) => (
          <article
            key={item.number}
            className="flex flex-col rounded-[16px] bg-white px-7 pb-8 pt-7"
          >
            <p className={designKickerClassName}>{item.number}</p>
            <h3 className="mt-4 font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]">
              {item.title}
            </h3>
            <p className="mt-3 text-[17px] font-normal leading-[1.55] text-[#5f5a55]">
              {item.body}
            </p>
          </article>
        ))}
      </div>
    </DesignSection>
  );
}
