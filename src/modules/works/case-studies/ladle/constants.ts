export const LADLE_ASSETS = {
  heroMockup: "/images/works/ladle/hero-mockup.png",
  leavingMockup: "/images/works/ladle/leaving-mockup.png",
  emailsMockup: "/images/works/ladle/emails-mockup.png",
  patternMockup: "/images/works/ladle/pattern-mockup.png",
  statesMockup: "/images/works/ladle/states-mockup.png",
  nextCoverlineCover: "/images/works/ladle/next-coverline-cover.png",
} as const;

export const LADLE_HERO = {
  kicker: "Ladle / Self-initiated concept / 2026",
  titleLines: [
    "A cancel flow that keeps",
    "people by letting them go.",
  ] as const,
  lede: "Ladle is a fictional UK meal kit. Its cancel flow asks why you’re leaving, offers the one thing that fits, and lets you go cleanly if nothing does.",
  role: "My role: product and experience design. A 9-screen core flow plus every state it needs, 3 lifecycle emails and a clickable iPhone prototype, tested informally with five people.",
  caption:
    "Why are you leaving, the pause length, and home once the plan is paused.",
} as const;

export const LADLE_PROBLEM = {
  kicker: "The problem",
  title: "Most cancel flows either trap you or bribe you.",
  paragraphs: [
    "Meal kits charge weekly and deliver a box of ingredients. Every week has a change deadline: miss it, and that box ships and is charged whatever you do.",
    "The cancel flows I reviewed fail in one of two ways. They hide the exit and guilt people into staying, or they throw one generic discount at everyone, whatever their reason for leaving.",
    "Both damage trust at the moment it matters most. Regulators are moving the same way: the UK’s subscription rules under the DMCC Act 2024 start in January 2027, and the European Commission proposed a Digital Fairness Act in November 2026 that targets hard-to-cancel subscriptions.",
  ] as const,
} as const;

export const LADLE_CHANGED = {
  kicker: "What changed my mind",
  title: "The date people miss isn’t the delivery day.",
  paragraphs: [
    "I read the help pages of six meal kit services to see how they handle pausing and leaving. Change cut-offs ranged from 72 hours before delivery at Grubby to two days at Marro and five days at HelloFresh US. A box past its cut-off ships and is charged regardless.",
    "So a reminder sent “3 days before your plan resumes” would arrive after the last chance to change that box.",
    "That one finding moved the reminder, the copy and every date in the flow. The change deadline, not the delivery date, is the date people need.",
    "This is desk research: help pages and one third-party guide, not the live apps.",
  ] as const,
} as const;

export const LADLE_REASON = {
  kicker: "01 / The reason decides the offer",
  title: "Four reasons, three offers, one clean exit.",
  paragraphs: [
    "One question comes first: “Why are you leaving?” It costs too much leads to a smaller plan. Too much food leads to a skip or lighter recipes. Not using it right now leads to a pause. Something else goes straight to cancelling, with an optional note.",
    "A Recurdash guide shows HelloFresh in the US already asks why and offers a skip, then a full-width “Cancel anyway”. So the steps alone don’t make a flow fair. The difference had to be in the copy, the button weights and the honesty about money.",
    "The cost: one extra step for everyone, including people who’ve already decided. A “Skip this and cancel” link on the same screen keeps that cost to a single tap.",
  ] as const,
} as const;

export const LADLE_LEAVING = {
  kicker: "02 / Leaving is never hidden",
  title: "“Keep my plan” and “Cancel plan” are the same size.",
  paragraphs: [
    "Every offer screen has “Continue to cancel” as a full-size button, not a grey link at the bottom.",
    "The final sheet gives both choices equal weight and says exactly what happens to the box that’s already packed. No guilt lines, no sad mascots.",
    "It probably saves fewer people in the moment than a maze would. That’s the point: a business can’t win back someone it has made angry, and Recurly reports that former customers make up nearly 24% of new subscriptions.",
  ] as const,
  caption:
    "The smaller plan and the skip, each with a full-size way out, and the cancel sheet with two equal choices.",
} as const;

export const LADLE_DATES = {
  kicker: "03 / Dates, not durations",
  title: "“Pause until Wed 9 Dec”, never just “2 weeks”.",
  paragraphs: [
    "Every pause names the day boxes come back, and the button says it too. The reminder goes out three days before the change deadline, so it arrives while the box can still be changed: Tue 1 Dec, for a Fri 4 Dec deadline.",
    "If a box is already past its deadline, the first screen where it matters says so: it still arrives and is charged, and the pause starts after it. Bad news early beats an unexpected charge.",
    "The cost is more text on screen, and every date has to be right across 1, 2, 4 and 8-week pauses, in the app and in the emails.",
  ] as const,
  caption:
    "The pause confirmation and the reminder, timed to the change deadline rather than the delivery day.",
} as const;

export const LADLE_PATTERN = {
  kicker: "04 / One pattern for dates and money",
  title: "The same three steps, everywhere.",
  paragraphs: [
    "A short “What happens next” timeline replaced a dull summary box: the box that still arrives, the weeks with nothing to pay, and when boxes and charges start again.",
    "It appears on the pause screen, the outcome screen and the confirmation email, and home tells the same story, so people meet the same three steps wherever they look.",
    "It had to work at a glance, and at first it didn’t. Testing changed it.",
  ] as const,
  caption:
    "A 4-week pause: the choice, the confirmation and home, all telling the same story.",
} as const;

