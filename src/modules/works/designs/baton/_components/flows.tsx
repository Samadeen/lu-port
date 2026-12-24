import { BATON_FLOWS } from "../constants";
import { DesignSection, designKickerClassName } from "./section-shell";

export default function BatonFlows() {
  return (
    <DesignSection className="pt-16 lg:pt-[100px]">
      <p className={designKickerClassName}>{BATON_FLOWS.kicker}</p>
      <ul className="mt-7 grid list-none grid-cols-1 items-stretch gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {BATON_FLOWS.items.map((item) => (
          <li key={item.number} className="min-w-0">
            <article className="flex h-full flex-col rounded-[14px] bg-white px-4 pb-[18px] pt-4 xl:min-h-[159px]">
              <p className={designKickerClassName}>{item.number}</p>
              <h3 className="mt-2 text-[17px] font-bold leading-[1.55] text-[#1a1714]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
                {item.body}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </DesignSection>
  );
}
