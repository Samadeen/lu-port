import Image from "next/image";

export function NmaEmailShot({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div className="overflow-hidden rounded-[12px] border-[1.5px] border-[#1a171438] bg-white">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1279px) min(400px, calc((100vw - 80px) / 2)), 400px"
        className="h-auto w-full"
      />
    </div>
  );
}

export function NmaEmailNotes({ notes }: { notes: readonly string[] }) {
  return (
    <ul className="mt-5 flex list-none flex-col gap-2 p-0">
      {notes.map((note) => (
        <li
          key={note}
          className="flex gap-2 text-[17px] font-normal leading-[1.55] text-[#5f5a55]"
        >
          <span aria-hidden="true">•</span>
          <span>{note}</span>
        </li>
      ))}
    </ul>
  );
}
