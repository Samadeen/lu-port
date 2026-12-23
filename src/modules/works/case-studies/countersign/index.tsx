import CountersignCompetitorScan from './_components/competitor-scan';
import CountersignEditing from './_components/editing';
import CountersignEdgeCases from './_components/edge-cases';
import CountersignHero from './_components/hero';
import CountersignKeyDecisions from './_components/key-decisions';
import CountersignLeftOut from './_components/left-out';
import CountersignMeasuring from './_components/measuring';
import CountersignNextCase from './_components/next-case';
import CountersignOnTheGo from './_components/on-the-go';
import CountersignOverview from './_components/overview';
import CountersignQuestions from './_components/questions';
import CountersignReflection from './_components/reflection';
import CountersignRules from './_components/rules';
import CountersignSecondaryResearch from './_components/secondary-research';
import CountersignSeeItLive from './_components/see-it-live';
import CountersignSigningOff from './_components/signing-off';
import CountersignTheQueue from './_components/the-queue';
import CountersignWhatsNext from './_components/whats-next';
import CountersignWhenWrong from './_components/when-wrong';
import CountersignWhoItsFor from './_components/who-its-for';
import CountersignWhy from './_components/why';
import CountersignBackLink from './_components/back-link';

export default function CountersignCaseStudy() {
  return (
    <>
      <CountersignBackLink />
      <CountersignHero />
      <CountersignOverview />
      <CountersignWhy />
      <CountersignSecondaryResearch />
      <CountersignCompetitorScan />
      <CountersignWhoItsFor />
      <CountersignQuestions />
      <CountersignTheQueue />
      <CountersignSigningOff />
      <CountersignEditing />
      <CountersignRules />
      <CountersignOnTheGo />
      <CountersignWhenWrong />
      <CountersignEdgeCases />
      <CountersignLeftOut />
      <CountersignKeyDecisions />
      <CountersignMeasuring />
      <CountersignReflection />
      <CountersignWhatsNext />
      <CountersignSeeItLive />
      <CountersignNextCase />
    </>
  );
}
