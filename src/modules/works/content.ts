import type { ComponentType } from "react";
import type { WorkCategory } from "@/src/types";
import AlaweeCaseStudy from "./case-studies/alawee";
import CountersignCaseStudy from "./case-studies/countersign";
import CoverlineCaseStudy from "./case-studies/coverline";
import LadleCaseStudy from "./case-studies/ladle";
import NmaCaseStudy from "./case-studies/nma";
import RedueCaseStudy from "./case-studies/redue";
import SecondPostCaseStudy from "./case-studies/second-post";
import HaldenValeDesign from "./designs/halden-vale";

export type WorkKind = "case-study" | "email" | "design";

export type WorkEntry = {
  slug: string;
  title: string;
  kind: WorkKind;
  category: WorkCategory;
  Component: ComponentType;
};

export const WORK_ENTRIES: readonly WorkEntry[] = [
  {
    slug: "countersign",
    title: "Countersign",
    kind: "case-study",
    category: "product",
    Component: CountersignCaseStudy,
  },
  {
    slug: "coverline",
    title: "Coverline",
    kind: "case-study",
    category: "product",
    Component: CoverlineCaseStudy,
  },
  {
    slug: "redue",
    title: "Re:Due",
    kind: "case-study",
    category: "product",
    Component: RedueCaseStudy,
  },
  {
    slug: "nma",
    title: "Nma Cleaning Co.",
    kind: "case-study",
    category: "web",
    Component: NmaCaseStudy,
  },
  {
    slug: "second-post",
    title: "Second Post",
    kind: "case-study",
    category: "product",
    Component: SecondPostCaseStudy,
  },
  {
    slug: "ladle",
    title: "Ladle",
    kind: "case-study",
    category: "product",
    Component: LadleCaseStudy,
  },
  {
    slug: "halden-vale",
    title: "Halden & Vale",
    kind: "design",
    category: "web",
    Component: HaldenValeDesign,
  },
  {
    slug: "alawee",
    title: "Alawee",
    kind: "case-study",
    category: "product",
    Component: AlaweeCaseStudy,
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
