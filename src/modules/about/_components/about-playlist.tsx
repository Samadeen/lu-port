import AboutNowPlaying from "./about-now-playing";

const AboutPlaylist = () => {
  return (
    <section className="bg-[#f6f2ec] px-6 lg:px-20 lg:pr-[120px]">
      <div className="mx-auto w-full max-w-[1440px]">
        <p className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#e5484d]">
          On repeat
        </p>
        <h2 className="mt-[14px] max-w-[900px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]">
          Tune in to what I’m playing.
        </h2>
        <AboutNowPlaying />
      </div>
    </section>
  );
};

export default AboutPlaylist;
