import { workPath } from "@/src/modules/works/content";
import WorkCard, { SecondPostThumb, WorkThumb } from "./work-card";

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
            <WorkThumb
              src="/images/works/thumbs/redue.png"
              alt="Re:Due invoice follow-up preview"
              preload
            />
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
            <WorkThumb
              src="/images/works/thumbs/countersign.png"
              alt="Countersign support queue preview"
              preload
            />
          }
        />
      </div>
    </section>
  );
}
