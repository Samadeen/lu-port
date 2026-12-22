export const REDUE_ASSETS = {
  heroMockup: "/images/works/redue/hero-mockup.png",
  inUseReminder: "/images/works/redue/in-use-reminder.png",
  inUseHome: "/images/works/redue/in-use-home.png",
  planHandheld: "/images/works/redue/plan-handheld.png",
  planFlow: "/images/works/redue/plan-flow.png",
  returnWhatsappMockup: "/images/works/redue/return-whatsapp-mockup.png",
  confirmPaymentMockup: "/images/works/redue/confirm-payment-mockup.png",
  exceptionsMockup: "/images/works/redue/exceptions-mockup.png",
  visualIterationMockup: "/images/works/redue/visual-iteration-mockup.png",
  nextCountersignCover: "/images/works/redue/next-countersign-cover.png",
} as const;

export const REDUE_HERO = {
  kicker: "Re:Due / Product design / October 2026",
  titleLines: ["Getting paid,", "without the awkward chase."] as const,
  lede: "A mobile-web concept for freelancers in Nigeria. Re:Due drafts the reminder, you check it, then follow up on WhatsApp or email and mark when you’ve been paid. The client relationship stays yours.",
  roleLines: [
    "My part: survey research, product direction, decision records, UX, UI and reminder copy.",
    "Self-initiated concept. Not launched, not usability-tested, and no measured payment results.",
  ] as const,
  caption:
    "Original Re:Due designs. Names, balances and payments in the screens are sample data.",
} as const;

export const REDUE_TURNING_POINT = {
  kicker: "The turning point",
  title: "Making an invoice was only part of the job.",
  paragraphs: [
    "I started out building a chat-to-invoice tool. Then the survey answers came in and made me question it: maybe making invoices faster wasn’t the real problem. On 19 October I wrote it down as a decision and switched the focus to following up. The final survey totals below include responses up to 24 October.",
    "Of the 20 people who said how long an invoice takes them, 13 do it in under five minutes. Of all 23 who get paid per project, 12 said chasing payment is awkward, stressful or something they avoid. Another nine called it mildly annoying.",
    "So the real job got sharper: remember what’s owed, decide when to follow up, and find words you’re comfortable sending. What the survey doesn’t prove is that reminders get people paid faster, or that everyone needs a new app.",
  ] as const,
} as const;

export const REDUE_PRIMARY_RESEARCH = {
  kicker: "Primary research",
  title: "The signal was about chasing and control.",
  paragraphs: [
    "I wrote a 21-question survey and shared it through my network. 26 people answered between 19 and 24 October 2026. Three said at the screening question that they don’t send invoices or get paid per project, which left 23: 15 side freelancers, seven full-time independents and one creator.",
    "Three of those 23 later said they don’t send invoices. Their answers still count for the payment questions, but not for invoice-making time. It’s a small sample from my own network, leaning towards side freelancers, so I treat it as a strong signal, not a representative survey.",
  ] as const,
  findings: [
    {
      stat: "13 / 20",
      finding: "Make and send an invoice in under five minutes.",
      implication: "Keep invoice creation short; make follow-up the central task.",
    },
    {
      stat: "11 / 23",
      finding:
        "Said following up without sounding rude is one of the hardest parts.",
      implication: "Make the tone and complete message editable before sending.",
    },
    {
      stat: "17 / 23",
      finding: "Follow up on WhatsApp or by DM; nine also use email.",
      implication: "Support both channels. These are overlapping selections.",
    },
    {
      stat: "22 / 23",
      finding: "Receive naira bank transfers.",
      implication:
        "Show their usual bank details, and let them confirm payment themselves.",
    },
    {
      stat: "13 / 23",
      finding: "Ask for part upfront and the balance on delivery.",
      implication: "Handle partial payments and remind only for the balance.",
    },
  ] as const,
  caption:
    "Source: Getting paid survey, supplied response export; analysed 7 November 2026. Counts are respondent reports, not observed behaviour. Multi-select answers overlap. No respondent names or contact details are published.",
} as const;

export const REDUE_ALTERNATIVES = {
  kicker: "Alternatives and scope",
  title: "A useful focus, not a claim that nobody else does it.",
  paragraphs: [
    "My early desk research looked at chat-to-invoice tools, invoicing apps and payment services. I treated them as alternatives to learn from, not proof that the space was empty.",
    "A later check confirmed that Zoho Invoice already lets you edit manual and automatic reminders, and Paystack supports invoice reminders, invoice links and recording offline payments. So Re:Due doesn’t get to claim it invented reminders. It has to earn its place with a clearer approve-and-track flow.",
    "Payment links matter too: 11 of 23 people found them useful, and four already use Paystack or Flutterwave links. I parked payment processing to focus on the follow-up loop. That narrows the concept. It doesn’t mean payment links aren’t valuable.",
  ] as const,
  links: [
    {
      label: "Zoho Invoice · Reminders · checked 7 Nov 2026",
      href: "https://www.zoho.com/in/invoice/help/settings/reminders.html",
    },
    {
      label: "Paystack · Invoices · updated 15 Sep 2026; checked 7 Nov 2026",
      href: "https://support.paystack.com/en/articles/2130882",
    },
  ] as const,
  note: "This check came later and adds context. It’s separate from the original survey and the October decisions.",
} as const;

