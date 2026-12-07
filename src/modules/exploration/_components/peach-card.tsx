/* Preview markup adapted from the Figma design context. */
/* eslint-disable @next/next/no-img-element */

const imgPhotoIcedTea = "/images/exploration/peach/da6e4.png";
const img3DPeach = "/images/exploration/peach/6fa61.png";

export default function PeachCard() {
  return (
    <div className="bg-[#f8f8f7] border border-[#e6e6e2] border-solid overflow-clip relative rounded-[20px] size-full" data-node-id="473:17984" data-name="Card · Peach iced tea">
      <div className="absolute h-[440px] left-[-1px] overflow-clip top-[-1px] w-[413px]" data-node-id="473:17985" data-name="Stage">
        <div className="absolute h-[440px] left-0 top-0 w-[413px]" data-node-id="473:17986" data-name="Photo · iced tea">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[140.8%] left-0 max-w-none top-[-37.98%] w-full" src={imgPhotoIcedTea} />
          </div>
        </div>
        <div className="absolute bg-white h-[118px] left-[22px] overflow-clip rounded-[20px] shadow-[0px_12px_32px_0px_rgba(0,0,0,0.12)] top-[34px] w-[228px]" data-node-id="473:17987" data-name="Order chip">
          <div className="absolute left-[14px] size-[36px] top-[14px]" data-node-id="473:17988" data-name="3D · peach">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img3DPeach} />
          </div>
          <p className="[word-break:break-word] absolute font-[family-name:var(--font-inter)] font-semibold leading-[normal] left-[58px] not-italic text-[#1a1714] text-[14px] top-[15px] tracking-[-0.07px] whitespace-nowrap" data-node-id="473:17989">
            Peach iced tea
          </p>
          <p className="[word-break:break-word] absolute font-[family-name:var(--font-inter)] font-normal leading-[normal] left-[58px] not-italic text-[#8a857e] text-[11.5px] top-[34px] tracking-[-0.0575px] whitespace-nowrap" data-node-id="473:17990">
            Less sugar · Regular ice
          </p>
          <p className="[word-break:break-word] absolute font-[family-name:var(--font-inter)] font-semibold leading-[normal] left-[14px] not-italic text-[#1a1714] text-[17px] top-[76px] tracking-[-0.085px] whitespace-nowrap" data-node-id="473:17991">
            ₦2,500
          </p>
          <div className="absolute bg-[#111] h-[34px] left-[148px] overflow-clip rounded-[17px] top-[70px] w-[66px]" data-node-id="473:17992" data-name="Add">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-inter)] font-semibold leading-[normal] left-[33px] not-italic text-[12.5px] text-center text-white top-[9.19px] tracking-[-0.0625px] w-[66px]" data-node-id="473:17993">
              Add
            </p>
          </div>
        </div>
        <div className="absolute bg-[rgba(255,255,255,0.85)] h-[26px] left-[22px] overflow-clip rounded-[13px] top-[164px] w-[118px]" data-node-id="473:17994" data-name="Fresh">
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-inter)] font-medium leading-[normal] left-[59px] not-italic text-[#5f5a55] text-[10.5px] text-center top-[6px] tracking-[-0.0525px] w-[118px]" data-node-id="473:17995">
            Brewed this morning
          </p>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-dm-mono)] leading-[normal] left-[15px] not-italic text-[#9a9a96] text-[11px] top-[456px] whitespace-nowrap" data-node-id="473:17996">
        01
      </p>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-inter)] font-medium leading-[normal] left-[39px] not-italic text-[#3a3a38] text-[12.5px] top-[454px] tracking-[-0.0625px] whitespace-nowrap" data-node-id="473:17997">
        Peach iced tea
      </p>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-dm-mono)] leading-[normal] left-[342px] not-italic text-[#9a9a96] text-[10.5px] top-[456px] tracking-[0.42px] uppercase whitespace-nowrap" data-node-id="473:17998">
        Ordering
      </p>
    </div>
  );
}
