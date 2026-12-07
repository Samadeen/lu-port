"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/src/constants";
import FaqItem from "./_components/faq-item";

const FAQ = () => {
  const [openIndexes, setOpenIndexes] = useState<ReadonlySet<number>>(
    () => new Set([0]),
  );

  const toggle = (index: number) => {
    setOpenIndexes((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section className="bg-[#f6f2ec] px-6 pt-16 lg:px-20 lg:pt-[120px]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start gap-5 lg:gap-7">
        <h2 className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[1.44px] text-[#e5474d]">
          Questions you may have
        </h2>

        <div className="flex w-full flex-col overflow-clip border border-solid border-[#e0d9cf] bg-white">
          {FAQ_ITEMS.map((item, index) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              open={openIndexes.has(index)}
              answerId={`faq-answer-${index}`}
              last={index === FAQ_ITEMS.length - 1}
              onToggle={() => toggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
