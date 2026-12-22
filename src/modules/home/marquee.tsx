import MarqueeGroup from './_components/marquee-group';

const Marquee = () => {
  return (
    <section
      aria-label="Services"
      className="relative h-[144px] overflow-hidden bg-[#f6f2ec] mt-10"
    >
      <div className="absolute left-1/2 top-1/2 flex h-[84px] w-[120%] -translate-x-1/2 -translate-y-1/2 rotate-[2deg] items-center overflow-hidden bg-[#e9e1f7]">
        <div className="marquee-track flex w-max items-center">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </section>
  );
};

export default Marquee;
