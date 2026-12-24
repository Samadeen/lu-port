export const SECOND_POST_ASSETS = {
  heroMockup: "/images/works/second-post/hero-mockup.png",
  equalMockup: "/images/works/second-post/equal-mockup.png",
  emailsMockup: "/images/works/second-post/emails-mockup.png",
  counterMockup: "/images/works/second-post/counter-mockup.png",
  compareMockup: "/images/works/second-post/compare-mockup.png",
  nextLadleCover: "/images/works/second-post/next-ladle-cover.png",
} as const;

export const SECOND_POST_HERO = {
  kicker: "Second Post / Self-initiated concept / 2026",
  titleLines: [
    "A wrong size should become a",
    "swap, not a lost sale.",
  ] as const,
  lede: "Second Post is a returns portal for small UK clothing brands. It asks why something is going back before it offers anything, so a wrong size leads with a swap and a refund is never more than one tap away.",
  role: "My role: solo. Research, product decisions, UX, UI, UX writing, ten emails and the 3D illustrations. 54 states at mobile and desktop. Linden Row is a fictional demo brand, and the design is not yet tested with users.",
  caption:
    "The reason step and the choice that follows it, on desktop and phone.",
} as const;

export const SECOND_POST_PROBLEM = {
  kicker: "The problem",
  title: "The shopper wanted a size L. The shop sent a refund.",
  paragraphs: [
    "Fit is the main reason clothes come back. In a YouGov survey of 2,081 GB adults (September 2025), 46% of people who had returned something said it didn’t fit as expected. ZigZag puts UK clothing returns at 23.6% of online orders.",
    "Most small brands on Shopify use its built-in returns, which can’t let a shopper ask for a different size; the merchant has to add the exchange when approving. Tools that do instant exchanges well sit on plans like Loop’s, starting at $340 a month on Loop’s own pricing page.",
    "A slow return costs the next sale too: 53% of 2,000 UK shoppers surveyed by Retail Times said they wouldn’t buy again from a retailer that was slow to refund.",
  ] as const,
} as const;

export const SECOND_POST_CHANGED = {
  kicker: "What changed my mind",
  title: "People weren’t angry at the portal. They were angry at what came after.",
  paragraphs: [
    "I read Trustpilot reviews of Happy Returns, Refundid, Loop, InPost and Evri, 1-star Shopify App Store reviews of Loop and AfterShip Returns, and seller forums.",
    "Almost nobody complained about portal screens. They complained about refunds that went silent after drop-off, no proof they’d dropped the parcel off, and QR codes that failed at the counter: one seller logged problems on 8 to 10 of 28 Evri returns.",
    "That changed the project from “design a portal” to “design the whole return”.",
    "These are small, self-selected samples, so I treat them as signals, not rates. This is desk research only.",
  ] as const,
} as const;

export const SECOND_POST_ASK_WHY = {
  kicker: "01 / Ask why before offering anything",
  title: "The offer follows the reason, not the other way round.",
  paragraphs: [
    "Pushing every return towards store credit would have been easier to sell to a brand, and it would have been a dark pattern. So the shopper picks a reason first.",
    "Too small or too big leads with an exchange, with the new size held straight away. Not as pictured, or changed my mind, leads with store credit plus £5, with refund one tap away.",
    "Faulty skips every offer: no fee, no nudge, photo optional. Within 30 days it’s refund or replacement, the shopper’s choice; after 30 days, replacement comes first, the order UK law sets.",
  ] as const,
} as const;

export const SECOND_POST_EQUAL = {
  kicker: "02 / Equal means equal",
  title: "A rule against steering means nothing if the layout steers.",
  paragraphs: [
    "Exchange, store credit and refund are the same size and weight. The suggested option gets a small “Best fit for you” label, not a bigger card.",
    "When the exchange card came out taller than the refund card, I made them the same height.",
    "The credit bonus appears once, beside refund, and never again. Loop’s own help centre describes its credit offer coming back on the review page after a shopper picks refund. Second Post doesn’t do that.",
  ] as const,
  caption:
    "Three choices at the same size and weight. The suggested one gets a label, not a bigger card.",
} as const;

export const SECOND_POST_EMAILS = {
  kicker: "03 / The return doesn’t end at the portal",
  title: "Half the experience happens in the inbox.",
  paragraphs: [
    "Because the anger lived after the portal, I designed ten emails, each opening the screen it relates to.",
    "A typical return sends four. The other six only go out when something is stuck or declined, because an AfterShip merchant complained their customers got about five return emails they couldn’t turn off.",
    "The drop-off email is a printed-style receipt with the time, place and service, so it doubles as proof of postage: the exact thing reviewers said they never had.",
  ] as const,
  caption:
    "Return started, and the drop-off receipt that doubles as proof of postage.",
  more: "See all ten emails",
  moreHref: "/works/second-post-emails",
} as const;

export const SECOND_POST_COUNTER = {
  kicker: "04 / Plan for the code failing at the counter",
  title: "Every code screen has a way out.",
  paragraphs: [
    "Every code screen carries an 8-letter code to read out, the use-by date, a brightness tip and a one-tap switch to another carrier.",
    "Royal Mail, InPost and Evri brought real constraints. InPost lockers stopped accepting Evri parcels from 1 March 2025, so the drop-off finder only lists points that take the chosen carrier. No locker nearby gets a doorstep collection with a 2-hour slot.",
    "The device matters too. On desktop, the return code screen offers to send the code to your phone, because that’s what gets scanned at the counter. On a phone, the label screen offers to email the label for printing on a computer.",
  ] as const,
  caption:
    "The return code, with a code to read out, the use-by date and a switch to another carrier.",
} as const;

