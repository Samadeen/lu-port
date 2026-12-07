/* Preview markup adapted from the Figma design context. */
/* eslint-disable @next/next/no-img-element */

const imgPhotoLaptop = "/images/exploration/stickers/71d14.png";
const img28GoodThingsTakeDrafts = "/images/exploration/stickers/34355.png";
const img20HumanInTheLoop = "/images/exploration/stickers/b9323.png";
const img24SmallSmallWeBuild = "/images/exploration/stickers/c1873.png";
const img07SmallDetailsBigFeelings = "/images/exploration/stickers/9db9e.png";

export default function StickersCard() {
  return (
    <div className="bg-[#f8f8f7] border border-[#e6e6e2] border-solid overflow-clip relative rounded-[20px] size-full" data-node-id="473:18022" data-name="Card · Stickers that travel">
      <div className="absolute h-[380px] left-[-1px] overflow-clip top-[-1px] w-[413px]" data-node-id="473:18023" data-name="Stage">
        <div className="absolute h-[380px] left-0 top-0 w-[413px]" data-node-id="473:18024" data-name="Photo · laptop">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotoLaptop} />
        </div>
        <div className="absolute flex h-[89.994px] items-center justify-center left-[77.46px] top-[108.5px] w-[93.845px]" data-node-id="473:18025">
          <div className="flex-none rotate-12">
            <div className="content-stretch drop-shadow-[0px_1.667px_1.667px_rgba(0,0,0,0.18)] flex flex-col h-[75px] items-center justify-center overflow-clip relative w-[80px]" data-name="Slot 28">
              <div className="h-[48.56px] relative shrink-0 w-[75px]" data-node-id="473:18026" data-name="28 - Good things take drafts">
                <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img28GoodThingsTakeDrafts} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[87.752px] items-center justify-center left-[74.08px] top-[209.2px] w-[91.808px]" data-node-id="473:18027">
          <div className="-rotate-10 flex-none">
            <div className="content-stretch drop-shadow-[0px_1.739px_1.739px_rgba(0,0,0,0.18)] flex flex-col h-[75px] items-center justify-center overflow-clip relative w-[80px]" data-name="Slot 20">
              <div className="h-[60.563px] relative shrink-0 w-[75px]" data-node-id="473:18028" data-name="20 - Human in the loop">
                <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img20HumanInTheLoop} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[80.398px] items-center justify-center left-[232.42px] top-[208.56px] w-[85.037px]" data-node-id="473:18029">
          <div className="flex-none rotate-4">
            <div className="content-stretch drop-shadow-[0px_1.905px_1.905px_rgba(0,0,0,0.18)] flex flex-col h-[75px] items-center justify-center overflow-clip relative w-[80px]" data-name="Slot 24">
              <div className="h-[47.383px] relative shrink-0 w-[75px]" data-node-id="473:18030" data-name="24 - Small small, we build">
                <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img24SmallSmallWeBuild} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[92.126px] items-center justify-center left-[229.47px] top-[107.08px] w-[95.768px]" data-node-id="473:18031">
          <div className="-rotate-14 flex-none">
            <div className="content-stretch drop-shadow-[0px_2.051px_2.051px_rgba(0,0,0,0.18)] flex flex-col h-[75px] items-center justify-center overflow-clip relative w-[80px]" data-name="Slot 7">
              <div className="h-[56.476px] relative shrink-0 w-[75px]" data-node-id="473:18032" data-name="07 - Small details. Big feelings.">
                <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img07SmallDetailsBigFeelings} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-dm-mono)] leading-[normal] left-[15px] not-italic text-[#9a9a96] text-[11px] top-[396px] whitespace-nowrap" data-node-id="473:18033">
        03
      </p>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-inter)] font-medium leading-[normal] left-[39px] not-italic text-[#3a3a38] text-[12.5px] top-[394px] tracking-[-0.0625px] whitespace-nowrap" data-node-id="473:18034">
        Stickers that travel
      </p>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-dm-mono)] leading-[normal] left-[342px] not-italic text-[#9a9a96] text-[10.5px] top-[396px] tracking-[0.42px] uppercase whitespace-nowrap" data-node-id="473:18035">
        Keepsake
      </p>
    </div>
  );
}
