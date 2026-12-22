import { workPath } from "../content";
import WorkCard, { LadleThumb } from "./work-card";
import CoverlineThumb from "./coverline-thumb";
import GrazaThumb from "./graza-thumb";
import { WorksThumbStage } from "./works-preview";

export default function WorkRowGraza() {
  return (
    <section data-works-row className="bg-[#f6f2ec] px-5 pb-0 pt-10 lg:px-20 lg:pb-0 lg:pt-16">
      <div
        data-works-grid
        className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-3"
      >
        <WorkCard
          category="email"
          meta="Email · Unsolicited concept"
          title="Graza"
          description="Six emails, each built on one thing the reader does, from a staff badge to a scratch ticket."
          action="See the emails →"
          preview={
            <WorksThumbStage>
              <GrazaThumb />
            </WorksThumbStage>
          }
        />
        <WorkCard
          category="product"
          meta="Subscriptions · Case study"
          title="Ladle"
          description="A meal kit cancel flow that asks why you’re leaving, then lets you go cleanly."
          action="Read the case study →"
          href={workPath("ladle")}
          preview={<LadleThumb />}
        />
        <WorkCard
          category="product"
          meta="Operations · Case study · Live demo"
          title="Coverline"
          description="Near-expiry calls become warehouse tasks with an owner and a count."
          action="Read the case study →"
          href={workPath("coverline")}
          preview={
            <WorksThumbStage>
              <CoverlineThumb />
            </WorksThumbStage>
          }
        />
      </div>
    </section>
  );
}
