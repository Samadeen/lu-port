export const GRAZA_HERO = {
  kicker: "EMAIL · UNSOLICITED CONCEPT",
  title: "Graza",
  lede: "Six emails for a US olive oil brand, each built around one thing the reader does: start a shift, cook a plate, break up with canola, play bingo, scratch a ticket, send a gift. A self-initiated concept with no link to Graza.",
  facts: [
    {
      label: "TYPE",
      value:
        "Marketing emails for Graza, a US olive oil brand. Self-initiated, no link to Graza.",
    },
    {
      label: "MY ROLE",
      value: "Strategy, copy and design in Figma.",
    },
    {
      label: "SCOPE",
      value:
        "A design system with a personality layer, 6 emails at 390 and 600 wide, and 3 scratch page states.",
    },
    {
      label: "STATUS",
      value:
        "Designed in Figma. Emails 4, 5C and 6B test-sent to one inbox. Not tested with Graza’s customers.",
    },
  ],
} as const;

export const GRAZA_IDEA = {
  kicker: "THE IDEA",
  title: "Two oils, two jobs. So each email gives the reader one.",
  body: "Sizzle is for cooking, Drizzle is for finishing, and Frizzle joined as a high-heat oil. So instead of a product grid, each email asks the reader to do one small thing that shows which bottle they need. Graza’s own emails lean on hand-drawn illustration, so copying that would only make this the second version. This set takes its look from the kitchen the oil lives in.",
  items: [
    {
      n: "01",
      title: "Kitchen calls as stamps",
      body: "ORDER UP!, HEARD!, FIRE!, YES, CHEF and 86 IT. are real line-cook calls, used as rubber stamps in place of sparkles.",
    },
    {
      n: "02",
      title: "Poured-oil marks",
      body: "A pointer, a ring round a price and an underline with a drip replace the usual doodles.",
    },
    {
      n: "03",
      title: "Order-ticket paper",
      body: "Zigzag-edged tickets, and kraft paper with an olive-branch print like Graza’s gift box, hold the parts you tap.",
    },
    {
      n: "04",
      title: "One station per oil",
      body: "Sizzle is lime, Drizzle is green and Frizzle is yellow, so the colour tells you which bottle before you read.",
    },
  ],
} as const;

export const GRAZA_JOBS = {
  kicker: "SIX EMAILS, SIX JOBS",
  lead: "Together they read as one email programme: some sent automatically, some sent to everyone.",
  note: "Every offer, code and date is proposed. Most inboxes, Gmail included, do not run interactive email reliably, so every tap is a link to a matching page and works everywhere.",
  cards: [
    {
      n: "01",
      title: "First shift",
      sent: "Sent: Welcome, right after sign-up",
      body: "You are the new hire: a staff badge, a YES, CHEF stamp and two stations, Sizzle on the pan and Drizzle on the plate.",
      offer: "Offer (proposed): Free Frizzle Squeeze with a first Duo order",
    },
    {
      n: "02",
      title: "Family meal",
      sent: "Sent: After delivery",
      body: "Two dishes, one per bottle, three steps each. Reply with a photo of your plate and favourites are pinned every Friday.",
      offer: "Offer (proposed): Each pinned plate gets its next refill free",
    },
    {
      n: "03",
      title: "The breakup letter",
      sent: "Sent: Frizzle launch, to everyone",
      body: "A letter to canola signed “Your stove”, then three doubts answered with kitchen calls.",
      offer: "Offer (proposed): None, product last at $14",
    },
    {
      n: "04",
      title: "Drizzle Bingo",
      sent: "Sent: Monthly, to everyone",
      body: "A bingo card of foods to drizzle on. Five in a row wins a tear-off coupon.",
      offer: "Offer (proposed): 20% off the next refill, single-use code",
    },
    {
      n: "05",
      title: "The Daily Special",
      sent: "Sent: Holiday game, 1 to 14 December",
      body: "One scratch ticket a day on a web page. The email shows a foil GIF and a scratch button.",
      offer:
        "Offer (proposed): Free shipping, a free Frizzle Spray, 15% off a gift set, or 86’d",
    },
    {
      n: "06",
      title: "Shipping’s 86’d. Gifts aren’t.",
      sent: "Sent: Last-minute gifts, 15 December",
      body: "A kitchen board where shipping is 86’d and gift cards are still serving, with amount buttons from $25 to $100.",
      offer: "Offer (proposed): A digital gift card, a real Graza product",
    },
  ],
} as const;

export const GRAZA_CHECKED = {
  kicker: "WHAT’S CHECKED, AND WHAT ISN’T",
  checkedTitle: "Checked",
  checked: [
    "All Emails were initially test-sent to one inbox and opened in Gmail on iPhone in dark mode. Gmail inverted the backgrounds, so the lime and yellow bands are painted as gradients, loose text is kept off them and the logo sits on a clear background. This shows how the emails render there, and nothing about Graza’s customers.",
    "Now, all Emails have completed the light and dark mode checks opened in Gmail on IPhone.",
    "Two real Graza emails from November 2026 informed the set. That is my reading of two emails, not an audit of their programme.",
  ],
  uncheckedTitle: "Not checked",
  unchecked: [
    "No testing with Graza’s customers and no access to Graza’s data, so there are no results to report. The idea that one mechanic per email gets more action than a product grid is untested.",
    "The scratch page is designed, not built.",
    "Every offer, code and date is proposed, and dates are samples until Graza confirms its own. Graza publishes no brand guidelines: colours and type are third-party reads, with lime and ITC Garamond Condensed later confirmed from graza.co’s own CSS. Instrument Serif stands in for the paid typeface.",
  ],
  credit:
    "Graza’s name, logo and product photography belong to Graza. Used here for a self-initiated, non-commercial concept. Not affiliated with or endorsed by Graza. Food photos not from Graza are from Unsplash (free licence).",
} as const;
