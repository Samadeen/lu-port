export const ABOUT_SKILLS = [
  "Product design",
  "UX and interaction",
  "Web design",
  "Email",
  "Project management",
] as const;

export const ABOUT_NOW_CARDS = [
  {
    title: "Product designer, i4 Integrated Services",
    body: "Designing digital products since April 2026. The work there is confidential, so it lives in words here, not screens.",
    background: "#ddefe3",
  },
  {
    title: "Mentor, HNG Internship",
    body: "Lead Mentor for Sales and Marketing, and a regular design mentor. Helping interns turn ideas into work people can use.",
    background: "#fbf1c9",
  },
] as const;

export const ABOUT_EXPERIENCE = [
  {
    company: "i4 Integrated Services",
    role: "Product design · April 2026–present",
    detail: "Designing digital product experiences. Project work is confidential.",
  },
  {
    company: "HNG Internship",
    role: "Design Mentor · Lead Mentor, Sales & Marketing · 2023–present",
    detail:
      "Mentoring designers and serving as a lead mentor in Sales & Marketing, bringing product thinking and marketing perspectives into my work with interns.",
  },
  {
    company: "SCA Lagos",
    role: "Volunteer Web Designer · October 2026",
    detail:
      "Helped redesign the SCA Lagos website, contributing web design work to the community’s online presence.",
  },
  {
    company: "RYDA",
    role: "Freelance · 2021–2022",
    detail:
      "Worked on a food-ordering product that lets people browse restaurants, customise meals and place orders. My contribution covered research, testing and interface design.",
  },
  {
    company: "Crown Estate",
    role: "Freelance · 2021–2022",
    detail:
      "Conducted UX research for an estate platform through interviews, surveys and testing, then handed insights to the design and development teams.",
  },
  {
    company: "Mobu",
    role: "Freelance User Experience Designer · May–June 2021",
    detail:
      "Contributed UX research and data entry during a freelance engagement.",
  },
] as const;

export type AboutPolaroid = {
  src: string;
  alt: string;
  caption: string;
  rotate: number;
  left: number;
  top: number;
  tape?: { rotate: number; left: number; top: number };
  border?: string;
  captionTop?: number;
  captionTracking?: string;
};

export const ABOUT_POLAROIDS: readonly AboutPolaroid[] = [
  {
    src: "/images/about/photo-cinema.png",
    alt: "Cinema seats facing a large screen",
    caption: "cinema, never laptop",
    rotate: 6,
    left: -26,
    top: 20,
    tape: { rotate: 6, left: 53, top: -11 },
  },
  {
    src: "/images/about/photo-tea.png",
    alt: "Iced tea with lime",
    caption: "iced tea, always",
    rotate: -4,
    left: 188,
    top: -13,
  },
  {
    src: "/images/about/photo-pool.png",
    alt: "Poolside lounge at dusk",
    caption: "Love Island, shh",
    rotate: 3,
    left: 365,
    top: 26,
    tape: { rotate: 6, left: 53, top: -11 },
  },
  {
    src: "/images/about/photo-tmnt.png",
    alt: "Teenage Mutant Ninja Turtles characters",
    caption: "tmnt forever",
    rotate: -5,
    left: 566,
    top: -8,
  },
  {
    src: "/images/about/photo-read.png",
    alt: "Reading The Four Winds in bed",
    caption: "one more chapter",
    rotate: -4,
    left: 12,
    top: 299,
  },
  {
    src: "/images/about/photo-music.png",
    alt: "Album covers",
    caption: "music, always on",
    rotate: 5,
    left: 174,
    top: 296,
    tape: { rotate: -5, left: 55, top: -17 },
  },
  {
    src: "/images/about/photo-game.png",
    alt: "Playing a video game",
    caption: "the healthy competition",
    rotate: -3,
    left: 384,
    top: 313,
    captionTop: 178,
    captionTracking: "-0.32px",
  },
  {
    src: "/images/about/photo-yam.png",
    alt: "Yam and egg sauce",
    caption: "yam & egg sauce",
    rotate: 6,
    left: 544,
    top: 300,
    border: "#d9c4a8",
  },
];

export const ABOUT_PLAYLIST_URL =
  "https://open.spotify.com/playlist/0vPtGKTcgUDMIezQg284SV?si=db8eee020a9642fd";

