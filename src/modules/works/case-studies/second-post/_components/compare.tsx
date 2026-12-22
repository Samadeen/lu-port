import Image from "next/image";
import { SECOND_POST_ASSETS, SECOND_POST_COMPARE } from "../constants";
import { CaseSection } from "./section-shell";

export default function SecondPostCompare() {
  return (
    <CaseSection wide className="gap-3.5 pb-16 pt-8 lg:pb-20 lg:pt-10">
      <div className="relative aspect-[1200/675] w-full max-w-[1200px] overflow-hidden rounded-[28px]">
        <Image
          src={SECOND_POST_ASSETS.compareMockup}
          alt="Kraft-paper return tag beside the final return code card"
          fill
          sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
          className="object-cover"
        />
      </div>
      <p className="w-full max-w-[1200px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
        {SECOND_POST_COMPARE.caption}
      </p>
    </CaseSection>
  );
}
