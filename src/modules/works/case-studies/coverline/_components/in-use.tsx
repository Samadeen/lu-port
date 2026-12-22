import Image from "next/image";
import { COVERLINE_ASSETS, COVERLINE_IN_USE } from "../constants";
import { CaseSection } from "./section-shell";

export default function CoverlineInUse() {
  return (
    <CaseSection wide className="gap-3.5 pb-16 pt-8 lg:pb-20 lg:pt-10">
      <div className="relative aspect-[1200/675] w-full max-w-[1200px] overflow-hidden rounded-[28px]">
        <Image
          src={COVERLINE_ASSETS.inUseMockup}
          alt="Coverline Overview on a laptop at a planner desk"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>
      <p className="w-full max-w-[1200px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
        {COVERLINE_IN_USE.caption}
      </p>
    </CaseSection>
  );
}
