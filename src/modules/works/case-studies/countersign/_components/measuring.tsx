import Image from "next/image";
import {
  COUNTERSIGN_ASSETS,
  COUNTERSIGN_MEASURING,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignMeasuring() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_MEASURING.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_MEASURING.title}</h2>
        {COUNTERSIGN_MEASURING.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="relative aspect-[1200/924] w-full max-w-[1200px] overflow-hidden rounded-[20px]">
        <Image
          src={COUNTERSIGN_ASSETS.measuringMockup}
          alt="Countersign Overview dashboard in a browser mockup, with sample metrics for autonomy, sign-off time and overturn rate"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>
    </CaseSection>
  );
}
