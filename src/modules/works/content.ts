import type { ComponentType } from "react";
import type { WorkCategory } from "@/src/types";
import AlaweeCaseStudy from "./case-studies/alawee";
import CountersignCaseStudy from "./case-studies/countersign";
import EarlyLogisticsCaseStudy from "./case-studies/early-logistics";
import CoverlineCaseStudy from "./case-studies/coverline";
import LadleCaseStudy from "./case-studies/ladle";
import NmaCaseStudy from "./case-studies/nma";
import RedueCaseStudy from "./case-studies/redue";
import SecondPostCaseStudy from "./case-studies/second-post";
import BatonDesign from "./designs/baton";
import DogearDesign from "./designs/dogear";
import HaldenValeDesign from "./designs/halden-vale";
import AramiEmails from "./emails/arami";
import GrazaEmails from "./emails/graza";
import JumiaEmails from "./emails/jumia";
import LemmeEmails from "./emails/lemme";
import NmaEmails from "./emails/nma";
import SecondPostEmails from "./emails/second-post";

export type WorkKind = "case-study" | "email" | "design";

export type WorkEntry = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  kind: WorkKind;
  category: WorkCategory;
  Component: ComponentType;
};

export const WORK_ENTRIES: readonly WorkEntry[] = [
  {
    slug: "countersign",
    title: "Countersign",
    description:
      "AI agents handle routine support. A person signs off anything that costs money or trust.",
    kind: "case-study",
    category: "product",
    Component: CountersignCaseStudy,
  },
  {
    slug: "coverline",
    title: "Coverline",
    description:
      "Near-expiry calls become warehouse tasks with an owner and a count.",
    kind: "case-study",
    category: "product",
    Component: CoverlineCaseStudy,
  },
  {
    slug: "redue",
    title: "Re:Due",
    description:
      "Invoice follow-ups for freelancers, shaped by a survey of 23.",
    kind: "case-study",
    category: "product",
    Component: RedueCaseStudy,
  },
  {
    slug: "nma",
    title: "Nma Cleaning Co.",
    description:
      "A booking site for a cleaning company: two cities, two calendars.",
    kind: "case-study",
    category: "web",
    Component: NmaCaseStudy,
  },
  {
    slug: "second-post",
    title: "Second Post",
    description:
      "A returns portal where a wrong size becomes a swap, not a lost sale.",
    kind: "case-study",
    category: "product",
    Component: SecondPostCaseStudy,
  },
  {
    slug: "ladle",
    title: "Ladle",
    description:
      "A meal kit cancel flow that asks why you’re leaving, then lets you go cleanly.",
    kind: "case-study",
    category: "product",
    Component: LadleCaseStudy,
  },
  {
    slug: "halden-vale",
    title: "Halden & Vale",
    description:
      "Listings, property detail and floor plans for a real estate agency.",
    kind: "design",
    category: "web",
    Component: HaldenValeDesign,
  },
  {
    slug: "alawee",
    title: "Alawee",
    description:
      "An allowance app for parents and university students. 2023 case study, redesigned in 2026.",
    kind: "case-study",
    category: "product",
    Component: AlaweeCaseStudy,
  },
  {
    slug: "early-logistics",
    title: "Early Logistics",
    description:
      "Send a package and share live tracking. Research from 2023, redesigned in 2026.",
    kind: "case-study",
    category: "product",
    Component: EarlyLogisticsCaseStudy,
  },
  {
    slug: "dogear",
    title: "Dogear",
    description:
      "A reading platform that pays indie authors, on iPhone, iPhone Duo and iPad.",
    kind: "design",
    category: "product",
    Component: DogearDesign,
  },
  {
    slug: "baton",
    title: "Baton",
    description:
      "When someone leaves, their knowledge shouldn’t. A handover tool for both sides.",
    kind: "design",
    category: "product",
    Component: BatonDesign,
  },
  {
    slug: "graza",
    title: "Graza",
    description:
      "Six emails, each built on one thing the reader does, from a staff badge to a scratch ticket.",
    kind: "email",
    category: "email",
    Component: GrazaEmails,
  },
  {
    slug: "nma-emails",
    title: "Nma Cleaning Co.",
    seoTitle: "Nma Cleaning Co. emails",
    description:
      "Nine booking emails, coded to work in Gmail, Outlook and dark mode.",
    kind: "email",
    category: "email",
    Component: NmaEmails,
  },
  {
    slug: "lemme",
    title: "Lemme",
    description: "A lifecycle email series where every email has a reason to exist.",
    kind: "email",
    category: "email",
    Component: LemmeEmails,
  },
  {
    slug: "arami",
    title: "Arami Essentials",
    description:
      "Welcome, offer, refill reminder and a quiet sell for a skincare brand.",
    kind: "email",
    category: "email",
    Component: AramiEmails,
  },
  {
    slug: "second-post-emails",
    title: "Second Post",
    seoTitle: "Second Post emails",
    description:
      "Ten return emails, from the code to the refund, quiet unless something changes.",
    kind: "email",
    category: "email",
    Component: SecondPostEmails,
  },
  {
    slug: "jumia",
    title: "Jumia Nigeria",
    description:
      "Phones Week, price drop, cart reminder and order confirmed, designed phone first.",
    kind: "email",
    category: "email",
    Component: JumiaEmails,
  },
];

export function getWorkEntry(slug: string) {
  return WORK_ENTRIES.find((entry) => entry.slug === slug);
}

export function getWorkSlugs() {
  return WORK_ENTRIES.map((entry) => entry.slug);
}

export function workPath(slug: string) {
  return `/works/${slug}`;
}
