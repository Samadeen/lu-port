export const EARLY_LOGISTICS_ASSETS = {
  thenTakeaways: "/images/works/early-logistics/then-2023-takeaways.png",
  thenTracking: "/images/works/early-logistics/then-2023-tracking.png",
  shareTracking: "/images/works/early-logistics/07-share-tracking.png",
  recipientPage: "/images/works/early-logistics/08-recipient-page.png",
  packageScreen: "/images/works/early-logistics/03-package.png",
  reviewAndPay: "/images/works/early-logistics/04-review-and-pay.png",
  delivered: "/images/works/early-logistics/09-delivered.png",
  reportProblem: "/images/works/early-logistics/10-report-a-problem.png",
  home: "/images/works/early-logistics/01-home.png",
  tracking: "/images/works/early-logistics/06-tracking.png",
  firstTime: "/images/works/early-logistics/s4-first-time.png",
  whereTo: "/images/works/early-logistics/02-where-to.png",
  findingRider: "/images/works/early-logistics/05-finding-a-rider.png",
  noRiders: "/images/works/early-logistics/s1-no-riders.png",
  paymentFailed: "/images/works/early-logistics/s2-payment-failed.png",
  riderCannotReach: "/images/works/early-logistics/s3-rider-cannot-reach.png",
} as const;

export const EARLY_LOGISTICS_HERO = {
  kicker: "Delivery · Redesign",
  title: "Early Logistics",
  lede: "In 2023 I interviewed and surveyed people about sending packages, then designed four products at once. In 2026 I went back to what they told me and designed one flow properly.",
  facts: [
    {
      label: "Type",
      value: "Self-initiated. 2023 research, redesigned in 2026",
    },
    {
      label: "My role",
      value: "Interviews, survey, UX, UI and copy",
    },
    {
      label: "Scope",
      value: "14 new screens: the core flow plus four failure states",
    },
    {
      label: "Status",
      value: "Concept, not built or tested",
    },
  ] as const,
} as const;

export const EARLY_LOGISTICS_THEN = {
  kicker: "Then · 2023",
  title: "Good research, spread across too much.",
  body: "The 2023 case study was published on Behance on 25 August 2023, and I’ve kept it as it was. The research is real: interviews and a survey I ran then. The personas came from those interviews, with stock photos because the people I spoke to didn’t want to be photographed.",
  caption:
    "Left: what the 2023 interviews and survey found. Right: the 2023 tracking screens.",
  takeawaysAlt: "The 2023 Early Logistics major takeaways board",
  trackingAlt: "The 2023 Early Logistics delivery tracking screens",
  critiques: [
    {
      number: "01",
      title: "The goal didn’t say for whom",
      body: "“Workflow optimisation in improving efficiency and enhancing customer satisfaction” could describe any product. It never named a person or a moment.",
    },
    {
      number: "02",
      title: "Four products in three weeks",
      body: "Delivery, errands, a rider app and a landing page all got screens. None of them got their failure states.",
    },
    {
      number: "03",
      title: "The findings didn’t reach the screens",
      body: "People said they track deliveries by calling. The 2023 design answered with item numbers like RV 5678920 and a map, and still left the person receiving the package out.",
    },
    {
      number: "04",
      title: "Losses were the top complaint, and had no answer",
      body: "Lost items and late delivery led the findings, but there was no cover, no proof of delivery and no way to report a problem.",
    },
  ] as const,
} as const;

export const EARLY_LOGISTICS_NOW = {
  kicker: "Now · 2026",
  title: "Send it, see the price, let the customer track it.",
  paragraphs: [
    "The 2026 version is for one person the 2023 research kept pointing to: a small business owner who sends orders out almost every day. Here that’s Ada, who runs a clothing shop in Yaba.",
    "Each decision below answers one of the 2023 findings. I haven’t re-run the research, so the findings are from 2023, and the design is from 2026.",
  ] as const,
} as const;

