import type { KindWord } from "@/src/types";

type KindWordCardProps = {
  item: KindWord;
  hidden?: boolean;
};

export default function KindWordCard({ item, hidden }: KindWordCardProps) {
  return (
    <article
      aria-hidden={hidden || undefined}
      className="relative flex min-h-[420px] w-[min(880px,calc(100vw-72px))] shrink-0 flex-col justify-between overflow-clip rounded-[32px] px-6 pb-7 pt-14 lg:h-[462px] lg:min-h-0 lg:w-[880px] lg:pb-[29px] lg:pl-[150px] lg:pr-[70px] lg:pt-[60px]"
      style={{ backgroundColor: item.background }}
    >
      <p
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-[-18px] font-[family-name:var(--font-schibsted)] text-[120px] font-extrabold leading-none text-[#1a1714] lg:left-9 lg:top-[-30px] lg:w-[69px] lg:text-[180px]"
      >
        “
      </p>
      <blockquote className="relative max-w-[660px] font-[family-name:var(--font-schibsted)] text-[20px] font-bold leading-[1.32] tracking-[-0.26px] text-[#1a1714] lg:text-[26px]">
        {item.quote}
      </blockquote>
      <footer className="relative flex flex-col gap-[3px]">
        <p className="text-[17px] font-bold leading-normal text-[#1a1714]">
          {item.name}
        </p>
        <p className="text-[14px] font-normal leading-normal text-[#4a3f38]">
          {item.role}
        </p>
      </footer>
    </article>
  );
}
