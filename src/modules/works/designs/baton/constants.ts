export const BATON_ASSETS = {
  handovers: "/images/works/baton/handovers.png",
  found: "/images/works/baton/found.png",
  know: "/images/works/baton/know.png",
  assign: "/images/works/baton/assign.png",
  overview: "/images/works/baton/overview.png",
  lastday: "/images/works/baton/lastday.png",
  signoff: "/images/works/baton/signoff.png",
  access: "/images/works/baton/access.png",
  restricted: "/images/works/baton/restricted.png",
  takeover: "/images/works/baton/takeover.png",
  voice: "/images/works/baton/voice.png",
  email: "/images/works/baton/email.png",
} as const;

export const BATON_PROTOTYPE_URL =
  "https://www.figma.com/proto/hWeZmn3m9F3FJm16bLj3mu/Nwa-%C2%B7-Portfolio?page-id=58%3A2&node-id=59-2914&starting-point-node-id=59%3A2914&scaling=scale-down&content-scaling=fixed";

export const BATON_HERO = {
  kicker: "Workplace · Product concept",
  title: "Baton",
  lede: "When someone leaves a job, the things only they knew tend to leave with them. Baton turns a resignation into a handover the whole team can see, from the day HR starts it to the day access ends.",
  facts: [
    {
      label: "Type",
      value: "Self-initiated product concept",
    },
    {
      label: "My role",
      value: "Product thinking, UX, UI and copy",
    },
    {
      label: "Scope",
      value: "24 screens across 6 clickable flows",
    },
    {
      label: "Status",
      value: "Clickable prototype. Not built or tested",
    },
  ] as const,
  cta: "Open the prototype →",
  shot: {
    src: BATON_ASSETS.handovers,
    alt: "Baton People Ops home listing active handovers for Funke Adebayo, Yemi Coker and Emeka Obi, with captured, assigned and accepted progress",
    caption:
      "The People Ops home: who’s leaving, how much of their work is captured, assigned and accepted, and what needs attention today.",
  },
} as const;

export const BATON_PROBLEM = {
  kicker: "The problem",
  title: "A two-week notice isn’t a handover.",
  paragraphs: [
    "A lot of what keeps a team running isn’t written down anywhere: the vendor someone calls, the account only one person can log into, the promise made on a phone call. When that person leaves, the handover is often a doc written in their last week, and the gaps show up a month later.",
    "Baton treats a handover as work with owners and a deadline, shared by six people who each need something different.",
  ] as const,
  note: "A concept. Sabi Health and everyone in it are fictional, and I haven’t tested it with HR teams yet.",
} as const;

export const BATON_FLOWS = {
  kicker: "Six people, six flows",
  items: [
    {
      number: "01",
      title: "HR",
      body: "Starts the handover and checks what Baton found",
    },
    {
      number: "02",
      title: "The person leaving",
      body: "Captures how things work, by typing or voice",
    },
    {
      number: "03",
      title: "Their manager",
      body: "Assigns every item and signs it off",
    },
    {
      number: "04",
      title: "The successors",
      body: "Accept what’s coming and ask while they can",
    },
    {
      number: "05",
      title: "IT",
      body: "Ends access in the right order",
    },
    {
      number: "06",
      title: "Anyone, later",
      body: "Finds the know-how in the archive",
    },
  ] as const,
} as const;

