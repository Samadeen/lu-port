import { JUMIA_FOUND } from "../constants";
import {
  JumiaSection,
  jumiaKickerClassName,
  jumiaTitleClassName,
} from "./section-shell";

function FoundItem({
  item,
}: {
  item: (typeof JUMIA_FOUND.items)[number];
}) {
  return (
    <article className="flex gap-8">
      <p className={`pt-1 ${jumiaKickerClassName}`}>{item.n}</p>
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

export default function JumiaWhatFound() {
  return (
    <JumiaSection className="pt-16 lg:pt-[72px]">
      <p className={jumiaKickerClassName}>{JUMIA_FOUND.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${jumiaTitleClassName}`}>
        {JUMIA_FOUND.title}
      </h2>
      <p className="mt-5 max-w-[760px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
        {JUMIA_FOUND.lede}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-x-8 lg:grid-cols-2">
        {JUMIA_FOUND.items.map((item) => (
          <div key={item.n} className="border-t border-[#d9d4cc] py-5">
            <FoundItem item={item} />
          </div>
        ))}
      </div>
    </JumiaSection>
  );
}
