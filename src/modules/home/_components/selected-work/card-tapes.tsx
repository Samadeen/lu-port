import { SELECTED_WORK_TAPES } from "@/src/constants";

export default function CardTapes() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block">
      {SELECTED_WORK_TAPES.map((tape) => (
        <div
          key={`${tape.x}-${tape.y}`}
          aria-hidden
          className="absolute bg-[rgba(250,235,158,0.75)]"
          style={{
            left: tape.x + (tape.aabbW - tape.w) / 2,
            top: tape.y - 209.616 + (tape.aabbH - tape.h) / 2,
            width: tape.w,
            height: tape.h,
            transform: `rotate(${tape.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}
