import { NMA_EMAIL_BOOKING } from "../constants";
import { NmaEmailSection, nmaEmailKickerClassName } from "./section-shell";

export default function NmaEmailOneBooking() {
  return (
    <NmaEmailSection className="pt-16 lg:pt-[128px]">
      <p className={nmaEmailKickerClassName}>{NMA_EMAIL_BOOKING.kicker}</p>
      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {NMA_EMAIL_BOOKING.stages.map((stage) => (
          <article
            key={stage.n}
            className="flex h-full flex-col rounded-[14px] bg-white px-4 pb-[18px] pt-4"
          >
            <p className={nmaEmailKickerClassName}>{stage.n}</p>
            <h3 className="mt-2 text-[17px] font-bold leading-[1.55] text-[#1a1714]">
              {stage.title}
            </h3>
            <p className="mt-1.5 text-[15px] font-normal leading-[1.5] text-[#1a1714]">
              {stage.email}
            </p>
            <p className="mt-2 text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
              {stage.body}
            </p>
          </article>
        ))}
      </div>
    </NmaEmailSection>
  );
}
