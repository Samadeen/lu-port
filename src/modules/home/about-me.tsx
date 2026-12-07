import Link from "next/link";
import { ROUTES } from "@/src/constants";
import AboutPolaroid from "./_components/about-polaroid";

const AboutMe = () => {
  return (
    <section className="bg-[#f6f2ec] px-6 pb-16 pt-16 lg:px-0 lg:pb-0 lg:pt-[120px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 lg:h-[527px] lg:flex-row lg:items-center lg:gap-0 lg:pl-20">
        <AboutPolaroid />

        <div className="flex w-full flex-col items-start gap-7 lg:h-[527px] lg:min-w-0 lg:flex-1 lg:pl-[96px] lg:pr-20">
          <h2 className="font-[family-name:var(--font-gelasio)] text-[14px] font-medium uppercase leading-[1.3] tracking-[1.68px] text-[#e5474d]">
            About me
          </h2>
          <p className="text-[26px] font-normal leading-[1.35] text-[#5e5954] lg:text-[32px]">
            I’m Ugonwa Ohagwasi, a Product Designer passionate about making
            complex ideas easier to understand, navigate, and use. I work with
            businesses, founders, and teams to transform problems into thoughtful
            digital experiences, bringing together user needs, business goals,
            and purposeful design.
          </p>
          <p className="text-[17px] font-normal leading-[1.55] text-[#1a1714] lg:text-[19px]">
            I work across product thinking, UX research, interaction and visual
            design, design systems, web and email, so the experience holds
            together from the first screen to the last message. I care about the
            details, and just as much about the bigger picture: why a product
            exists, who it is for and what makes it worth using. I am also
            curious about how AI can make products, and the work behind them,
            better.
          </p>
          <Link
            href={ROUTES.about}
            className="text-[17px] font-semibold leading-[1.3] text-[#1a1714] underline decoration-solid [text-underline-position:from-font]"
          >
            More about me&nbsp;&nbsp;→
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
