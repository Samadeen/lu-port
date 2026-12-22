import type {
  FaqItem,
  KindWord,
  NavLink,
  SelectedWorkTape,
  WorkFilter,
} from '@/src/types';

export const INTRO_EVENT = 'nwa:intro-complete';

export const CAL_CHAT_URL =
  'https://cal.com/ugonwa-ohagwasi-8egmdj/i-am-available-for-a-chat';

export const RESUME_PDF_URL = '/ugonwa-ohagwasi-resume.pdf';

export const ROUTES = {
  home: '/',
  work: '/works',
  explorations: '/exploration',
  about: '/about',
  resume: '/resume',
} as const;

export function workDetailPath(slug: string) {
  return `/works/${slug}` as const;
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: ROUTES.work, label: 'Work' },
  { href: ROUTES.explorations, label: 'Explorations' },
  { href: ROUTES.about, label: 'About' },
];

export const ASSETS = {
  logo: '/images/nwa-logo.svg',
  portrait: '/images/nwa-at-work.png',
  aboutPortrait: '/images/about/nwa-polaroid.png',
  underline: '/images/headline-underline.svg',
  arrow: '/images/hand-drawn-arrow.svg',
  stickerMakeIt: '/images/sticker-make-it-make-sense.png',
  stickerSoftLife: '/images/sticker-soft-life.png',
  marqueeStar: '/images/marquee-star.svg',
  footerGround: '/images/footer/ground.svg',
  footerSun: '/images/footer/ink-sun.svg',
  footerSkater: '/images/footer/nwa-skating.png',
  footerTulipLeft: '/images/footer/tulip-left.svg',
  footerTulipCenter: '/images/footer/tulip-center.svg',
  footerTulipRight: '/images/footer/tulip-right.svg',
} as const;

export const CONTACT_EMAIL = 'ugonwaohagwasi@gmail.com';

export const SOCIAL_LINKS: readonly NavLink[] = [
  {
    href: 'https://www.linkedin.com/in/ugonwa-ohagwasi-6104a1214',
    label: 'LinkedIn',
  },
  { href: 'https://www.behance.net/ugonwaOhagwasi', label: 'Behance' },
  { href: 'https://x.com/duo_persona', label: 'X / Twitter' },
  { href: 'https://www.tiktok.com/@thatsnwa_', label: 'TikTok' },
];

export const MARQUEE_ITEMS = [
  'Ecommerce',
  'Subscriptions',
  'Bookings',
  'Payments',
  'Customer support',
] as const;

export const INTRO_FALLBACK_MS = 4500;

export const STICKER_FLOAT = {
  makeIt: { duration: 4.2, y: -8 },
  softLife: { duration: 4.8, y: 10, delay: 0.4 },
} as const;

export const STICKER_FLEE = {
  gap: 28,
  spring: { stiffness: 520, damping: 32, mass: 0.45 },
} as const;

export const FOOTER_DECOR_MOTION = {
  sunSpin: 18,
  sunPulse: 3.2,
  tulips: {
    left: { duration: 3.2, sway: 6 },
    center: { duration: 3.6, sway: 4, delay: 0.25 },
    right: { duration: 3.1, sway: -6, delay: 0.45 },
  },
  skater: {
    duration: 1.6,
    x: 8,
    y: -7,
    rotate: -1.4,
    restRotate: 360,
    enter: {
      duration: 2.2,
      fromX: -1320,
      fromRotate: -8,
      times: [0, 0.28, 0.5, 0.68, 0.86, 1],
      x: [-1320, -780, -300, -64, 16, 0],
      y: [0, -10, -4, -58, -16, 0],
      rotate: [-8, -3, 10, 210, 360, 360],
      ease: ["easeIn", "linear", "easeOut", "easeOut", "easeOut"],
    },
  },
} as const;

