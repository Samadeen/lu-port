export const COUNTERSIGN_ASSETS = {
  heroMockup: "/images/works/countersign/hero-mockup.png",
  overviewMockup: "/images/works/countersign/overview-mockup.png",
  queueMockup: "/images/works/countersign/queue-mockup.png",
  signingOffMockup: "/images/works/countersign/signing-off-mockup.png",
  editingMockup: "/images/works/countersign/editing-mockup.png",
  rulesSliderMockup: "/images/works/countersign/rules-slider-mockup.png",
  rulesMockup: "/images/works/countersign/rules-mockup.png",
  onTheGoHandheldMockup: "/images/works/countersign/on-the-go-handheld-mockup.png",
  onTheGoFlowMockup: "/images/works/countersign/on-the-go-flow-mockup.png",
  whenWrongMockup: "/images/works/countersign/when-wrong-mockup.png",
  edgeCasesMockup: "/images/works/countersign/edge-cases-mockup.png",
  measuringMockup: "/images/works/countersign/measuring-mockup.png",
} as const;

export const COUNTERSIGN_HERO = {
  kicker: "Countersign / Self-initiated concept / November 2026",
  titleLines: ["Approve the AI", "before it acts."] as const,
  lede: "A support lead should know what an AI agent will do before it moves money or contacts a customer.",
  role: "My role: framing, UX, UI and the clickable prototype, working solo. Built for support leads, ops leads and business owners whose teams use AI agents for customer support. Status: self-initiated concept, not yet tested with users.",
  caption:
    "The sign-off queue: requests the AI wants to act on, sorted by risk and waiting time. All names, requests and amounts shown are sample data.",
} as const;

export const COUNTERSIGN_OVERVIEW = {
  kicker: "Overview",
  title: "A person signs off before the AI acts.",
  paragraphs: [
    "Countersign is a concept for checking what customer-support AI agents want to do before they do it. A reviewer looks at a refund, an account change or a message, checks the evidence, then approves, edits, rejects or passes it up.",
    "I designed the framing, UX, UI and prototype as a solo project in 2026. The setting is Larder, a made-up grocery-delivery company with refund, account and messaging agents. The customers, orders and dashboard numbers are made up for the concept.",
    "The big decision: only risky actions come to a person, not every task. It’s a web console with a phone companion. Support teams haven’t tried it yet, so there are no results to claim. The first study is planned at the end.",
  ] as const,
} as const;

export const COUNTERSIGN_WHY = {
  kicker: "Why Countersign",
  title: "Check the refunds. Let the routine work run.",
  paragraphs: [
    "I started from something I kept seeing: a busy owner scrolls through messages, misses a refund request, and the customer takes it online. AI agents can take that load off, but now someone answers for what the agent does. In the fictional Larder scenario, that’s the support lead. A wrong refund costs money. A wrong message costs trust. Those are the stakes of the brief, not measured losses at a real company.",
    "Make a person approve everything and you’ve just built another queue. Let the agent do everything and nobody gets a chance to step in. So only some actions wait for a person, and the design answers three questions: which actions need a person, what they need to see, and what happens when the evidence is missing.",
    "And when something goes wrong, there has to be a trail. Countersign ties each action to the rule that allowed it, so a reviewer can trace a mistake without piecing it together from different chats.",
  ] as const,
  questionLabel: "The design question",
  question:
    "How might a reviewer make a good call quickly, without having to approve everything?",
} as const;

export type ResearchRow = {
  sourceName: string;
  sourceDetail: string;
  href: string;
  supports: string;
  implication: string;
};

