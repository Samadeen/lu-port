import Image from "next/image";
import {
  COVERLINE_ASSETS,
  COVERLINE_LEARN_MISS,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CoverlineLearnMiss() {
  return (
    <CaseSection wide className="gap-8 pb-24 pt-8 lg:gap-8 lg:pb-28 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COVERLINE_LEARN_MISS.kicker}</p>
        <h2 className={caseTitleClassName}>{COVERLINE_LEARN_MISS.title}</h2>
        {COVERLINE_LEARN_MISS.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col gap-4">
        <div className="relative aspect-[1200/880] w-full overflow-hidden rounded-[20px]">
          <Image
            src={COVERLINE_ASSETS.learnMissMockup}
            alt="Coverline Missed tab showing destroyed batches and where each handoff stalled"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {COVERLINE_LEARN_MISS.caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
