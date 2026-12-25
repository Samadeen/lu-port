import Image from 'next/image';
import { REDUE_ASSETS, REDUE_PLAN_APPROVE } from '../constants';
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from './section-shell';

export default function ReduePlanApprove() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{REDUE_PLAN_APPROVE.kicker}</p>
        <h2 className={caseTitleClassName}>{REDUE_PLAN_APPROVE.title}</h2>
        {REDUE_PLAN_APPROVE.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col items-center gap-4">
        <div className="relative aspect-[1300/720] w-full overflow-hidden rounded-[20px]">
          <Image
            src={REDUE_ASSETS.planHandheld}
            alt="Hand holding a phone showing Re:Due editable reminder for Tolu"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="w-full max-w-[760px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {REDUE_PLAN_APPROVE.handheldCaption}
        </figcaption>
      </figure>

      <figure className="flex w-full max-w-[1200px] flex-col gap-4">
        <div className="relative aspect-[1200/856] w-full overflow-hidden rounded-[20px]">
          <Image
            src={REDUE_ASSETS.planFlow}
            alt="Re:Due reminder plan beside the approve-and-send message screen"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {REDUE_PLAN_APPROVE.caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