export const COUNTERSIGN_RESEARCH = {
  kicker: "Secondary research · Added November 2026",
  title: "An Approve button alone doesn’t make a safe review.",
  paragraphs: [
    "After designing Countersign, I checked my thinking against three sources: a study on how people over-trust AI, Intercom’s approval docs, and NIST’s AI risk framework. This came after the design, so it shapes what I’d test next, not the original decisions.",
    "None of them proves support teams want Countersign. They show what it has to get right.",
  ] as const,
  rows: [
    {
      sourceName: "Buçinca et al.",
      sourceDetail: "To Trust or to Think (2021)",
      href: "https://arxiv.org/html/2102.09692v1",
      supports:
        "In an experiment with 199 people, designs that made people stop and think cut how often they blindly followed the AI, compared with simple explanations. The catch: people liked those designs less.",
      implication:
        "So the test isn’t “does it feel easy?” It’s “do reviewers catch the unsafe requests?” Worth noting: the study used US online participants and a food-choice task, not support teams approving refunds.",
    },
    {
      sourceName: "Intercom",
      sourceDetail: "Fin Procedures documentation",
      href: "https://www.intercom.com/help/en/articles/14468561-human-in-the-loop-approvals-for-fin-procedures",
      supports:
        "Fin can pause for a teammate’s decision, record the answer and carry on. Its docs also cover timeouts and who owns escalation.",
      implication:
        "So approving one action at a time isn’t new. Countersign has to win on the review itself: the evidence, who can approve what, and how you recover from a mistake.",
    },
    {
      sourceName: "NIST",
      sourceDetail: "AI RMF 1.0 (2023)",
      href: "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
      supports:
        "Govern 3.2 calls for defined oversight roles. Manage 4.1 covers monitoring, override, incident response and recovery.",
      implication:
        "So who is responsible, and how to recover, should be as clear as the Approve button. This is my reading of voluntary guidance, not a claim that Countersign meets the framework.",
    },
  ] as const satisfies readonly ResearchRow[],
  nextStepLabel: "Research-informed next step",
  nextStep:
    "Test whether people make the right call when they have the evidence. Measure accuracy as well as speed, because a faster flow isn’t automatically a safer one.",
  cards: [
    {
      tag: "What this adds",
      tagTone: "blue" as const,
      title: "A clearer plan for testing",
      body: "The study names a risk to test. Intercom’s docs showed me the idea isn’t new. NIST helped me think about roles and recovery.",
    },
    {
      tag: "What remains unknown",
      tagTone: "yellow" as const,
      title: "How support teams would use Countersign",
      body: "Nobody has used it yet, so whether teams want it, whether it saves time and whether it prevents mistakes are all open questions.",
    },
  ] as const,
  footnote:
    "Sources linked in the table. Reviewed 7 November 2026. Buçinca et al.: preprint submitted 19 February 2021; data-collection dates not reported in the inspected methods. NIST: AI RMF 1.0, 2023. Intercom: living documentation; no fixed publication date shown.",
} as const;

export const COUNTERSIGN_COMPETITORS = {
  kicker: "Competitor scan · November 2026",
  title: "Others already pause for a person. I designed the review itself.",
  cards: [
    {
      label: "Intercom Fin",
      body: "Procedures can stop mid-flow and “ask a teammate” to review or approve, in Slack or the Inbox, then carry on. Approval of a single step already exists.",
    },
    {
      label: "Gorgias AI Agent",
      body: "You choose which actions it can take, like returns or cancellations, and under what conditions. It hands over when it’s unsure or a shopper is upset. The docs show its reasoning, but no step to approve an action before it runs.",
    },
    {
      label: "Decagon",
      body: "Teams set escalation rules, including for high-stakes account actions, and the agent hands the conversation to a person with a summary. A supervisor model checks replies before they’re sent.",
    },
    {
      label: "Where Countersign fits",
      body: "The others decide when to stop the agent. Countersign is about what happens next: one queue across agents, the evidence beside each request, who can approve what amount, and a way back when something goes wrong.",
    },
  ] as const,
} as const;

export const COUNTERSIGN_WHO = {
  kicker: "Who it’s for",
  title: "Built for the people responsible for what the AI does.",
  lede: "Three roles share the console. These roles are my assumptions, not research findings.",
  roles: [
    {
      title: "Reviewer",
      body: "Support lead or senior agent. Checks the evidence, decides within their limit and fixes the draft when it’s nearly right.",
      background: "#e9e1f7",
    },
    {
      title: "Owner or head of ops",
      body: "Sets what agents can do alone, keeps an eye on incidents and signs off requests away from the desk.",
      background: "#fbe3d3",
    },
    {
      title: "Finance",
      body: "Steps in for refunds above the reviewer’s approval limit. This approval chain is an assumption for the concept.",
      background: "#dcebf7",
    },
  ] as const,
  briefLabel: "The brief I set myself",
  brief:
    "The 15-minute timer is a target I set for the scenario, not a real service level. Testing has to show whether it pushes reviewers to skip the evidence.",
} as const;

export const COUNTERSIGN_QUESTIONS = {
  kicker: "Questions that guided me",
  title: "Four questions shaped the design.",
  cards: [
    "let agents handle small things alone without risking the big ones?",
    "help a reviewer decide in minutes without approving blind?",
    "make fixing a draft faster than rejecting it?",
    "turn an agent’s mistake into a better rule instead of blame?",
  ] as const,
} as const;

export const COUNTERSIGN_QUEUE = {
  kicker: "The queue",
  title: "One question: what needs me, and how soon?",
  paragraphs: [
    "Follow one example request: a ₦45,000 refund for Funke Adebayo that needs a person. The queue shows the action, the customer, the risk and how long it’s been waiting, so the reviewer can pick what to look at next.",
    "Risk and waiting time are both visible. A countdown helps people prioritise, but it might also rush them into approving. The pause button lets a lead stop an agent if something bigger goes wrong.",
  ] as const,
} as const;

