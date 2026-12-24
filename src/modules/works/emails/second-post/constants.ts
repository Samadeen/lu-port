export const SECOND_POST_EMAIL_ASSETS = {
  e1: { src: "/images/works/second-post-emails/e1.png", width: 600, height: 1326 },
  e2: { src: "/images/works/second-post-emails/e2.png", width: 600, height: 905 },
  e3: { src: "/images/works/second-post-emails/e3.png", width: 600, height: 754 },
  e4a: { src: "/images/works/second-post-emails/e4a.png", width: 600, height: 898 },
  e4b: { src: "/images/works/second-post-emails/e4b.png", width: 600, height: 826 },
  e4c: { src: "/images/works/second-post-emails/e4c.png", width: 600, height: 864 },
  e5: { src: "/images/works/second-post-emails/e5.png", width: 600, height: 1260 },
  e6: { src: "/images/works/second-post-emails/e6.png", width: 600, height: 980 },
  e7: { src: "/images/works/second-post-emails/e7.png", width: 600, height: 724 },
  e8: { src: "/images/works/second-post-emails/e8.png", width: 600, height: 826 },
  e9: { src: "/images/works/second-post-emails/e9.png", width: 600, height: 890 },
  e10: { src: "/images/works/second-post-emails/e10.png", width: 600, height: 1126 },
} as const;

export const SECOND_POST_EMAIL_HERO = {
  kicker: "EMAIL · TRANSACTIONAL SYSTEM",
  title: "Second Post",
  lede: "Ten emails that follow one return, from the code to the outcome. A typical return sends four. Each one opens the screen it relates to, so the shopper never has to go looking.",
  facts: [
    {
      label: "TYPE",
      value:
        "Return emails for Second Post, a self-initiated concept for small UK clothing brands",
    },
    {
      label: "MY ROLE",
      value: "Strategy, copy and design in Figma",
    },
    {
      label: "SCOPE",
      value:
        "4 emails for a typical return, 6 for when something changes. 12 frames, because E4 has three outcomes",
    },
    {
      label: "STATUS",
      value: "Designed in Figma. Not yet built as HTML or tested in real inboxes",
    },
  ],
} as const;

export const SECOND_POST_EMAIL_RULE = {
  kicker: "THE RULE",
  title: "The portal starts the return. Email finishes it.",
  paragraphs: [
    "Reviews of Happy Returns, Refundid, Loop, InPost and Evri kept naming the same failures, and they all happened after the portal: refunds that went silent, no proof of drop-off, codes that failed at the counter. So every status has an email, and the shopper never has to come back to find out what happened.",
  ],
  items: [
    {
      n: "01",
      title: "Every status has an email",
      body: "The shopper never has to return to the portal to find out where their return is, or where their money is.",
    },
    {
      n: "02",
      title: "Quiet unless something changes",
      body: "A typical return sends four. The other six only go out when something changes, because an AfterShip merchant complained their customers got about five return emails they couldn’t turn off.",
    },
    {
      n: "03",
      title: "The email is the proof",
      body: "The drop-off email is a printed-style receipt with the time, place and service, so it doubles as proof of postage.",
    },
    {
      n: "04",
      title: "Money and dates up front",
      body: "Any email that touches money says the amount, where it goes and when it lands, in the subject line or preview, before it’s even opened.",
    },
  ],
} as const;

export const SECOND_POST_EMAIL_RETURN = {
  kicker: "ONE RETURN, START TO FINISH",
  stages: [
    {
      n: "01",
      title: "Start",
      email: "Email: E1",
      body: "Portal: they pick a reason, an option and a drop-off point.",
    },
    {
      n: "02",
      title: "Drop off",
      email: "Email: E2",
      body: "Portal: the tracking timeline moves at the carrier scan.",
    },
    {
      n: "03",
      title: "Checked",
      email: "Email: E3",
      body: "Portal: the item shows as accepted, nothing deducted.",
    },
    {
      n: "04",
      title: "Done",
      email: "Email: E4a, E4b or E4c",
      body: "Portal: refund, store credit or the new size, whichever they chose.",
    },
    {
      n: "05",
      title: "If something changes",
      email: "Email: E5 to E10",
      body: "Faulty, a code about to expire, a slow parcel, a declined item or the window closing.",
    },
  ],
} as const;

