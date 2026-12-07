/* Preview markup adapted from the Figma design context. */
/* eslint-disable @next/next/no-img-element */

const img3DPopcorn = "/images/exploration/popcorn/b9a38.png";
const imgPhotoZainab = "/images/exploration/popcorn/b3a7e.png";
const imgPhotoAmaka = "/images/exploration/popcorn/7e3f3.png";
const imgPhotoTunde = "/images/exploration/popcorn/88cb7.png";
const imgPhotoFunke = "/images/exploration/popcorn/65407.png";

export default function PopcornCard() {
  return (
    <div className="bg-[#f8f8f7] border border-[#e6e6e2] border-solid overflow-clip relative rounded-[20px] size-full" data-node-id="473:18220" data-name="Card · Popcorn for the group">
      <div className="absolute h-[300px] left-[-1px] overflow-clip top-[-1px] w-[413px]" data-node-id="473:18221" data-name="Stage">
        <div className="absolute left-[172.5px] size-[68px] top-[30px]" data-node-id="473:18222" data-name="3D · popcorn">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img3DPopcorn} />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-inter)] font-semibold leading-[normal] left-[206.5px] not-italic text-[#1a1a18] text-[17px] text-center top-[106px] tracking-[-0.085px] w-[413px]" data-node-id="473:18223">
          Add popcorn for the group?
        </p>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-inter)] font-normal leading-[normal] left-[206.5px] not-italic text-[#8a8a86] text-[12.5px] text-center top-[132px] tracking-[-0.0625px] w-[413px]" data-node-id="473:18224">
          ₦6,000, split four ways
        </p>
        <div className="absolute left-[144.5px] size-[30px] top-[166px]" data-node-id="473:18225" data-name="Photo/zainab">
          <div className="absolute inset-[-8.33%]">
            <img alt="" className="block max-w-none size-full" height="35" src={imgPhotoZainab} width="35" />
          </div>
        </div>
        <div className="absolute left-[175.5px] size-[30px] top-[166px]" data-node-id="473:18226" data-name="Photo/amaka">
          <div className="absolute inset-[-8.33%]">
            <img alt="" className="block max-w-none size-full" height="35" src={imgPhotoAmaka} width="35" />
          </div>
        </div>
        <div className="absolute left-[206.5px] size-[30px] top-[166px]" data-node-id="473:18227" data-name="Photo/tunde">
          <div className="absolute inset-[-8.33%]">
            <img alt="" className="block max-w-none size-full" height="35" src={imgPhotoTunde} width="35" />
          </div>
        </div>
        <div className="absolute left-[237.5px] size-[30px] top-[166px]" data-node-id="473:18228" data-name="Photo/funke">
          <div className="absolute inset-[-8.33%]">
            <img alt="" className="block max-w-none size-full" height="35" src={imgPhotoFunke} width="35" />
          </div>
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-inter)] font-semibold leading-[normal] left-[206.5px] not-italic text-[#d2452f] text-[13px] text-center top-[206px] tracking-[-0.065px] w-[413px]" data-node-id="473:18229">
          ₦1,500 each
        </p>
        <div className="absolute bg-[#ededea] h-[36px] left-[72.5px] overflow-clip rounded-[18px] top-[242px] w-[128px]" data-node-id="473:18230" data-name="No thanks">
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-inter)] font-semibold leading-[normal] left-[64px] not-italic text-[#1a1a18] text-[12.5px] text-center top-[10.19px] tracking-[-0.0625px] w-[128px]" data-node-id="473:18231">
            No thanks
          </p>
        </div>
        <div className="absolute bg-[#111] h-[36px] left-[212.5px] overflow-clip rounded-[18px] top-[242px] w-[128px]" data-node-id="473:18232" data-name="Add for all 4">
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-inter)] font-semibold leading-[normal] left-[64px] not-italic text-[12.5px] text-center text-white top-[10.19px] tracking-[-0.0625px] w-[128px]" data-node-id="473:18233">
            Add for all 4
          </p>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-dm-mono)] leading-[normal] left-[15px] not-italic text-[#9a9a96] text-[11px] top-[316px] whitespace-nowrap" data-node-id="473:18234">
        08
      </p>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-inter)] font-medium leading-[normal] left-[39px] not-italic text-[#3a3a38] text-[12.5px] top-[314px] tracking-[-0.0625px] whitespace-nowrap" data-node-id="473:18235">
        Popcorn for the group
      </p>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-dm-mono)] leading-[normal] left-[315px] not-italic text-[#9a9a96] text-[10.5px] top-[316px] tracking-[0.42px] uppercase whitespace-nowrap" data-node-id="473:18236">
        UI component
      </p>
    </div>
  );
}
