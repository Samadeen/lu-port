import Image from "next/image";
import { ASSETS } from "@/src/constants";

export default function AboutPolaroid() {
  return (
    <figure className="relative aspect-[380/456] w-full max-w-[380px] shrink-0 overflow-clip rounded-[6px] bg-white shadow-[0px_18px_40px_0px_rgba(26,20,15,0.16)] lg:aspect-auto lg:h-[456px] lg:w-[380px]">
      <div className="absolute left-[5.263%] top-[4.386%] h-[78.947%] w-[89.474%] lg:left-5 lg:top-5 lg:h-[360px] lg:w-[340px]">
        <Image
          src={ASSETS.aboutPortrait}
          alt="Ugonwa Ohagwasi"
          fill
          sizes="340px"
          className="object-cover"
        />
      </div>
      <figcaption className="absolute left-[28.947%] top-[85.088%] font-[family-name:var(--font-passions)] text-[clamp(28px,8vw,40px)] leading-normal text-[#1a1714] lg:left-[110px] lg:top-[388px] lg:text-[40px]">
        me, mid-thought
      </figcaption>
    </figure>
  );
}
