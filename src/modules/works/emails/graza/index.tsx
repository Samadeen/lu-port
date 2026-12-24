import "./graza-ticket.css";
import GrazaDesktopEmails from "./_components/desktop-emails";
import GrazaHero from "./_components/hero";
import GrazaIdea from "./_components/idea";
import GrazaPhoneEmails from "./_components/phone-emails";
import GrazaScratchPage from "./_components/scratch-page";
import GrazaSixJobs from "./_components/six-jobs";
import GrazaWhatChecked from "./_components/what-checked";

export default function GrazaEmails() {
  return (
    <>
      <GrazaHero />
      <GrazaIdea />
      <GrazaSixJobs />
      <div className="overflow-x-auto bg-[#f6f2ec]">
        <GrazaPhoneEmails />
      </div>
      <div className="overflow-x-auto bg-[#f6f2ec]">
        <GrazaDesktopEmails />
      </div>
      <div className="overflow-x-auto bg-[#f6f2ec]">
        <GrazaScratchPage />
      </div>
      <GrazaWhatChecked />
    </>
  );
}
