export const DOGEAR_ASSETS = {
  welcome: "/images/works/dogear/welcome.png",
  home: "/images/works/dogear/home.png",
  book: "/images/works/dogear/book.png",
  reader: "/images/works/dogear/reader.png",
  controls: "/images/works/dogear/controls.png",
  aioff: "/images/works/dogear/aioff.png",
  earnings: "/images/works/dogear/earnings.png",
  make: "/images/works/dogear/make.png",
  summary: "/images/works/dogear/summary.png",
  ask: "/images/works/dogear/ask.png",
  duospread: "/images/works/dogear/duospread.png",
  duomake: "/images/works/dogear/duomake.png",
  ipadlib: "/images/works/dogear/ipadlib.png",
  ipadread: "/images/works/dogear/ipadread.png",
  freedone: "/images/works/dogear/freedone.png",
  noresults: "/images/works/dogear/noresults.png",
  wrong: "/images/works/dogear/wrong.png",
  offline: "/images/works/dogear/offline.png",
  empty: "/images/works/dogear/empty.png",
  addbook: "/images/works/dogear/addbook.png",
} as const;

export const DOGEAR_PROTOTYPE_URL =
  "https://www.figma.com/proto/VtOo5GzIxGyfHApDImwcPl/Dogear?page-id=1%3A2&node-id=16-126&starting-point-node-id=16%3A126&scaling=scale-down&content-scaling=fixed";

export const DOGEAR_HERO = {
  kicker: "Reading · Product concept",
  title: "Dogear",
  lede: "A reading app where every read, listen and AI summary pays the author, and the author decides what AI can do with their book.",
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
      value: "37 iPhone screens, plus iPhone Duo and iPad layouts",
    },
    {
      label: "Status",
      value: "Clickable iPhone prototype. Not built or tested",
    },
  ] as const,
  cta: "Open the iPhone prototype →",
  shots: [
    {
      src: DOGEAR_ASSETS.welcome,
      alt: "Dogear welcome screen with floating book covers and the line Read anything. Make something. The author gets paid.",
    },
    {
      src: DOGEAR_ASSETS.home,
      alt: "Dogear home showing Pride and Prejudice in progress and new books from indie authors",
    },
    {
      src: DOGEAR_ASSETS.book,
      alt: "The Salt Road book page with start reading, listen, and make options that pay Amara Eze",
    },
    {
      src: DOGEAR_ASSETS.reader,
      alt: "Pride and Prejudice reader with a highlighted opening line and Ask and Make actions",
    },
  ] as const,
} as const;

export const DOGEAR_IDEA = {
  kicker: "The idea",
  title: "Get a book’s ideas in seconds, and the writer still gets paid.",
  paragraphs: [
    "AI makes it easy to get what a book says without reading it, and the person who wrote it earns nothing from that. Dogear turns it around. Readers can read, listen, or make a summary, a book club guide or slides, and each of those pays the writer.",
    "Indie authors upload their own books and decide which AI tools readers can use on them. Classics sit alongside them, so there’s always something to start with.",
  ] as const,
  note: "A concept. The ₦3,500 plan, the earnings and the author names are sample content, and I haven’t spoken to authors or readers yet.",
} as const;

