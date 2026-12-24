import JumiaEmailShots from "./_components/emails";
import JumiaHero from "./_components/hero";
import JumiaNumbers from "./_components/numbers";
import JumiaTheRule from "./_components/the-rule";
import JumiaWhatFound from "./_components/what-found";
import JumiaWhatMeasure from "./_components/what-measure";

export default function JumiaEmails() {
  return (
    <>
      <JumiaHero />
      <JumiaWhatFound />
      <JumiaTheRule />
      <div className="overflow-x-auto bg-[#f6f2ec]">
        <JumiaEmailShots />
      </div>
      <JumiaNumbers />
      <JumiaWhatMeasure />
    </>
  );
}