export const SELECTED_WORK_TAPES: readonly SelectedWorkTape[] = [
  { x: 248, y: 182, aabbW: 123.564, aabbH: 50.37, w: 120, h: 34, rotate: 8 },
  { x: 912, y: 210, aabbW: 124.447, aabbH: 58.206, w: 120, h: 34, rotate: -12 },
  {
    x: 248,
    y: 887.889,
    aabbW: 122.897,
    aabbH: 46.357,
    w: 120,
    h: 34,
    rotate: -6,
  },
  {
    x: 921.657,
    y: 883.544,
    aabbW: 123.602,
    aabbH: 79.048,
    w: 127.5,
    h: 22.75,
    rotate: -27.5,
  },
];

export const CARD_TILT = {
  maxX: 10,
  maxY: 12,
  spring: { stiffness: 180, damping: 18, mass: 0.6 },
} as const;

export const KIND_WORDS: readonly KindWord[] = [
  {
    quote:
      'Working with Ugo is a game-changer. She combines unbelievable speed with groundbreaking design intuition without ever compromising quality. If you need someone who is relentlessly reliable and consistently delivers world-class UI/UX, she is hands down the best woman for the job.',
    name: 'Elatuyi Obaoluwa',
    role: 'UI/UX Designer, freelance collaborator',
    background: '#f6b3cb',
  },
  {
    quote:
      'Working with Ugonwa, one trait I have always admired is her sense of urgency on how she approaches tasks. Talk about something, even in passing, and in a short time, she’ll be back with information about what you talked about.',
    name: 'Iraoya Ezekiel',
    role: 'Motion Graphics Designer',
    background: '#e9e1f7',
  },
  {
    quote:
      'One of the best things you can have on your team is someone who is intentional about the quality of work and the people behind it, ensuring that neither is left behind. From my experience working with her, I can say [Ugo]nwa embodies that perfectly. She brings the best of both worlds.',
    name: 'Chidubem Tamunomiebi Ojukwu',
    role: 'Virtual Assistant',
    background: '#fcdbc2',
  },
  {
    quote:
      'Working with Ugonwa for over four years was a great experience. As my Deputy Team Lead, she consistently brought creativity, thoughtfulness, and a strong eye for detail to every design project. Beyond her design skills, she was great at mentoring interns, sharing knowledge, and translating ideas into designs that aligned with both user needs and business goals. She’s a talented designer, a great collaborator, and a valuable asset to any team.',
    name: 'Michael Abu',
    role: 'Head of Design, Fatethrow Games · worked together at HNG',
    background: '#cce3f7',
  },
  {
    quote:
      'Dear Ugo, One of the many things I truly admire about your work is the passion and thoughtfulness you put into every design. You have a special gift for transforming simple ideas into something extraordinary. Your creativity is top-notch, and your commitment to delivering quality is truly commendable. Can’t wait to jump on your next design.',
    name: 'Ibn Momoh',
    role: 'Senior Software Engineer',
    background: '#fbe7a1',
  },
];

export const WORK_FILTERS: readonly WorkFilter[] = [
  { id: 'all', label: 'All', count: 18 },
  { id: 'product', label: 'Product', count: 9 },
  { id: 'web', label: 'Web', count: 3 },
  { id: 'email', label: 'Email', count: 6 },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'What do you actually design?',
    answer:
      'Products, websites and emails. I handle the research, the user flows, the screens and the words, so you get one clear experience from start to finish.',
  },
  {
    question: 'What’s your process like?',
    answer:
      'I start with what you are really trying to achieve, not only what you ask for. We agree the goal, the limits and what success looks like. Then I move fast: I design, share early and refine as we go. No extra steps and no long, drawn-out process, just steady momentum.',
  },
  {
    question: 'What if my idea doesn’t fit neatly in a box?',
    answer:
      'Most good projects don’t. Tell me what you are trying to fix or build, even if it is still messy, and we will work out the shape together.',
  },
  {
    question: 'Are you taking on work?',
    answer:
      'Yes, both. I take on freelance projects and I am open to full-time roles.',
  },
  {
    question: 'Are these all real client jobs?',
    answer:
      'Every project is labelled as client work, self-initiated or a concept. Concept projects show my thinking and say plainly what has not been tested with users.',
  },
  {
    question: 'Okay, how do we start?',
    answer:
      'Book a chat. We will talk through your ideas, then I will take it from there and refine it with you until it works.',
  },
];
