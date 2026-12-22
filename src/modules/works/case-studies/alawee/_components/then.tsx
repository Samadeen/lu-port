import Image from "next/image";
import { ALAWEE_ASSETS, ALAWEE_THEN } from "../constants";
import {
  CaseSection,
  caseBodyClassName,
  caseCaptionClassName,
  caseKickerClassName,
  caseTitleClassName,
} from "./section-shell";

function ThenBoard({
  src,
  alt,
  cropTop,
}: {
  src: string;
  alt: string;
  cropTop?: boolean;
}) {
  return (
    <div className="relative aspect-[624/469] w-full overflow-hidden rounded-[12px] border border-[#0000001a] bg-white">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1023px) calc(100vw - 48px), 624px"
        className={cropTop ? "object-cover object-top" : "object-cover"}
      />
    </div>
  );
}

export default function AlaweeThen() {
  return (
    <CaseSection className="pt-16 lg:pt-[72px]">
      <p className={caseKickerClassName}>{ALAWEE_THEN.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${caseTitleClassName}`}>
        {ALAWEE_THEN.title}
      </h2>
      <p className={`mt-5 max-w-[760px] ${caseBodyClassName}`}>
        {ALAWEE_THEN.body}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-8">
        <ThenBoard src={ALAWEE_ASSETS.thenBrief} alt={ALAWEE_THEN.briefAlt} />
        <ThenBoard
          src={ALAWEE_ASSETS.thenScreens}
          alt={ALAWEE_THEN.screensAlt}
          cropTop
        />
      </div>
      <p className={`mt-4 max-w-[1000px] ${caseCaptionClassName}`}>
        {ALAWEE_THEN.caption}
      </p>

      <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-2">
        {ALAWEE_THEN.critiques.map((item) => (
          <article key={item.number} className="border-t border-[#d9d4cc] pt-5">
            <div className="flex items-start gap-8">
              <p className={`pt-1 ${caseKickerClassName}`}>{item.number}</p>
              <div className="min-w-0">
                <h3 className="text-[17px] font-bold leading-[1.55] text-[#1a1714]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[17px] font-normal leading-[1.55] text-[#5f5a55]">
                  {item.body}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </CaseSection>
  );
}
