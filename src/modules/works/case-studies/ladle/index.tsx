import LadleBackLink from "./_components/back-link";
import LadleExplore from "./_components/explore";
import LadleHero from "./_components/hero";
import LadleMockupSection from "./_components/mockup-section";
import LadleNextCase from "./_components/next-case";
import LadleReadingSection from "./_components/reading-section";
import LadleSources from "./_components/sources";
import LadleStates from "./_components/states";
import {
  LADLE_ASSETS,
  LADLE_CHANGED,
  LADLE_DATES,
  LADLE_LEARNED,
  LADLE_LEAVING,
  LADLE_PATTERN,
  LADLE_PROBLEM,
  LADLE_REASON,
  LADLE_STANDS,
  LADLE_TESTING,
} from "./constants";

export default function LadleCaseStudy() {
  return (
    <>
      <LadleBackLink />
      <LadleHero />
      <LadleReadingSection {...LADLE_PROBLEM} />
      <LadleReadingSection {...LADLE_CHANGED} />
      <LadleReadingSection {...LADLE_REASON} />
      <LadleMockupSection
        {...LADLE_LEAVING}
        src={LADLE_ASSETS.leavingMockup}
        alt="Ladle smaller plan, skip and equal cancel choices on three phones"
        aspect="1200/807"
      />
      <LadleMockupSection
        {...LADLE_DATES}
        src={LADLE_ASSETS.emailsMockup}
        alt="Ladle pause confirmation email and plan reminder email side by side"
        aspect="1200/629"
      />
      <LadleMockupSection
        {...LADLE_PATTERN}
        src={LADLE_ASSETS.patternMockup}
        alt="Ladle four-week pause choice, confirmation and home screens"
        aspect="1200/807"
      />
      <LadleReadingSection {...LADLE_TESTING} />
      <LadleStates />
      <LadleReadingSection {...LADLE_STANDS} />
      <LadleReadingSection {...LADLE_LEARNED} />
      <LadleSources />
      <LadleExplore />
      <LadleNextCase />
    </>
  );
}
