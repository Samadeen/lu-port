export const NMA_ASSETS = {
  heroMockup: "/images/works/nma/hero-mockup.png",
  inUseMockup: "/images/works/nma/in-use-mockup.png",
  calendarsMockup: "/images/works/nma/calendars-mockup.png",
  emailsMockup: "/images/works/nma/emails-mockup.png",
  sudsyMockup: "/images/works/nma/sudsy-mockup.png",
  nextSecondPostCover: "/images/works/nma/next-second-post-cover.png",
} as const;

export const NMA_HERO = {
  kicker: "Nma Cleaning Co. / Self-initiated concept / October 2026",
  titleLines: ["Book a slot,", "don’t just guess."] as const,
  lede: "A booking website for a cleaning company in Lagos and Enugu. You pick a city, a service and a free slot, and the quote and deposit happen on WhatsApp.",
  roleLines: [
    "My role: brand, UX, UI, the booking rules and the email system. Designed and built in code.",
    "Nma is a fictional brand. The site is live, but there are no real customers or bookings yet.",
  ] as const,
  caption:
    "The Nma homepage on desktop and phone. Live at nma-cleaning.vercel.app.",
} as const;

export const NMA_PROBLEM = {
  kicker: "The problem",
  title: "You only find out if a date works after you ask.",
  paragraphs: [
    "Most cleaning businesses I looked at take bookings through a phone call or a quote form. Nothing on the page tells you whether your Saturday is free.",
    "So the customer waits for a reply to learn something the business already knows, and the business fields requests for days its teams can’t cover.",
    "I designed Nma around one idea: show what’s free before anyone has to ask.",
  ] as const,
} as const;

export const NMA_CONTEXT = {
  kicker: "Context and evidence",
  title: "What I checked",
  paragraphs: [
    "A Lagos cleaning company listed on ConnectCiti offers a phone number, a message form and a quote form, with no prices or availability. Another Lagos site has a booking page and an instant estimate, but still asks you to confirm availability when you request a quote.",
    "A directory of 13 cleaning businesses in Enugu lists phone numbers only. No websites, no online booking.",
    "WhatsApp was installed on 95% of smartphones surveyed in Orange Group and KPMG’s Nigeria Smartphone Study 2025. That counts installs, not use, but it’s why the money conversation lives there.",
    "To be clear about the evidence: this is desk research, not user research. Nobody has booked a real clean through Nma yet.",
  ] as const,
} as const;

export const NMA_STRATEGY = {
  kicker: "Product strategy",
  title: "The site books the slot. WhatsApp takes the money.",
  paragraphs: [
    "Each city has its own calendar with a set number of teams per slot: four home jobs in Lagos, two in Enugu. When a slot is full, it’s full, so every team that arrives is prepared and not rushed.",
    "The site never takes payment. After a request, the team sends a quote and a Paystack deposit link on WhatsApp, and the slot is held for 24 hours while the deposit is paid. I didn’t want a card form for a business people already message.",
    "Email does the jobs WhatsApp does badly: a clean record people can find later, and the after-care that brings them back.",
  ] as const,
} as const;

export const NMA_IN_USE = {
  caption:
    "The Nma homepage as a customer would see it on a laptop. Composite mockup on a photo from Unsplash; the site is the live concept.",
} as const;

export const NMA_CALENDARS = {
  kicker: "01 / Two cities, two calendars",
  title: "Show the teams, not just the dates.",
  paragraphs: [
    "Every day in the calendar shows morning and afternoon, with how many teams are left. Green means free, orange means one team left, grey means full.",
    "The rules sit on the days themselves: tomorrow is marked Rush, Sundays say Events only, and today says Too soon. Nobody picks a date and then gets told no.",
    "Homes need two days’ notice and events seven, because a team needs time to prepare. Rush slots cost more and the team confirms first. There’s no same-day booking at all.",
  ] as const,
  caption:
    "Booking in Lagos: city, service, then a slot. The summary says nothing is paid on the site.",
} as const;

export const NMA_EMAILS = {
  kicker: "02 / Pay where people already talk",
  title: "WhatsApp is the conversation. Email is the record.",
  paragraphs: [
    "The first email says what was asked for, what happens next, and that there’s nothing to pay yet.",
    "Payment links only ever come through the WhatsApp chat, never by email. A payment link out of nowhere is what scam emails look like, so every email says so.",
    "The receipt arrives after the walk-through with both payments, the team and the arrival time. Refunds follow one rule: more than 24 hours’ notice gets the deposit back, and if Nma cancels, it’s always a full refund.",
  ] as const,
  caption:
    "Request received and the receipt: two of nine emails across one booking, coded to display properly in Gmail and Outlook, in light and dark mode and with images turned off.",
  more: "See all nine emails",
  moreHref: "/works/nma-emails",
} as const;

