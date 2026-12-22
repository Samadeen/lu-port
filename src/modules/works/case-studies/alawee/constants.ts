export const ALAWEE_ASSETS = {
  thenBrief: "/images/works/alawee/then-2023-brief.png",
  thenScreens: "/images/works/alawee/then-2023-screens.png",
  p3NewSchedule: "/images/works/alawee/p3-new-schedule.png",
  p4ReviewConfirm: "/images/works/alawee/p4-review-confirm.png",
  s1StudentHome: "/images/works/alawee/s1-student-home.png",
  p5Schedules: "/images/works/alawee/p5-schedules.png",
  s2AskExtra: "/images/works/alawee/s2-ask-extra.png",
  p7ExtraRequest: "/images/works/alawee/p7-extra-request.png",
  x1BalanceLow: "/images/works/alawee/x1-balance-low.png",
  x2UpkeepDelayed: "/images/works/alawee/x2-upkeep-delayed.png",
  x3ParentFirstTime: "/images/works/alawee/x3-parent-first-time.png",
  p1ParentHome: "/images/works/alawee/p1-parent-home.png",
  p2NewScheduleWho: "/images/works/alawee/p2-new-schedule-who.png",
  p6ScheduleDetail: "/images/works/alawee/p6-schedule-detail.png",
} as const;

export const ALAWEE_HERO = {
  kicker: "Fintech · Redesign",
  title: "Alawee",
  lede: "In 2023 I designed a savings app that was meant to send pocket money. In 2026 I rebuilt it around one job: a parent sets a student’s upkeep once, and it arrives on time.",
  facts: [
    {
      label: "Type",
      value: "Self-initiated. 2023 case study, redesigned in 2026",
    },
    {
      label: "My role",
      value: "Research, UX, UI and copy, both times",
    },
    {
      label: "Scope",
      value: "12 new screens: parent, student and failure states",
    },
    {
      label: "Status",
      value: "Concept, not built or tested",
    },
  ] as const,
} as const;

export const ALAWEE_THEN = {
  kicker: "Then · 2023",
  title: "Two apps in one, and neither finished.",
  body: "The 2023 version was published on Behance. I’ve kept it exactly as it was, so you can see what changed and why.",
  caption: "Left: the 2023 brief and problems. Right: the 2023 main screens.",
  briefAlt: "The 2023 Alawee project overview and problems board",
  screensAlt: "The 2023 Alawee main screens board",
  critiques: [
    {
      number: "01",
      title: "It tried to be two products",
      body: "The brief was sending pocket money and locking away savings. The screens split between Wallet, Overview and Savings, so neither job got done well.",
    },
    {
      number: "02",
      title: "The personas didn’t send allowance",
      body: "Both 2023 personas wanted to save for themselves. Neither was a parent sending upkeep, which was the reason Alawee existed.",
    },
    {
      number: "03",
      title: "Charts before decisions",
      body: "The home screen led with a dollar balance and an area chart of money sent. Nice to look at, but it didn’t tell anyone what to do next.",
    },
    {
      number: "04",
      title: "Sending was always manual",
      body: "Every payment was a one-off transfer on a number pad. Nothing let a parent set it once and stop thinking about it.",
    },
  ] as const,
} as const;

export const ALAWEE_NOW = {
  kicker: "Now · 2026",
  title: "Set it once. It arrives on time.",
  paragraphs: [
    "Version one is for one relationship: a parent paying a university student’s upkeep. The same schedule works for the other people a Nigerian parent often supports, like their own mother or a house help, so the home screen shows what’s going out next, not a chart.",
    "Everything is in naira, sized for real amounts, and the student has their own view.",
  ] as const,
} as const;

