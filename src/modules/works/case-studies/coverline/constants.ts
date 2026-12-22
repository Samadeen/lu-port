export const COVERLINE_ASSETS = {
  heroMockup: "/images/works/coverline/hero-mockup.png",
  inUseMockup: "/images/works/coverline/in-use-mockup.png",
  chooseRouteMockup: "/images/works/coverline/choose-route-mockup.png",
  confirmWorkMockup: "/images/works/coverline/confirm-work-mockup.png",
  learnMissMockup: "/images/works/coverline/learn-miss-mockup.png",
  damageMockup: "/images/works/coverline/damage-mockup.png",
  materialsMockup: "/images/works/coverline/materials-mockup.png",
  operationalStatesMockup: "/images/works/coverline/operational-states-mockup.png",
  nextRedueCover: "/images/works/coverline/next-redue-cover.png",
} as const;

export const COVERLINE_HERO = {
  kicker: "Coverline / Self-initiated concept / October 2026",
  titleLines: ["Move old stock", "before it expires."] as const,
  lede: "A planning dashboard that turns a near-expiry stock decision into a warehouse task, with an owner, a deadline and the count that actually moved.",
  roleLines: [
    "My role: product definition, business rules, UX and UI.",
    "Built for demand planning and inventory teams at an FMCG manufacturer.",
    "Status: self-initiated concept, not yet tested with users.",
  ] as const,
  caption:
    "Freshness review: choose a route, set a deadline and send the decision to the warehouse. All names, batches and quantities shown are sample data.",
} as const;

export const COVERLINE_PROBLEM = {
  kicker: "The problem",
  title: "A decision in a meeting is not stock moved.",
  paragraphs: [
    "In demand and supply planning, I saw near-expiry cartons come out too late for staff sales. Stock that missed its window was reported as destroyed, which is normal practice for product that can’t be sold anymore.",
    "Planning decided what happened to each batch. The inventory team carried it out. Somewhere between those two steps, a batch could look sorted just because someone had picked a route. That gap is what I wanted to make visible.",
    "What’s at stake is finished product, packaging and production time written off. I never measured how big that loss was, so Coverline doesn’t promise to fix a number. It explores one likely cause: nobody following the decision through.",
  ] as const,
} as const;

export const COVERLINE_CONTEXT = {
  kicker: "Context and evidence",
  title: "It started at a planning desk.",
  paragraphs: [
    "My mornings started with consolidated Power BI stock reports across factory, transit, warehouse and trade. I prepared the daily organisational review, chased quality assurance (QA) releases and kept material requirements planning (MRP) updated in Excel, with SAP running underneath it all.",
    "Near-expiry stock had its own meeting: the freshness review. Demand planning chose the route (trade priority, staff packs, repackaging or destruction) and inventory teams carried it out. The three-month staff pack window is how that workplace ran, not an industry rule.",
    "To be clear about the evidence: this comes from my own experience and looking back on it, not an interview study. Nobody still in the role was available to talk to, so how often batches were missed, and exactly where handoffs broke, are still unknowns.",
    "My bet is that tracking decisions as work improves follow-through. Approval delays or warehouse capacity might matter more, and the design has to be tested against both.",
  ] as const,
} as const;

export const COVERLINE_STRATEGY = {
  kicker: "Product strategy",
  title: "An expiry list wasn’t enough.",
  paragraphs: [
    "I chose tasks over yet another alert list. An alert tells you what’s getting old. A task tells you who needs to act, by when, and whether the stock actually moved. The cost: one more workflow for the warehouse to keep up with.",
    "Analysis stays on desktop, and the phone only handles inventory tasks. Staff can confirm work on the warehouse floor without the whole planning dashboard squeezed onto a small screen. The trade-off is that planners can’t do their full job from a phone.",
    "The flow is deliberately narrow: review the batch, choose an allowed route, assign the work, record what actually moved and sort out any shortfall. The Missed tab keeps failures in view for the next review.",
  ] as const,
} as const;

