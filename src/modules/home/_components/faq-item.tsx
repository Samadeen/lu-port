type FaqItemProps = {
  question: string;
  answer: string;
  open: boolean;
  answerId: string;
  last: boolean;
  onToggle: () => void;
};

export default function FaqItem({
  question,
  answer,
  open,
  answerId,
  last,
  onToggle,
}: FaqItemProps) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={answerId}
      onClick={onToggle}
      className={`flex w-full cursor-pointer flex-col items-start px-5 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c2363c] lg:px-8 lg:py-9 ${
        last ? "border-0" : "border-b border-solid border-[#e0d9cf]"
      }`}
    >
      <span className="flex w-full items-center gap-4">
        <span className="min-w-0 flex-1 text-[18px] font-semibold leading-[1.3] text-[#1a1714] lg:text-[22px]">
          {question}
        </span>
        <span className="relative size-5 shrink-0" aria-hidden="true">
          <span className="absolute left-0 top-[9.25px] h-[1.5px] w-5 bg-[#5e5954]" />
          <span
            className={`absolute left-[9.25px] top-0 h-5 w-[1.5px] origin-center bg-[#5e5954] transition-transform duration-300 ease-out motion-reduce:transition-none ${
              open ? "scale-y-0" : "scale-y-100"
            }`}
          />
        </span>
      </span>

      <span
        id={answerId}
        className={`grid w-full transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <span className="overflow-hidden">
          <span className="block pt-3 text-[16px] font-normal leading-[1.5] text-[#5e5954] lg:pt-4 lg:text-[18px]">
            {answer}
          </span>
        </span>
      </span>
    </button>
  );
}
