import type { ReactNode } from "react";

export const grazaKickerClassName =
  "font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#e5474d]";

export function GrazaSection({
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
