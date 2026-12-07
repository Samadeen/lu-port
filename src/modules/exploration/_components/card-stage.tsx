import type { ReactNode } from "react";

export default function CardStage({
  height,
  children,
}: {
  height: number;
  children: ReactNode;
}) {
  return (
    <div
      className="relative w-full overflow-hidden [container-type:inline-size]"
      style={{ aspectRatio: `413 / ${height}` }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width: 413,
          height,
          transform: "scale(calc(100cqw / 413px))",
        }}
      >
        {children}
      </div>
    </div>
  );
}
