import Image from "next/image";
import {
  COUNTERSIGN_ASSETS,
  COUNTERSIGN_SIGNING_OFF,
} from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function CountersignSigningOff() {
  return (
    <CaseSection wide className="gap-8 pb-20 pt-8 lg:gap-8 lg:pb-24 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COUNTERSIGN_SIGNING_OFF.kicker}</p>
        <h2 className={caseTitleClassName}>{COUNTERSIGN_SIGNING_OFF.title}</h2>
        {COUNTERSIGN_SIGNING_OFF.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="relative aspect-[1200/840] w-full max-w-[1200px] overflow-hidden rounded-[20px]">
        <Image
          src={COUNTERSIGN_ASSETS.signingOffMockup}
          alt="Countersign refund sign-off panel in a browser mockup, with amount, evidence, policy checks and approve actions"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>

      <div className="grid w-full max-w-[1200px] grid-cols-1 gap-5 md:grid-cols-3">
        {COUNTERSIGN_SIGNING_OFF.notes.map((note) => (
          <article
            key={note.title}
            className="flex flex-col gap-2 rounded-[20px] border border-solid border-[#e4ded5] bg-white p-6"
          >
            <h3 className="text-[17px] font-bold leading-[1.55] text-[#1a1714]">
              {note.title}
            </h3>
            <p className="text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
              {note.body}
            </p>
          </article>
        ))}
      </div>
    </CaseSection>
  );
}
