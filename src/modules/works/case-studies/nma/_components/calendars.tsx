import Image from "next/image";
import { NMA_ASSETS, NMA_CALENDARS } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function NmaCalendars() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{NMA_CALENDARS.kicker}</p>
        <h2 className={caseTitleClassName}>{NMA_CALENDARS.title}</h2>
        {NMA_CALENDARS.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col gap-4">
        <div className="relative aspect-[1200/806] w-full overflow-hidden rounded-[20px]">
          <Image
            src={NMA_ASSETS.calendarsMockup}
            alt="Nma Lagos booking calendar on desktop beside a phone city picker"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="max-w-[1040px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {NMA_CALENDARS.caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
