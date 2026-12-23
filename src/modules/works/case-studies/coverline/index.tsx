import CoverlineBackLink from './_components/back-link';
import CoverlineChooseRoute from './_components/choose-route';
import CoverlineConfirmWork from './_components/confirm-work';
import CoverlineContext from './_components/context';
import CoverlineDamage from './_components/damage';
import CoverlineExplore from './_components/explore';
import CoverlineHero from './_components/hero';
import CoverlineInUse from './_components/in-use';
import CoverlineLearnMiss from './_components/learn-miss';
import CoverlineMaterials from './_components/materials';
import CoverlineNextCase from './_components/next-case';
import CoverlineOperationalStates from './_components/operational-states';
import CoverlineReflection from './_components/reflection';
import CoverlineReview from './_components/review';
import CoverlineStrategy from './_components/strategy';
import CoverlineTheProblem from './_components/the-problem';
import CoverlineValidation from './_components/validation';

export default function CoverlineCaseStudy() {
  return (
    <>
      <CoverlineBackLink />
      <CoverlineHero />
      <CoverlineTheProblem />
      <CoverlineContext />
      <CoverlineStrategy />
      <CoverlineInUse />
      <CoverlineChooseRoute />
      <CoverlineConfirmWork />
      <CoverlineLearnMiss />
      <CoverlineDamage />
      <CoverlineMaterials />
      <CoverlineReview />
      <CoverlineOperationalStates />
      <CoverlineValidation />
      <CoverlineReflection />
      <CoverlineExplore />
      <CoverlineNextCase />
    </>
  );
}
