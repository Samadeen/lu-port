import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/src/constants";
import type { WorkCategory } from "@/src/types";

export default function WorkCard({
  category,
  meta,
  title,
  description,
  action,
  preview,
  href = ROUTES.work,
}: {
  category: WorkCategory;
  meta: string;
  title: string;
  description: string;
  action: string;
  preview: ReactNode;
  href?: string;
}) {
  return (
    <Link
      href={href}
      data-works-card
      data-work-category={category}
      className="group flex w-full flex-col items-start transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#c2363c] motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="relative aspect-[400/280] w-full overflow-hidden rounded-[17.5px] shadow-[0px_0px_0px_rgba(31,23,15,0)] transition-[box-shadow,transform] duration-300 ease-out group-hover:shadow-[0px_16px_28px_rgba(31,23,15,0.12)] motion-reduce:transition-none lg:rounded-[20px]">
        <div
          data-works-thumb
          className="absolute inset-0 origin-center transition-transform duration-300 ease-out group-hover:scale-[1.045] group-focus-visible:scale-[1.045] motion-reduce:transform-none motion-reduce:transition-none"
        >
          {preview}
        </div>
      </div>
      <p
        data-works-copy
        className="w-full pt-[18px] font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#8a857e] lg:pt-5"
      >
        {meta}
      </p>
      <h2
        data-works-copy
        className="w-full pt-2 font-[family-name:var(--font-schibsted)] text-[24px] font-bold leading-[1.2] tracking-[-0.24px] text-[#1a1714]"
      >
        {title}
      </h2>
      <p
        data-works-copy
        className="w-full pt-2 text-[16px] font-normal leading-[1.5] text-[#5f5a55] lg:pt-1.5 lg:text-[15px]"
      >
        {description}
      </p>
      <p
        data-works-copy
        className="w-full pt-[14px] text-[16px] font-bold leading-[1.55] text-[#1a1714] transition-transform duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none lg:pt-3 lg:text-[17px]"
      >
        {action}
      </p>
    </Link>
  );
}

export function WorkThumb({
  src,
  alt,
  preload,
}: {
  src: string;
  alt: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 1023px) calc(100vw - 40px), 400px"
      preload={preload}
      className="object-cover"
    />
  );
}

export function LadleThumb() {
  return (
    <WorkThumb
      src="/images/works/row2/a23fd.png"
      alt="Ladle cancel and pause flow preview"
    />
  );
}

export function SecondPostEmailsThumb() {
  return (
    <WorkThumb
      src="/images/works/row6/16726.png"
      alt="Second Post return emails preview"
    />
  );
}

export function SecondPostThumb({ preload }: { preload?: boolean }) {
  return (
    <WorkThumb
      src="/images/works/row1/72a64.png"
      alt="Second Post returns portal preview"
      preload={preload}
    />
  );
}