export const COUNTERSIGN_SIGNING_OFF = {
  kicker: "Signing off",
  title: "See what will happen before you sign.",
  paragraphs: [
    "The refund panel leads with the amount, where the money goes and which order. The agent’s explanation sits apart from the source evidence. Policy checks say why a person is needed, like the approval limit and the photo showing 2 bags when the packing slip says 3.",
    "The reviewer can reject, escalate, edit or approve. Keyboard shortcuts are planned but untested. Approving records the decision; it doesn’t confirm the money arrived.",
  ] as const,
  notes: [
    {
      title: "What will happen first",
      body: "Amount, destination and order come before any reasoning.",
    },
    {
      title: "Evidence beside the summary",
      body: "The agent’s words never stand alone. The sources are one click away.",
    },
    {
      title: "Checks explain themselves",
      body: "Amber means a person is needed, and it says why.",
    },
  ] as const,
} as const;

export const COUNTERSIGN_EDITING = {
  kicker: "Editing",
  title: "Fix it instead of rejecting it.",
  paragraphs: [
    "When a draft is nearly right, the reviewer fixes the wording and the credit instead of throwing it away. In the example, a ₦5,000 credit becomes ₦3,500 and the text changes are marked. The amounts show the interaction, not a measured saving.",
    "Checks run again on the edited version. Saving and approving in one step is faster, but it makes accidental approval easier, so it needs testing. I don’t yet know whether edits improve the agent’s future drafts.",
  ] as const,
} as const;

export const COUNTERSIGN_RULES = {
  kicker: "Rules",
  title: "Approval limits you can see at a glance.",
  paragraphs: [
    "The rules view splits each action into three bands: the agent does it alone, a reviewer approves, or finance approves. The amounts are example settings, not advice on financial limits.",
    "Amount isn’t the only trigger. A second refund on the same order also needs a person, whatever the size. The slider makes the bands easy to see; typing exact values, keyboard use and conflicting rules still need work.",
  ] as const,
} as const;

export const COUNTERSIGN_ON_THE_GO = {
  kicker: "On the go",
  title: "Sign off from your phone. Edit on a desktop.",
  paragraphs: [
    "On the phone: a notification, one request, and a confirmation that says Countersigned. The proposed action and policy checks stay right next to the decision. Countersigned means the request was signed off, not that the money reached the customer.",
    "Editing stays on desktop. That keeps the phone task small, but a correction might wait until the reviewer is back at a desk. I’d test whether a phone gives enough evidence to decide, and whether escalating keeps the context and the owner.",
  ] as const,
  caption:
    "Countersign’s mobile sign-off screen, shown in a handheld presentation mockup. The hand is AI-generated; the interface is the actual concept design.",
} as const;

export const COUNTERSIGN_WHEN_WRONG = {
  kicker: "When it goes wrong",
  title: "Fix the rule, not the reviewer.",
  paragraphs: [
    "A made-up incident: a payment times out and the agent sends a ₦8,500 refund twice. The timeline links each event to the rule that allowed it, and a recovery checklist plus a suggested rule make the follow-up visible.",
    "The impact numbers are sample data. A real system would need reliable payment status and duplicate protection, and a new rule can’t undo a refund that has already gone out.",
  ] as const,
} as const;

export const COUNTERSIGN_EDGE_CASES = {
  kicker: "Edge cases",
  title: "When things go wrong, or go quiet.",
  paragraphs: [
    "When evidence fails to load, Approve switches off and the panel says why. Reject and Escalate still work. An empty queue tells you you’re done for now.",
  ] as const,
  captions: [
    "No evidence, no approve. The reviewer sees the reason, not a frozen button.",
    "All caught up: the empty queue still tells you how the day went.",
  ] as const,
} as const;

export const COUNTERSIGN_LEFT_OUT = {
  kicker: "What I left out on purpose",
  title: "Four things Countersign doesn’t do, and why.",
  cards: [
    "Building or training agents. Countersign reviews what agents propose. Setting them up stays in the tools teams already use.",
    "Approving everything. Routine actions run alone. Only actions above a set amount or risk wait for a person.",
    "Editing on a phone. The phone approves or rejects. Changing a draft waits for a desktop, where the evidence fits.",
    "Rules that rewrite themselves. After an incident, Countersign suggests a rule change, but a person signs it off.",
  ] as const,
} as const;

