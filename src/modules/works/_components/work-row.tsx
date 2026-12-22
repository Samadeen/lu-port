import {
  CountersignPreview,
  ReDuePreview,
} from "@/src/modules/home/_components/selected-work/selected-work-previews";
import { workPath } from "@/src/modules/works/content";
import WorkCard, { SecondPostThumb } from "./work-card";
import WorksPreview from "./works-preview";

export default function WorkRow() {
  return (
    <section data-works-row className="bg-[#f6f2ec] px-5 pb-0 lg:px-20 lg:pb-0 lg:pt-14">
      <div
        data-works-grid
        className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-3"
      >
        <WorkCard
          category="product"
          meta="Ecommerce · Case study · Live prototype"
          title="Second Post"
          description="A returns portal where a wrong size becomes a swap, not a lost sale."
          action="Read the case study →"
          href={workPath("second-post")}
          preview={<SecondPostThumb preload />}
        />
        <WorkCard
          category="product"
          meta="Freelance finance · Case study"
          title="Re:Due"
          description="Invoice follow-ups for freelancers, shaped by a survey of 23."
          action="Read the case study →"
          href={workPath("redue")}
          preview={
            <div className="absolute inset-0 bg-[#fbe3d3]">
              <WorksPreview width={560} height={350}>
                <ReDuePreview />
              </WorksPreview>
            </div>
          }
        />
        <WorkCard
          category="product"
          meta="AI workflows · Case study"
          title="Countersign"
          description="AI agents handle routine support. A person signs off anything that costs money or trust."
          action="Read the case study →"
          href={workPath("countersign")}
          preview={
            <div className="absolute inset-0 bg-[#e9e1f7]">
              <WorksPreview width={566.667} height={354.167}>
                <div className="relative h-[354.167px] w-[566.667px]">
                  <CountersignPreview />
                </div>
              </WorksPreview>
            </div>
          }
        />
      </div>
    </section>
  );
}
