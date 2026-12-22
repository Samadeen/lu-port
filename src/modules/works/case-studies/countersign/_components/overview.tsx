import Image from "next/image";
import {
  COUNTERSIGN_ASSETS,
  COUNTERSIGN_OVERVIEW,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignOverview() {
  return (
    <CaseSection className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_OVERVIEW.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_OVERVIEW.title}</h2>
        {COUNTERSIGN_OVERVIEW.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="relative mt-2 aspect-[1200/896] w-full max-w-[1200px] overflow-hidden rounded-[20px]">
        <Image
          src={COUNTERSIGN_ASSETS.overviewMockup}
          alt="Countersign Agents screen in a browser mockup, showing refund, support and account agents"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>
    </CaseSection>
  );
}
