import Image from "next/image";
import {
  COUNTERSIGN_ASSETS,
  COUNTERSIGN_ON_THE_GO,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignOnTheGo() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_ON_THE_GO.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_ON_THE_GO.title}</h2>
        {COUNTERSIGN_ON_THE_GO.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col items-center gap-4">
        <div className="relative aspect-[1200/720] w-full overflow-hidden rounded-[20px]">
          <Image
            src={COUNTERSIGN_ASSETS.onTheGoHandheldMockup}
            alt="Hand holding a phone showing Countersign mobile sign-off for a high-risk refund"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="w-full max-w-[760px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {COUNTERSIGN_ON_THE_GO.caption}
        </figcaption>
      </figure>

      <div className="relative aspect-[1200/820] w-full max-w-[1200px] overflow-hidden rounded-[20px]">
        <Image
          src={COUNTERSIGN_ASSETS.onTheGoFlowMockup}
          alt="Three phone screens showing Countersign push notification, sign-off decision and Countersigned confirmation"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>
    </CaseSection>
  );
}
