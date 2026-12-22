import Image from "next/image";
import Link from "next/link";
import { COUNTERSIGN_NEXT_CASE } from "../constants";
import { CaseSection } from "./section-shell";

export default function CountersignNextCase() {
  return (
    <CaseSection wide className="pb-24 pt-8 lg:pb-28 lg:pt-10">
      <div className="flex w-full max-w-[1200px] flex-col items-start gap-5">
        <p className="font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#c2363c]">
          {COUNTERSIGN_NEXT_CASE.kicker}
        </p>
        <h2 className="max-w-[880px] font-[family-name:var(--font-schibsted)] text-[32px] font-bold leading-[1.08] tracking-[-0.64px] text-[#1a1714] sm:text-[40px] sm:tracking-[-0.8px] lg:text-[44px] lg:tracking-[-0.88px]">
          {COUNTERSIGN_NEXT_CASE.title}
        </h2>

        <Link
          href={COUNTERSIGN_NEXT_CASE.href}
          className="flex w-full flex-col gap-8 overflow-hidden rounded-[28px] border border-solid border-[#e4ded5] bg-white p-6 transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c2363c] sm:p-8 lg:flex-row lg:items-center lg:gap-10"
        >
          <div className="relative aspect-[520/320] w-full shrink-0 overflow-hidden rounded-[20px] bg-[#efeae3] lg:w-[520px]">
            <Image
              src={COUNTERSIGN_NEXT_CASE.coverSrc}
              alt={COUNTERSIGN_NEXT_CASE.coverAlt}
              fill
              sizes="(max-width: 1024px) calc(100vw - 80px), 520px"
              className="object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col items-start gap-3.5">
            <div className="flex flex-wrap gap-2">
              {COUNTERSIGN_NEXT_CASE.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-solid border-[#e4ded5] bg-white px-3 py-1.5 font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#1a1714]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="font-[family-name:var(--font-schibsted)] text-[32px] font-bold leading-[1.08] tracking-[-0.64px] text-[#1a1714] sm:text-[40px] sm:tracking-[-0.8px] lg:text-[44px] lg:tracking-[-0.88px]">
              {COUNTERSIGN_NEXT_CASE.projectTitle}
            </p>
            <p className="text-[17px] font-normal leading-[1.6] text-[#5f5a55]">
              {COUNTERSIGN_NEXT_CASE.description}
            </p>
            <span className="mt-1 inline-flex items-center rounded-full border-[1.5px] border-solid border-[#1a1714] px-[22px] py-3.5 text-[15px] font-bold leading-none text-[#1a1714]">
              {COUNTERSIGN_NEXT_CASE.cta}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </span>
          </div>
        </Link>
      </div>
    </CaseSection>
  );
}
