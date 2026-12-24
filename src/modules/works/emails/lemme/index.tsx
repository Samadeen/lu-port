import LemmeEmails0104 from "./_components/emails-01-04";
import LemmeEmails0507 from "./_components/emails-05-07";
import LemmeHero from "./_components/hero";
import LemmeTheFlow from "./_components/the-flow";
import LemmeTheRule from "./_components/the-rule";
import LemmeWhatMeasure from "./_components/what-measure";

export default function LemmeEmails() {
  return (
    <>
      <LemmeHero />
      <LemmeTheRule />
      <LemmeTheFlow />
      <div className="overflow-x-auto bg-[#f6f2ec]">
        <LemmeEmails0104 />
      </div>
      <div className="overflow-x-auto bg-[#f6f2ec]">
        <LemmeEmails0507 />
      </div>
      <LemmeWhatMeasure />
    </>
  );
}
