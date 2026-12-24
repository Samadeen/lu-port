import { GRAZA_IDEA } from "../constants";
import { GrazaSection, grazaKickerClassName } from "./section-shell";

export default function GrazaIdea() {
  return (
    <GrazaSection className="pt-16 lg:pt-24">
      <div className="flex flex-col gap-8">
        <p className={grazaKickerClassName}>{GRAZA_IDEA.kicker}</p>
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-20">
          <h2 className="flex-1 font-[family-name:var(--font-schibsted)] text-[32px] font-extrabold leading-none tracking-[-0.64px] text-[#1a1714] lg:text-[44px] lg:tracking-[-0.88px]">
            {GRAZA_IDEA.title}
          </h2>
          <p className="flex-1 text-[18px] font-normal leading-[1.55] text-[#5e5954]">
            {GRAZA_IDEA.body}
          </p>
        </div>
        <div className="h-px w-full bg-[#d9d4cc]" />
        <div className="flex flex-col">
          <div className="grid grid-cols-1 gap-8 py-6 lg:grid-cols-2 lg:gap-20">
            {GRAZA_IDEA.items.slice(0, 2).map((item) => (
              <IdeaItem key={item.n} item={item} />
            ))}
          </div>
          <div className="h-px w-full bg-[#d9d4cc]" />
          <div className="grid grid-cols-1 gap-8 py-6 lg:grid-cols-2 lg:gap-20">
            {GRAZA_IDEA.items.slice(2).map((item) => (
              <IdeaItem key={item.n} item={item} />
            ))}
          </div>
        </div>
      </div>
    </GrazaSection>
  );
}

function IdeaItem({
  item,
}: {
  item: (typeof GRAZA_IDEA.items)[number];
}) {
  return (
    <div className="flex gap-6">
      <p className="w-7 shrink-0 font-[family-name:var(--font-gelasio)] text-[13px] font-medium leading-[1.5] text-[#e5474d]">
        {item.n}
      </p>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <p className="text-[18px] font-bold leading-[1.4] text-[#1a1714]">
          {item.title}
        </p>
        <p className="text-[16px] font-normal leading-[1.55] text-[#5e5954]">
          {item.body}
        </p>
      </div>
    </div>
  );
}
