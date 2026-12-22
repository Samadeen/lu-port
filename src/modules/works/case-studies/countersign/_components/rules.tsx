import Image from "next/image";
import {
  COUNTERSIGN_ASSETS,
  COUNTERSIGN_RULES,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignRules() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_RULES.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_RULES.title}</h2>
        {COUNTERSIGN_RULES.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="relative aspect-[1200/520] w-full max-w-[1200px] overflow-hidden rounded-[20px]">
        <Image
          src={COUNTERSIGN_ASSETS.rulesSliderMockup}
          alt="Close-up of Countersign refund approval bands slider, showing agent, reviewer and finance ranges"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>

      <div className="relative aspect-[1200/924] w-full max-w-[1200px] overflow-hidden rounded-[20px]">
        <Image
          src={COUNTERSIGN_ASSETS.rulesMockup}
          alt="Countersign Rules screen in a browser mockup, with action table and who can sign off cards"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>
    </CaseSection>
  );
}
