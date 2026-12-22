import Image from "next/image";
import { REDUE_ASSETS, REDUE_VISUAL_ITERATION } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function RedueVisualIteration() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{REDUE_VISUAL_ITERATION.kicker}</p>
        <h2 className={caseTitleClassName}>{REDUE_VISUAL_ITERATION.title}</h2>
        {REDUE_VISUAL_ITERATION.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col gap-4">
        <div className="relative aspect-[1200/856] w-full overflow-hidden rounded-[20px]">
          <Image
            src={REDUE_ASSETS.visualIterationMockup}
            alt="Earlier chat welcome screen beside selected notification-sequence welcome"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {REDUE_VISUAL_ITERATION.caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