export const EARLY_LOGISTICS_CHANGED = {
  kicker: "What changed",
  rows: [
    {
      number: "01",
      title: "The customer tracks it on WhatsApp, no app",
      body: "People told me they call to track an order. Now the person receiving it gets a WhatsApp link to follow the rider live, with a code to give the rider at the door.",
      phones: [
        {
          src: EARLY_LOGISTICS_ASSETS.shareTracking,
          alt: "Early Logistics share tracking sheet for sending Tolu a WhatsApp live-tracking link",
        },
        {
          src: EARLY_LOGISTICS_ASSETS.recipientPage,
          alt: "Recipient tracking page showing Tolu’s order arriving in about 12 minutes with delivery code 4821",
        },
      ],
    },
    {
      number: "02",
      title: "One fixed price, before booking",
      body: "Ada sees the full price and what it’s made of before paying, and it doesn’t change after she books. Free to cancel until a rider picks it up.",
      phones: [
        {
          src: EARLY_LOGISTICS_ASSETS.packageScreen,
          alt: "New delivery screen asking what Ada is sending, with clothing selected and ₦25,000 item value",
        },
        {
          src: EARLY_LOGISTICS_ASSETS.reviewAndPay,
          alt: "Check and pay screen showing a fixed ₦4,500 price for delivery to Tolu Bakare",
        },
      ],
    },
    {
      number: "03",
      title: "Proof, for the top complaint",
      body: "Lost and late items led the findings. Every delivery has item cover, a delivery code and a drop-off photo, and reporting a problem compares her photos with the rider’s.",
      phones: [
        {
          src: EARLY_LOGISTICS_ASSETS.delivered,
          alt: "Delivered to Tolu screen with drop-off photo, confirmed delivery code and rider rating",
        },
        {
          src: EARLY_LOGISTICS_ASSETS.reportProblem,
          alt: "Report a problem screen for a damaged item, with photo upload and what happens next",
        },
      ],
    },
    {
      number: "04",
      title: "Built for sending daily",
      body: "Business owners said they send orders most days. Home shows what’s on the way and lets her send again to a regular customer in one tap.",
      phones: [
        {
          src: EARLY_LOGISTICS_ASSETS.home,
          alt: "Ada’s Early Logistics home showing packages on the way and send-again shortcuts",
        },
        {
          src: EARLY_LOGISTICS_ASSETS.tracking,
          alt: "Live tracking screen showing Emeka arriving in 18 minutes, with Tolu’s tracking link shared",
        },
      ],
    },
  ] as const,
} as const;

export const EARLY_LOGISTICS_EVERY_SCREEN = {
  kicker: "Every screen",
  title: "The core flow, and what happens when it doesn’t go to plan.",
  rows: [
    [
      {
        src: EARLY_LOGISTICS_ASSETS.firstTime,
        caption: "S4 First time (empty)",
        alt: "First-time Early Logistics home for Ada, with a prompt to send the first package and an empty deliveries state",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.home,
        caption: "01 Home",
        alt: "Ada’s Early Logistics home showing packages on the way and send-again shortcuts",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.whereTo,
        caption: "02 Where to",
        alt: "New delivery screen asking where the package is going, with Tolu Bakare as the recipient",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.packageScreen,
        caption: "03 Package",
        alt: "New delivery screen asking what Ada is sending, with clothing selected and ₦25,000 item value",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.reviewAndPay,
        caption: "04 Review and pay",
        alt: "Check and pay screen showing a fixed ₦4,500 price for delivery to Tolu Bakare",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.findingRider,
        caption: "05 Finding a rider",
        alt: "Finding a rider near Yaba screen with a map, ₦4,500 paid from wallet, and free cancel",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.tracking,
        caption: "06 Tracking",
        alt: "Live tracking screen showing Emeka arriving in 18 minutes, with Tolu’s tracking link shared",
      },
    ],
    [
      {
        src: EARLY_LOGISTICS_ASSETS.shareTracking,
        caption: "07 Share tracking",
        alt: "Early Logistics share tracking sheet for sending Tolu a WhatsApp live-tracking link",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.recipientPage,
        caption: "08 Recipient page (web)",
        alt: "Recipient tracking page showing Tolu’s order arriving in about 12 minutes with delivery code 4821",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.delivered,
        caption: "09 Delivered",
        alt: "Delivered to Tolu screen with drop-off photo, confirmed delivery code and rider rating",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.reportProblem,
        caption: "10 Report a problem",
        alt: "Report a problem screen for a damaged item, with photo upload and what happens next",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.noRiders,
        caption: "S1 No riders available",
        alt: "No riders available screen saying all riders near Yaba are busy, with keep looking and schedule later",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.paymentFailed,
        caption: "S2 Payment failed",
        alt: "Payment failed screen saying the bank declined the transfer and Ada has not been charged",
      },
      {
        src: EARLY_LOGISTICS_ASSETS.riderCannotReach,
        caption: "S3 Rider cannot reach recipient",
        alt: "Rider cannot reach recipient screen with options to call, message, leave with security, or return the package",
      },
    ],
  ] as const,
} as const;

export const EARLY_LOGISTICS_TEST_NEXT = {
  kicker: "What I’d test next",
  title: "Three things the 2023 research can’t answer about this version.",
  items: [
    {
      title: "Will customers open a link from a number they don’t know?",
      body: "Send the tracking message to ten people in a test and see how many open it, and whether they trust it.",
    },
    {
      title: "Is a fixed price believable in Lagos traffic?",
      body: "Talk to two or three dispatch businesses about what a fixed price would cost them on a bad day.",
    },
    {
      title: "Does the delivery code slow riders down?",
      body: "Watch real handovers. If the code adds friction at the gate, it needs a fallback.",
    },
  ],
  note: "Self-initiated concept. The 2023 boards are shown as originally published. Ada’s Closet, the customers, riders, prices and plate numbers in the 2026 screens are sample content.",
} as const;
