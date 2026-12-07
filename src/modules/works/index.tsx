import WorkFilters from "./_components/work-filters";
import WorkRow from "./_components/work-row";
import WorkRowAlawee from "./_components/work-row-alawee";
import WorkRowArami from "./_components/work-row-arami";
import WorkRowGraza from "./_components/work-row-graza";
import WorkRowNma from "./_components/work-row-nma";
import WorkRowSca from "./_components/work-row-sca";
import WorksMotion from "./_components/works-motion";

const Works = () => {
  return (
    <WorksMotion>
      <section className="bg-[#f6f2ec] px-6 pb-10 pt-12 lg:px-20 lg:pb-0 lg:pt-[87px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start">
          <p
            data-works-reveal
            data-works-kicker
            className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#e5484d]"
          >
            Work
          </p>

          <div className="mt-4 overflow-hidden lg:mt-4">
            <h1
              data-works-title
              className="max-w-[1000px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]"
            >
              The ones I’d show you first
            </h1>
          </div>

          <p
            data-works-reveal
            data-works-lede
            className="mt-5 max-w-[800px] text-[18px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]"
          >
            Case studies first, then prototypes, websites and emails. Every concept
            is labelled as one.
          </p>

          <div data-works-filters className="mt-8 lg:mt-10">
            <WorkFilters />
          </div>
        </div>
      </section>
      <div data-works-board>
        <WorkRow />
        <WorkRowGraza />
        <WorkRowNma />
        <WorkRowAlawee />
        <WorkRowSca />
        <WorkRowArami />
      </div>
    </WorksMotion>
  );
};

export default Works;
