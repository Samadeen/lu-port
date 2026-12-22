import type { ReactNode } from "react";

export const caseKickerClassName =
  "font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#c2363c]";

export const caseTitleClassName =
  "font-[family-name:var(--font-schibsted)] text-[32px] font-bold leading-[1.05] tracking-[-0.64px] text-[#1a1714] sm:text-[40px] sm:tracking-[-0.8px] lg:text-[48px] lg:tracking-[-0.96px]";

export const caseBodyClassName =
  "text-[17px] font-normal leading-[1.55] text-[#5f5a55]";

export const readingColumnClassName =
  "mx-auto flex w-full max-w-[760px] flex-col items-start gap-4";

export function CaseSection({
  children,
  className,
  wide,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <section
      className={`bg-[#f6f2ec] px-6 ${wide ? "lg:px-20" : "lg:px-[120px]"} ${className ?? ""}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8">
        {children}
      </div>
    </section>
  );
}
