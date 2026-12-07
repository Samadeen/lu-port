import ExplorationBoard from "./_components/exploration-board";
import ExplorationMotion from "./_components/exploration-motion";

const Exploration = () => {
  return (
    <ExplorationMotion>
      <section className="bg-[#f6f2ec] px-5 pt-[38px] lg:px-20 lg:pt-[93px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="overflow-hidden">
            <h1
              data-exploration-reveal
              data-exploration-title
              className="font-[family-name:var(--font-schibsted)] text-[28px] font-bold leading-[35px] text-[#1a1714] lg:text-[40px] lg:leading-[49px]"
            >
              Explorations
            </h1>
          </div>
          <p
            data-exploration-reveal
            data-exploration-lede
            className="mt-3 max-w-[350px] text-[17px] font-normal leading-[23px] text-[#5e5954] lg:mt-2 lg:max-w-[585px]"
          >
            Small things I designed to test one idea each. Self-initiated, not
            client work.
          </p>
        </div>
      </section>
      <ExplorationBoard />
    </ExplorationMotion>
  );
};

export default Exploration;