export const REDUE_PRODUCT_DECISIONS = {
  kicker: "Product decisions",
  title: "Control costs a tap. I kept the tap.",
  paragraphs: [
    "Approval before sending: every reminder waits for you. I turned down automatic sending as the default because messaging a client is a trust call. The cost is reviewing each one, and whether that gets tiring is still untested.",
    "Written templates before AI-written reminders: Friendly, Clear and Firm give you a predictable starting point, and you can edit every word. Templates keep things predictable, but they can still carry an old date or the wrong amount, so the review step stays.",
    "WhatsApp drafts, not background sending: Re:Due opens WhatsApp with the message ready, and you hit send there. You stay in control, but Re:Due can’t see whether the message actually went.",
    "Accounting, tax, payroll and a template gallery stayed out of the core story, and quick invoice is a side door. The main loop is simple: plan, review, send, record, confirm.",
  ] as const,
} as const;

export const REDUE_IN_USE = {
  caption:
    "Left: approving a Clear reminder before it opens in WhatsApp. Right: the home screen, with what’s waiting to be paid. Composite mockups on photos by Jakub Żerdzicki and Vitaly Gariev (Unsplash). Names and amounts are sample data.",
} as const;

export const REDUE_PLAN_APPROVE = {
  kicker: "01 / Plan and approve",
  title: "Show the words before asking for trust.",
  paragraphs: [
    "The reminder plan shows the dates and channels before the invoice goes out. Each step can be switched off, and reminders stop as soon as you mark the invoice paid.",
    "The approval sheet puts the client, amount, tone, full message and recipient together. The main button says “Open in WhatsApp”, because that’s what happens: you send it, not Re:Due.",
    "The home screen puts reminders waiting for your review, and clients who say they’ve paid, next to what’s still owed. It’s built around what needs doing today. Nobody has tested it yet.",
  ] as const,
  handheldCaption:
    "Re:Due’s editable reminder, shown in a handheld presentation mockup. The hand is AI-generated; the interface is the actual concept design.",
  caption:
    "The plan example is for Chidi; the approval example is for Tolu. They illustrate the same workflow with separate sample invoices.",
} as const;

export const REDUE_HARDEST_TRADEOFF = {
  kicker: "The hardest trade-off",
  title: "Let the client pay without opening the app.",
  paragraphs: [
    "Feedback on the drafts asked a fair question: why make the client open a link just to copy account details? So the bank, account number and account name now sit right in the reminder, followed by a link for the client to say they’ve paid.",
    "The message works on its own now. The catch is that fewer clients may open the invoice page, so Re:Due sees less. That means confirming payment yourself has to be a complete path, not an afterthought.",
    "My hypothesis: fewer steps make it easier for the client to pay. Faster payment hasn’t been tested. The value is in remembering, drafting, timing and recording the follow-up, not in hiding an account number behind a click.",
  ] as const,
} as const;

export const REDUE_RETURN_WHATSAPP = {
  kicker: "02 / Return from WhatsApp",
  title: "Opening a message is not sending it.",
  paragraphs: [
    "After the WhatsApp handoff, Re:Due asks whether the message went to Tolu. Only a confirmation adds a sent reminder to the record. “No, not yet” keeps it ready for the freelancer.",
    "Without that check, the next reminder could build on a message that never went. So the app asks, instead of guessing that a message went just because WhatsApp opened.",
    "Still unsolved: someone who never comes back to answer. That needs its own pending state, and it must never quietly count as sent. Even a confirmed send doesn’t prove the client read it.",
  ] as const,
  caption:
    "A WhatsApp confirmation and a bounced email are different problems. When an email bounces, the message is kept and you can fix the address or switch to WhatsApp.",
} as const;

export const REDUE_CONFIRM_PAYMENT = {
  kicker: "03 / Confirm the payment",
  title: "“Client says paid” is not “Paid”.",
  paragraphs: [
    "The client’s invoice page shows the amount, the items and bank details they can copy. When they tap “I’ve sent the transfer”, you get a nudge to check your bank, and the chasing pauses while you do.",
    "Then you confirm the amount that actually landed. Re:Due doesn’t check your bank balance in this concept. The confirmation sheet names the reminder it will cancel, so you can see exactly what happens next.",
    "Seeing that the invoice page was opened is a separate signal again. It means someone visited the page, not that they read your WhatsApp or that the money arrived. Keeping those apart stops activity from looking like payment.",
  ] as const,
  caption:
    "The client page uses Chidi’s sample invoice; the confirmation sheet uses Tolu’s. Together they show the difference between a client saying they’ve paid and you confirming the money arrived.",
} as const;