export const LADLE_TESTING = {
  kicker: "What five testers broke",
  title: "A tester found the nudge I couldn’t see.",
  paragraphs: [
    "I sent the prototype to five people on 17 November 2026 with two tasks: stop deliveries for a few weeks, then cancel completely. They replied on WhatsApp in text and voice notes. Five people I know is a small, friendly sample, so this round found problems. It doesn’t prove the design works.",
    "One reason came pre-ticked, and tapping another jumped straight to a new screen. Now nothing is ticked in advance, and tapping only selects. A pre-ticked pause was a quiet nudge, exactly what this project argues against.",
    "Only 2 weeks worked as a pause length; now 1, 4 and 8 weeks each carry their own dates through to home. And “What happens next” needed explaining, so each row now leads with a plain sentence, like “Your Wed 18 Nov box still arrives”, with the date and money underneath.",
  ] as const,
} as const;

export const LADLE_STATES = {
  caption:
    "Every step has its states: no reason picked, saving, couldn’t save, and loading.",
} as const;

export const LADLE_STANDS = {
  kicker: "Where it stands",
  title: "A concept with one informal test round.",
  paragraphs: [
    "It hasn’t shipped, and there are no retention numbers, because there is no real product to measure. Two testers said the flow was simple and easy to understand. That’s encouraging, not evidence.",
    "Next, I’d run a second round of 5 people on the updated prototype, watched over a call, to check the new timeline reads at a glance and that nobody gets stuck choosing a reason.",
    "The riskiest assumption needs a live product: an A/B test of reason-led offers against a single offer, measuring saves and win-backs over three months. If people skip the reason question as often as they answer it, the offers belong on the cancel sheet instead.",
  ] as const,
} as const;

export const LADLE_LEARNED = {
  kicker: "What I learned",
  title: "Check the defaults first, not last.",
  paragraphs: [
    "I set out to build a flow that never nudges anyone, and my prototype still had a reason ticked in advance. I didn’t see it; a tester did. Now I check defaults first.",
    "Clarity is something people prove, not something I can declare. The timeline made sense to me and needed explaining to someone else. Next time I’ll put the prototype in front of people earlier, while changes are still cheap.",
  ] as const,
} as const;

export const LADLE_SOURCES = {
  kicker: "Sources",
  title: "Sources",
  links: [
    {
      label: "Recurdash, How to cancel HelloFresh (third-party guide)",
      href: "https://recurdash.com/guides/how-to-cancel-hellofresh",
    },
    {
      label: "Marro help centre, Why can’t I pause my subscription?",
      href: "https://help.marro.com/en/articles/13684398-why-can-t-i-pause-my-subscription",
    },
    {
      label: "Grubby help centre, How do I pause my subscription?",
      href: "https://intercom.help/grubby/en/articles/11695892-how-do-i-pause-my-subscription",
    },
    {
      label: "every. help centre, How can I pause my every. subscription?",
      href: "https://help.every-foods.com/en/support/solutions/articles/10000004979-how-can-i-pause-my-every-subscription-",
    },
    {
      label:
        "Stephenson Harwood, Subscription reforms brought forward to January 2027",
      href: "https://shlegal.com/insights/subscription-reforms-brought-forward-to-january-2027-is-your-business-ready/",
    },
    {
      label: "Gibson Dunn and BCLP on the FTC’s negative option rulemaking",
      href: "https://www.bclplaw.com/en-US/events-insights-news/im-not-dead-yet-is-the-demise-of-the-ftcs-click-to-cancel-exaggerated.html",
    },
    {
      label:
        "Lovguiden, Digital Fairness Act: EU moves to ban dark patterns and subscription traps",
      href: "https://www.lovguiden.dk/en/det-offentlige/den-europaeiske-union/2026-11-11-digital-fairness-act-eu-moves-to-ban-dark-patterns-and-subscription-traps",
    },
    {
      label: "Recurly, Why pause reduces churn (vendor data)",
      href: "https://docs.recurly.com/recurly-subscriptions/docs/navigate-retain-subscription-pause-why-it-matters",
    },
    {
      label:
        "Food photography on Unsplash by Katie Smith, emy, Eaters Collective, Anna Pelzer, Anh Nguyen and Ella Olsson",
      href: "https://unsplash.com/photos/uQs1802D0CQ",
    },
  ] as const,
  note: "All checked 17 November 2026. Law firm briefings are third-party summaries, not the legal texts. Ladle is a fictional brand, and every name, date and amount in the designs is made up.",
} as const;

export const LADLE_EXPLORE = {
  kicker: "Ladle / Clickable prototype",
  title: "Try pausing a meal kit, then leaving it.",
  cta: "Open the prototype",
  href: "https://www.figma.com/proto/KlMXCXb7Kojpnwal7onY98/?node-id=28-312&starting-point-node-id=28-312&scaling=scale-down",
} as const;

export const LADLE_NEXT_CASE = {
  kicker: "One more for the road?",
  title: "That’s one story. There’s more where that came from.",
  tags: ["Product design", "Operations"] as const,
  projectTitle: "Coverline",
  description:
    "Old stock gets a plan, an owner and a deadline, so it actually moves.",
  cta: "View case study",
  href: "/works/coverline",
  coverSrc: LADLE_ASSETS.nextCoverlineCover,
  coverAlt: "Coverline overview dashboard with production and stock numbers",
} as const;
