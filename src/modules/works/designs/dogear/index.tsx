import DogearBackLink from "./_components/back-link";
import DogearBiggerScreens from "./_components/bigger-screens";
import DogearDecisions from "./_components/decisions";
import DogearEdgeStates from "./_components/edge-states";
import DogearHero from "./_components/hero";
import DogearIdea from "./_components/idea";
import DogearTestNext from "./_components/test-next";

export default function DogearDesign() {
  return (
    <>
      <DogearBackLink />
      <DogearHero />
      <DogearIdea />
      <DogearDecisions />
      <DogearBiggerScreens />
      <DogearEdgeStates />
      <DogearTestNext />
    </>
  );
}
