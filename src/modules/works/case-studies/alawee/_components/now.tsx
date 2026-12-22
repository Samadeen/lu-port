import { ALAWEE_NOW } from "../constants";
import {
  CaseSection,
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
} from "./section-shell";

export default function AlaweeNow() {
  return (
    <CaseSection className="pt-16 lg:pt-[128px]">
      <p className={caseKickerClassName}>{ALAWEE_NOW.kicker}</p>
      <div className="mt-3.5 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-0">
        <h2 className={`max-w-[560px] ${caseTitleClassName}`}>
          {ALAWEE_NOW.title}
        </h2>
        <div className="flex max-w-[640px] flex-col gap-5 lg:pl-20">
          {ALAWEE_NOW.paragraphs.map((paragraph) => (
            <p key={paragraph} className={caseBodyClassName}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </CaseSection>
  );
}
