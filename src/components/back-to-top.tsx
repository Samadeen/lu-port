"use client";

import { prefersReducedMotion } from "@/src/animations";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      }}
      className="w-[180px] text-right text-[15px] font-medium leading-[1.4] text-[#f6f2ec] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#c2363c]"
    >
      Back to top ↑
    </button>
  );
}
