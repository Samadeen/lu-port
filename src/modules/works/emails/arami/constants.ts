export const ARAMI_HERO = {
  kicker: "EMAIL · UNSOLICITED REDESIGN",
  title: "Arami Essentials",
  lede: "Arami says its products are designed for repetition. The email I audited never asked anyone to come back, so I rebuilt it as four emails with one job each.",
  facts: [
    {
      label: "TYPE",
      value: "Unsolicited redesign, not affiliated with Arami Essentials",
    },
    {
      label: "MY ROLE",
      value: "Audit, strategy, copy and design",
    },
    {
      label: "SCOPE",
      value: "1 real email audited, 4 emails designed",
    },
    {
      label: "STATUS",
      value: "Concept, never sent",
    },
  ],
} as const;

export const ARAMI_FOUND = {
  kicker: "WHAT I FOUND",
  title: "One email was trying to do four jobs.",
  lede: "I audited a single campaign email Arami sent on 9 October 2026. These are observations from that one email, not a review of their whole programme.",
  items: [
    {
      n: "01",
      title: "Four messages in one email",
      body: "Four separate messages shared one scroll, so none of them had the room to land.",
    },
    {
      n: "02",
      title: "About nine buttons",
      body: "With that many choices, no single action stood out.",
    },
    {
      n: "03",
      title: "The subject over-promised",
      body: "The subject line set up more than the email delivered.",
    },
    {
      n: "04",
      title: "The logo vanished in dark mode",
      body: "Anyone reading in dark mode lost the brand at the top.",
    },
    {
      n: "05",
      title: "Details locked inside images",
      body: "With images off, or on a screen reader, the key details disappear.",
    },
    {
      n: "06",
      title: "The event was never explained",
      body: "An invitation that doesn’t say what the event is or why to go.",
    },
    {
      n: "07",
      title: "Typos",
      body: "“RECYLE” in a headline. Small, but it chips at a premium brand.",
    },
    {
      n: "08",
      title: "A review that read like a medical claim",
      body: "Quoted in marketing, a customer’s health claim becomes the brand’s claim.",
    },
  ],
} as const;

export const ARAMI_IDEA = {
  kicker: "THE IDEA",
  title: "Four emails, four jobs, one way back.",
  paragraphs: [
    "Split the content by what each message needs the reader to do: order this month, come to the stand, refill before running out, or start with the right bundle. Each email gets one main button.",
    "Repetition is built in. The refill reminder tracks empties toward Arami’s own reward, so the next order has a reason that isn’t a discount.",
  ],
} as const;

export const ARAMI_FACTS = {
  kicker: "FACTS I USED, FROM ARAMI’S OWN SITE",
  rows: [
    {
      label: "Founding",
      body: "Founded in 2016 by Ore Lawani",
    },
    {
      label: "Glow Oil rating",
      body: "4.8 out of 5, from 198 reviews",
    },
    {
      label: "Refills",
      body: "Refill pouches are up to 10% cheaper; 10 empties earn 15% off",
    },
    {
      label: "Soft Re-Set",
      body: "₦47,400, shown at ₦42,660 with the welcome code",
    },
  ],
} as const;

export const ARAMI_MEASURE = {
  kicker: "WHAT I’D MEASURE",
  title: "Proposed, not measured. Nothing here was sent.",
  rows: [
    {
      label: "Offer",
      body: "Orders this month from email traffic, against the previous month",
    },
    {
      label: "Invitation",
      body: "RSVPs, then the share who actually turned up",
    },
    {
      label: "Refill reminder",
      body: "Refill orders within two weeks of the reminder, and snooze use",
    },
    {
      label: "Welcome",
      body: "First orders and Soft Re-Set uptake within 30 days",
    },
  ],
  assumptionsKicker: "ASSUMPTIONS",
  assumptions: [
    "Six weeks until a refill is my guess, not Arami’s data. Their order history should set the timing.",
    "I’ve assumed the refill and empties schemes run the same way online as in store.",
  ],
  note: "Unsolicited portfolio concept by Ugonwa Ohagwasi. Not sent by or affiliated with Arami Essentials. Photography and logo © Arami Essentials. Names, order details and codes are samples.",
} as const;
