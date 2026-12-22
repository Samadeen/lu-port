import Image from "next/image";
import { designCaptionClassName } from "./section-shell";

export function DesignShot({
  src,
  alt,
  width,
  height,
  caption,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={`flex min-w-0 flex-col gap-4 ${className ?? ""}`}>
      <div
        className="relative w-full overflow-hidden rounded-[12px]"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      </div>
      {caption ? (
        <figcaption className={designCaptionClassName}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}
