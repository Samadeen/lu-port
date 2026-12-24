import { NMA_EMAIL_RULE } from "../constants";
import { NmaEmailSection, nmaEmailKickerClassName } from "./section-shell";

function RuleItem({
  item,
}: {
  item: (typeof NMA_EMAIL_RULE.items)[number];
}) {
  return (
    <article className="flex gap-8">
      <p className={`pt-1 ${nmaEmailKickerClassName}`}>{item.n}</p>
      <div className="min-w-0 flex-1">
        <h3 className="text-[17px] font-bold leading-[1.55] text-[#1a1714]">
          {item.title}
        </h3>
        <p className="mt-1.5 text-[17px] font-normal leading-[1.55] text-[#5f5a55]">
          {item.body}
        </p>
      </div>
    </article>
  );
}

export default function NmaEmailTheRule() {
  return (
    <NmaEmailSection className="pt-16 lg:pt-[72px]">
      <p className={nmaEmailKickerClassName}>{NMA_EMAIL_RULE.kicker}</p>
      <div className="mt-3.5 flex flex-col gap-8 lg:flex-row lg:gap-20">
        <h2 className="max-w-[560px] font-[family-name:var(--font-schibsted)] text-[32px] font-bold leading-[1.05] tracking-[-0.64px] text-[#1a1714] sm:text-[40px] sm:tracking-[-0.8px] lg:text-[48px] lg:tracking-[-0.96px]">
          {NMA_EMAIL_RULE.title}
        </h2>
        <div className="flex max-w-[640px] flex-col gap-6">
          {NMA_EMAIL_RULE.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-0 lg:mt-20 lg:grid-cols-2">
        {NMA_EMAIL_RULE.items.map((item, index) => (
          <div
            key={item.n}
            className={`border-t border-[#d9d4cc] py-5 ${
              index >= 2 ? "lg:mt-7" : ""
            }`}
          >
            <RuleItem item={item} />
          </div>
        ))}
      </div>
    </NmaEmailSection>
  );
}
