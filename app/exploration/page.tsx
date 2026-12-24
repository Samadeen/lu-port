import type { Metadata } from "next";
import Exploration from "@/src/modules/exploration";
import { PAGE_SEO, pageMetadata } from "@/src/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.exploration);

const ExplorationPage = () => {
  return (
    <main className="flex flex-1 flex-col">
      <Exploration />
    </main>
  );
};

export default ExplorationPage;
