export const JUMIA_HERO = {
  kicker: "EMAIL · UNSOLICITED REDESIGN",
  title: "Jumia Nigeria",
  lede: "“Massive price drops”, except half the crossed-out prices saved 1% or less. I rebuilt the campaign around discounts that are real, designed for the phone it’s read on.",
  facts: [
    {
      label: "TYPE",
      value: "Unsolicited redesign, not affiliated with Jumia",
    },
    {
      label: "MY ROLE",
      value: "Audit, pricing rule, copy and design",
    },
    {
      label: "SCOPE",
      value: "4 emails, designed phone first at 390 px",
    },
    {
      label: "STATUS",
      value: "Concept, never sent. Sources checked 19 Oct 2026",
    },
  ],
} as const;

export const JUMIA_FOUND = {
  kicker: "WHAT I FOUND",
  title: "The email promised deals the prices didn’t back up.",
  lede: "Observations from one Jumia campaign email and the product pages it linked to.",
  items: [
    {
      n: "01",
      title: "Six of twelve discounts saved 1% or less",
      body: "A PS4 “cut” from ₦309,550 to ₦309,500. A ₦50 saving dressed as a price drop.",
    },
    {
      n: "02",
      title: "“Handpicked” wasn’t",
      body: "The handpicked row showed a fan, hooks, a pump and a bag of rice.",
    },
    {
      n: "03",
      title: "About 20 buttons, all the same weight",
      body: "Nothing told the reader where to start.",
    },
    {
      n: "04",
      title: "A timer that didn’t exist",
      body: "The copy promised a countdown the email never showed.",
    },
    {
      n: "05",
      title: "Off-brand purple",
      body: "The palette drifted away from Jumia’s own orange.",
    },
    {
      n: "06",
      title: "Facts locked in images",
      body: "Prices and specs inside pictures vanish with images off and can’t be read aloud.",
    },
  ],
} as const;

export const JUMIA_RULE = {
  kicker: "THE RULE",
  title: "Cross out a price only when the saving is 5% or more.",
  paragraphs: [
    "A strikethrough is a promise. Below 5%, it spends trust it hasn’t earned, and shoppers who check once stop believing the next one.",
    "So every email follows the rule, and says so in the footer: “We only show a crossed-out price when you save 5% or more.” Fewer deals, but every one of them holds up.",
  ],
  note: "The 5% line is my hypothesis, not Jumia’s policy. It’s the first thing I’d test.",
} as const;

export const JUMIA_NUMBERS = {
  kicker: "WHERE THE NUMBERS COME FROM",
  rows: [
    {
      label: "Prices and ratings",
      body: "Taken from Jumia product pages on 19 October 2026",
    },
    {
      label: "Buyer quotes",
      body: "Real verified-buyer reviews from those pages, first names only",
    },
    {
      label: "Free returns",
      body: "7-day free return, as listed on the product pages",
    },
  ],
} as const;

export const JUMIA_MEASURE = {
  kicker: "WHAT I’D MEASURE",
  title: "Proposed, not measured. Nothing here was sent.",
  rows: [
    {
      label: "Phones Week",
      body: "Clicks per budget group, and orders from the phones shown",
    },
    {
      label: "Price drop",
      body: "Orders from people who viewed the phone, compared with a send at any discount",
    },
    {
      label: "Cart reminder",
      body: "Recovered carts, and returns on those orders",
    },
    {
      label: "Order confirmed",
      body: "Adapter add-ons, and complaints about missing chargers",
    },
  ],
  assumptionsKicker: "ASSUMPTIONS",
  assumptions: [
    "Prices change daily, so every price shown is a snapshot from the check date.",
    "I’ve assumed the 5% rule can be enforced automatically from price history.",
  ],
  note: "Unsolicited portfolio concept by Ugonwa Ohagwasi. Not sent by or affiliated with Jumia. The recipient name is a sample.",
} as const;
