import { GRAZA_JOBS } from "../constants";
import { GrazaSection, grazaKickerClassName } from "./section-shell";

export default function GrazaSixJobs() {
  return (
    <GrazaSection className="pt-16 lg:pt-[120px]">
      <div className="flex flex-col gap-8">
        <p className={grazaKickerClassName}>{GRAZA_JOBS.kicker}</p>
        <p className="max-w-[720px] text-[18px] font-normal leading-[1.55] text-[#5e5954]">
          {GRAZA_JOBS.lead}
        </p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GRAZA_JOBS.cards.map((card) => (
            <article
              key={card.n}
              className="flex flex-col gap-3 rounded-[16px] border border-[#e0d9cf] bg-white p-7"
            >
              <p className="font-[family-name:var(--font-gelasio)] text-[13px] font-medium leading-[1.5] text-[#e5474d]">
                {card.n}
              </p>
              <h3 className="font-[family-name:var(--font-schibsted)] text-[26px] font-extrabold leading-[1.05] tracking-[-0.26px] text-[#1a1714]">
                {card.title}
              </h3>
              <p className="text-[14px] font-semibold leading-[1.5] text-[#1a1714]">
                {card.sent}
              </p>
              <p className="text-[15px] font-normal leading-[1.55] text-[#5e5954]">
                {card.body}
              </p>
              <p className="text-[14px] font-normal leading-[1.5] text-[#5e5954]">
                {card.offer}
              </p>
            </article>
          ))}
        </div>
        <p className="max-w-[900px] text-[15px] font-normal leading-[1.55] text-[#5e5954]">
          {GRAZA_JOBS.note}
        </p>
      </div>
    </GrazaSection>
  );
}
