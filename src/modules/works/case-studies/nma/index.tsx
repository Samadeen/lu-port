import NmaBackLink from "./_components/back-link";
import NmaCalendars from "./_components/calendars";
import NmaContext from "./_components/context";
import NmaEmails from "./_components/emails";
import NmaExplore from "./_components/explore";
import NmaHero from "./_components/hero";
import NmaInUse from "./_components/in-use";
import NmaNextCase from "./_components/next-case";
import NmaReflection from "./_components/reflection";
import NmaReview from "./_components/review";
import NmaSources from "./_components/sources";
import NmaStrategy from "./_components/strategy";
import NmaSudsy from "./_components/sudsy";
import NmaTheProblem from "./_components/the-problem";
import NmaValidation from "./_components/validation";

export default function NmaCaseStudy() {
  return (
    <>
      <NmaBackLink />
      <NmaHero />
      <NmaTheProblem />
      <NmaContext />
      <NmaStrategy />
      <NmaInUse />
      <NmaCalendars />
      <NmaEmails />
      <NmaSudsy />
      <NmaReview />
      <NmaValidation />
      <NmaReflection />
      <NmaSources />
      <NmaExplore />
      <NmaNextCase />
    </>
  );
}
