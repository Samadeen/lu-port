import Link from "next/link";
import { ROUTES } from "@/src/constants";
import { SECOND_POST_EMAIL_HERO } from "../constants";
import {
  SecondPostEmailSection,
  secondPostEmailKickerClassName,
  secondPostEmailMetaLabelClassName,
} from "./section-shell";

export default function SecondPostEmailHero() {
  return (
    <SecondPostEmailSection className="pt-6 lg:pt-[27px]">
      <Link
        href={ROUTES.work}
        className="inline-flex items-center gap-2 text-[15px] font-bold leading-none text-[#5e5954] transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c2363c]"
      >
        <span>←</span>
        <span>Back to all work</span>
      </Link>

      <p className={`mt-10 ${secondPostEmailKickerClassName}`}>
        {SECOND_POST_EMAIL_HERO.kicker}
      </p>
      <h1 className="mt-4 max-w-[1000px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]">
        {SECOND_POST_EMAIL_HERO.title}
      </h1>
      <p className="mt-6 max-w-[760px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
        {SECOND_POST_EMAIL_HERO.lede}
      </p>

      <div className="mt-10 h-px w-full bg-[#d9d4cc] lg:mt-12" />

      <dl className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {SECOND_POST_EMAIL_HERO.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2.5">
            <dt className={secondPostEmailMetaLabelClassName}>{fact.label}</dt>
            <dd className="max-w-[288px] text-[17px] font-normal leading-[1.55] text-[#1a1714]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </SecondPostEmailSection>
  );
}
