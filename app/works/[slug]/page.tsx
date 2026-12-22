import { notFound } from "next/navigation";
import { getWorkEntry, getWorkSlugs } from "@/src/modules/works/content";

export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/works/[slug]">) {
  const { slug } = await props.params;
  const entry = getWorkEntry(slug);

  if (!entry) {
    return { title: "Work · nwa" };
  }

  return {
    title: `${entry.title} · nwa`,
    description: `${entry.title} ${entry.kind.replace("-", " ")}`,
  };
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
