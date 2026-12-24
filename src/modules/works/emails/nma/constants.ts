export const NMA_EMAIL_ASSETS = {
  e1: { src: "/images/works/nma-emails/e1.png", width: 1200, height: 2256 },
  e2: { src: "/images/works/nma-emails/e2.png", width: 1200, height: 2808 },
  e3: { src: "/images/works/nma-emails/e3.png", width: 1200, height: 2290 },
  e4: { src: "/images/works/nma-emails/e4.png", width: 1200, height: 2150 },
  e5: { src: "/images/works/nma-emails/e5.png", width: 1200, height: 2014 },
  e6: { src: "/images/works/nma-emails/e6.png", width: 1200, height: 2390 },
  x1: { src: "/images/works/nma-emails/x1.png", width: 1200, height: 1618 },
  x2: { src: "/images/works/nma-emails/x2.png", width: 1200, height: 2256 },
  x3: { src: "/images/works/nma-emails/x3.png", width: 1200, height: 1870 },
  dark: { src: "/images/works/nma-emails/dark.png", width: 1200, height: 2150 },
  noimg: { src: "/images/works/nma-emails/noimg.png", width: 1200, height: 2150 },
} as const;

export const NMA_EMAIL_HERO = {
  kicker: "EMAIL · LIFECYCLE SYSTEM",
  title: "Nma Cleaning Co.",
  lede: "Nine emails that follow one booking, from the request to the rebook. WhatsApp handles the conversation. Email keeps the record and brings people back.",
  facts: [
    {
      label: "TYPE",
      value: "Email system for the Nma booking site, a fictional brand",
    },
    {
      label: "MY ROLE",
      value: "Strategy, copy, design and build in MJML",
    },
    {
      label: "SCOPE",
      value: "6 emails for a normal booking, 3 for when plans change",
    },
    {
      label: "STATUS",
      value: "Coded and checked in a browser. Not yet tested in real inboxes",
    },
  ],
} as const;

export const NMA_EMAIL_RULE = {
  kicker: "THE RULE",
  title: "WhatsApp is the conversation. Email is the record.",
  paragraphs: [
    "Nma runs its bookings on WhatsApp: the quote, the deposit link and the chat with the team all happen there. So email doesn’t compete with it. It does the two jobs WhatsApp does badly: keeping a clean record people can find later, and bringing customers back after the job.",
    "The booking form asks for an email, but it’s optional, with an unticked box for tips and offers. People who skip it lose nothing.",
  ],
  items: [
    {
      n: "01",
      title: "No payment links by email",
      body: "Deposit links only come through WhatsApp, from the number the customer already chats with. A payment link out of nowhere is what a scam email looks like, so every email says so.",
    },
    {
      n: "02",
      title: "Service and marketing stay separate",
      body: "Booking emails go to everyone who gave an email. Anything that sells only goes to people who ticked the box, always with an unsubscribe link.",
    },
    {
      n: "03",
      title: "Rush bookings skip a step",
      body: "If the clean is less than 48 hours away, the “Getting ready” email is skipped, and the first email says the team confirms before anything is held.",
    },
    {
      n: "04",
      title: "One refund rule",
      body: "Cancel more than 24 hours before: the deposit comes back. Later than that: Nma keeps it. If Nma cancels: always a full refund.",
    },
  ],
} as const;

export const NMA_EMAIL_BOOKING = {
  kicker: "ONE BOOKING, START TO FINISH",
  stages: [
    {
      n: "01",
      title: "Book",
      email: "Email: E1",
      body: "WhatsApp: the team replies with the quote and a deposit link.",
    },
    {
      n: "02",
      title: "Pay deposit",
      email: "Email: E2",
      body: "WhatsApp: the slot is held 24 hours while they pay.",
    },
    {
      n: "03",
      title: "Before the day",
      email: "Email: E3",
      body: "WhatsApp: the team lead messages on the way.",
    },
    {
      n: "04",
      title: "The clean",
      email: "Email: E4",
      body: "WhatsApp: before and after photos, then the walk-through.",
    },
    {
      n: "05",
      title: "After",
      email: "Email: E5, E6",
      body: "WhatsApp usually goes quiet here. This is where email does its best work.",
    },
  ],
} as const;