export const SECOND_POST_THREW_AWAY = {
  kicker: "What I threw away",
  title: "Three things that didn’t survive.",
  paragraphs: [
    "A “final sale” screen. I designed it, then found that under UK distance-selling rules, sale items bought online can still go back for a change of mind. It became “Can’t go back by post”, only for personalised items and opened hygiene items. Every refund also includes standard delivery and says “Nothing deducted”.",
    "Phone frames that looked like an app. I compared three framings and chose Safari’s address bar on every mobile frame, because nobody installs an app to send back a jumper. The cost is about 60px less height, so the main button sits higher.",
    "A look that read as a mood board: brown-tinted text, serif titles, kraft paper and hand-drawn icons. Each round I asked one question: would a brand trust this with their customers’ money? I rebuilt it around neutral greys, near-black type and Phosphor icons, and made the ten 3D illustrations myself.",
  ] as const,
} as const;

export const SECOND_POST_COMPARE = {
  caption:
    "Before and after: the kraft-paper return tag next to the final return code card.",
} as const;

export const SECOND_POST_CHECKED = {
  kicker: "How I checked it",
  title: "With no users yet, I tested the design against itself.",
  paragraphs: [
    "I listed every button, row and link on every mobile frame and asked where it leads. Thirteen led nowhere, so I designed the 13 missing states. A reachability check then confirmed all 54 can be reached, and all 54 exist at both sizes.",
    "I designed everything in Figma. The live prototype’s front end was built with Claude from my approved designs, and I reviewed every screen against them.",
    "Next, I’d put 5 people who’ve recently returned clothes through a wrong-size scenario and watch whether they notice the refund option. If they miss it, the equal-cards rule isn’t working and the layout changes.",
  ] as const,
} as const;

export const SECOND_POST_REFLECTION = {
  kicker: "What I’d do differently",
  title: "The merchant side is only implied.",
  paragraphs: [
    "I left the merchant side out of version 1. It kept the scope honest, but setting the policy, approving a goodwill exception and seeing which reasons come up most are only implied.",
    "That’s where a small brand decides whether to buy. Loop’s 1-star reviews cluster on required sales calls and 12-month contracts, which suggests self-serve setup and simple pricing could matter as much as the shopper side.",
    "On my own process: the first visual round looked like a theme, with brown-tinted text, serif titles and kraft textures. I only asked whether a brand would trust it with their customers’ money after I had drawn it. Next time I ask that before the first screen.",
  ] as const,
} as const;

export const SECOND_POST_SOURCES = {
  kicker: "Sources",
  title: "Sources",
  links: [
    {
      label: "Shopify, Managing return requests",
      href: "https://help.shopify.com/en/manual/orders/return-requests",
    },
    {
      label: "ATTN Agency, Loop Returns Shopify review",
      href: "https://www.attnagency.com/blog/loop-returns-shopify-review",
    },
    {
      label:
        "YouGov, Free returns and flexibility: what UK shoppers expect (Sept 2025)",
      href: "https://yougov.com/en-gb/articles/53017-free-returns-and-flexibility-what-uk-shoppers-expect-from-retailer-return-policies",
    },
    {
      label: "ZigZag, Annual returns report",
      href: "https://www.zigzag.global/zigzags-annual-returns-report",
    },
    {
      label: "Retail Times, UK shopper survey on refund speed",
      href: "https://retailtimes.co.uk/?p=152201",
    },
    {
      label: "gov.uk, Accepting returns and giving refunds: online and distance selling",
      href: "https://www.gov.uk/accepting-returns-and-giving-refunds/online-and-distance-selling",
    },
    {
      label: "Bromley Council Trading Standards, Consumer rights leaflet",
      href: "https://www.bromley.gov.uk/leaflet/312237/2/710/d",
    },
    {
      label: "Loop, Help centre article on credit offers",
      href: "https://help.loopreturns.com/en/articles/1912193",
    },
    {
      label: "InPost, Print-free sending",
      href: "https://inpost.co.uk/print-free-sending",
    },
    {
      label: "Trustpilot, reviews of Happy Returns and Refundid",
      href: "https://nl-be.trustpilot.com/review/www.happyreturns.com",
    },
    {
      label: "Amazon Seller Forums, Evri QR return problems",
      href: "https://sellercentral-europe.amazon.com/seller-forums/discussions/t/8e71d2c5b1021898fe4b6749010b64dd",
    },
    {
      label: "App Navigator, AfterShip Returns and Loop Returns reviews",
      href: "https://appnavigator.io/app/returns-center-by-aftership/reviews/?page=56",
    },
  ] as const,
  note: "All checked 15 November 2026. Linden Row is a demo brand, and every order, date and amount in the designs is made up. Royal Mail, InPost and Evri are real UK carriers and are not affiliated with this project.",
} as const;

export const SECOND_POST_EXPLORE = {
  kicker: "Second Post / Live prototype",
  title: "Send something back to Linden Row.",
  cta: "Open the prototype",
  href: "https://second-post.vercel.app/",
} as const;

export const SECOND_POST_NEXT_CASE = {
  kicker: "One more for the road?",
  title: "That’s one story. There’s more where that came from.",
  tags: ["Product design", "Subscriptions"] as const,
  projectTitle: "Ladle",
  description:
    "A meal kit cancel flow that asks why you’re leaving, then lets you go cleanly.",
  cta: "View case study",
  href: "/works/ladle",
  coverSrc: SECOND_POST_ASSETS.nextLadleCover,
  coverAlt: "Ladle cancel flow asking why someone is leaving",
} as const;