export const SECOND_POST_EMAIL_FOUR = {
  kicker: "THE FOUR EVERY RETURN GETS",
  lede: "E1 to E3 go to everyone, then one of the three E4s, depending on what the shopper chose: a refund, store credit or the new size.",
  rows: [
    [
      {
        id: "E1",
        title: "Return started",
        sent: "Sent: as soon as the return is confirmed",
        asset: SECOND_POST_EMAIL_ASSETS.e1,
        alt: "Second Post return started email with a drop-off code",
        notes: [
          "Puts “size L is on hold” in the preview, before they open it.",
          "The code and the 8-letter read-out are in the email too, so the counter works without the portal.",
          "Shows the nearest drop-off point and when it closes today.",
        ],
      },
      {
        id: "E2",
        title: "Dropped off",
        sent: "Sent: when the carrier scans the parcel",
        asset: SECOND_POST_EMAIL_ASSETS.e2,
        alt: "Second Post dropped off email styled as a receipt",
        notes: [
          "A printed-style receipt: time, place and service. This is their proof of postage.",
          "Says what happens next and how long it usually takes.",
        ],
      },
      {
        id: "E3",
        title: "Arrived and checked",
        sent: "Sent: when Linden Row checks the item",
        asset: SECOND_POST_EMAIL_ASSETS.e3,
        alt: "Second Post arrived and checked email",
        notes: [
          "Says a person checked it by hand.",
          "“Nothing deducted” sits in the preview, so the answer arrives before the email is opened.",
        ],
      },
    ],
    [
      {
        id: "E4a",
        title: "Refund on its way",
        sent: "Sent: when the refund is issued",
        asset: SECOND_POST_EMAIL_ASSETS.e4a,
        alt: "Second Post refund on its way email",
        notes: [
          "Amount, card and how long banks take, all in the subject and preview.",
          "One quiet link to return something else, and nothing else to sell.",
        ],
      },
      {
        id: "E4b",
        title: "Store credit ready",
        sent: "Sent: when store credit is chosen",
        asset: SECOND_POST_EMAIL_ASSETS.e4b,
        alt: "Second Post store credit ready email",
        notes: [
          "Shows the bonus as a sum, £42.00 plus £5, so the extra is plain.",
          "The code with a copy button, and the promise that it never expires.",
        ],
      },
      {
        id: "E4c",
        title: "New size shipped",
        sent: "Sent: when the new size leaves",
        asset: SECOND_POST_EMAIL_ASSETS.e4c,
        alt: "Second Post new size shipped email",
        notes: [
          "A delivery date, not a range.",
          "Recaps what went back and what’s coming, side by side.",
        ],
      },
    ],
  ],
} as const;

export const SECOND_POST_EMAIL_SIX = {
  kicker: "THE OTHER SIX, ONLY WHEN SOMETHING CHANGES",
  lede: "These only go out when an item arrives faulty, a code is about to expire or has expired, a parcel is slow, an item is declined, or the returns window is about to close.",
  rows: [
    [
      {
        id: "E5",
        title: "Sorry it arrived faulty",
        sent: "Sent: when a shopper reports a faulty item",
        asset: SECOND_POST_EMAIL_ASSETS.e5,
        alt: "Second Post sorry it arrived faulty email",
        notes: [
          "Opens with an apology, not a policy.",
          "Explains their rights in plain words: refund or replacement in the first 30 days.",
          "The refund is one tap away, under the main button.",
        ],
      },
      {
        id: "E6",
        title: "Code still waiting",
        sent: "Sent: 2 days before the code’s use-by date, if nothing’s been dropped off",
        asset: SECOND_POST_EMAIL_ASSETS.e6,
        alt: "Second Post code still waiting email",
        notes: [
          "“That’s fine, there’s still time”: a reminder, not a warning.",
          "Cancelling sits right there for anyone who’s changed their mind.",
        ],
      },
      {
        id: "E7",
        title: "Code expired",
        sent: "Sent: when the use-by date passes",
        asset: SECOND_POST_EMAIL_ASSETS.e7,
        alt: "Second Post code expired email",
        notes: [
          "Says plainly that nothing was sent or charged.",
          "Their 28 days haven’t changed, so they can start again.",
        ],
      },
    ],
    [
      {
        id: "E8",
        title: "Taking longer",
        sent: "Sent: when the carrier hasn’t scanned the parcel for 3 working days",
        asset: SECOND_POST_EMAIL_ASSETS.e8,
        alt: "Second Post taking longer email",
        notes: [
          "“You don’t need to do anything” comes before any detail.",
          "The new size ships anyway if the parcel hasn’t moved by a set date.",
        ],
      },
      {
        id: "E9",
        title: "Part not accepted",
        sent: "Sent: when an item fails the check",
        asset: SECOND_POST_EMAIL_ASSETS.e9,
        alt: "Second Post part not accepted email",
        notes: [
          "Splits what was accepted from what wasn’t, item by item.",
          "Says why, keeps the check photos with the item, and offers a second look by a person within 2 working days.",
        ],
      },
      {
        id: "E10",
        title: "Window closing",
        sent: "Sent: 3 days before the returns window closes",
        asset: SECOND_POST_EMAIL_ASSETS.e10,
        alt: "Second Post window closing email",
        notes: [
          "“No pressure if you’re keeping everything.”",
          "One tap to stop reminders like this.",
        ],
      },
    ],
  ],
} as const;

export const SECOND_POST_EMAIL_CHECKED = {
  kicker: "WHAT’S CHECKED, AND WHAT ISN’T",
  checkedTitle: "Checked",
  checked: [
    "All twelve frames designed at 600px wide in Figma, with a subject and preview line written for each.",
    "Every main button opens the screen in the portal that the email is about.",
    "The footer says why they got it and that replies go to a person.",
  ],
  uncheckedTitle: "Not tested yet",
  unchecked: [
    "Real inboxes: Gmail, Outlook and Apple Mail, on web and phone.",
    "Dark mode, images turned off, and screen readers inside a mail app.",
    "Open and click rates. There are none, because Second Post has no real shoppers.",
  ],
  note: "Linden Row is a fictional demo brand. Every name, order, date and amount in these emails is made up. Royal Mail is a real UK carrier and is not affiliated with this project.",
} as const;
