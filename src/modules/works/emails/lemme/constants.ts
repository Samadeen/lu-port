export const LEMME_HERO = {
  kicker: "EMAIL · UNSOLICITED CONCEPT",
  title: "Lemme",
  lede: "Seven lifecycle emails for a gummy brand. Each one has a single job, and only one of them offers a discount.",
  facts: [
    {
      label: "TYPE",
      value: "Unsolicited concept, not affiliated with Lemme",
    },
    {
      label: "MY ROLE",
      value: "Flow strategy, copy, layout and the component set",
    },
    {
      label: "SCOPE",
      value: "7 emails, from sign-up to review",
    },
    {
      label: "STATUS",
      value: "Designed in Figma, never sent",
    },
  ],
} as const;

export const LEMME_RULE = {
  kicker: "THE RULE I SET MYSELF",
  title: "A discount has to do a job, or it doesn’t go in.",
  paragraphs: [
    "Discounts teach people to wait for the next one. So the flow has exactly one, in the welcome email, after the brand has introduced itself.",
    "Everywhere else the email answers whatever stopped the person. Someone who browsed and left is curious, not price-sensitive, so they get the label translated. Someone with a full bag gets their bag back. Someone halfway through a bottle gets the maths, not a sale.",
  ],
} as const;

export const LEMME_FLOW = {
  kicker: "THE FLOW",
  caption: "The dark tile is the only email with a discount.",
  steps: [
    {
      n: "01",
      title: "Welcome",
      body: "On sign-up",
      dark: true,
    },
    {
      n: "02",
      title: "Browse abandonment",
      body: "Viewed, didn’t add",
      dark: false,
    },
    {
      n: "03",
      title: "Abandoned cart",
      body: "Added, didn’t buy",
      dark: false,
    },
    {
      n: "04",
      title: "Order confirmation",
      body: "On order",
      dark: false,
    },
    {
      n: "05",
      title: "How to take it",
      body: "On delivery",
      dark: false,
    },
    {
      n: "06",
      title: "Running low",
      body: "Day 24 of 30",
      dark: false,
    },
    {
      n: "07",
      title: "Review request",
      body: "After a full bottle",
      dark: false,
    },
  ],
} as const;

export const LEMME_MEASURE = {
  kicker: "WHAT I’D MEASURE",
  title: "Proposed, not measured. Nothing in this flow was sent.",
  rows: [
    {
      label: "Welcome",
      body: "First orders within 14 days of sign-up, with and without the code used",
    },
    {
      label: "Browse and cart",
      body: "Clicks back to the exact product, then recovered orders, compared with a discount-led version",
    },
    {
      label: "Running low",
      body: "Reorders before day 30, and the split between one-off and monthly",
    },
    {
      label: "Review request",
      body: "Reviews submitted from inside the email, and how many answer the optional questions",
    },
  ],
  note: "Concept work by Ugonwa Ohagwasi. Not sent by or affiliated with Lemme. The offer and code are made up for the concept.",
} as const;