export const NMA_EMAIL_SEQUENCE = {
  kicker: "THE EMAILS",
  rows: [
    [
      {
        id: "E1",
        title: "Request received",
        sent: "Sent: Right after the booking form",
        asset: NMA_EMAIL_ASSETS.e1,
        alt: "Nma request received email",
        notes: [
          "Says it isn’t booked yet, before anything else.",
          "Names the WhatsApp number the quote comes from, and says Nma never asks for card details by email.",
          "Shows only the last 4 digits of their number.",
        ],
      },
      {
        id: "E2",
        title: "Slot confirmed",
        sent: "Sent: When the deposit lands",
        asset: NMA_EMAIL_ASSETS.e2,
        alt: "Nma slot confirmed email",
        notes: [
          "One place to check “did my deposit go through?”",
          "Laid out like a receipt: quote, minus deposit, equals balance. The balance is the biggest number.",
          "Answers what happens next, how to change the date and who to contact.",
        ],
      },
      {
        id: "E3",
        title: "Getting ready",
        sent: "Sent: 2 days before the clean",
        asset: NMA_EMAIL_ASSETS.e3,
        alt: "Nma getting ready email",
        notes: [
          "A two-minute checklist written for Lagos homes: power, water, estate security.",
          "Gives the exact deadline to reschedule (8am Friday), so nobody does the maths.",
          "Repeats the customer’s own note, so they know someone read it.",
        ],
      },
    ],
    [
      {
        id: "E4",
        title: "Final receipt",
        sent: "Sent: When the balance is paid",
        asset: NMA_EMAIL_ASSETS.e4,
        alt: "Nma final receipt email",
        notes: [
          "A record they can forward to a landlord, partner or employer.",
          "Both payments, and “left to pay: ₦0”.",
          "Who came and when. No selling in a receipt.",
        ],
      },
      {
        id: "E5",
        title: "How did we do",
        sent: "Sent: 9am the morning after",
        asset: NMA_EMAIL_ASSETS.e5,
        alt: "Nma how did we do email",
        notes: [
          "One tap to rate: each number is a link, no form.",
          "Asks for the rating first, and only then offers a rebook with the same team.",
          "No discount, because Nma hasn’t decided to offer one.",
        ],
      },
      {
        id: "E6",
        title: "Time for a refresh",
        sent: "Sent: About 8 weeks after a deep clean",
        asset: NMA_EMAIL_ASSETS.e6,
        alt: "Nma time for a refresh email",
        notes: [
          "One main action: book the same clean again.",
          "“Remind me in a month” lets people say not yet, instead of unsubscribing.",
          "Never sends if they’ve already booked, and only to people who opted in.",
        ],
      },
    ],
  ],
} as const;

export const NMA_EMAIL_CHANGED = {
  kicker: "WHEN PLANS CHANGE",
  lede: "These replace part of the normal sequence: X1 instead of E2, X2 resets E3 to the new date, and X3 stops everything after it.",
  emails: [
    {
      id: "X1",
      title: "Hold released",
      sent: "Sent: Deposit not paid in 24 hours",
      asset: NMA_EMAIL_ASSETS.x1,
      alt: "Nma hold released email",
      notes: [
        "Calm, not a warning: people who don’t pay usually just got busy.",
        "“No money was taken” is in bold, because that’s the first worry.",
        "Says this is the last message about the booking.",
      ],
    },
    {
      id: "X2",
      title: "Date changed",
      sent: "Sent: The team moves the booking",
      asset: NMA_EMAIL_ASSETS.x2,
      alt: "Nma date changed email",
      notes: [
        "Says plainly that it replaces the earlier confirmation.",
        "New details on top, old ones crossed out and labelled “Was”.",
        "Answers “do I pay again?” straight away: no, the deposit moves.",
      ],
    },
    {
      id: "X3",
      title: "Booking cancelled",
      sent: "Sent: The customer or team cancels",
      asset: NMA_EMAIL_ASSETS.x3,
      alt: "Nma booking cancelled email",
      notes: [
        "Shows exactly what happens to their deposit.",
        "Uses Paystack’s own refund timeline and gives a reference to chase their bank.",
        "An optional one-tap “why?”, with no pressure to rebook.",
      ],
    },
  ],
} as const;

export const NMA_EMAIL_SURVIVE = {
  kicker: "BUILT TO SURVIVE THE INBOX",
  title: "The same receipt, three ways people will see it.",
  lede: "Coded in MJML, which turns into the table-based HTML that Gmail and Outlook can render. Dark mode follows the reader’s setting where the mail app supports it. With images off, the email still makes sense, because the logo text and buttons aren’t images.",
  shots: [
    {
      caption: "Light",
      asset: NMA_EMAIL_ASSETS.e4,
      alt: "Nma receipt email in light mode",
    },
    {
      caption: "Dark mode",
      asset: NMA_EMAIL_ASSETS.dark,
      alt: "Nma receipt email in dark mode",
    },
    {
      caption: "Images off",
      asset: NMA_EMAIL_ASSETS.noimg,
      alt: "Nma receipt email with images turned off",
    },
  ],
} as const;

export const NMA_EMAIL_CHECKED = {
  kicker: "WHAT’S CHECKED, AND WHAT ISN’T",
  checkedTitle: "Checked",
  checked: [
    "The MJML compiles with no errors in strict mode.",
    "Rendered at phone (375px) and desktop widths: nothing scrolls sideways.",
    "Dark mode and images-off versions of all nine reviewed, and three bugs fixed: wrapping money rows, step numbers vanishing in dark mode, a stray border on the dark receipt.",
  ],
  uncheckedTitle: "Not tested yet",
  unchecked: [
    "Real inboxes: Gmail on web and app, Outlook and Apple Mail. Next step is test sends through a free Brevo account.",
    "Screen readers inside a mail app.",
    "Open and click rates. There are none, because Nma is a concept.",
  ],
  note: "Nma Cleaning Co. is a fictional brand. Customer names, prices, references and phone numbers are samples.",
} as const;
