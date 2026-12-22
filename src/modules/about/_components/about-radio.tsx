"use client";

import { ABOUT_RADIO_HOLES, ABOUT_RADIO_TICKS } from "../constants";

function RadioKnob({
  playing,
  outerLeft,
  innerLeft,
  markerLeft,
  duration,
  swing,
}: {
  playing: boolean;
  outerLeft: number;
  innerLeft: number;
  markerLeft: number;
  duration: number;
  swing: number;
}) {
  return (
    <>
      <div
        className="absolute top-[262px] h-[84px] w-[84px] rounded-full bg-[#1a1714]"
        style={{ left: outerLeft }}
      />
      <div
        className="absolute top-[274px] h-[60px] w-[60px] rounded-full bg-[#2c2824]"
        style={{
          left: innerLeft,
          animation: playing
            ? `about-radio-knob ${duration}s ease-in-out infinite`
            : undefined,
          ["--about-radio-swing" as string]: `${swing}deg`,
        }}
      >
        <div
          className="absolute top-[2px] h-5 w-[3px] rounded-[2px] bg-[#fbf1c9]"
          style={{ left: markerLeft - innerLeft }}
        />
      </div>
    </>
  );
}

const AboutRadio = ({
  status = "ON AIR",
  playing = false,
}: {
  status?: string;
  playing?: boolean;
}) => {
  return (
    <div
      aria-hidden="true"
      data-about-radio-playing={playing ? "true" : "false"}
      className="@container relative mx-auto aspect-[600/380] w-full max-w-[600px]"
    >
      <div
        className="absolute left-0 top-0 h-[380px] w-[600px] origin-top-left"
        style={{ transform: "scale(min(1, calc(100cqw / 600px)))" }}
      >
        <div className="absolute left-[150px] top-0 h-[80px] w-[300px] rounded-[36px] border-[14px] border-solid border-[#1a1714]" />
        <div
          className="absolute left-0 top-10 h-[340px] w-[600px] rounded-[36px] bg-[#e5484d] shadow-[0px_20px_40px_0px_rgba(102,26,26,0.22)]"
          style={{
            animation: playing
              ? "about-radio-glow 2.4s ease-in-out infinite"
              : undefined,
          }}
        />

        <div
          className="absolute left-10 top-[110px] h-[230px] w-[230px] origin-center rounded-full bg-[#c93a3f]"
          style={{
            animation: playing
              ? "about-radio-speaker 1.8s ease-in-out infinite"
              : undefined,
          }}
        />
        {ABOUT_RADIO_HOLES.map(([left, top], index) => (
          <div
            key={`${left}-${top}`}
            className="absolute h-3 w-3 rounded-full bg-[#8e2228]"
            style={{
              left,
              top,
              animation: playing
                ? `about-radio-hole ${1.1 + (index % 5) * 0.12}s ease-in-out ${
                    (index % 7) * 0.05
                  }s infinite`
                : undefined,
            }}
          />
        ))}

        <div className="absolute left-[300px] top-[110px] h-[120px] w-[260px] overflow-clip rounded-[14px] bg-[#fbf1c9]">
          <p className="absolute left-4 top-[18px] whitespace-pre font-[family-name:var(--font-dm-mono)] text-[11px] font-medium leading-none text-[#8a6a10]">
            {"88   92   96   100   104   108"}
          </p>
          {ABOUT_RADIO_TICKS.map((tick) => (
            <div
              key={tick.x}
              className="absolute top-10 w-[1.5px] bg-[#8a6a10]"
              style={{ left: tick.x, height: tick.height }}
            />
          ))}
          <div
            className="absolute top-[30px] h-12 w-[3px] rounded-[2px] bg-[#e5484d]"
            style={{
              left: 168,
              animation: playing
                ? "about-radio-needle 3.6s ease-in-out infinite"
                : undefined,
            }}
          />
          <p
            className="absolute left-4 top-[88px] w-[230px] whitespace-pre-wrap text-[15px] font-normal leading-[1.5] text-[#1a1714]"
            style={{
              animation: playing
                ? "about-radio-status 1.6s ease-in-out infinite"
                : undefined,
            }}
          >
            {`NWA FM  ·  ${status}`}
          </p>
        </div>

        <RadioKnob
          playing={playing}
          outerLeft={320}
          innerLeft={332}
          markerLeft={361}
          duration={4.2}
          swing={28}
        />
        <RadioKnob
          playing={playing}
          outerLeft={450}
          innerLeft={462}
          markerLeft={491}
          duration={3.1}
          swing={38}
        />
      </div>
    </div>
  );
};

export default AboutRadio;
