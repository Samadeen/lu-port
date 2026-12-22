import Image from "next/image";
import { REDUE_ASSETS, REDUE_IN_USE } from "../constants";
import { CaseSection } from "./section-shell";

export default function RedueInUse() {
  return (
    <CaseSection wide className="gap-4 pb-16 pt-8 lg:pb-20 lg:pt-10">
      <div className="flex w-full max-w-[1200px] flex-col gap-6 lg:flex-row lg:gap-6">
        <div className="relative aspect-[588/760] w-full overflow-hidden rounded-[28px] lg:flex-1">
          <Image
            src={REDUE_ASSETS.inUseReminder}
            alt="Hand holding a phone showing Re:Due Clear reminder approval before WhatsApp"
            fill
            sizes="(max-width: 1024px) calc(100vw - 48px), 588px"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-[588/760] w-full overflow-hidden rounded-[28px] lg:flex-1">
          <Image
            src={REDUE_ASSETS.inUseHome}
            alt="Hands holding a phone showing Re:Due home with waiting-to-be-paid total"
            fill
            sizes="(max-width: 1024px) calc(100vw - 48px), 588px"
            className="object-cover"
          />
        </div>
      </div>
      <p className="w-full max-w-[1200px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
        {REDUE_IN_USE.caption}
      </p>
    </CaseSection>
  );
}
