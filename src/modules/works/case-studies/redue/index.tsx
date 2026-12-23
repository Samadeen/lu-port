import RedueAlternatives from './_components/alternatives';
import RedueBackLink from './_components/back-link';
import RedueConfirmPayment from './_components/confirm-payment';
import RedueExceptions from './_components/exceptions';
import RedueExplore from './_components/explore';
import RedueHardestTradeoff from './_components/hardest-tradeoff';
import RedueHero from './_components/hero';
import RedueInUse from './_components/in-use';
import RedueNextCase from './_components/next-case';
import RedueOutcome from './_components/outcome';
import ReduePlanApprove from './_components/plan-approve';
import ReduePrimaryResearch from './_components/primary-research';
import RedueProductDecisions from './_components/product-decisions';
import RedueReturnWhatsapp from './_components/return-whatsapp';
import RedueTurningPoint from './_components/turning-point';
import RedueValidation from './_components/validation';
import RedueVisualIteration from './_components/visual-iteration';

export default function RedueCaseStudy() {
  return (
    <>
      <RedueBackLink />
      <RedueHero />
      <RedueTurningPoint />
      <ReduePrimaryResearch />
      <RedueAlternatives />
      <RedueProductDecisions />
      <RedueInUse />
      <ReduePlanApprove />
      <RedueHardestTradeoff />
      <RedueReturnWhatsapp />
      <RedueConfirmPayment />
      <RedueExceptions />
      <RedueVisualIteration />
      <RedueValidation />
      <RedueOutcome />
      <RedueExplore />
      <RedueNextCase />
    </>
  );
}
