import BatonBackLink from "./_components/back-link";
import BatonDecisions from "./_components/decisions";
import BatonFlows from "./_components/flows";
import BatonHero from "./_components/hero";
import BatonMoreOfFlow from "./_components/more-of-flow";
import BatonProblem from "./_components/problem";
import BatonTestNext from "./_components/test-next";

export default function BatonDesign() {
  return (
    <>
      <BatonBackLink />
      <BatonHero />
      <BatonProblem />
      <BatonFlows />
      <BatonDecisions />
      <BatonMoreOfFlow />
      <BatonTestNext />
    </>
  );
}
