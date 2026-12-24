import Image from "next/image";
import { EARLY_LOGISTICS_EVERY_SCREEN } from "../constants";
import {
  CaseSection,
  caseCaptionClassName,
  caseKickerClassName,
  caseTitleClassName,
} from "./section-shell";

function ScreenGrid({
  screens,
}: {
  screens: readonly { src: string; caption: string; alt: string }[];
}) {
  return (
    <ul className="grid list-none grid-cols-2 gap-x-4 gap-y-8 p-0 sm:grid-cols-3 xl:flex xl:flex-nowrap xl:justify-between xl:gap-x-0 xl:gap-y-0">
      {screens.map((screen) => (
        <li key={screen.src} className="min-w-0 xl:w-[157px] xl:shrink-0">
          <div className="relative mx-auto aspect-[157/340] w-full max-w-[157px] overflow-hidden xl:mx-0">
            <Image
              src={screen.src}
              alt={screen.alt}
              fill
              sizes="(max-width: 639px) calc((100vw - 64px) / 2), (max-width: 1279px) calc((100vw - 80px) / 3), 157px"
              className="object-cover object-top"
            />
          </div>
          <p className={`mt-2.5 max-w-[157px] ${caseCaptionClassName}`}>
            {screen.caption}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function EarlyLogisticsEveryScreen() {
  return (
    <CaseSection className="pt-16 lg:pt-[120px]">
      <p className={caseKickerClassName}>{EARLY_LOGISTICS_EVERY_SCREEN.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${caseTitleClassName}`}>
        {EARLY_LOGISTICS_EVERY_SCREEN.title}
      </h2>
      <div className="mt-10">
        <ScreenGrid screens={EARLY_LOGISTICS_EVERY_SCREEN.rows[0]} />
      </div>
      <div className="mt-8 xl:mt-[47px]">
        <ScreenGrid screens={EARLY_LOGISTICS_EVERY_SCREEN.rows[1]} />
      </div>
    </CaseSection>
  );
}