export const REDUE_EXCEPTIONS = {
  kicker: "Exceptions",
  title: "The reminder must change when the situation does.",
  paragraphs: [
    "Part payment is a core state, because so many people said they take part upfront and the rest on delivery. Record ₦75,000 against a ₦150,000 sample invoice and ₦75,000 stays due. Every reminder after that asks for the balance, not the original amount.",
    "If a client says they’ve paid but the money hasn’t arrived, you can record that and pick the follow-up back up. If an email bounces, the draft waits while you fix the address or switch channels.",
    "First-time screens don’t pretend there’s work waiting, and adding your first client and invoice has its own path. Offline behaviour, duplicate-send protection and keyboard recovery are written requirements that still need building and testing.",
  ] as const,
  caption: "Shown at the same size. Amounts are sample data.",
} as const;

export const REDUE_VISUAL_ITERATION = {
  kicker: "Visual iteration",
  title: "Explain the promise in a familiar format.",
  paragraphs: [
    "I tried a few welcome screens before landing on a stack of familiar phone notifications: invoice sent, reminder approved, payment received. Three notifications explain the whole loop without a paragraph of product description.",
    "An earlier direction told the story as a chat. The final one squeezes it into three moments. That’s a visual call, not a tested preference, and it isn’t evidence that it converts better.",
    "The product uses Onest, light surfaces, dark primary buttons and text labels next to every status colour. Accessibility still needs checking: a light design doesn’t automatically mean good contrast, touch targets or screen-reader support.",
  ] as const,
  caption:
    "Two welcome screens I explored, shown at the same size. The payment notification shows the intended experience, not a real result.",
} as const;

export const REDUE_VALIDATION = {
  kicker: "Validation and next steps",
  title: "The survey supports the problem. The flow still needs testing.",
  paragraphs: [
    "Done so far: the survey, written product decisions, reminder copy and the interface. My notes include outside feedback on the messages. No usability tests, client-response tests or launch numbers yet.",
    "My first test: five freelancers review a Clear draft for a realistic invoice, change whatever they’d change, and decide whether to send it. I’d watch what they rewrite and why, instead of taking a nice rating as proof they trust it.",
    "Next: coming back from WhatsApp, a client claiming they’ve paid, and a part payment. It works if people can tell drafted, sent and paid apart, and recover without losing the message or chasing the wrong amount.",
    "If people rewrite drafts heavily, the template approach is wrong. If they forget to confirm after WhatsApp, the logging model is wrong. If they won’t confirm payment, the rule for stopping reminders is wrong. Any of those would change the product, not just the wording.",
  ] as const,
} as const;

export const REDUE_OUTCOME = {
  kicker: "Outcome and reflection",
  title: "A concept with a clearer job, not a promise of faster payment.",
  paragraphs: [
    "What exists is a designed follow-up flow with clear approval, channel limits and payment-confirmation states. No drop in late payments, no extra income and no adoption has been measured.",
    "Willingness to pay is early too: 12 of 23 picked a monthly price above zero, five would only use a free tool and six weren’t sure. That’s a signal to test, not proof of demand or pricing.",
    "In a pilot, I’d track how on time payments are, how many drafts get sent as-is versus edited or skipped, reminder mistakes, and invoices that never get a final outcome. Targets come after a baseline, not before.",
    "The decision I’d revisit first is how much tracking a freelancer will put up with. Putting payment details in the message helps the client but means the app sees less. The next step is finding out if that trade-off still feels worth it.",
  ] as const,
} as const;

export const REDUE_EXPLORE = {
  kicker: "Re:Due / The follow-up flow",
  title: "Try approving a reminder yourself.",
  cta: "Open the prototype",
  href: "https://www.figma.com/proto/Ze0lal51xA9Yifxdjlk7Th/Re-Due-%C2%B7-App-screens?node-id=9-3&p=f&viewport=228%2C261%2C0.07&t=64DktTJSFES222zt-1&scaling=scale-down&content-scaling=responsive&starting-point-node-id=71%3A41&show-proto-sidebar=1&page-id=7%3A2",
} as const;

export const REDUE_NEXT_CASE = {
  kicker: "One more for the road?",
  title: "That’s one story. There’s more where that came from.",
  tags: ["Product design", "AI operations"] as const,
  projectTitle: "Countersign",
  description:
    "Review an AI agent’s proposed action before it moves money or contacts a customer.",
  cta: "View case study",
  href: "/works/countersign",
  coverSrc: REDUE_ASSETS.nextCountersignCover,
  coverAlt: "Countersign queue showing a high-risk refund waiting for sign-off",
} as const;
