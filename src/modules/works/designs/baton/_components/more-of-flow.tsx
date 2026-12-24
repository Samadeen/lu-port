import { BATON_MORE } from "../constants";
import {
  DesignSection,
  designCaptionClassName,
  designKickerClassName,
  designTitleClassName,
} from "./section-shell";
import { BatonShot } from "./shot";

export default function BatonMoreOfFlow() {
  return (
    <DesignSection className="pt-16 lg:pt-[110px]">
      <p className={designKickerClassName}>{BATON_MORE.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${designTitleClassName}`}>
        {BATON_MORE.title}
      </h2>

      <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
        {BATON_MORE.firstRow.map((shot) => (
          <BatonShot
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            radius={shot.radius}
            sizes="(max-width: 1023px) calc(100vw - 48px), 624px"
            className="w-full"
          />
        ))}
      </div>
      <p className={`mt-3.5 max-w-[1000px] ${designCaptionClassName}`}>
        {BATON_MORE.firstCaption}
      </p>

      <div className="mt-8 flex flex-col items-start gap-6 lg:mt-[33px] xl:flex-row xl:gap-0">
        <BatonShot
          src={BATON_MORE.takeover.src}
          alt={BATON_MORE.takeover.alt}
          width={BATON_MORE.takeover.width}
          height={BATON_MORE.takeover.height}
          radius={BATON_MORE.takeover.radius}
          sizes="(max-width: 1279px) calc(100vw - 48px), 624px"
          className="w-full xl:w-[624px] xl:shrink-0"
        />
        <BatonShot
          src={BATON_MORE.voice.src}
          alt={BATON_MORE.voice.alt}
          width={BATON_MORE.voice.width}
          height={BATON_MORE.voice.height}
          radius={BATON_MORE.voice.radius}
          sizes="205px"
          className="mx-auto w-full max-w-[205px] xl:mx-0 xl:ml-8 xl:w-[205px] xl:max-w-none xl:shrink-0"
        />
        <BatonShot
          src={BATON_MORE.email.src}
          alt={BATON_MORE.email.alt}
          width={BATON_MORE.email.width}
          height={BATON_MORE.email.height}
          radius={BATON_MORE.email.radius}
          sizes="(max-width: 1279px) calc(100vw - 48px), 408px"
          className="w-full xl:ml-6 xl:w-[408px] xl:shrink-0"
        />
      </div>
      <p className={`mt-3.5 max-w-[1000px] ${designCaptionClassName}`}>
        {BATON_MORE.secondCaption}
      </p>
    </DesignSection>
  );
}
