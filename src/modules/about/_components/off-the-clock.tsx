import { ABOUT_POLAROIDS } from "../constants";
import StoryPolaroid from "./story-polaroid";

function Emphasis({
  children,
  tone = "ink",
}: {
  children: string;
  tone?: "ink" | "accent";
}) {
  return (
    <strong
      className={`font-bold ${tone === "accent" ? "text-[#c2363c]" : "text-[#1a1714]"}`}
    >
      {children}
    </strong>
  );
}

const OffTheClock = () => {
  return (
    <section className="bg-[#f6f2ec] px-6 pt-16 lg:px-20 lg:pt-[80px]">
      <div className="mx-auto w-full max-w-[1440px]">
        <p className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#e5484d]">
          Off the clock
        </p>
        <h2 className="mt-[14px] max-w-[900px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]">
          Things I’ll defend in a group chat.
        </h2>

        <div className="mt-8 flex flex-col gap-12 lg:flex-row lg:items-start">
          <div className="w-full max-w-[470px] pt-4 lg:pb-[102px]">
            <div className="text-[19px] font-normal leading-[1.65] text-[#5f5a55]">
              <p className="mb-[22px]">
                When my laptop closes, I’m probably{" "}
                <Emphasis>heading to the cinema</Emphasis>.{" "}
                <Emphasis>The bigger the screen, the better.</Emphasis> Yes, I
                could watch it at home, but that is not the point.
              </p>
              <p className="mb-[22px]">
                <Emphasis tone="accent">
                  Love Island season is protected time
                </Emphasis>
                , and{" "}
                <Emphasis>I will defend that in any group chat</Emphasis>.
                There’s something about watching people put their hearts on the
                line for a chance at love. If you can watch K-Drama,{" "}
                <Emphasis>let me watch reality TV</Emphasis>.
              </p>
              <p className="mb-[22px]">
                I grew up on <Emphasis>TMNT</Emphasis> and old{" "}
                <Emphasis>Nickelodeon</Emphasis>, and I was always “one more
                chapter” deep into <Emphasis>Choices</Emphasis>. Remember that
                game? No? What about Episode? Exactly. Choices is like the better
                version.
              </p>
              <p className="mb-[22px]">
                There is always <Emphasis>iced tea</Emphasis> within reach. Hot
                day, rainy day, the weather is never involved in this decision.
                I’m also <Emphasis>competitive at games</Emphasis>. The healthy
                kind, obviously. But you can’t win once and suddenly remember you
                need to go home. Sit down.{" "}
                <Emphasis>We’re having a rematch.</Emphasis>
              </p>
              <p>
                My music is always playing, from{" "}
                <Emphasis>R&B to Afrobeats to Igbo highlife</Emphasis>. And for
                food, <Emphasis tone="accent">yam and egg sauce wins</Emphasis>,
                any way it comes. That one is{" "}
                <Emphasis>not open for discussion</Emphasis>.
              </p>
            </div>
            <div className="mt-[10px] h-px w-full bg-[#e3dad0]" />
            <p className="mt-0 text-[15px] font-normal leading-[1.5] text-[#5f5a55]">
              Food rule: solid enough to chew, liquid enough to swallow. No pap,
              no custard, no pulp.
            </p>
          </div>

          <div className="relative grid w-full grid-cols-2 justify-items-center gap-x-3 gap-y-8 overflow-x-clip lg:ml-[70px] lg:block lg:h-[620px] lg:w-[760px] lg:shrink-0 lg:overflow-visible">
            {ABOUT_POLAROIDS.map((polaroid) => (
              <StoryPolaroid key={polaroid.caption} {...polaroid} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OffTheClock;
