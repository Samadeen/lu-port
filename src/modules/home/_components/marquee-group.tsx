import { ASSETS, MARQUEE_ITEMS } from "@/src/constants";

export default function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-7 pr-7"
      aria-hidden={hidden || undefined}
    >
      {MARQUEE_ITEMS.map((item) => (
        <div key={item} className="flex items-center gap-7">
          <p className="whitespace-nowrap font-[family-name:var(--font-schibsted)] text-[30px] font-bold leading-none tracking-[-0.3px] text-[#1a1714]">
            {item}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.marqueeStar} alt="" />
        </div>
      ))}
    </div>
  );
}
