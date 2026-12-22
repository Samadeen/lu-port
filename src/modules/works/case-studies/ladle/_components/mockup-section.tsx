import Image from "next/image";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function LadleMockupSection({
  kicker,
  title,
  paragraphs,
  src,
  alt,
  caption,
  aspect,
}: {
  kicker: string;
  title: string;
  paragraphs: readonly string[];
  src: string;
  alt: string;
  caption: string;
  aspect: "1200/807" | "1200/629";
}) {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{kicker}</p>
        <h2 className={caseTitleClassName}>{title}</h2>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col gap-4">
        <div
          className={`relative w-full overflow-hidden rounded-[20px] ${
            aspect === "1200/629" ? "aspect-[1200/629]" : "aspect-[1200/807]"
          }`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="max-w-[1040px] text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
