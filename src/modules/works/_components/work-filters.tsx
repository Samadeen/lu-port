"use client";

import { WORK_FILTERS } from "@/src/constants";
import { useWorksFilter } from "./works-motion";

export default function WorkFilters() {
  const { active, counts, setActive } = useWorksFilter();

  return (
    <div
      role="tablist"
      aria-label="Filter work"
      className="flex flex-wrap items-start gap-y-3"
    >
      {WORK_FILTERS.map((filter, index) => {
        const selected = filter.id === active;

        return (
          <div
            key={filter.id}
            className={index === 0 ? undefined : index === 1 ? "pl-[11px]" : "pl-[10px]"}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(filter.id)}
              className={`flex cursor-pointer items-center gap-2 overflow-clip rounded-full px-5 py-3 whitespace-nowrap transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#c2363c] motion-reduce:transform-none motion-reduce:transition-none ${
                selected
                  ? "bg-[#1a1714]"
                  : "border border-[#e4ded5] bg-white"
              }`}
            >
              <span
                className={`text-[16px] font-bold leading-none ${
                  selected ? "text-white" : "text-[#1a1714]"
                }`}
              >
                {filter.label}
              </span>
              <span
                className={`text-[13px] font-medium leading-[1.4] ${
                  selected ? "text-[#bdb6ad]" : "text-[#8a857e]"
                }`}
              >
                {counts[filter.id]}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
