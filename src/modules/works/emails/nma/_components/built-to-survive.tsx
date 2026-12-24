import { NMA_EMAIL_SURVIVE } from "../constants";
import { NmaEmailShot } from "./email-shot";
import {
  NmaEmailSection,
  nmaEmailKickerClassName,
  nmaEmailTitleClassName,
} from "./section-shell";

export default function NmaEmailBuiltToSurvive() {
  return (
    <NmaEmailSection className="pt-16 lg:pt-[128px]">
      <p className={nmaEmailKickerClassName}>{NMA_EMAIL_SURVIVE.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${nmaEmailTitleClassName}`}>
        {NMA_EMAIL_SURVIVE.title}
      </h2>
      <p className="mt-4 max-w-[900px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
        {NMA_EMAIL_SURVIVE.lede}
      </p>
      <div className="mt-10 grid grid-cols-1 justify-items-center gap-10 md:grid-cols-2 xl:grid-cols-3 xl:justify-items-start">
        {NMA_EMAIL_SURVIVE.shots.map((shot) => (
          <figure key={shot.caption} className="flex w-full max-w-[400px] flex-col">
            <NmaEmailShot
              src={shot.asset.src}
              alt={shot.alt}
              width={shot.asset.width}
              height={shot.asset.height}
            />
            <figcaption className="mt-3.5 text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </NmaEmailSection>
  );
}
