import { SecondPostEmailNotes, SecondPostEmailShot } from "./email-shot";
import {
  SecondPostEmailSection,
  secondPostEmailKickerClassName,
} from "./section-shell";

type EmailCard = {
  id: string;
  title: string;
  sent: string;
  asset: { src: string; width: number; height: number };
  alt: string;
  notes: readonly string[];
};

function EmailColumn({ email }: { email: EmailCard }) {
  return (
    <article className="flex w-full max-w-[400px] flex-col">
      <p className={secondPostEmailKickerClassName}>{email.id}</p>
      <h3 className="mt-1.5 font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]">
        {email.title}
      </h3>
      <p className="mt-1.5 text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
        {email.sent}
      </p>
      <div className="mt-4">
        <SecondPostEmailShot
          src={email.asset.src}
          alt={email.alt}
          width={email.asset.width}
          height={email.asset.height}
        />
      </div>
      <SecondPostEmailNotes notes={email.notes} />
    </article>
  );
}

export function SecondPostEmailGrid({
  kicker,
  lede,
  rows,
  className,
}: {
  kicker: string;
  lede: string;
  rows: readonly (readonly EmailCard[])[];
  className?: string;
}) {
  return (
    <SecondPostEmailSection className={className}>
      <p className={secondPostEmailKickerClassName}>{kicker}</p>
      <p className="mt-6 max-w-[760px] text-[17px] font-normal leading-[1.55] text-[#5f5a55]">
        {lede}
      </p>
      {rows.map((row, rowIndex) => (
        <div
          key={row[0].id}
          className={`grid grid-cols-1 justify-items-center gap-12 md:grid-cols-2 xl:grid-cols-3 xl:justify-items-start xl:gap-10 ${
            rowIndex === 0 ? "mt-12" : "mt-16 lg:mt-[88px]"
          }`}
        >
          {row.map((email) => (
            <EmailColumn key={email.id} email={email} />
          ))}
        </div>
      ))}
    </SecondPostEmailSection>
  );
}
