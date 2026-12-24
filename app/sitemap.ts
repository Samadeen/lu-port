import type { MetadataRoute } from "next";
import { ROUTES } from "@/src/constants";
import { getWorkSlugs, workPath } from "@/src/modules/works/content";
import { getSiteUrl } from "@/src/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}${ROUTES.work}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}${ROUTES.about}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}${ROUTES.explorations}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}${ROUTES.resume}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...getWorkSlugs().map((slug) => ({
      url: `${siteUrl}${workPath(slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
