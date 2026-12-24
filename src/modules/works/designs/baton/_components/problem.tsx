import { BATON_PROBLEM } from "../constants";
import {
  DesignSection,
  designBodyClassName,
  designCaptionClassName,
  designKickerClassName,
  designTitleClassName,
} from "./section-shell";

export default function BatonProblem() {
  return (
    <DesignSection className="pt-16 lg:pt-[97px]">
      <p className={designKickerClassName}>{BATON_PROBLEM.kicker}</p>
      <div className="mt-3.5 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-0">
        <h2 className={`max-w-[560px] ${designTitleClassName}`}>
          {BATON_PROBLEM.title}
        </h2>
        <div className="flex max-w-[640px] flex-col gap-5 lg:max-w-none lg:pl-20">
          {BATON_PROBLEM.paragraphs.map((paragraph) => (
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
            {BATON_PROBLEM.note}
          </p>
        </div>
      </div>
    </DesignSection>
  );
}