export const COVERLINE_IN_USE = {
  caption:
    "The Overview screen, as a planner would see it at the start of the day. Composite mockup on a photo by Vitaly Gariev (Unsplash). Not a real deployment; all figures are sample data.",
} as const;

export const COVERLINE_CHOOSE_ROUTE = {
  kicker: "01 / Choose a route",
  title: "Make the rule visible at the decision.",
  paragraphs: [
    "The expiry runway shows how many days are left and where the staff pack window sits, so planners can tell a window that’s already open from one that’s coming. Decision and task status stay right beside the batch.",
    "In the sample malt-drink batch, Repackage is switched off because no carton damage was reported. The drawer says why, names the Onitsha inventory team and asks for a deadline before the task goes out.",
    "I rejected letting people pick any route with guidance underneath. Restricting routes costs some flexibility for unusual cases, but uncertain damage goes to QA instead of putting a safety call on a warehouse worker.",
  ] as const,
  caption:
    "Screen 03. The malt-drink example contains 640 cases. It demonstrates routing; the next example uses a separate batch to demonstrate a short count.",
} as const;

export const COVERLINE_CONFIRM = {
  kicker: "02 / Confirm the work",
  title: "Record what moved, not what was planned.",
  paragraphs: [
    "Tasks are ordered by deadline. Staff confirm the quantity that actually moved, instead of ticking off the planned amount.",
    "Another sample task asks for 1,450 cases of chicken noodles. The warehouse records 1,410, so the interface flags the 40-case gap and asks for a reason. Demand planning gets the exception, and the task stays open until the rest is resolved.",
    "Desktop and phone use the same count, reason and wording, so the handoff reads the same on both sides. Whether staff can do this quickly mid-shift is still untested.",
  ] as const,
  caption:
    "Screens 04 and 18b. “Confirm 1,410 cases and flag 40” says both outcomes before you tap. The figures are sample data, not real results.",
} as const;

export const COVERLINE_LEARN_MISS = {
  kicker: "03 / Learn from a miss",
  title: "A write-off should expose the broken handoff.",
  paragraphs: [
    "The Missed tab records destroyed stock next to what happened and where the handoff stalled: demand planning, inventory or QA. A total on its own shows the loss. It doesn’t show which part of the process to look at.",
    "In the sample data, three of six misses sit with demand planning. That shows the kind of question this view can answer. It is not evidence that half of real misses happen there.",
    "This view also pushes back on my own framing. If failures cluster around approvals or capacity, task tracking alone won’t fix it, and someone has to own and check the reason logged for each miss.",
  ] as const,
  caption:
    "Screen 16. Read “What happened” beside “Stuck at”. The purpose is to investigate the process, not treat sample counts as research.",
} as const;

export const COVERLINE_DAMAGE = {
  kicker: "A connected path / Damage",
  title: "Condition changes the route, whatever the date.",
  paragraphs: [
    "Fresh stock gets damaged too, so I separated damage reporting from expiry. The warehouse logs the quantity, cause, product condition and photos when it happens.",
    "A damaged carton is treated differently from damaged product. A bad carton can lead to repackaging. Compromised product blocks staff sales, trade and repackaging. And “Not sure” holds the cases for QA.",
    "These are proposed rules based on my experience. A real manufacturer’s QA and operating policies would have to define and approve them. The extra reporting is the price of giving planners evidence instead of a free-text label.",
  ] as const,
  caption:
    "Screen 05. The damaged-product drawer explains why each route is blocked and keeps unaffected cases separate. It shows the interface, not a safety certification.",
} as const;

export const COVERLINE_MATERIALS = {
  kicker: "A connected path / Materials",
  title: "Show when a new order is already too late.",
  paragraphs: [
    "Materials looks ten weeks ahead, against the production plan, inbound shipments and safety levels for each material. A current-stock total would hide a gap that’s coming.",
    "In the malt-extract example, stock runs short before the next shipment arrives, and a new order takes 13 weeks. The flag gives factory planning the gap, the deadline and options to look into, like faster clearing or buying locally.",
    "I sent the flag to factory planning, because they placed orders in the workflow I knew, not procurement. It depends on an accurate production plan and reliable shipment data, and ten weeks may be too short for some imported materials. That horizon still needs validating.",
  ] as const,
  caption:
    "Screen 09. The shortage flag connects the projected gap, the material lead time and the team responsible for acting.",
} as const;

