import Image from "next/image";
import { LADLE_ASSETS, LADLE_STATES } from "../constants";
import { CaseSection } from "./section-shell";

export default function LadleStates() {
  return (
    <CaseSection wide className="gap-3.5 pb-16 pt-8 lg:pb-20 lg:pt-10">
      <div className="relative aspect-[1200/675] w-full max-w-[1200px] overflow-hidden rounded-[28px]">
        <Image
          src={LADLE_ASSETS.statesMockup}
          alt="Ladle screens for empty reason, saving, save failed and loading"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>
      <p className="w-full max-w-[1200px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
        {LADLE_STATES.caption}
      </p>
    </CaseSection>
  );
}
