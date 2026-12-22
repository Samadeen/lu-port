export const HALDEN_ASSETS = {
  heroLandingDesktop: "/images/works/halden-vale/hero-landing-desktop.png",
  heroLandingMobile: "/images/works/halden-vale/hero-landing-mobile.png",
  listingsList: "/images/works/halden-vale/listings-list.png",
  listingsGrid: "/images/works/halden-vale/listings-grid.png",
  listingsEmpty: "/images/works/halden-vale/listings-empty.png",
  listingsMobile: "/images/works/halden-vale/listings-mobile.png",
  listingsFilters: "/images/works/halden-vale/listings-filters.png",
  propertyMobile: "/images/works/halden-vale/property-mobile.png",
  galleryMobile: "/images/works/halden-vale/gallery-mobile.png",
  propertyDetail: "/images/works/halden-vale/property-detail.png",
  bookingError: "/images/works/halden-vale/booking-error.png",
  bookingSent: "/images/works/halden-vale/booking-sent.png",
  galleryLightbox: "/images/works/halden-vale/gallery-lightbox.png",
  floorPlanLinden: "/images/works/halden-vale/floor-plan-linden.png",
  floorPlanMarina: "/images/works/halden-vale/floor-plan-marina.png",
  floorPlanCasa: "/images/works/halden-vale/floor-plan-casa.png",
  floorPlanCanal: "/images/works/halden-vale/floor-plan-canal.png",
} as const;

export const HALDEN_HERO = {
  kicker: "Website · Self-initiated concept",
  title: "Halden & Vale",
  lede: "A real estate site that answers “can I get in?” before it asks for your budget.",
  facts: [
    {
      label: "Type",
      value: "Website concept for a fictional agency",
    },
    {
      label: "My role",
      value: "Research, UX, UI and all the copy",
    },
    {
      label: "Scope",
      value:
        "27 frames: landing, listings, property detail, booking, about, contact and 9 floor plans",
    },
    {
      label: "Status",
      value: "Designed in Figma, not built or tested",
    },
  ] as const,
  desktopAlt:
    "Halden & Vale landing page on desktop, with the search asking about floor level and step-free access",
  mobileAlt: "The same Halden & Vale landing page at 390 px",
  desktopCaption:
    "Landing. The search under the hero asks about floor level and step-free access as early as it asks about price.",
  mobileCaption: "The same page at 390 px.",
} as const;

export const HALDEN_PREMISE = {
  kicker: "The premise",
  title: "Price is the first filter. Stairs are the one that ends the viewing.",
  body: "Floor level, lift access and step-free entry decide whether a home works for a lot of people: wheelchair users, parents with buggies, anyone planning to stay put as they get older. Halden & Vale treats those details as headline facts, stated on every listing next to beds and baths, instead of something you email an agent to ask about.",
  note: "This is a design premise, not a research finding. I haven’t tested it with buyers yet (see what I’d test next, at the end).",
} as const;

export const HALDEN_DECISIONS = {
  kicker: "Three decisions",
  items: [
    {
      number: "01",
      title: "Access, stated on every listing",
      body: "Entrance, floor level and lift sit in the listing row beside beds and baths. Nobody has to ask.",
    },
    {
      number: "02",
      title: "Search by how you live",
      body: "Filters start with features: step-free, ground floor, garden, pool, court. Each opens listings already filtered. Price is still there, just not first.",
    },
    {
      number: "03",
      title: "If it’s listed, it’s photographed",
      body: "A lawn, a pool or a court in the specs means a photo of it in the gallery. The tag links straight to the proof.",
    },
  ] as const,
} as const;

export const HALDEN_LISTINGS = {
  kicker: "Listings",
  title: "One search, three ways to look at it.",
  body: "List view for comparing, grid for browsing by look, photos for falling in love. The access tags follow every view.",
  shots: [
    {
      src: HALDEN_ASSETS.listingsList,
      alt: "Halden & Vale listings in list view, with entrance, floor and outdoor space in each row",
      caption:
        "List. Entrance, floor and outdoor space sit in the row, next to beds and baths.",
      width: 415,
      height: 640,
    },
    {
      src: HALDEN_ASSETS.listingsGrid,
      alt: "Halden & Vale listings in grid view, with the same access tags on every card",
      caption: "Grid. Same tags on every card, so switching views loses nothing.",
      width: 415,
      height: 640,
    },
    {
      src: HALDEN_ASSETS.listingsEmpty,
      alt: "Halden & Vale listings empty state naming the filters that caused no matches",
      caption:
        "No results never dead-ends. It names the filters causing it, offers one-tap removal, and an alert for when a match is listed.",
      width: 415,
      height: 573,
    },
  ],
  phoneKicker: "On a phone",
  phoneTitle: "Built for the person checking listings on the bus.",
  phoneBody:
    "Filters open as a sheet with a live count on the button, so you know what you’ll get before you close it. The gallery swipes and pinches to zoom.",
  phoneShots: [
    {
      src: HALDEN_ASSETS.listingsMobile,
      alt: "Halden & Vale listings at 390 px",
      caption: "Listings at 390 px.",
      width: 293,
      height: 633,
    },
    {
      src: HALDEN_ASSETS.listingsFilters,
      alt: "Halden & Vale filter sheet with a live Show 3 homes button",
      caption: "Filters sheet. The button says “Show 3 homes”, not “Apply”.",
      width: 293,
      height: 633,
    },
    {
      src: HALDEN_ASSETS.propertyMobile,
      alt: "The Linden House property detail at 390 px",
      caption: "Property detail at 390 px.",
      width: 293,
      height: 633,
    },
    {
      src: HALDEN_ASSETS.galleryMobile,
      alt: "Halden & Vale gallery filtered by room",
      caption: "Gallery, filtered by room.",
      width: 293,
      height: 633,
    },
  ],
} as const;

