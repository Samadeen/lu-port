import Image from "next/image";
import Link from "next/link";
import { SECOND_POST_ASSETS, SECOND_POST_EMAILS } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function SecondPostEmails() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{SECOND_POST_EMAILS.kicker}</p>
        <h2 className={caseTitleClassName}>{SECOND_POST_EMAILS.title}</h2>
        {SECOND_POST_EMAILS.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col items-center gap-4">
        <div className="relative aspect-[1200/629] w-full overflow-hidden rounded-[20px]">
          <Image
            src={SECOND_POST_ASSETS.emailsMockup}
            alt="Second Post return-started email and drop-off receipt email side by side"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="w-full max-w-[1040px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {SECOND_POST_EMAILS.caption}
        </figcaption>
        <Link
          href={SECOND_POST_EMAILS.moreHref}
          className="text-[18px] font-bold leading-none text-[#1a1714] transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c2363c]"
        >
          {SECOND_POST_EMAILS.more}
          <span aria-hidden="true"> →</span>
        </Link>
      </figure>
    </CaseSection>
  );
}
