import type { PreviewStageProps } from "@/src/types";

export default function PreviewStage({
  width,
  height,
  children,
}: PreviewStageProps) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-[17.5px] [container-type:inline-size]"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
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
