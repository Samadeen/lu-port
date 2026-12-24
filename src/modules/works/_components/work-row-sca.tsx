import { workPath } from "../content";
import WorkCard, { WorkThumb } from "./work-card";

export default function WorkRowSca() {
  return (
    <section data-works-row className="bg-[#f6f2ec] px-5 pb-0 pt-10 lg:px-20 lg:pb-0 lg:pt-16">
      <div
        data-works-grid
        className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-3"
      >
        <WorkCard
          category="web"
          meta="Website · Volunteer project"
          title="SCA Lagos"
          description="A website revamp for She Code Africa Lagos, built to show the community’s impact."
          action="Open the prototype →"
          preview={
            <WorkThumb
              src="/images/works/thumbs/sca-lagos.png"
              alt="SCA Lagos website preview"
            />
          }
        />
        <WorkCard
          category="email"
          meta="Email · Lifecycle system"
          title="Nma Cleaning Co."
          description="Nine booking emails, coded to work in Gmail, Outlook and dark mode."
          action="See the emails →"
          href={workPath("nma-emails")}
          preview={
            <WorkThumb
              src="/images/works/thumbs/nma-emails.png"
              alt="Nma Cleaning Co. booking emails preview"
            />
          }
        />
        <WorkCard
          category="email"
          meta="Email · Unsolicited concept"
          title="Lemme"
          description="A lifecycle email series where every email has a reason to exist."
          action="See the emails →"
          href={workPath("lemme")}
          preview={
            <WorkThumb
              src="/images/works/thumbs/lemme.png"
              alt="Lemme welcome email preview"
            />
          }
        />
      </div>
    </section>
  );
}
