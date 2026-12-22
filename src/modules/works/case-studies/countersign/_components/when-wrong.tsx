import Image from "next/image";
import {
  COUNTERSIGN_ASSETS,
  COUNTERSIGN_WHEN_WRONG,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignWhenWrong() {
  return (
    <CaseSection wide className="gap-8 pb-20 pt-8 lg:gap-8 lg:pb-24 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_WHEN_WRONG.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_WHEN_WRONG.title}</h2>
        {COUNTERSIGN_WHEN_WRONG.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="relative aspect-[1200/924] w-full max-w-[1200px] overflow-hidden rounded-[20px]">
        <Image
          src={COUNTERSIGN_ASSETS.whenWrongMockup}
          alt="Countersign incident screen in a browser mockup, with timeline, recovery checklist and suggested rule"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>
    </CaseSection>
  );
}
