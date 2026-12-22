import { HALDEN_TEST_NEXT } from "../constants";
import { DesignSection, designKickerClassName, designTitleClassName } from "./section-shell";

export default function HaldenTestNext() {
  return (
    <DesignSection className="pb-16 pt-16 lg:pb-20 lg:pt-[140px]">
      <p className={designKickerClassName}>{HALDEN_TEST_NEXT.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${designTitleClassName}`}>
        {HALDEN_TEST_NEXT.title}
      </h2>
      <div className="mt-5 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-3">
        {HALDEN_TEST_NEXT.items.map((item) => (
          <article
            key={item.title}
            className="flex flex-col gap-3 rounded-[16px] border border-[#d9d4cc] px-[27px] pb-8 pt-[27px] lg:min-h-[234px] lg:pb-[27px]"
          >
            <h3 className="font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]">
              {item.title}
            </h3>
            <p className="text-[17px] font-normal leading-[1.55] text-[#5f5a55]">
              {item.body}
            </p>
          </article>
        ))}
      </div>
    </DesignSection>
  );
}
