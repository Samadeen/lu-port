import Image from "next/image";

export function DogearShot({
  src,
  alt,
  width,
  height,
  radius,
  sizes,
  className,
  preload,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  radius: number;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden border-[1.5px] border-solid border-[#1a171438] bg-white ${className ?? ""}`}
      style={{
        aspectRatio: `${width} / ${height}`,
        borderRadius: radius,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover object-top"
        preload={preload}
      />
    </div>
  );
}