export const DOGEAR_DECISIONS = {
  kicker: "Four decisions",
  rows: [
    {
      number: "01",
      title: "The author holds the switch",
      body: "For each book, the author chooses what readers can do: listen aloud, summaries, book club guides, slides, asking about a passage. Reading is always on. When AI is off, readers see that it was the author’s choice.",
      shots: [
        {
          src: DOGEAR_ASSETS.controls,
          alt: "Author controls for The Salt Road, with reading always on and slides turned off",
        },
        {
          src: DOGEAR_ASSETS.aioff,
          alt: "The Salt Road book page with summaries and slides off because the author chose reading and listening only",
        },
      ],
    },
    {
      number: "02",
      title: "Show readers where the money goes",
      body: "Every book page says who gets paid. Authors see what they earned this month and where it came from: reads, listens and AI outputs.",
      shots: [
        {
          src: DOGEAR_ASSETS.book,
          alt: "The Salt Road book page stating that every read, listen and summary pays Amara",
        },
        {
          src: DOGEAR_ASSETS.earnings,
          alt: "Author dashboard showing ₦48,200 earned in October from reads, listens and AI outputs",
        },
      ],
    },
    {
      number: "03",
      title: "Make, from the book you’re reading",
      body: "Summaries, book club guides, slides and reports are built from the pages you’ve read, and say which pages. The guide is yours to change. The book stays exactly as it was written.",
      shots: [
        {
          src: DOGEAR_ASSETS.make,
          alt: "Book club guide made from Pride and Prejudice chapters 1 to 3, with page references",
        },
        {
          src: DOGEAR_ASSETS.summary,
          alt: "Short summary of Pride and Prejudice chapters 1 to 3, citing pages 1 to 12",
        },
      ],
    },
    {
      number: "04",
      title: "Ask, with page references",
      body: "Highlight a line and ask about it. Every answer says which pages it’s based on, so a reader can check it instead of taking it on trust.",
      shots: [
        {
          src: DOGEAR_ASSETS.reader,
          alt: "Pride and Prejudice reader with the opening line highlighted and an Ask action",
        },
        {
          src: DOGEAR_ASSETS.ask,
          alt: "Ask about this passage sheet answering a question about the opening line, based on pages 1 to 3",
        },
      ],
    },
  ] as const,
} as const;

export const DOGEAR_BIGGER = {
  kicker: "On bigger screens",
  title:
    "Open the iPhone Duo and you get two pages, or the book and what you’re making side by side.",
  duo: [
    {
      src: DOGEAR_ASSETS.duospread,
      alt: "iPhone Duo open on a two-page Pride and Prejudice spread",
    },
    {
      src: DOGEAR_ASSETS.duomake,
      alt: "iPhone Duo showing Pride and Prejudice beside a book club guide",
    },
  ] as const,
  duoCaption:
    "iPhone Duo, open: a two-page spread, and reading next to a book club guide.",
  ipad: [
    {
      src: DOGEAR_ASSETS.ipadlib,
      alt: "iPad Dogear library with a sidebar, continue reading, and a row of new books",
    },
    {
      src: DOGEAR_ASSETS.ipadread,
      alt: "iPad reader showing Pride and Prejudice as a two-page spread",
    },
  ] as const,
  ipadCaption: "iPad: library with a sidebar, and the reader as a spread.",
} as const;

export const DOGEAR_EDGE = {
  kicker: "When things aren’t perfect",
  title: "Every dead end has a next step.",
  shots: [
    {
      src: DOGEAR_ASSETS.freedone,
      caption: "Free chapter finished: keep reading or save for later",
      alt: "End of the free chapter of Pride and Prejudice, with keep reading or save for later",
    },
    {
      src: DOGEAR_ASSETS.noresults,
      caption: "No results: try an author, a topic or a feeling",
      alt: "Search with no matching books, suggesting an author, a topic or a feeling",
    },
    {
      src: DOGEAR_ASSETS.wrong,
      caption: "Couldn’t finish a guide: nothing lost, not charged",
      alt: "Book club guide error saying the connection dropped and nothing was charged",
    },
    {
      src: DOGEAR_ASSETS.offline,
      caption: "Offline: downloaded books still open",
      alt: "Dogear home while offline, with downloaded books still available",
    },
    {
      src: DOGEAR_ASSETS.empty,
      caption: "Empty shelf: one button to find a book",
      alt: "Empty My books shelf with a Find a book button",
    },
    {
      src: DOGEAR_ASSETS.addbook,
      caption: "Author upload: confirms they hold the rights",
      alt: "Add a book form confirming the author wrote the book and holds the rights",
    },
  ] as const,
} as const;

export const DOGEAR_TEST_NEXT = {
  kicker: "What I’d test next",
  title: "The model only works if both sides say yes.",
  items: [
    {
      title: "Would authors switch AI on?",
      body: "Show five indie authors the controls and the earnings screen. Do they trust it enough to allow summaries, or does everything stay off?",
    },
    {
      title: "Is the plan worth paying for?",
      body: "Test the moment a free chapter ends with readers who already pay for books or audio. Do they keep reading or save it for later?",
    },
    {
      title: "Do readers check the page references?",
      body: "Watch people use “Ask about a passage”. If nobody opens the pages, the references aren’t doing their job.",
    },
  ],
  note: "Self-initiated concept. Classic books are public domain. Amara Eze, Tobi Adeyemi, prices and earnings are sample content.",
} as const;