export const BATON_DECISIONS = {
  kicker: "Six decisions",
  rows: [
    {
      number: "01",
      title: "Start from what they own, not a blank doc",
      body: "Baton looks through the leaver’s work tools and lists what they own: 64 things for Funke. HR leaves out anything personal before it’s sent, and the screen says plainly that some guesses will be wrong.",
      shot: {
        src: BATON_ASSETS.found,
        alt: "Baton screen listing 64 things Funke owns, grouped by type, with items HR can leave out before sending",
      },
    },
    {
      number: "02",
      title: "Ask about what isn’t written down",
      body: "Six questions for the things no tool can find: promises, workarounds, who to call when something breaks. Funke can answer by voice, and Baton turns each answer into items.",
      shot: {
        src: BATON_ASSETS.know,
        alt: "Baton question about unwritten agreements, answered by voice, with two items found in the transcript",
      },
    },
    {
      number: "03",
      title: "Every item needs an owner before the last day",
      body: "The manager drags each item onto a successor, and can see who’s already overloaded. Successors only hear about it when the manager presses “Tell successors”.",
      shot: {
        src: BATON_ASSETS.assign,
        alt: "Assign successors board with unowned items and successor columns showing who is already overloaded",
      },
    },
    {
      number: "04",
      title: "Show what breaks after they leave",
      body: "The overview puts the risk on a timeline: Paystack access ends on Friday, the payment run is on Monday. Each gap comes with the next action.",
      shot: {
        src: BATON_ASSETS.overview,
        alt: "Funke Adebayo’s handover overview with a timeline of what happens after she leaves and gaps to close",
      },
    },
    {
      number: "05",
      title: "When time runs out, show only what can’t be recovered",
      body: "Yemi leaves tomorrow. Short on time mode hides everything that can wait and leaves the four things the team can’t get back after 6pm.",
      shot: {
        src: BATON_ASSETS.lastday,
        alt: "Short on time mode for Yemi Coker, listing four items that must be captured before access ends",
      },
    },
    {
      number: "06",
      title: "Nothing is dropped silently",
      body: "To close a handover, every unaccepted item has to be carried over, reassigned or retired. Access only ends once owned things have moved.",
      shot: {
        src: BATON_ASSETS.signoff,
        alt: "Sign off Funke’s handover, with three unaccepted items that must be carried over, reassigned or retired",
      },
    },
  ] as const,
} as const;

export const BATON_MORE = {
  kicker: "More of the flow",
  title: "Access, restricted changes and the successor’s side.",
  firstRow: [
    {
      src: BATON_ASSETS.access,
      alt: "IT access screen showing which of Funke Adebayo’s 12 accounts end when, and what is blocked",
      width: 624,
      height: 444,
      radius: 14,
    },
    {
      src: BATON_ASSETS.restricted,
      alt: "Restricted finance restructure handover with names hidden for screen sharing",
      width: 624,
      height: 444,
      radius: 14,
    },
  ] as const,
  firstCaption:
    "IT sees which accounts end when, and what’s blocked. A restructure can be prepared quietly, with names hidden for screen sharing.",
  takeover: {
    src: BATON_ASSETS.takeover,
    alt: "Successor view of 18 things coming from Funke, with deadlines, items to review and a booked shadow session",
    width: 624,
    height: 444,
    radius: 14,
  },
  voice: {
    src: BATON_ASSETS.voice,
    alt: "Phone voice recorder for question 3 of 6, transcribing as the leaver talks",
    width: 205,
    height: 444,
    radius: 22,
  },
  email: {
    src: BATON_ASSETS.email,
    alt: "Email from Ngozi Okafor asking Funke to start her handover, with 52 things found",
    width: 408,
    height: 444,
    radius: 14,
  },
  secondCaption:
    "The successor’s view, the voice recorder on a phone, and the email that starts the leaver’s side.",
} as const;

export const BATON_TEST_NEXT = {
  kicker: "What I’d test next",
  title: "It only works if people trust it in an awkward week.",
  items: [
    {
      title: "Will people accept a tool looking through their accounts?",
      body: "Show the “we found 64 things” screen to people who’ve resigned before. Do they feel helped or watched?",
    },
    {
      title: "Do leavers answer honestly in their last week?",
      body: "Run the six questions with three people leaving a job. Count how many real items come out of their answers.",
    },
    {
      title: "Do managers assign early?",
      body: "Watch whether managers assign items when the handover starts, or only when the last-day alert fires.",
    },
  ],
  note: "Self-initiated concept. Sabi Health, its people and its numbers are sample content. Tool names show the kind of systems Baton would connect to.",
} as const;
