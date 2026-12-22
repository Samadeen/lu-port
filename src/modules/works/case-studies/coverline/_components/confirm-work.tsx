import Image from "next/image";
import {
  COVERLINE_ASSETS,
  COVERLINE_CONFIRM,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CoverlineConfirmWork() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COVERLINE_CONFIRM.kicker}</p>
        <h2 className={caseTitleClassName}>{COVERLINE_CONFIRM.title}</h2>
        {COVERLINE_CONFIRM.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col gap-4">
        <div className="relative aspect-[1200/720] w-full overflow-hidden rounded-[20px]">
          <Image
            src={COVERLINE_ASSETS.confirmWorkMockup}
            alt="Coverline confirm-work screens on desktop and phone, showing a short count and reason"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {COVERLINE_CONFIRM.caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
