import { DOGEAR_IDEA } from "../constants";
import {
  DesignSection,
  designBodyClassName,
  designCaptionClassName,
  designKickerClassName,
  designTitleClassName,
} from "./section-shell";

export default function DogearIdea() {
  return (
    <DesignSection className="pt-16 lg:pt-[130px]">
      <p className={designKickerClassName}>{DOGEAR_IDEA.kicker}</p>
      <div className="mt-3.5 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-0">
        <h2 className={`max-w-[560px] ${designTitleClassName}`}>
          {DOGEAR_IDEA.title}
        </h2>
        <div className="flex max-w-[640px] flex-col gap-5 lg:pl-20 lg:max-w-none">
          {DOGEAR_IDEA.paragraphs.map((paragraph) => (
            <p key={paragraph} className={`max-w-[640px] ${designBodyClassName}`}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
      <div className="mt-5 lg:grid lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)]">
        <div className="hidden lg:block" />
        <div className="lg:pl-20">
          <p className={`max-w-[640px] ${designCaptionClassName}`}>
            {DOGEAR_IDEA.note}
          </p>
        </div>
      </div>
    </DesignSection>
  );
}