export type AboutTool = {
  number: string;
  name: string;
  detail: string;
  logo: string;
  logoClassName: string;
  logoWidth: number;
  logoHeight: number;
  learning?: boolean;
};

export const ABOUT_TOOLS: readonly AboutTool[] = [
  {
    number: "01",
    name: "Figma",
    detail: "Interfaces, prototypes and design systems",
    logo: "/images/about/logo-figma.svg",
    logoClassName: "h-9 w-6",
    logoWidth: 24,
    logoHeight: 36,
  },
  {
    number: "02",
    name: "Canva",
    detail: "Social posts and quick marketing visuals",
    logo: "/images/about/logo-canva.svg",
    logoClassName: "size-9",
    logoWidth: 36,
    logoHeight: 36,
  },
  {
    number: "03",
    name: "Brevo",
    detail: "Email campaigns and automations",
    logo: "/images/about/logo-brevo.svg",
    logoClassName: "size-9",
    logoWidth: 36,
    logoHeight: 36,
  },
  {
    number: "04",
    name: "Excel",
    detail: "Planning, data and the odd pivot table",
    logo: "/images/about/logo-excel.svg",
    logoClassName: "size-9",
    logoWidth: 36,
    logoHeight: 36,
  },
  {
    number: "05",
    name: "ChatGPT",
    detail: "Research and first drafts",
    logo: "/images/about/logo-openai.svg",
    logoClassName: "size-9",
    logoWidth: 36,
    logoHeight: 36,
  },
  {
    number: "06",
    name: "Claude",
    detail: "Writing, research and prototypes in code",
    logo: "/images/about/logo-claude.svg",
    logoClassName: "size-9",
    logoWidth: 36,
    logoHeight: 36,
  },
  {
    number: "07",
    name: "Framer",
    detail: "Learning it now, so my designs can go live without a handoff.",
    logo: "/images/about/logo-framer.svg",
    logoClassName: "h-9 w-6",
    logoWidth: 24,
    logoHeight: 36,
    learning: true,
  },
];

export const ABOUT_RADIO_HOLES: ReadonlyArray<readonly [number, number]> = [
  [125, 123],
  [149, 123],
  [173, 123],
  [101, 147],
  [125, 147],
  [149, 147],
  [173, 147],
  [197, 147],
  [77, 171],
  [101, 171],
  [125, 171],
  [149, 171],
  [173, 171],
  [197, 171],
  [221, 171],
  [53, 195],
  [77, 195],
  [101, 195],
  [125, 195],
  [149, 195],
  [173, 195],
  [197, 195],
  [221, 195],
  [245, 195],
  [53, 219],
  [77, 219],
  [101, 219],
  [125, 219],
  [149, 219],
  [173, 219],
  [197, 219],
  [221, 219],
  [245, 219],
  [53, 243],
  [77, 243],
  [101, 243],
  [125, 243],
  [149, 243],
  [173, 243],
  [197, 243],
  [221, 243],
  [245, 243],
  [77, 267],
  [101, 267],
  [125, 267],
  [149, 267],
  [173, 267],
  [197, 267],
  [221, 267],
  [101, 291],
  [125, 291],
  [149, 291],
  [173, 291],
  [197, 291],
  [125, 315],
  [149, 315],
  [173, 315],
];

export const ABOUT_RADIO_TICKS = Array.from({ length: 29 }, (_, index) => ({
  x: 18 + index * 8,
  height: index % 4 === 0 ? 18 : 10,
}));

export const ABOUT_POLAROID_SHAKE = {
  y: -12,
  rotate: [0, -8, 7, -5, 3, 0],
  duration: 0.48,
} as const;

export const ABOUT_TOOL_FOLLOW = {
  spring: { stiffness: 320, damping: 26, mass: 0.42 },
  inset: 18,
} as const;

export const ABOUT_TOOL_EXPAND = {
  spring: { stiffness: 280, damping: 28, mass: 0.5 },
  rest: { paddingTop: 20, paddingBottom: 20 },
  hover: { paddingTop: 32, paddingBottom: 28 },
  desktopRest: { paddingTop: 21, paddingBottom: 8 },
  desktopHover: { paddingTop: 34, paddingBottom: 26 },
} as const;
