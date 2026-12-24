import { DOGEAR_BIGGER } from "../constants";
import {
  DesignSection,
  designCaptionClassName,
  designKickerClassName,
  designTitleClassName,
} from "./section-shell";
import { DogearShot } from "./shot";

export default function DogearBiggerScreens() {
  return (
    <DesignSection className="pt-16 lg:pt-[120px]">
      <p className={designKickerClassName}>{DOGEAR_BIGGER.kicker}</p>
      <h2 className={`mt-3.5 max-w-[960px] ${designTitleClassName}`}>
        {DOGEAR_BIGGER.title}
      </h2>

      <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
        {DOGEAR_BIGGER.duo.map((shot) => (
          <DogearShot
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={624}
            height={439}
            radius={20}
            sizes="(max-width: 1023px) calc(100vw - 48px), 624px"
            className="w-full"
          />
        ))}
      </div>
      <p className={`mt-3.5 max-w-[1000px] ${designCaptionClassName}`}>
        {DOGEAR_BIGGER.duoCaption}
      </p>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:mt-[33px] lg:grid-cols-2 lg:gap-8">
        {DOGEAR_BIGGER.ipad.map((shot) => (
          <DogearShot
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={624}
            height={436}
            radius={20}
            sizes="(max-width: 1023px) calc(100vw - 48px), 624px"
            className="w-full"
          />
        ))}
      </div>
      <p className={`mt-3.5 max-w-[1000px] ${designCaptionClassName}`}>
        {DOGEAR_BIGGER.ipadCaption}
      </p>
    </DesignSection>
  );
}
