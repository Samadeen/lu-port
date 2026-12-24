import { NMA_EMAIL_CHANGED } from "../constants";
import { NmaEmailNotes, NmaEmailShot } from "./email-shot";
import { NmaEmailSection, nmaEmailKickerClassName } from "./section-shell";

export default function NmaEmailWhenPlansChanged() {
  return (
    <NmaEmailSection className="pt-16 lg:pt-[128px]">
      <p className={nmaEmailKickerClassName}>{NMA_EMAIL_CHANGED.kicker}</p>
      <p className="mt-3 max-w-[900px] text-[17px] font-normal leading-[1.55] text-[#5f5a55]">
        {NMA_EMAIL_CHANGED.lede}
      </p>
      <div className="mt-7 grid grid-cols-1 justify-items-center gap-12 md:grid-cols-2 xl:grid-cols-3 xl:justify-items-start xl:gap-10">
        {NMA_EMAIL_CHANGED.emails.map((email) => (
          <article key={email.id} className="flex w-full max-w-[400px] flex-col">
            <p className={nmaEmailKickerClassName}>{email.id}</p>
            <h3 className="mt-1.5 font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]">
              {email.title}
            </h3>
            <p className="mt-1.5 text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
              {email.sent}
            </p>
            <div className="mt-4">
              <NmaEmailShot
                src={email.asset.src}
                alt={email.alt}
                width={email.asset.width}
                height={email.asset.height}
              />
            </div>
            <NmaEmailNotes notes={email.notes} />
          </article>
        ))}
      </div>
    </NmaEmailSection>
  );
}
