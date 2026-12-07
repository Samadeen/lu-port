import type { ReactNode } from "react";

export function WorksThumbStage({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 [container-type:inline-size]">
      <div
        className="absolute left-0 top-0 h-[280px] w-[400px] origin-top-left"
        style={{ transform: "scale(calc(100cqw / 400px))" }}
      >
        {children}
      </div>
    </div>
  );
}

export default function WorksPreview({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children: ReactNode;
}) {
  return (
    <div className="absolute inset-x-0 top-[5.357%] h-[89.286%] [container-type:inline-size]">
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width,
          height,
          transform: `scale(calc(100cqw / ${width}px))`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
