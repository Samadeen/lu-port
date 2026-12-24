import AramiEmailShots from "./_components/emails";
import AramiFacts from "./_components/facts";
import AramiHero from "./_components/hero";
import AramiTheIdea from "./_components/the-idea";
import AramiWhatFound from "./_components/what-found";
import AramiWhatMeasure from "./_components/what-measure";

export default function AramiEmails() {
  return (
    <>
      <AramiHero />
      <AramiWhatFound />
      <AramiTheIdea />
      <div className="overflow-x-auto bg-[#f6f2ec]">
        <AramiEmailShots />
      </div>
      <AramiFacts />
      <AramiWhatMeasure />
    </>
  );
}
