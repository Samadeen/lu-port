/* Preview markup adapted from the Figma design context. */
/* eslint-disable @next/next/no-img-element */

const fraunces = { fontVariationSettings: '"SOFT" 0, "WONK" 1' } as const;

export default function LemmeThumb() {
  return (
    <div className="bg-[#fbe3d3] h-[280px] overflow-clip relative rounded-[20px] shrink-0 w-[400px]">
      <div className="absolute bg-white content-stretch flex flex-col h-[300px] items-start left-[80px] overflow-clip rounded-[12px] shadow-[0px_10px_24px_0px_rgba(0,0,0,0.12)] top-[30px] w-[240px]">
        <div className="[word-break:break-word] bg-[#f4f2f5] content-stretch flex flex-col gap-[0.8px] items-start leading-[normal] overflow-clip px-[9.6px] py-[5.6px] relative shrink-0 w-full whitespace-nowrap">
          <p className="font-[family-name:var(--font-manrope)] font-bold relative shrink-0 text-[#1e1424] text-[5.2px]">
            Subject: Lemme introduce us.
          </p>
          <p className="font-[family-name:var(--font-manrope)] font-normal relative shrink-0 text-[#5e5266] text-[4.8px]">
            Preview: Two gummies a day, four things they help with, and 15% off to start.
          </p>
        </div>
        <div className="[word-break:break-word] bg-[#efe6f8] content-stretch flex items-center justify-between leading-[normal] px-[12.8px] py-[8.8px] relative shrink-0 text-[#1e1424] w-[240px] whitespace-nowrap">
          <p className="font-[family-name:var(--font-fraunces)] font-black relative shrink-0 text-[12px] tracking-[-0.36px]" style={fraunces}>
            lemme
          </p>
          <div className="content-stretch flex font-[family-name:var(--font-manrope)] font-medium gap-[8px] items-start overflow-clip relative shrink-0 text-[5.2px]">
            <p className="relative shrink-0">Shop</p>
            <p className="relative shrink-0">Bundles</p>
            <p className="relative shrink-0">Quiz</p>
          </div>
        </div>
        <div className="[word-break:break-word] bg-white content-stretch flex flex-col gap-[5.6px] items-start overflow-clip pt-[17.6px] px-[16px] relative shrink-0 w-full">
          <p className="font-[family-name:var(--font-manrope)] font-extrabold leading-[normal] relative shrink-0 text-[#c42e76] text-[4.8px] tracking-[0.576px] whitespace-nowrap">
            WELCOME TO LEMME
          </p>
          <div className="font-[family-name:var(--font-fraunces)] font-black leading-[0] min-w-full relative shrink-0 text-[#1e1424] text-[21.6px] tracking-[-0.432px] w-[min-content]" style={fraunces}>
            <p className="leading-none mb-0">Lemme</p>
            <p className="leading-none">introduce us.</p>
          </div>
          <p className="font-[family-name:var(--font-manrope)] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#5e5266] text-[6.8px] w-[min-content]">{`We make gummies for the things you actually deal with: sleep, bloating, feminine health, skin. Two a day. That's the whole routine.`}</p>
        </div>
        <div className="bg-white h-[168px] overflow-clip relative shrink-0 w-full">
          <div className="absolute left-[-8px] size-[256px] top-[-38px]">
             <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/images/works/row5/68aa4.png" />
          </div>
        </div>
        <div className="bg-[#efe6f8] content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[16px] relative shrink-0 w-full">
          <p className="[word-break:break-word] font-[family-name:var(--font-fraunces)] font-semibold leading-[1.1] relative shrink-0 text-[#1e1424] text-[12px] w-full" style={fraunces}>
            Pick your solution.
          </p>
          <p className="[word-break:break-word] font-[family-name:var(--font-manrope)] font-normal leading-[1.5] relative shrink-0 text-[#5e5266] text-[6px] w-full">
            Every gummy is built around one job, so you only take what you need.
          </p>
          <div className="content-start flex flex-wrap gap-[6.4px] items-start overflow-clip relative shrink-0 w-full">
            <ProductTile
              src="/images/works/row5/00264.png"
              title="Lemme Sleep"
              copy="Fall asleep, stay asleep.* 5 mg melatonin with L-theanine."
            />
            <ProductTile
              src="/images/works/row5/8b266.png"
              title="Lemme Debloat"
              copy="Relief from occasional bloating and gas.*"
            />
            <ProductTile
              src="/images/works/row5/95a5c.png"
              title="Lemme Purr"
              copy="Supports vaginal pH and freshness.* Pineapple flavour."
            />
            <ProductTile
              src="/images/works/row5/2a907.png"
              title="Lemme Glow"
              copy="Biotin and collagen for hair, skin and nails.*"
            />
          </div>
        </div>
        <div className="[word-break:break-word] bg-[#f7c6de] content-stretch flex flex-col gap-[1.6px] items-center overflow-clip px-[16px] py-[11.2px] relative shrink-0 text-[#1e1424] text-center w-full">
          <p className="font-[family-name:var(--font-fraunces)] font-black leading-[normal] relative shrink-0 text-[11.2px] w-full" style={fraunces}>
            2 gummies a day.
          </p>
          <p className="font-[family-name:var(--font-fraunces)] font-normal italic leading-[1.4] relative shrink-0 text-[6.8px] w-full" style={fraunces}>
            No powders, no shakers, no pill you have to psych yourself up for.
          </p>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[6.4px] items-center overflow-clip pb-[19.2px] pt-[17.6px] px-[16px] relative shrink-0 w-full">
          <p className="[word-break:break-word] font-[family-name:var(--font-fraunces)] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#1e1424] text-[12px] text-center w-[min-content]" style={fraunces}>
            Your first order is 15% off.
          </p>
          <div className="bg-[#efe6f8] border-[#8e6fb5] border-[0.6px] border-dashed content-stretch flex items-start overflow-clip px-[9.6px] py-[4.8px] relative rounded-[4.8px] shrink-0">
            <p className="[word-break:break-word] font-[family-name:var(--font-manrope)] font-extrabold leading-[normal] relative shrink-0 text-[#1e1424] text-[8px] tracking-[0.8px] whitespace-nowrap">
              HELLOLEMME
            </p>
          </div>
          <div className="bg-[#1e1424] content-stretch flex items-center justify-center px-[12.8px] py-[6.8px] relative rounded-[399.6px] shrink-0">
            <p className="[word-break:break-word] font-[family-name:var(--font-manrope)] font-bold leading-[normal] relative shrink-0 text-[6.4px] text-white whitespace-nowrap">
              Find my Lemme
            </p>
          </div>
          <p className="[word-break:break-word] font-[family-name:var(--font-manrope)] font-medium leading-[normal] relative shrink-0 text-[#5e5266] text-[5.6px] text-center whitespace-nowrap">
            Not sure where to start? Take the quiz.
          </p>
        </div>
        <div className="[word-break:break-word] bg-[#1e1424] content-stretch flex flex-col gap-[5.6px] items-center pb-[16px] pt-[14.4px] px-[16px] relative shrink-0 w-[240px]">
          <p className="font-[family-name:var(--font-fraunces)] font-black leading-[normal] relative shrink-0 text-[#d6c3ee] text-[10.4px] tracking-[-0.312px] whitespace-nowrap" style={fraunces}>
            lemme
          </p>
          <p className="font-[family-name:var(--font-manrope)] font-medium leading-[normal] relative shrink-0 text-[#e9e1f2] text-[5.2px] text-center whitespace-pre">{`Shop   ·   Take the quiz   ·   Instagram   ·   TikTok`}</p>
          <p className="font-[family-name:var(--font-manrope)] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#b9aec4] text-[4.4px] text-center w-[min-content]">
            *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.
          </p>
          <div className="font-[family-name:var(--font-manrope)] font-normal leading-[0] min-w-full relative shrink-0 text-[#b9aec4] text-[4.4px] text-center w-[min-content] whitespace-pre-wrap">
            <p className="leading-[1.6] mb-0">Concept email by Ugonwa Ohagwasi. Not affiliated with Lemme. Offer and code are illustrative.</p>
            <p className="leading-[1.6]">{`Unsubscribe   ·   Manage preferences`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductTile({ src, title, copy }: { src: string; title: string; copy: string }) {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[2.4px] items-start pb-[7.2px] pt-[4.8px] px-[6.4px] relative rounded-[8px] shrink-0 w-[100.8px]">
      <div className="h-[80px] relative rounded-[5.6px] shrink-0 w-[89.6px]">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[5.6px]">
          <div className="absolute bg-[#f6f0fb] inset-0 rounded-[5.6px]" />
           <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-contain rounded-[5.6px] size-full" src={src} />
        </div>
      </div>
      <p className="[word-break:break-word] font-[family-name:var(--font-fraunces)] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#1e1424] text-[8px] w-[min-content]" style={fraunces}>
        {title}
      </p>
      <p className="[word-break:break-word] font-[family-name:var(--font-manrope)] font-normal leading-[1.4] min-w-full relative shrink-0 text-[#5e5266] text-[5.6px] w-[min-content]">
        {copy}
      </p>
      <p className="[word-break:break-word] font-[family-name:var(--font-manrope)] font-bold leading-[normal] min-w-full relative shrink-0 text-[#1e1424] text-[5.6px] w-[min-content]">
        $30
      </p>
    </div>
  );
}
