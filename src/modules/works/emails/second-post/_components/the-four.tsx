import { SECOND_POST_EMAIL_FOUR } from "../constants";
import { SecondPostEmailGrid } from "./email-grid";

export default function SecondPostEmailTheFour() {
  return (
    <SecondPostEmailGrid
      kicker={SECOND_POST_EMAIL_FOUR.kicker}
      lede={SECOND_POST_EMAIL_FOUR.lede}
      rows={SECOND_POST_EMAIL_FOUR.rows}
      className="pt-16 lg:pt-[120px]"
    />
  );
}
