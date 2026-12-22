import { workPath } from "../content";
import WorkCard from "./work-card";
import BatonThumb from "./baton-thumb";
import DogearThumb from "./dogear-thumb";
import NmaThumb from "./nma-thumb";
import { WorksThumbStage } from "./works-preview";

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
            <WorksThumbStage>
              <NmaThumb />
            </WorksThumbStage>
          }
        />
        <WorkCard
          category="product"
          meta="Workplace · Prototype"
          title="Baton"
          description="When someone leaves, their knowledge shouldn’t. A handover tool for both sides."
          action="See the project →"
          preview={
            <WorksThumbStage>
              <BatonThumb />
            </WorksThumbStage>
          }
        />
        <WorkCard
          category="product"
          meta="Reading · Prototype"
          title="Dogear"
          description="A reading platform that pays indie authors, on iPhone, iPhone Duo and iPad."
          action="See the project →"
          preview={
            <WorksThumbStage>
              <DogearThumb />
            </WorksThumbStage>
          }
        />
      </div>
    </section>
  );
}
