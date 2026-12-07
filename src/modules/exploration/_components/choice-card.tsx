/* Preview markup adapted from the Figma design context. */
/* eslint-disable @next/next/no-img-element */

const img3DGem = "/images/exploration/choice/81d6f.png";
const imgEllipse = "/images/exploration/choice/4f810.svg";

export default function ChoiceCard() {
  return (
    <div className="bg-[#15131a] overflow-clip relative rounded-[20px] size-full" data-node-id="473:18173" data-name="Card · A choice with a clock on it">
      <div className="absolute h-[420px] left-0 overflow-clip top-0 w-[413px]" data-node-id="473:18174" data-name="Stage">
        <div className="absolute left-[46.5px] size-[320px] top-[-120px]" data-node-id="473:18175" data-name="Ellipse">
          <div className="absolute inset-[-25%]">
            <img alt="" className="block max-w-none size-full" src={imgEllipse} />
          </div>
        </div>
        <div className="absolute left-[180.5px] size-[52px] top-[36px]" data-node-id="473:18176" data-name="3D · gem">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img3DGem} />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-inter)] font-semibold leading-[normal] left-[206.5px] not-italic text-[#f2a0b8] text-[12px] text-center top-[104px] tracking-[-0.06px] w-[413px]" data-node-id="473:18177">
          Zara
        </p>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-inter)] font-medium leading-[1.4] left-[206.5px] not-italic text-[15px] text-center text-white top-[124px] tracking-[-0.075px] w-[301px]" data-node-id="473:18178">
          “So… are you coming to the launch party, or do I have to drag you there?”
        </p>
        <div className="absolute bg-[rgba(255,255,255,0.15)] h-[3px] left-[96px] rounded-[2px] top-[196px] w-[221px]" data-node-id="473:18179" data-name="Rectangle" />
        <div className="absolute bg-[#f2a0b8] h-[3px] left-[96px] rounded-[2px] top-[196px] w-[140px]" data-node-id="473:18180" data-name="Rectangle" />
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-dm-mono)] leading-[normal] left-[206.5px] not-italic text-[#f2a0b8] text-[10.5px] text-center top-[206px] w-[413px]" data-node-id="473:18181">
          0:08
        </p>
        <div className="absolute bg-[#22202a] h-[42px] left-[56px] overflow-clip rounded-[21px] top-[236px] w-[301px]" data-node-id="473:18182" data-name="Choice">
          <p className="[word-break:break-word] absolute font-[family-name:var(--font-inter)] font-medium leading-[normal] left-[18px] not-italic text-[13px] text-white top-[12px] tracking-[-0.065px] whitespace-nowrap" data-node-id="473:18183">
            Wouldn’t miss it
          </p>
        </div>
        <div className="absolute bg-[#2a2140] border border-[#b79cf2] border-solid h-[42px] left-[56px] overflow-clip rounded-[21px] top-[286px] w-[301px]" data-node-id="473:18184" data-name="Choice">
          <p className="[word-break:break-word] absolute font-[family-name:var(--font-inter)] font-medium leading-[normal] left-[17px] not-italic text-[13px] text-white top-[11px] tracking-[-0.065px] whitespace-nowrap" data-node-id="473:18185">
            Only if you dance with me
          </p>
          <div className="absolute bg-[#b79cf2] h-[24px] left-[238px] overflow-clip rounded-[12px] top-[8px] w-[50px]" data-node-id="473:18186" data-name="Cost">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-[family-name:var(--font-inter)] font-semibold leading-[normal] left-[25px] not-italic text-[#15131a] text-[11px] text-center top-[5px] tracking-[-0.055px] w-[50px]" data-node-id="473:18187">
              ◆ 18
            </p>
          </div>
        </div>
        <div className="absolute bg-[#22202a] h-[42px] left-[56px] overflow-clip rounded-[21px] top-[336px] w-[301px]" data-node-id="473:18188" data-name="Choice">
          <p className="[word-break:break-word] absolute font-[family-name:var(--font-inter)] font-medium leading-[normal] left-[18px] not-italic text-[13px] text-white top-[12px] tracking-[-0.065px] whitespace-nowrap" data-node-id="473:18189">
            Smile, say nothing
          </p>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-dm-mono)] leading-[normal] left-[16px] not-italic text-[#6d6878] text-[11px] top-[437px] whitespace-nowrap" data-node-id="473:18190">
        06
      </p>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-inter)] font-medium leading-[normal] left-[40px] not-italic text-[#e9e6f0] text-[12.5px] top-[435px] tracking-[-0.0625px] whitespace-nowrap" data-node-id="473:18191">
        A choice with a clock on it
      </p>
      <p className="[word-break:break-word] absolute font-[family-name:var(--font-dm-mono)] leading-[normal] left-[330px] not-italic text-[#6d6878] text-[10.5px] top-[437px] tracking-[0.42px] uppercase whitespace-nowrap" data-node-id="473:18192">
        Story game
      </p>
    </div>
  );
}
