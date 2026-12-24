import type { Metadata } from "next";
import About from "@/src/modules/about";
import { PAGE_SEO, pageMetadata } from "@/src/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.about);

const AboutPage = () => {
  return (
    <main className="flex flex-1 flex-col">
      <About />
    </main>
  );
};

export default AboutPage;
