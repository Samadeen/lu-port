import NmaEmailBuiltToSurvive from "./_components/built-to-survive";
import NmaEmailHero from "./_components/hero";
import NmaEmailOneBooking from "./_components/one-booking";
import NmaEmailTheEmails from "./_components/the-emails";
import NmaEmailTheRule from "./_components/the-rule";
import NmaEmailWhatChecked from "./_components/what-checked";
import NmaEmailWhenPlansChanged from "./_components/when-plans-changed";

export default function NmaEmails() {
  return (
    <>
      <NmaEmailHero />
      <NmaEmailTheRule />
      <NmaEmailOneBooking />
      <NmaEmailTheEmails />
      <NmaEmailWhenPlansChanged />
      <NmaEmailBuiltToSurvive />
      <NmaEmailWhatChecked />
    </>
  );
}