export const ALAWEE_CHANGED = {
  kicker: "What changed",
  rows: [
    {
      number: "01",
      title: "Schedules, not transfers",
      body: "A parent picks who, what it’s for, how much and until when. Upkeep ends with the semester. Before confirming, they see the whole commitment: 17 payments, ₦255,000.",
      phones: [
        {
          src: ALAWEE_ASSETS.p3NewSchedule,
          alt: "Alawee new schedule screen for how much and how often to send Chidera’s upkeep",
        },
        {
          src: ALAWEE_ASSETS.p4ReviewConfirm,
          alt: "Alawee review and confirm screen showing 17 payments totaling ₦255,000",
        },
      ],
    },
    {
      number: "02",
      title: "Weekly by default for upkeep",
      body: "₦60,000 a month becomes ₦15,000 every Monday, because a weekly amount is easier to make last. The student sees what’s left this week and about how much a day that leaves.",
      phones: [
        {
          src: ALAWEE_ASSETS.s1StudentHome,
          alt: "Chidera’s Alawee student home showing ₦11,250 left this week",
        },
        {
          src: ALAWEE_ASSETS.p5Schedules,
          alt: "Parent schedules screen listing weekly upkeep and other monthly support",
        },
      ],
    },
    {
      number: "03",
      title: "Extra money is a request with a reason",
      body: "The student says how much, what for, and can attach a receipt. The parent sees this month’s spending next to it and can send all of it, some or none.",
      phones: [
        {
          src: ALAWEE_ASSETS.s2AskExtra,
          alt: "Student ask-for-extra screen requesting ₦8,000 for books with a receipt",
        },
        {
          src: ALAWEE_ASSETS.p7ExtraRequest,
          alt: "Parent extra-money request sheet for Chidera’s ₦8,000 books request",
        },
      ],
    },
    {
      number: "04",
      title: "Warn before it fails",
      body: "Two days before a payment, a parent with too little balance gets the exact top-up needed. If it still fails, Alawee retries at 6pm and tells the student it’s running late, so nobody finds out at the till.",
      phones: [
        {
          src: ALAWEE_ASSETS.x1BalanceLow,
          alt: "Parent heads-up screen asking to top up ₦12,500 before Monday’s upkeep",
        },
        {
          src: ALAWEE_ASSETS.x2UpkeepDelayed,
          alt: "Student screen saying this morning’s upkeep is running late",
        },
      ],
    },
  ] as const,
} as const;

export const ALAWEE_EVERY_SCREEN = {
  kicker: "Every screen",
  title: "The full set: parent, student and what happens when money runs short.",
  rows: [
    [
      {
        src: ALAWEE_ASSETS.x3ParentFirstTime,
        caption: "X3 Parent first time",
        alt: "Alawee parent first-time home with a prompt to start a schedule",
      },
      {
        src: ALAWEE_ASSETS.p1ParentHome,
        caption: "P1 Parent home",
        alt: "Alawee parent home showing ₦142,500 balance and upcoming payments",
      },
      {
        src: ALAWEE_ASSETS.p2NewScheduleWho,
        caption: "P2 New schedule: who",
        alt: "Alawee new schedule screen asking who the payment is for",
      },
      {
        src: ALAWEE_ASSETS.p3NewSchedule,
        caption: "P3 New schedule: how much",
        alt: "Alawee new schedule screen for how much and how often to send Chidera’s upkeep",
      },
      {
        src: ALAWEE_ASSETS.p4ReviewConfirm,
        caption: "P4 Review and confirm",
        alt: "Alawee review and confirm screen showing 17 payments totaling ₦255,000",
      },
      {
        src: ALAWEE_ASSETS.p5Schedules,
        caption: "P5 Schedules",
        alt: "Parent schedules screen listing weekly upkeep and other monthly support",
      },
    ],
    [
      {
        src: ALAWEE_ASSETS.p6ScheduleDetail,
        caption: "P6 Schedule detail",
        alt: "Alawee schedule detail for Chidera’s weekly upkeep with payment history",
      },
      {
        src: ALAWEE_ASSETS.p7ExtraRequest,
        caption: "P7 Extra money request",
        alt: "Parent extra-money request sheet for Chidera’s ₦8,000 books request",
      },
      {
        src: ALAWEE_ASSETS.s1StudentHome,
        caption: "S1 Student home",
        alt: "Chidera’s Alawee student home showing ₦11,250 left this week",
      },
      {
        src: ALAWEE_ASSETS.s2AskExtra,
        caption: "S2 Ask for extra",
        alt: "Student ask-for-extra screen requesting ₦8,000 for books with a receipt",
      },
      {
        src: ALAWEE_ASSETS.x1BalanceLow,
        caption: "X1 Balance too low",
        alt: "Parent heads-up screen asking to top up ₦12,500 before Monday’s upkeep",
      },
      {
        src: ALAWEE_ASSETS.x2UpkeepDelayed,
        caption: "X2 Student: upkeep delayed",
        alt: "Student screen saying this morning’s upkeep is running late",
      },
    ],
  ] as const,
} as const;

export const ALAWEE_TEST_NEXT = {
  kicker: "What I’d test next",
  title: "The 2023 research doesn’t cover this version, so this is where I’d start.",
  items: [
    {
      title: "Do parents trust money leaving on its own?",
      body: "Walk five parents who already send upkeep through setting a schedule. Watch where they hesitate, especially at the PIN and the total.",
    },
    {
      title: "Does weekly actually help students?",
      body: "Ask students who get monthly upkeep how the money lasts, before assuming weekly is better.",
    },
    {
      title: "Does asking with a receipt feel like being watched?",
      body: "The receipt is optional, but students might still feel checked. Test the request screen with students, not just parents.",
    },
  ],
  note: "Self-initiated concept. The 2023 boards are shown as originally published. Names, amounts and balances in the 2026 screens are sample content.",
} as const;
