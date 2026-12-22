import Image from "next/image";
import {
  COUNTERSIGN_ASSETS,
  COUNTERSIGN_QUEUE,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignTheQueue() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_QUEUE.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_QUEUE.title}</h2>
        {COUNTERSIGN_QUEUE.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="relative aspect-[1200/924] w-full max-w-[1200px] overflow-hidden rounded-[20px]">
        <Image
          src={COUNTERSIGN_ASSETS.queueMockup}
          alt="Countersign queue in a browser mockup, showing pending refund and account requests sorted by risk and waiting time"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>
    </CaseSection>
  );
}
