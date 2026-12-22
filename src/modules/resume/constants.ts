export const RESUME_UPDATED = "Last updated November 2026";

export const RESUME_HERO = {
  kicker: "Résumé",
  title: "Designer first. Researcher, writer and planner when the work needs it.",
  lede: "I’m Ugonwa Ohagwasi. I design products, and the websites and emails around them. I’ve designed since 2020, taken client work since 2021, and I mentor designers and marketers at HNG.",
} as const;

export type ResumeRole = {
  title: string;
  dates: string;
  bullets: readonly string[];
};

export const RESUME_EXPERIENCE: readonly ResumeRole[] = [
  {
    title: "Product Designer · i4 Integrated Services",
    dates: "April 2026 to present",
    bullets: [
      "Design end-to-end product experiences, from user flows to high-fidelity screens.",
      "Map user flows and screen states for different roles and permissions.",
      "Build clickable prototypes in Figma and prepare designs for handoff to development.",
      "Work with product and engineering through reviews and iterations. The work is confidential, so it isn’t shown in my portfolio.",
    ],
  },
  {
    title: "Lead Mentor, Sales and Marketing · Design Mentor · HNG Internship",
    dates: "2023 to present",
    bullets: [
      "Lead the Sales and Marketing track as lead mentor, guiding interns through each stage’s tasks.",
      "Support and direct interns through the track, keeping them clear on what each task asks for.",
      "Bring product thinking into marketing work: who it’s for, what they need to hear and why it matters.",
      "Mentor interns on the design track, helping them move their work from idea to something people can use.",
    ],
  },
  {
    title: "Volunteer Web Designer · She Code Africa Lagos",
    dates: "October to November 2026",
    bullets: [
      "Redesigned the chapter’s website to show its community impact since 2022.",
      "Designed 18 pages, from the landing page, impact and our people to partners, resources and a 404 page.",
      "Structured programmes and events into list and detail pages, so members can see what’s running and how to join.",
      "Set up colour and type foundations in Figma and built a clickable prototype for the chapter to review.",
    ],
  },
  {
    title: "Demand and Supply Planning · Nestlé Nigeria, head office",
    dates: "December 2024 to November 2025",
    bullets: [
      "Ran the daily stock-by-stage check across factory, in transit, warehouse and trade.",
      "Prepared the daily organisational review (DOR) for the planning team.",
      "Followed up quality assurance releases so finished stock could move on.",
      "Worked on the material requirements planning (MRP) dashboard using SAP, Power BI and Excel.",
    ],
  },
  {
    title: "Freelance Product Designer · RYDA",
    dates: "2021 to 2022",
    bullets: [
      "Designed a food-ordering product that lets people browse restaurants, customise meals and place orders.",
      "Researched how people choose and order food to shape the product’s main flows.",
      "Tested the designs with users and fed the findings back into the next round.",
      "Designed the interface and wrote the UX copy for the ordering journey, from browsing to checkout.",
    ],
  },
  {
    title: "Freelance UX Researcher · Crown Estate",
    dates: "2021 to 2022",
    bullets: [
      "Planned and ran user interviews for an estate platform.",
      "Designed and shared surveys to gather input from a wider group of users.",
      "Ran usability tests on the platform’s designs.",
      "Turned the findings into insights for the design and development teams.",
    ],
  },
  {
    title: "Freelance UX Designer · Mobu",
    dates: "May to June 2021",
    bullets: [
      "Contributed to UX research during a two-month freelance engagement.",
      "Entered and organised research and product data for the team.",
      "Helped prepare research findings so the team could act on them.",
      "Worked remotely with the team to deliver within the engagement’s timeline.",
    ],
  },
];

export type ResumeWork = {
  title: string;
  meta: string;
  metaHref?: string;
  bullets: readonly string[];
};

export const RESUME_SELECTED_WORK: readonly ResumeWork[] = [
  {
    title: "Countersign · AI agent approval console",
    meta: "Product case study, 2026",
    bullets: [
      "Helps business owners stay in control of AI customer replies, so refunds and complaints never slip through.",
    ],
  },
  {
    title: "Nma Cleaning Co. · Booking website",
    meta: "Website, designed and built in code, 2026 · nma-cleaning.vercel.app",
    metaHref: "https://nma-cleaning.vercel.app",
    bullets: [
      "Booking for two cities with separate calendars, so customers book a real slot, not a guess.",
    ],
  },
  {
    title: "Coverline · Inventory dashboard",
    meta: "Product case study, 2026",
    bullets: [
      "Tracks stock, replenishment and near-expiry items in one place for an FMCG distributor.",
    ],
  },
  {
    title: "Email concepts · Graza, Arami Essentials, Jumia Nigeria, Lemme",
    meta: "Email design and strategy, 2026",
    bullets: [
      "Unsolicited redesigns and lifecycle flows where every email has one job.",
    ],
  },
];

export type ResumeCredential = {
  title: string;
  dates: string;
};

export const RESUME_EDUCATION: ResumeCredential = {
  title: "B.Sc. Food Science and Technology · University of Nigeria, Nsukka",
  dates: "April 2023",
};

export const RESUME_CERTIFICATES: readonly ResumeCredential[] = [
  {
    title: "Google UX Design Professional Certificate · Coursera",
    dates: "2022",
  },
  {
    title: "Google Project Management Certificate · Coursera",
    dates: "2026",
  },
  {
    title: "Supply Chain Management (CSCP-aligned) · Udemy",
    dates: "2025",
  },
];

export const RESUME_SKILLS =
  "Product design · UX research · Interaction design · Prototyping · Design systems · Web design · Email design and marketing · UX writing · Project management";

export const RESUME_TOOLS =
  "Figma · Canva · Brevo · Excel · ChatGPT · Claude · Framer (learning)";
