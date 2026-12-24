import { workPath } from "../content";
import WorkCard, { WorkThumb } from "./work-card";

export default function WorkRowAlawee() {
  return (
    <section data-works-row className="bg-[#f6f2ec] px-5 pb-0 pt-10 lg:px-20 lg:pb-0 lg:pt-16">
      <div
        data-works-grid
        className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-3"
      >
        <WorkCard
          category="product"
          meta="Fintech · Redesign"
          title="Alawee"
          description="An allowance app for parents and university students. 2023 case study, redesigned in 2026."
          action="Read the redesign →"
          href={workPath("alawee")}
          preview={
            <WorkThumb
              src="/images/works/thumbs/alawee.png"
              alt="Alawee allowance app preview"
            />
          }
        />
        <WorkCard
          category="product"
          meta="Delivery · Redesign"
          title="Early Logistics"
          description="Send a package and share live tracking. Research from 2023, redesigned in 2026."
          action="Read the redesign →"
          href={workPath("early-logistics")}
          preview={
            <WorkThumb
              src="/images/works/thumbs/early-logistics.png"
              alt="Early Logistics delivery app preview"
            />
          }
        />
        <WorkCard
          category="web"
          meta="Website · Concept"
          title="Halden & Vale"
          description="Listings, property detail and floor plans for a real estate agency."
          action="See the designs →"
          href={workPath("halden-vale")}
          preview={
            <WorkThumb
              src="/images/works/thumbs/halden-vale.png"
              alt="Halden and Vale real estate site preview"
            />
          }
        />
      </div>
    </section>
  );
}
