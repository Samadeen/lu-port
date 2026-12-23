/* Preview markup adapted from the Figma design context. */
/* eslint-disable @next/next/no-img-element */

export default function NmaEmailsThumb() {
  return (
    <div className="bg-[#dbe8fa] h-[280px] overflow-clip relative rounded-[20px] shrink-0 w-[400px]">
      <div className="absolute bg-white h-[250px] left-[38px] overflow-clip rounded-[8px] shadow-[0px_6px_16px_0px_rgba(0,0,0,0.12)] top-[30px] w-[150px]">
        <div className="absolute h-[351px] left-0 top-0 w-[150px]">
           <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/images/works/row5/40f61.png" />
        </div>
      </div>
      <div className="absolute bg-white h-[250px] left-[212px] overflow-clip rounded-[8px] shadow-[0px_6px_16px_0px_rgba(0,0,0,0.12)] top-[30px] w-[150px]">
        <div className="absolute h-[269px] left-0 top-0 w-[150px]">
           <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/images/works/row5/8e3aa.png" />
        </div>
      </div>
    </div>
  );
}