export const COUNTERSIGN_KEY_DECISIONS = {
  kicker: "Key decisions",
  title: "Six decisions that shaped it, and what each one cost.",
  cards: [
    {
      title: "Limits per action and amount, not per agent",
      body: "A ₦2,000 credit and a ₦45,000 refund get different rules, even from the same agent.",
      tradeoff: "More settings to manage, and the right limits still need testing.",
    },
    {
      title: "Show the evidence, not just the answer",
      body: "The request, the source material and the policy checks sit together in one panel.",
      tradeoff: "A busier screen. I need to test whether people actually read the sources.",
    },
    {
      title: "No evidence, no approve",
      body: "If the evidence doesn’t load, Approve is switched off and the other options stay open.",
      tradeoff: "An outage can hold up a valid request, so someone has to own retrying it.",
    },
    {
      title: "Edit is a decision, not a workaround",
      body: "Changes are marked before the reviewer saves and approves.",
      tradeoff:
        "Saving and approving in one tap needs clear feedback, and testing for accidental approvals.",
    },
    {
      title: "Fix mistakes through rules, not blame",
      body: "The incident view pairs a timeline with a suggested rule change.",
      tradeoff:
        "Suggested rules need testing against real history before anyone trusts them.",
    },
    {
      title: "Approve on a phone, edit on a desktop",
      body: "On the phone, the task is just: read the request, make a decision.",
      tradeoff: "Corrections wait until the reviewer is back at a desk.",
    },
  ] as const,
} as const;

export const COUNTERSIGN_MEASURING = {
  kicker: "Measuring it",
  title: "How I’d know it works.",
  paragraphs: [
    "The dashboard tracks how much agents do alone, how fast people sign off, and how often reviewers overturn the agent. These are sample numbers, not results. Faster sign-off only matters if wrong actions still get caught. And more overturns could mean worse agents, harder requests or stricter reviewers, so that number alone can’t tell you why.",
    "Every number on the dashboard is sample data. A real evaluation would pair decision accuracy with review time, escalations completed and how duplicate actions are handled.",
  ] as const,
} as const;

export const COUNTERSIGN_REFLECTION = {
  kicker: "Reflection",
  title: "Do reviewers trust the AI the right amount?",
  paragraphs: [
    "The strongest part of this concept is the line between what an agent proposes and what a person decides. The queue, evidence checks, authority rules and recovery path only work if they work together.",
    "What I can’t settle on screen is this: does a big Approve button plus a ticking timer make people careful, or make them click on autopilot? More polished screens won’t answer that. Watching real decisions will.",
  ] as const,
  stillBothersLabel: "What still bothers me",
  stillBothers:
    "Next, I’d link each overturned decision to the request and the rule behind it. That could make mistakes easier to trace, but I’d test it before claiming it makes agents better.",
} as const;

export const COUNTERSIGN_WHATS_NEXT = {
  kicker: "What’s next",
  title:
    "Test the decisions people make, not just whether they can find the buttons.",
  lede: "Putting it in front of support leads is the next step. The first study would check whether they can spot unsafe requests, explain their decisions and recover when evidence is missing.",
  cards: [
    {
      title: "Review tasks",
      body: "Recruit five support leads for a first round. Give them ten example requests, three with planted problems. It’s a first look, not a statistically valid study.",
    },
    {
      title: "Observe decisions",
      body: "Record wrong approvals, unnecessary rejections, whether they looked at the evidence, escalations and time per task. Ask them to talk through their reasoning.",
    },
    {
      title: "Rules and recovery",
      body: "Ask an operations owner to change an approval limit and handle a duplicate refund. Check that they understand it, get it right and know who owns the next step.",
    },
  ] as const,
  closing:
    "If unsafe requests get approved, find out why before changing the interface. Add targeted evidence prompts only where what I see justifies them, then test the decision path again.",
} as const;

export const COUNTERSIGN_SEE_IT_LIVE = {
  kicker: "Countersign is a clickable prototype",
  title: "Try approving a refund yourself.",
  cta: "Open the prototype",
  href: "https://www.figma.com/proto/BO5KdLAzdVDDIFhpoFfgoO/Countersign-%C2%B7-Agent-approval-console?node-id=3-2&p=f&viewport=218%2C255%2C0.12&t=ZB7rOFmLsRQNyF3Q-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=3%3A2&page-id=0%3A1",
} as const;

export const COUNTERSIGN_NEXT_CASE = {
  kicker: "One more for the road?",
  title: "That’s one story. There’s more where that came from.",
  tags: ["Operations", "Inventory"] as const,
  projectTitle: "Coverline",
  description:
    "Near-expiry calls become warehouse tasks with an owner and a count.",
  cta: "View case study",
  href: "/works/coverline",
  coverSrc: "/images/works/coverline/hero-mockup.png",
  coverAlt: "Coverline freshness review with route drawer open",
} as const;
