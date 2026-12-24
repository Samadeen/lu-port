import { workPath } from "../content";
import WorkCard, { SecondPostEmailsThumb, WorkThumb } from "./work-card";

export default function WorkRowArami() {
  return (
    <section data-works-row className="bg-[#f6f2ec] px-5 pb-10 pt-10 lg:px-20 lg:pb-0 lg:pt-16">
      <div
        data-works-grid
        className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-3"
      >
        <WorkCard
          category="email"
          meta="Email · Redesign concept"
          title="Arami Essentials"
          description="Welcome, offer, refill reminder and a quiet sell for a skincare brand."
          action="See the emails →"
          href={workPath("arami")}
          preview={
            <WorkThumb
              src="/images/works/thumbs/arami.png"
              alt="Arami Essentials email preview"
            />
          }
        />
        <WorkCard
          category="email"
          meta="Email · Transactional system"
          title="Second Post"
          description="Ten return emails, from the code to the refund, quiet unless something changes."
          action="See the emails →"
          href={workPath("second-post-emails")}
          preview={<SecondPostEmailsThumb />}
        />
        <WorkCard
          category="email"
          meta="Email · Redesign concept"
          title="Jumia Nigeria"
          description="Phones Week, price drop, cart reminder and order confirmed, designed phone first."
          action="See the emails →"
          href={workPath("jumia")}
          preview={
            <WorkThumb
              src="/images/works/thumbs/jumia.png"
              alt="Jumia Nigeria Phones Week email preview"
            />
          }
        />
      </div>
    </section>
  );
}
