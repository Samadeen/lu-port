import { workPath } from "../content";
import WorkCard, { WorkThumb } from "./work-card";

export default function WorkRowNma() {
  return (
    <section data-works-row className="bg-[#f6f2ec] px-5 pb-0 pt-10 lg:px-20 lg:pb-0 lg:pt-16">
      <div
        data-works-grid
        className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-3"
      >
        <WorkCard
          category="web"
          meta="Website · Case study · Live site"
          title="Nma Cleaning Co."
          description="A booking site for a cleaning company: two cities, two calendars."
          action="Read the case study →"
          href={workPath("nma")}
          preview={
            <WorkThumb
              src="/images/works/thumbs/nma.png"
              alt="Nma Cleaning Co. booking site preview"
            />
          }
        />
        <WorkCard
          category="product"
          meta="Workplace · Prototype"
          title="Baton"
          description="When someone leaves, their knowledge shouldn’t. A handover tool for both sides."
          action="See the project →"
          href={workPath("baton")}
          preview={
            <WorkThumb
              src="/images/works/thumbs/baton.png"
              alt="Baton handover dashboard preview"
            />
          }
        />
        <WorkCard
          category="product"
          meta="Reading · Prototype"
          title="Dogear"
          description="A reading platform that pays indie authors, on iPhone, iPhone Duo and iPad."
          action="See the project →"
          href={workPath("dogear")}
          preview={
            <WorkThumb
              src="/images/works/thumbs/dogear.png"
              alt="Dogear reading app preview"
            />
          }
        />
      </div>
    </section>
  );
}
