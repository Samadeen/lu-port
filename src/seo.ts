import type { Metadata } from "next";
import { CONTACT_EMAIL, ROUTES, SOCIAL_LINKS } from "@/src/constants";

export const SITE_NAME = "nwa";
export const SITE_AUTHOR = "Ugonwa Ohagwasi";
export const SITE_TITLE = "nwa · Ugonwa Ohagwasi, Product Designer";
export const SITE_DESCRIPTION =
  "Ugonwa Ohagwasi is a product designer. She designs products, websites and emails that help brands win customers and keep them.";

export const SITE_KEYWORDS = [
  "Ugonwa Ohagwasi",
  "nwa",
  "product designer",
  "UX designer",
  "portfolio",
  "product design",
  "website design",
  "email design",
] as const;

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: SITE_TITLE,
} as const;

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} · ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title: shareTitle,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@duo_persona",
      title: shareTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_AUTHOR,
    alternateName: SITE_NAME,
    jobTitle: "Product Designer",
    url: getSiteUrl(),
    email: CONTACT_EMAIL,
    sameAs: SOCIAL_LINKS.map((link) => link.href),
  };
}

export const PAGE_SEO = {
  home: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    path: ROUTES.home,
  },
  works: {
    title: "Work",
    description:
      "Case studies, prototypes, websites and emails by Ugonwa Ohagwasi. Every concept is labelled as one.",
    path: ROUTES.work,
  },
  about: {
    title: "About",
    description:
      "Ugonwa Ohagwasi is a product designer who turns scattered ideas and tangled workflows into products, websites and emails that make sense.",
    path: ROUTES.about,
  },
  exploration: {
    title: "Explorations",
    description:
      "Small things Ugonwa Ohagwasi designed to test one idea each. Self-initiated, not client work.",
    path: ROUTES.explorations,
  },
  resume: {
    title: "Résumé",
    description:
      "Résumé for Ugonwa Ohagwasi, product designer. Experience, selected work, skills and education.",
    path: ROUTES.resume,
  },
} as const;
