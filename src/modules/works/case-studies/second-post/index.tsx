import SecondPostBackLink from "./_components/back-link";
import SecondPostCompare from "./_components/compare";
import SecondPostCounter from "./_components/counter";
import SecondPostEmails from "./_components/emails";
import SecondPostEqualMeans from "./_components/equal-means";
import SecondPostExplore from "./_components/explore";
import SecondPostHero from "./_components/hero";
import SecondPostNextCase from "./_components/next-case";
import SecondPostReadingSection from "./_components/reading-section";
import SecondPostSources from "./_components/sources";
import {
  SECOND_POST_ASK_WHY,
  SECOND_POST_CHANGED,
  SECOND_POST_CHECKED,
  SECOND_POST_PROBLEM,
  SECOND_POST_REFLECTION,
  SECOND_POST_THREW_AWAY,
} from "./constants";

export default function SecondPostCaseStudy() {
  return (
    <>
      <SecondPostBackLink />
      <SecondPostHero />
      <SecondPostReadingSection {...SECOND_POST_PROBLEM} />
      <SecondPostReadingSection {...SECOND_POST_CHANGED} />
      <SecondPostReadingSection {...SECOND_POST_ASK_WHY} />
      <SecondPostEqualMeans />
      <SecondPostEmails />
      <SecondPostCounter />
      <SecondPostReadingSection {...SECOND_POST_THREW_AWAY} />
      <SecondPostCompare />
      <SecondPostReadingSection {...SECOND_POST_CHECKED} />
      <SecondPostReadingSection {...SECOND_POST_REFLECTION} />
      <SecondPostSources />
      <SecondPostExplore />
      <SecondPostNextCase />
    </>
  );
}
