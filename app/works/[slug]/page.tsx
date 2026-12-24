import { notFound } from "next/navigation";
import {
  getWorkEntry,
  getWorkSlugs,
  workPath,
} from "@/src/modules/works/content";
import { pageMetadata } from "@/src/seo";

export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/works/[slug]">) {
  const { slug } = await props.params;
  const entry = getWorkEntry(slug);

  if (!entry) {
    return { title: "Work" };
  }

  return pageMetadata({
    title: entry.seoTitle ?? entry.title,
    description: entry.description,
    path: workPath(entry.slug),
  });
}

export default async function WorkDetailPage(
  props: PageProps<"/works/[slug]">,
) {
  const { slug } = await props.params;
  const entry = getWorkEntry(slug);

  if (!entry) {
    notFound();
  }

  const { Component } = entry;

  return (
    <main className="flex flex-1 flex-col">
      <Component />
    </main>
  );
}
