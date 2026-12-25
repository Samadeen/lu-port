import Image from 'next/image';
import { COVERLINE_ASSETS, COVERLINE_DAMAGE } from '../constants';
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from './section-shell';

export default function CoverlineDamage() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{COVERLINE_DAMAGE.kicker}</p>
        <h2 className={caseTitleClassName}>{COVERLINE_DAMAGE.title}</h2>
        {COVERLINE_DAMAGE.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col gap-4">
        <div className="relative aspect-[1300/880] w-full overflow-hidden rounded-[20px]">
          <Image
            src={COVERLINE_ASSETS.damageMockup}
            alt="Coverline damage report drawer with compromised product and only Destroy available"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {COVERLINE_DAMAGE.caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
