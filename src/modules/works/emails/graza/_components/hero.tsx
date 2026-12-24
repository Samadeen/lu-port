import Link from "next/link";
import { ROUTES } from "@/src/constants";
import { GRAZA_HERO } from "../constants";
import { GrazaSection, grazaKickerClassName } from "./section-shell";

export default function GrazaHero() {
  return (
    <GrazaSection className="pt-7">
      <Link
        href={ROUTES.work}
        className="inline-flex text-[15px] font-bold leading-none text-[#1a1714] transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c2363c]"
      >
        ← Back to all work
      </Link>

      <div className="mt-10 flex flex-col gap-4">
        <p className={grazaKickerClassName}>{GRAZA_HERO.kicker}</p>
        <h1 className="font-[family-name:var(--font-schibsted)] text-[48px] font-extrabold leading-[0.95] tracking-[-1.44px] text-[#1a1714] sm:text-[60px] lg:text-[72px] lg:tracking-[-2.16px]">
          {GRAZA_HERO.title}
        </h1>
        <p className="max-w-[760px] text-[18px] font-normal leading-[1.5] text-[#5e5954] lg:text-[20px]">
          {GRAZA_HERO.lede}
        </p>
      </div>

      <dl className="mt-10 grid grid-cols-1 gap-8 border-t border-[#d9d4cc] pt-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {GRAZA_HERO.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2.5">
            <dt className={grazaKickerClassName}>{fact.label}</dt>
            <dd className="text-[16px] font-normal leading-[1.5] text-[#1a1714]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </GrazaSection>
  );
}
