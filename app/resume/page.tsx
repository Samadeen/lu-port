import type { Metadata } from "next";
import Resume from "@/src/modules/resume";
import { PAGE_SEO, pageMetadata } from "@/src/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.resume);

const ResumePage = () => {
  return (
    <main className="flex flex-1 flex-col">
      <Resume />
    </main>
  );
};

export default ResumePage;
