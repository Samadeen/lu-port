import { NMA_EMAIL_SEQUENCE } from "../constants";
import { NmaEmailNotes, NmaEmailShot } from "./email-shot";
import { NmaEmailSection, nmaEmailKickerClassName } from "./section-shell";

function EmailColumn({
  email,
}: {
  email: (typeof NMA_EMAIL_SEQUENCE.rows)[number][number];
}) {
  return (
    <article className="flex w-full max-w-[400px] flex-col">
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
  );
}

export default function NmaEmailTheEmails() {
  return (
    <NmaEmailSection className="pt-16 lg:pt-[120px]">
      <p className={nmaEmailKickerClassName}>{NMA_EMAIL_SEQUENCE.kicker}</p>
      {NMA_EMAIL_SEQUENCE.rows.map((row, rowIndex) => (
        <div
          key={row[0].id}
          className={`grid grid-cols-1 justify-items-center gap-12 md:grid-cols-2 xl:grid-cols-3 xl:justify-items-start xl:gap-10 ${
            rowIndex === 0 ? "mt-7" : "mt-16 lg:mt-[88px]"
          }`}
        >
          {row.map((email) => (
            <EmailColumn key={email.id} email={email} />
          ))}
        </div>
      ))}
    </NmaEmailSection>
  );
}
