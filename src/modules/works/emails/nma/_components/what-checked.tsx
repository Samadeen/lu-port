import { NMA_EMAIL_CHECKED } from "../constants";
import { NmaEmailSection, nmaEmailKickerClassName } from "./section-shell";

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex list-none flex-col gap-3 p-0">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-2 text-[17px] font-normal leading-[1.55] text-[#5f5a55]"
        >
          <span aria-hidden="true">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function NmaEmailWhatChecked() {
  return (
    <NmaEmailSection className="pb-16 pt-16 lg:pb-20 lg:pt-[97px]">
      <p className={nmaEmailKickerClassName}>{NMA_EMAIL_CHECKED.kicker}</p>
      <div className="mt-7 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
        <article className="flex flex-col gap-3 rounded-[16px] bg-white p-7">
          <h2 className="font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]">
            {NMA_EMAIL_CHECKED.checkedTitle}
          </h2>
          <CheckList items={NMA_EMAIL_CHECKED.checked} />
        </article>
        <article className="flex flex-col gap-3 rounded-[16px] border border-[#d9d4cc] p-7">
          <h2 className="font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]">
            {NMA_EMAIL_CHECKED.uncheckedTitle}
          </h2>
          <CheckList items={NMA_EMAIL_CHECKED.unchecked} />
        </article>
      </div>
      <p className="mt-10 max-w-[900px] text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
        {NMA_EMAIL_CHECKED.note}
      </p>
    </NmaEmailSection>
  );
}
