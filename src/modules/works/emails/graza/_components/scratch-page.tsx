/* Email markup adapted from the Figma design context. */
/* eslint-disable @next/next/no-img-element */

const imgScratchPageScratching = "/images/works/graza/scratch/986227db7a32952c.png";
const imgGrazaLogo = "/images/works/graza/scratch/6bc8f1e7c3b41ec4.png";
const imgTicket = "/images/works/graza/scratch/a132b485d70d6144.png";
const imgFoilHalfScratched = "/images/works/graza/scratch/foil-half-scratched.png";
const imgMarkTape = "/images/works/graza/scratch/c10ccd536171779e.svg";
const imgMarkTape1 = "/images/works/graza/scratch/caa6adb36e939876.svg";
const imgMarkStamp = "/images/works/graza/scratch/bcd436e61b91830a.svg";

export default function GrazaScratchPage() {
  return (
    <div className="content-stretch mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] items-start pt-[120px] px-0 min-[438px]:px-6 lg:px-20 relative" data-node-id="714:9333" data-name="Section · Scratch page">
      <p className="[word-break:break-word] px-6 min-[438px]:px-0 font-[family-name:var(--font-gelasio)] font-medium leading-[1.3] relative shrink-0 text-[#e5474d] text-[12px] tracking-[8%] max-[437px]:whitespace-normal whitespace-nowrap" data-node-id="714:9334">
        THE SCRATCH PAGE · DESIGNED, NOT BUILT
      </p>
      <p className="[word-break:break-word] px-6 min-[438px]:px-0 font-[family-name:var(--font-manrope)] font-normal leading-[1.55] relative shrink-0 text-[#5e5954] text-[18px] w-full max-w-[720px]" data-node-id="714:9335">
        Email 5C links to a web page where the ticket is scratched. Three states: scratching, a win and an 86’d.
      </p>
      <div className="content-stretch flex flex-col items-start gap-12 pt-[16px] lg:flex-row lg:justify-between lg:gap-0 relative w-full" data-node-id="714:9336" data-name="Row">
        <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0" data-node-id="714:9337" data-name="Scratch · Scratching">
          <p className="[word-break:break-word] px-6 min-[438px]:px-0 font-[family-name:var(--font-schibsted)] font-extrabold leading-[1.1] relative shrink-0 text-[#1a1714] text-[24px] tracking-[-1%] whitespace-nowrap" data-node-id="714:9338">
            Scratching
          </p>
          <div className="bg-size-[540.0000214576721px_540.0000214576721px] bg-top-left content-stretch flex flex-col h-[844px] items-start overflow-clip relative shrink-0 w-[390px]" data-node-id="714:9339" style={{ backgroundImage: `url("${imgScratchPageScratching}")` }} data-name="Scratch page · Scratching">
            <div className="bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex items-center justify-center overflow-clip pb-[10px] pt-[50px] px-[20px] relative shrink-0 w-full" data-node-id="714:9340" data-name="Top bar">
              <div className="bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex flex-col items-center py-[15.4px] relative shrink-0 w-[330px]" data-node-id="714:9341" data-name="Logo bar">
                <div className="bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex items-start px-[11px] py-[7.7px] relative rounded-[6.6px] shrink-0" data-node-id="I714:9341;18:39" data-name="Logo">
                  <div className="h-[24.2px] relative shrink-0 w-[88px]" data-node-id="I714:9341;18:39;18:23" data-name="Graza logo">
                    <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgGrazaLogo} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-center justify-center min-h-px px-[20px] py-[28px] relative w-full" data-node-id="714:9342" data-name="Body">
              <div className="graza-ticket bg-size-[400px_400px] bg-top-left content-stretch drop-shadow-[0px_6px_7px_#33261447] flex flex-col gap-[12px] items-start p-[16px] relative shrink-0 w-full" data-node-id="714:9343" style={{ backgroundImage: `url("${imgTicket}")` }} data-name="Ticket">
                <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[22px] not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="714:9344" data-name="Frame">
                  <p className="font-[family-name:var(--font-courier)] font-bold relative shrink-0 text-[16px] text-[#3c422e] tracking-[8%]" data-node-id="714:9345">
                    TODAY’S SPECIAL
                  </p>
                  <p className="font-[family-name:var(--font-courier)] font-normal relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#5c6350)] tracking-[4%]" data-node-id="714:9346">
                    DEC 01
                  </p>
                </div>
                <div className="bg-[var(--color-bg-signature,#d1e030)] h-[240px] overflow-clip relative rounded-[6px] shrink-0 w-full" data-node-id="714:9347" data-name="Scratch area">
                  <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-archivo)] font-black font-black leading-[38px] left-[158px] text-[60px] text-[#3c422e] text-center top-[22px] tracking-[-2%] uppercase whitespace-nowrap" data-node-id="714:9348" style={{ fontVariationSettings: '"wdth" 100' }}>
                    15% OFF
                  </p>
                  <div className="absolute h-[240px] left-0 top-0 w-[318px]" data-node-id="714:9349" data-name="Foil (half scratched)">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFoilHalfScratched} />
                  </div>
                </div>
                <div className="absolute flex h-[68.276px] items-center justify-center left-[-55.14px] top-[-5px] w-[75.425px]" data-node-id="714:9350">
                  <div className="flex-none rotate-40">
                    <div className="h-[22px] relative w-[80px]" data-name="Mark/Tape">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarkTape} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex h-[68.276px] items-center justify-center left-[309px] top-[-46.42px] w-[75.425px]" data-node-id="714:9351">
                  <div className="-rotate-40 flex-none">
                    <div className="h-[22px] relative w-[80px]" data-name="Mark/Tape">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarkTape1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-[family-name:var(--font-instrument)] leading-[0] not-italic relative shrink-0 text-[32px] text-[#3c422e] text-center tracking-[-1%] whitespace-nowrap" data-node-id="714:9352">
                <span className="leading-[44px]">{`Scratch with `}</span>
                <span className="font-[family-name:var(--font-instrument)] italic italic leading-[44px]">your finger</span>
              </p>
              <p className="[word-break:break-word] font-[family-name:var(--font-archivo)] font-normal leading-[24px] relative shrink-0 text-[15px] text-[color:var(--color-text-secondary,#5c6350)] text-center whitespace-nowrap" data-node-id="714:9353" style={{ fontVariationSettings: '"wdth" 100' }}>
                Or tap and hold to scratch faster.
              </p>
              <div className="bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="714:9354" data-name="Frame">
                <p className="[word-break:break-word] font-[family-name:var(--font-courier)] font-bold leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#5c6350)] tracking-[6%] uppercase whitespace-nowrap" data-node-id="714:9355">
                  ONE TICKET A DAY · NEXT ONE TOMORROW
                </p>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] px-6 min-[438px]:px-0 font-[family-name:var(--font-manrope)] font-normal leading-[1.5] relative shrink-0 text-[#5e5954] text-[15px] w-[390px]" data-node-id="714:9356">
            Scratch with your finger. One ticket per person per day.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0" data-node-id="714:9357" data-name="Scratch · Win">
          <p className="[word-break:break-word] px-6 min-[438px]:px-0 font-[family-name:var(--font-schibsted)] font-extrabold leading-[1.1] relative shrink-0 text-[#1a1714] text-[24px] tracking-[-1%] whitespace-nowrap" data-node-id="714:9358">
            Win
          </p>
          <div className="bg-size-[540.0000214576721px_540.0000214576721px] bg-top-left content-stretch flex flex-col h-[844px] items-start overflow-clip relative shrink-0 w-[390px]" data-node-id="714:9359" style={{ backgroundImage: `url("${imgScratchPageScratching}")` }} data-name="Scratch page · Win">
            <div className="bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex items-center justify-center overflow-clip pb-[10px] pt-[50px] px-[20px] relative shrink-0 w-full" data-node-id="714:9360" data-name="Top bar">
              <div className="bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex flex-col items-center py-[15.4px] relative shrink-0 w-[330px]" data-node-id="714:9361" data-name="Logo bar">
                <div className="bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex items-start px-[11px] py-[7.7px] relative rounded-[6.6px] shrink-0" data-node-id="I714:9361;18:39" data-name="Logo">
                  <div className="h-[24.2px] relative shrink-0 w-[88px]" data-node-id="I714:9361;18:39;18:23" data-name="Graza logo">
                    <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgGrazaLogo} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-center justify-center min-h-px px-[20px] py-[28px] relative w-full" data-node-id="714:9362" data-name="Body">
              <div className="graza-ticket bg-size-[400px_400px] bg-top-left content-stretch drop-shadow-[0px_6px_7px_#33261447] flex flex-col gap-[12px] items-start p-[16px] relative shrink-0 w-full" data-node-id="714:9363" style={{ backgroundImage: `url("${imgTicket}")` }} data-name="Ticket">
                <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[22px] not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="714:9364" data-name="Frame">
                  <p className="font-[family-name:var(--font-courier)] font-bold relative shrink-0 text-[16px] text-[#3c422e] tracking-[8%]" data-node-id="714:9365">
                    TODAY’S SPECIAL
                  </p>
                  <p className="font-[family-name:var(--font-courier)] font-normal relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#5c6350)] tracking-[4%]" data-node-id="714:9366">
                    DEC 01
                  </p>
                </div>
                <div className="[word-break:break-word] bg-[var(--color-bg-signature,#d1e030)] content-stretch flex flex-col gap-[4px] items-center justify-center overflow-clip relative rounded-[6px] shrink-0 text-[#3c422e] w-full whitespace-nowrap" data-node-id="714:9367" data-name="Scratch area">
                  <p className="font-[family-name:var(--font-courier)] font-bold leading-[16px] not-italic relative shrink-0 text-[12px] tracking-[10%] uppercase" data-node-id="714:9368">
                    YOU WON
                  </p>
                  <p className="font-[family-name:var(--font-archivo)] font-black font-black leading-[80px] relative shrink-0 text-[64px] tracking-[-3%] uppercase" data-node-id="714:9369" style={{ fontVariationSettings: '"wdth" 100' }}>
                    15% OFF
                  </p>
                  <p className="font-[family-name:var(--font-instrument)] italic italic leading-[56px] relative shrink-0 text-[34px]" data-node-id="714:9370">
                    any gift set
                  </p>
                </div>
                <div className="absolute flex h-[68.276px] items-center justify-center left-[-55.14px] top-[-5px] w-[75.425px]" data-node-id="714:9371">
                  <div className="flex-none rotate-40">
                    <div className="h-[22px] relative w-[80px]" data-name="Mark/Tape">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarkTape} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex h-[68.276px] items-center justify-center left-[309px] top-[-46.42px] w-[75.425px]" data-node-id="714:9372">
                  <div className="-rotate-40 flex-none">
                    <div className="h-[22px] relative w-[80px]" data-name="Mark/Tape">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarkTape1} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex h-[55.12px] items-center justify-center left-[220.03px] top-[186px] w-[124.078px]" data-node-id="714:9373">
                  <div className="flex-none rotate-7">
                    <div className="h-[40.8px] relative w-[120px]" data-name="Kitchen call stamp">
                      <div className="absolute h-[40.8px] left-0 top-0 w-[120px]" data-node-id="I714:9373;47:31" data-name="Mark/Stamp">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarkStamp} />
                      </div>
                      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-courier)] font-bold h-[40.8px] justify-center leading-[0] left-[60px] not-italic text-[12px] text-[#3c422e] text-center top-[20.4px] tracking-[10%] w-[120px]" data-node-id="I714:9373;47:33">
                        <p className="leading-[13.2px]">ORDER UP!</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="graza-ticket content-stretch flex gap-[10px] items-center px-[16px] py-[14px] relative shrink-0 w-full" data-node-id="714:9374" data-name="Code">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-[family-name:var(--font-courier)] font-bold gap-[2px] items-start min-w-px not-italic overflow-clip relative whitespace-nowrap" data-node-id="714:9375" data-name="Frame">
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#5c6350)] tracking-[8%] uppercase" data-node-id="714:9376">
                    YOUR CODE · ONE USE
                  </p>
                  <p className="leading-[22px] relative shrink-0 text-[22px] text-[#3c422e] tracking-[10%]" data-node-id="714:9377">
                    FIRE-7K2Q
                  </p>
                </div>
                <div className="bg-[var(--color-bg-ink,#3c422e)] content-stretch flex items-start overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="714:9378" data-name="Frame">
                  <p className="[word-break:break-word] font-[family-name:var(--font-courier)] font-bold leading-[18px] not-italic relative shrink-0 text-[13px] text-[color:var(--color-text-on-dark,#fffaf4)] whitespace-nowrap" data-node-id="714:9379">
                    COPY
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] font-[family-name:var(--font-archivo)] font-normal leading-[0] relative shrink-0 text-[15px] text-[color:var(--color-text-secondary,#5c6350)] text-center whitespace-nowrap" data-node-id="714:9380" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[24px] mb-0">Use it on any gift set by Dec 14.</p>
                <p className="leading-[24px]">Keep scratching. Every win is a new code.</p>
              </div>
              <div className="bg-[var(--color-bg-ink,#3c422e)] content-stretch flex items-start justify-center overflow-clip px-[24px] py-[15px] relative rounded-[999px] shrink-0 w-full" data-node-id="714:9381" data-name="Button">
                <p className="[word-break:break-word] font-[family-name:var(--font-courier)] font-bold leading-[18px] not-italic relative shrink-0 text-[15px] text-[color:var(--color-text-on-dark,#fffaf4)] whitespace-nowrap" data-node-id="714:9382">
                  SHOP GIFT SETS
                </p>
              </div>
              <div className="border border-[#3c422e] border-solid content-stretch flex items-start justify-center overflow-clip px-[24px] py-[15px] relative rounded-[999px] shrink-0 w-full" data-node-id="714:9383" data-name="Button">
                <p className="[word-break:break-word] font-[family-name:var(--font-courier)] font-bold leading-[18px] not-italic relative shrink-0 text-[15px] text-[#3c422e] whitespace-nowrap" data-node-id="714:9384">
                  SHARE MY WIN
                </p>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] px-6 min-[438px]:px-0 font-[family-name:var(--font-manrope)] font-normal leading-[1.5] relative shrink-0 text-[#5e5954] text-[15px] w-[390px]" data-node-id="714:9385">
            A prize and a code, one code per order.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0" data-node-id="714:9386" data-name="Scratch · 86’d">
          <p className="[word-break:break-word] px-6 min-[438px]:px-0 font-[family-name:var(--font-schibsted)] font-extrabold leading-[1.1] relative shrink-0 text-[#1a1714] text-[24px] tracking-[-1%] whitespace-nowrap" data-node-id="714:9387">
            86’d
          </p>
          <div className="bg-size-[540.0000214576721px_540.0000214576721px] bg-top-left content-stretch flex flex-col h-[844px] items-start overflow-clip relative shrink-0 w-[390px]" data-node-id="714:9388" style={{ backgroundImage: `url("${imgScratchPageScratching}")` }} data-name="Scratch page · 86’d">
            <div className="bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex items-center justify-center overflow-clip pb-[10px] pt-[50px] px-[20px] relative shrink-0 w-full" data-node-id="714:9389" data-name="Top bar">
              <div className="bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex flex-col items-center py-[15.4px] relative shrink-0 w-[330px]" data-node-id="714:9390" data-name="Logo bar">
                <div className="bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex items-start px-[11px] py-[7.7px] relative rounded-[6.6px] shrink-0" data-node-id="I714:9390;18:39" data-name="Logo">
                  <div className="h-[24.2px] relative shrink-0 w-[88px]" data-node-id="I714:9390;18:39;18:23" data-name="Graza logo">
                    <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgGrazaLogo} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-center justify-center min-h-px px-[20px] py-[28px] relative w-full" data-node-id="714:9391" data-name="Body">
              <div className="graza-ticket bg-size-[400px_400px] bg-top-left content-stretch drop-shadow-[0px_6px_7px_#33261447] flex flex-col gap-[12px] items-start p-[16px] relative shrink-0 w-full" data-node-id="714:9392" style={{ backgroundImage: `url("${imgTicket}")` }} data-name="Ticket">
                <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[22px] not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="714:9393" data-name="Frame">
                  <p className="font-[family-name:var(--font-courier)] font-bold relative shrink-0 text-[16px] text-[#3c422e] tracking-[8%]" data-node-id="714:9394">
                    TODAY’S SPECIAL
                  </p>
                  <p className="font-[family-name:var(--font-courier)] font-normal relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#5c6350)] tracking-[4%]" data-node-id="714:9395">
                    DEC 01
                  </p>
                </div>
                <div className="[word-break:break-word] bg-[var(--color-bg-ink,#3c422e)] content-stretch flex flex-col gap-[2px] items-center justify-center overflow-clip relative rounded-[6px] shrink-0 w-full whitespace-nowrap" data-node-id="714:9396" data-name="Scratch area">
                  <p className="font-[family-name:var(--font-archivo)] font-black font-black leading-[80px] relative shrink-0 text-[84px] text-[color:var(--color-bg-heat,#e0532b)] tracking-[-3%] uppercase" data-node-id="714:9397" style={{ fontVariationSettings: '"wdth" 100' }}>
                    86’d
                  </p>
                  <p className="font-[family-name:var(--font-instrument)] italic italic leading-[56px] relative shrink-0 text-[30px] text-[color:var(--color-text-on-dark,#fffaf4)]" data-node-id="714:9398">
                    Nothing today, chef.
                  </p>
                </div>
                <div className="absolute flex h-[68.276px] items-center justify-center left-[-55.14px] top-[-5px] w-[75.425px]" data-node-id="714:9399">
                  <div className="flex-none rotate-40">
                    <div className="h-[22px] relative w-[80px]" data-name="Mark/Tape">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarkTape} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex h-[68.276px] items-center justify-center left-[309px] top-[-46.42px] w-[75.425px]" data-node-id="714:9400">
                  <div className="-rotate-40 flex-none">
                    <div className="h-[22px] relative w-[80px]" data-name="Mark/Tape">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarkTape1} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] bg-[var(--color-bg-canvas,#f6e6d9)] content-stretch flex flex-col font-[family-name:var(--font-courier)] font-bold gap-[4px] items-center not-italic overflow-clip px-[16px] py-[14px] relative rounded-[8px] shrink-0 tracking-[8%] w-full whitespace-nowrap" data-node-id="714:9401" data-name="Countdown">
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#5c6350)] uppercase" data-node-id="714:9402">
                  NEXT TICKET IN
                </p>
                <p className="leading-[22px] relative shrink-0 text-[26px] text-[#3c422e]" data-node-id="714:9403">
                  14 : 22 : 07
                </p>
              </div>
              <p className="[word-break:break-word] font-[family-name:var(--font-archivo)] font-normal leading-[24px] relative shrink-0 text-[15px] text-[color:var(--color-text-secondary,#5c6350)] text-center whitespace-nowrap" data-node-id="714:9404" style={{ fontVariationSettings: '"wdth" 100' }}>
                It’s in tomorrow’s email. 13 tickets left.
              </p>
              <div className="bg-[var(--color-bg-ink,#3c422e)] content-stretch flex items-start justify-center overflow-clip px-[24px] py-[15px] relative rounded-[999px] shrink-0 w-full" data-node-id="714:9405" data-name="Button">
                <p className="[word-break:break-word] font-[family-name:var(--font-courier)] font-bold leading-[18px] not-italic relative shrink-0 text-[15px] text-[color:var(--color-text-on-dark,#fffaf4)] whitespace-nowrap" data-node-id="714:9406">
                  SHARE MY LOSS
                </p>
              </div>
              <div className="border border-[#3c422e] border-solid content-stretch flex items-start justify-center overflow-clip px-[24px] py-[15px] relative rounded-[999px] shrink-0 w-full" data-node-id="714:9407" data-name="Button">
                <p className="[word-break:break-word] font-[family-name:var(--font-courier)] font-bold leading-[18px] not-italic relative shrink-0 text-[15px] text-[#3c422e] whitespace-nowrap" data-node-id="714:9408">
                  SHOP GIFT SETS ANYWAY
                </p>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] px-6 min-[438px]:px-0 font-[family-name:var(--font-manrope)] font-normal leading-[1.5] relative shrink-0 text-[#5e5954] text-[15px] w-[390px]" data-node-id="714:9409">
            Nothing today, with a countdown to tomorrow’s ticket.
          </p>
        </div>
      </div>
    </div>
  );
}
