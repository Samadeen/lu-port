import HaldenBackLink from "./_components/back-link";
import HaldenBooking from "./_components/booking";
import HaldenFloorPlans from "./_components/floor-plans";
import HaldenGallery from "./_components/gallery";
import HaldenHero from "./_components/hero";
import HaldenListings from "./_components/listings";
import HaldenPremise from "./_components/premise";
import HaldenPropertyDetail from "./_components/property-detail";
import HaldenTestNext from "./_components/test-next";
import HaldenThreeDecisions from "./_components/three-decisions";

export default function HaldenValeDesign() {
  return (
    <>
      <HaldenBackLink />
      <HaldenHero />
      <HaldenPremise />
      <HaldenThreeDecisions />
      <HaldenListings />
      <HaldenPropertyDetail />
      <HaldenBooking />
      <HaldenGallery />
      <HaldenFloorPlans />
      <HaldenTestNext />
    </>
  );
}