export const NMA_SUDSY = {
  kicker: "03 / A guide that steps back",
  title: "Sudsy keeps you moving.",
  paragraphs: [
    "Sudsy is Nma’s foam mascot. On each booking step, Sudsy says one line about what to do next: pick a city, then a service, then a day.",
    "Sudsy reacts to what you choose. An event gets a reminder that events take the whole day, and a full day gets “try another one”.",
    "You can hide Sudsy, and with reduced motion turned on Sudsy stops bouncing. On a phone the speech bubble can still cover the page on first load, which is the next thing I’d fix.",
  ] as const,
  caption:
    "Sudsy’s first message on the homepage, with a shortcut straight into booking.",
} as const;

export const NMA_REVIEW = {
  kicker: "Review and iteration",
  title: "What changed along the way",
  paragraphs: [
    "Colour: Nma started in lime, near-black and pale green, which made it look like my Early Logistics redesign in the same portfolio. I compared three palettes and moved to clean blue with sun yellow.",
    "Timing: the after-care email lands at 9am the morning after, the rebooking nudge after 8 weeks, and refund chasing waits 10 working days because Paystack says refunds take 3 to 10. These are starting guesses to test.",
    "Supplies: Nma brings everything, so customers never buy cleaning products. The pre-visit email says so and explains why water and power matter.",
  ] as const,
} as const;

export const NMA_VALIDATION = {
  kicker: "Validation plan",
  title: "What I’d test first",
  paragraphs: [
    "The riskiest assumption is that people want to see availability before they ask. I’d give five people who book cleaners in Lagos a real date and watch them book a deep clean on their phones.",
    "Then I’d check whether a WhatsApp deposit link feels trustworthy, or whether people would rather pay on the site.",
    "If people ignore the calendar and message anyway, the site should lead with WhatsApp and show availability as a quick check, not a form.",
  ] as const,
} as const;

export const NMA_REFLECTION = {
  kicker: "Reflection",
  title: "What I’d do differently",
  paragraphs: [
    "I owned everything here: the brand, the booking rules, the interface, the build and the emails. Building in code meant every rule had to actually work, not just look right.",
    "My weakest call was checking the phone layout last. The booking header wrapped onto two lines at 390px, which I fixed by dropping the wordmark there. The calendar’s AM and PM labels still get cut off.",
    "What still bugs me is that the capacity numbers are my guesses. A real company’s teams would set them, and they’d probably change by season.",
  ] as const,
} as const;

export const NMA_SOURCES = {
  kicker: "Sources",
  title: "Checked on 9 October 2026",
  links: [
    {
      label: "SqueakyClean Services, ConnectCiti listing",
      href: "https://connectciti.com/listing/squeakyclean-services",
    },
    {
      label: "Shuaib Spotless Cleaning Services",
      href: "https://shuaib-spotless-cleaning-services.lovable.app/",
    },
    {
      label: "Finelib, cleaning services in Enugu",
      href: "https://www.finelib.com/cities/enugu/business/cleaning-services",
    },
    {
      label:
        "Nigeria Smartphone Study 2025, Orange Group and KPMG, reported by BrandSpur",
      href: "https://brandspurng.com/2026/09/26/whatsapp-installed-on-95-of-nigerian-smartphones-study-finds/",
    },
    {
      label: "Paystack support: initiating and completing a refund",
      href: "https://support.paystack.com/hc/en-us/articles/360009882120-How-do-I-refund-a-customer-",
    },
  ] as const,
} as const;

export const NMA_EXPLORE = {
  kicker: "Nma Cleaning Co. / Live concept",
  title: "Book a clean on the live site.",
  cta: "Visit the live site",
  href: "https://nma-cleaning.vercel.app/",
} as const;

export const NMA_NEXT_CASE = {
  kicker: "One more for the road?",
  title: "That’s one story. There’s more where that came from.",
  tags: ["Product design", "Ecommerce"] as const,
  projectTitle: "Second Post",
  description:
    "A returns portal where a wrong size becomes a swap, not a lost sale.",
  cta: "View case study",
  href: "/works/second-post",
  coverSrc: NMA_ASSETS.nextSecondPostCover,
  coverAlt: "Second Post return choice with exchange selected",
} as const;
