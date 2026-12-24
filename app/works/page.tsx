import type { Metadata } from "next";
import Works from "@/src/modules/works";
import { PAGE_SEO, pageMetadata } from "@/src/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.works);

const WorksPage = () => {
  return (
    <main className="flex flex-1 flex-col">
      <Works />
    </main>
  );
};

export default WorksPage;
