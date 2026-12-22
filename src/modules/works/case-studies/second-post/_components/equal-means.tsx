import Image from "next/image";
import { SECOND_POST_ASSETS, SECOND_POST_EQUAL } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function SecondPostEqualMeans() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{SECOND_POST_EQUAL.kicker}</p>
        <h2 className={caseTitleClassName}>{SECOND_POST_EQUAL.title}</h2>
        {SECOND_POST_EQUAL.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col gap-4">
        <div className="relative aspect-[1200/807] w-full overflow-hidden rounded-[20px]">
          <Image
            src={SECOND_POST_ASSETS.equalMockup}
            alt="Second Post equal exchange, store credit and refund choices on desktop and phone"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="max-w-[1040px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {SECOND_POST_EQUAL.caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
