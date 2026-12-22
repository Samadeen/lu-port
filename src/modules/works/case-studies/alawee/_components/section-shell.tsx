import type { ReactNode } from "react";

export const caseKickerClassName =
  "font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#e5484d]";

export const caseMetaLabelClassName =
  "font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#5f5a55]";

export const caseTitleClassName =
  "font-[family-name:var(--font-schibsted)] text-[32px] font-bold leading-[1.05] tracking-[-0.64px] text-[#1a1714] sm:text-[40px] sm:tracking-[-0.8px] lg:text-[48px] lg:tracking-[-0.96px]";

export const caseBodyClassName =
  "text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]";

export const caseCaptionClassName =
  "text-[15px] font-normal leading-[1.5] text-[#5f5a55]";

export function CaseSection({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`bg-[#f6f2ec] px-6 lg:px-20 ${className ?? ""}`}>
      <div className="mx-auto w-full max-w-[1280px]">{children}</div>
    </section>
  );
}
