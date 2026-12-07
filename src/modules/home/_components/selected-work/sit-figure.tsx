import Image from "next/image";

export default function SitFigure() {
  return (
    <div className="relative mx-auto h-[256.616px] w-[182.42px] shrink-0 overflow-clip lg:mx-0">
      <div className="absolute left-0 top-0 h-[226px] w-[182.42px] overflow-clip">
        <div className="absolute left-[-291.12px] top-[-225.43px] h-[483.932px] w-[725.898px]">
          <Image
            src="/images/nwa-sit.png"
            alt="Nwa sitting"
            width={1536}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      <div className="absolute left-[12px] top-[226px] h-[30.616px] w-[170.42px] overflow-clip">
        <div className="absolute left-[-303.12px] top-[-451.43px] h-[483.932px] w-[725.898px]">
          <Image
            src="/images/nwa-sit.png"
            alt=""
            width={1536}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