export const COVERLINE_REVIEW = {
  kicker: "Review and iteration",
  title: "Five rules changed during my own review.",
  paragraphs: [
    "I checked the design against how the work actually ran in my old planning role. That’s self-review, not usability testing or stakeholder sign-off.",
    "Repackaging: I dropped the original shelf-life threshold. The rule now depends on carton and product condition, not age. Damage: I gave it its own reporting path, because fresh stock gets damaged too.",
    "Ordering: shortage flags now go to factory planning, and a New SKUs view handles the separate packaging handoff. Safety levels: one buffer became two, set in the concept at two weeks for local and eight weeks for imported materials.",
    "Language: “Expiry” became “Freshness review”, the name of the meeting where the decision actually happened. These changes brought the model closer to what I knew, but they don’t prove it fits another manufacturer.",
  ] as const,
} as const;

export const COVERLINE_OPERATIONAL = {
  kicker: "Operational states",
  title: "Make missing data hard to mistake for good news.",
  paragraphs: [
    "The designs cover first-time empty, SAP loading, stale warehouse data, overdue tasks, short counts and read-only access. They matter because a clean dashboard can make an incomplete stock picture look complete.",
    "The stale-data banner names the warehouse and the last sync time, and an empty review says something different from one that’s still loading. These are designed states. Integration, permissions and recovery still need building and testing.",
  ] as const,
  caption:
    "Screens 14 and 15. An empty review and a loading one should never look the same.",
} as const;

export const COVERLINE_VALIDATION = {
  kicker: "Validation plan",
  title: "Test the cause before polishing the dashboard.",
  paragraphs: [
    "The riskiest assumption is that missed batches are mostly a follow-through problem. I’d start with three to five inventory and planning staff and ask them to walk me through their last missed batch, before showing any design.",
    "Then I’d have them route a batch, confirm a short count and find a missed handoff, watching whether they spot the owner and deadline, understand that a short task stays open, and know what happens next.",
    "If approvals or warehouse capacity explain most failures, I’d rework the flow around those instead. Measures I’d propose: task completion, routing errors and unresolved shortfalls. No baseline or target exists yet.",
  ] as const,
} as const;

export const COVERLINE_REFLECTION = {
  kicker: "Reflection",
  title: "In operations software, the rules are the design.",
  paragraphs: [
    "I owned the product definition, business rules, information architecture, interaction design and visual design. What exists is a concept for the planning-to-warehouse handoff, its exceptions and the connected materials work. Not a measured drop in waste.",
    "My weakest early calls were the rules I generalised, like tying repackaging to shelf life. Writing the condition precisely changed both the routes available and the evidence the warehouse had to give.",
    "What still bugs me is the cause I chose to design for. If the real constraint is approval or capacity, this task model helps less than I’d like. Next up: a tested walkthrough of the freshness flow, from routing to confirmation to a shortfall.",
  ] as const,
} as const;

export const COVERLINE_EXPLORE = {
  kicker: "Coverline / Concept demo",
  title: "Try the planning dashboard.",
  cta: "Open the demo",
  href: "https://coverline-red.vercel.app/",
} as const;

export const COVERLINE_NEXT_CASE = {
  kicker: "One more for the road?",
  title: "That’s one story. There’s more where that came from.",
  tags: ["Product design", "Freelancer tools"] as const,
  projectTitle: "Re:Due",
  description: "Getting paid without the awkward chase.",
  cta: "View case study",
  href: "/works/redue",
  coverSrc: COVERLINE_ASSETS.nextRedueCover,
  coverAlt: "Re:Due mobile home screen showing invoices waiting to be paid",
} as const;
