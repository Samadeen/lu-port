import Image from "next/image";
import {
  COUNTERSIGN_ASSETS,
  COUNTERSIGN_EDGE_CASES,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignEdgeCases() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_EDGE_CASES.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_EDGE_CASES.title}</h2>
        {COUNTERSIGN_EDGE_CASES.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="flex w-full max-w-[1200px] flex-col gap-4">
        <div className="relative aspect-[1200/520] w-full overflow-hidden rounded-[20px]">
          <Image
            src={COUNTERSIGN_ASSETS.edgeCasesMockup}
            alt="Two Countersign browser mockups: evidence failed with Approve disabled, and an empty all-caught-up queue"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 text-[13px] font-medium leading-[1.4] text-[#5f5a55] md:grid-cols-2 md:gap-[60px]">
          {COUNTERSIGN_EDGE_CASES.captions.map((caption) => (
            <p key={caption}>{caption}</p>
          ))}
        </div>
      </div>
    </CaseSection>
  );
}