export const HALDEN_PROPERTY = {
  kicker: "Property detail",
  title: "Bad news included.",
  paragraphs: [
    "Under “Access and layout”, each level of the house gets one plain line. The entrance is level with a 90 cm front door. The ground floor has the kitchen and a WC. The bedrooms are up the stairs, and there’s no lift, only space for one.",
    "A buyer who needs step-free living learns that here, not on the doorstep. Saying what a home can’t do is what makes the rest of the listing believable.",
  ],
  alt: "The Linden House property detail, with gallery, access facts and a booking card",
  width: 720,
  height: 900,
} as const;

export const HALDEN_BOOKING = {
  kicker: "Booking a viewing",
  title: "A form that keeps what you typed.",
  paragraphs: [
    "Errors are counted at the top and explained at the field: “Enter a full email address, like name@example.com”. Nothing gets cleared.",
    "Access needs has its own optional field, with examples so people know what’s welcome to share. The confirmation says exactly where that note goes: to the agent hosting the viewing.",
  ],
  error: {
    src: HALDEN_ASSETS.bookingError,
    alt: "Booking form error state with an incomplete email and a missing date",
    caption: "Error state",
    width: 420,
    height: 893,
  },
  sent: {
    src: HALDEN_ASSETS.bookingSent,
    alt: "Booking confirmation for an in-person viewing of The Linden House",
    caption: "Sent state",
    width: 420,
    height: 562,
  },
} as const;

export const HALDEN_GALLERY = {
  kicker: "Gallery",
  title: "Every feature has a photo to prove it.",
  body: "The gallery filters by room. It opens as a proper dialog: focus moves in, Tab stays inside, Esc takes you back to the photo you opened. On desktop the photo is contained, not cropped, so nothing in the room is hidden.",
  note: "Honest note: the interior photos come from different homes and stand in for these listings. Photographers are credited in the footer.",
  alt: "The Linden House gallery lightbox with room filters, a contained front-entrance photo, and thumbnails",
  width: 893,
  height: 558,
} as const;

export const HALDEN_FLOOR_PLANS = {
  kicker: "Floor plans",
  title: "Nine plans, so people can check the layout before they travel.",
  body: "Drawn as a guide, not to scale. The step-free entrance is marked in brass on every plan.",
  featured: {
    src: HALDEN_ASSETS.floorPlanLinden,
    alt: "The Linden House floor plans for lower ground, ground floor, first floor and second floor, with the step-free entrance marked",
    width: 1280,
    height: 368,
  },
  shots: [
    {
      src: HALDEN_ASSETS.floorPlanMarina,
      alt: "Marina Court Residence ground-floor plan with a step-free entrance marked in the hall",
      width: 416,
      height: 296,
    },
    {
      src: HALDEN_ASSETS.floorPlanCasa,
      alt: "Casa do Jardim single-storey plan with garden, pool and a step-free entrance",
      width: 416,
      height: 296,
    },
    {
      src: HALDEN_ASSETS.floorPlanCanal,
      alt: "Canal Works third-floor office plan with lift arrival and step-free street entry",
      width: 417,
      height: 255,
    },
  ],
} as const;

export const HALDEN_TEST_NEXT = {
  kicker: "What I’d test next",
  title: "Nothing here has been tested with buyers yet.",
  items: [
    {
      title: "Do access tags change who books a viewing?",
      body: "Five task-based sessions with people who need step-free homes: find a home you could get into, then book it. Watch whether they trust the tags or still pick up the phone.",
    },
    {
      title: "Does feature-first search slow everyone else down?",
      body: "Compare time to a first shortlist against a plain price-first search, with buyers who don’t need access details.",
    },
    {
      title: "Will agents keep the data honest?",
      body: "The idea fails the day “step-free” gets ticked loosely. Ask two or three agents who would measure it, and when.",
    },
  ],
} as const;
