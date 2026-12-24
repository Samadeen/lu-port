import { SECOND_POST_EMAIL_SIX } from "../constants";
import { SecondPostEmailGrid } from "./email-grid";

export default function SecondPostEmailTheSix() {
  return (
    <SecondPostEmailGrid
      kicker={SECOND_POST_EMAIL_SIX.kicker}
      lede={SECOND_POST_EMAIL_SIX.lede}
      rows={SECOND_POST_EMAIL_SIX.rows}
      className="pt-16 lg:pt-[120px]"
    />
  );
}
