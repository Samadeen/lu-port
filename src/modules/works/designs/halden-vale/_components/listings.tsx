import { HALDEN_LISTINGS } from "../constants";
import { DesignShot } from "./shot";
import {
  DesignSection,
  designBodyClassName,
  designCaptionClassName,
  designKickerClassName,
  designTitleClassName,
} from "./section-shell";

export default function HaldenListings() {
  return (
    <DesignSection className="pt-16 lg:pt-[120px]">
      <p className={designKickerClassName}>{HALDEN_LISTINGS.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${designTitleClassName}`}>
        {HALDEN_LISTINGS.title}
      </h2>
      <p className={`mt-5 max-w-[760px] ${designBodyClassName}`}>
        {HALDEN_LISTINGS.body}
      </p>

      <div className="mt-12 grid grid-cols-1 items-start gap-8 md:grid-cols-3 md:gap-4">
        {HALDEN_LISTINGS.shots.map((shot) => (
          <div key={shot.src} className="flex min-w-0 flex-col gap-4">
            <DesignShot
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(max-width: 767px) calc(100vw - 48px), 415px"
            />
            <p className={`${designCaptionClassName} md:hidden`}>{shot.caption}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 hidden grid-cols-3 gap-4 md:grid">
        {HALDEN_LISTINGS.shots.map((shot) => (
          <p key={shot.caption} className={designCaptionClassName}>
            {shot.caption}
          </p>
        ))}
      </div>

      <p className={`mt-12 lg:mt-[51px] ${designKickerClassName}`}>
        {HALDEN_LISTINGS.phoneKicker}
      </p>
      <h2 className={`mt-3.5 max-w-[900px] ${designTitleClassName}`}>
        {HALDEN_LISTINGS.phoneTitle}
      </h2>
      <p className={`mt-5 max-w-[760px] ${designBodyClassName}`}>
        {HALDEN_LISTINGS.phoneBody}
      </p>

      <div className="mt-12 grid grid-cols-2 items-start gap-6 lg:grid-cols-4 lg:gap-9">
        {HALDEN_LISTINGS.phoneShots.map((shot) => (
          <DesignShot
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            caption={shot.caption}
            sizes="(max-width: 1023px) calc(50vw - 36px), 293px"
          />
        ))}
      </div>
    </DesignSection>
  );
}
