import { COUNTERSIGN_SEE_IT_LIVE } from "../constants";
import { CaseSection } from "./section-shell";

export default function CountersignSeeItLive() {
  return (
    <CaseSection wide className="pb-16 pt-8 lg:pb-20 lg:pt-10">
      <div className="flex w-full max-w-[1200px] flex-col items-start gap-[18px] rounded-[28px] bg-[#1a1714] px-8 py-12 sm:px-[72px] sm:py-16">
        <p className="font-[family-name:var(--font-geist-mono)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-white">
          {COUNTERSIGN_SEE_IT_LIVE.kicker}
        </p>
        <h2 className="font-[family-name:var(--font-schibsted)] text-[32px] font-bold leading-[1.08] tracking-[-0.64px] text-white sm:text-[40px] sm:tracking-[-0.8px] lg:text-[44px] lg:tracking-[-0.88px]">
          {COUNTERSIGN_SEE_IT_LIVE.title}
        </h2>
        <a
          href={COUNTERSIGN_SEE_IT_LIVE.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full bg-white px-[22px] py-3.5 text-[15px] font-bold leading-none text-[#1a1714] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {COUNTERSIGN_SEE_IT_LIVE.cta}
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </a>
      </div>
    </CaseSection>
  );
}
