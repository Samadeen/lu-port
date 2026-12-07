import Link from "next/link";
import { ROUTES } from "@/src/constants";
import ProjectGrid from "./_components/selected-work/project-grid";
import SelectedWorkHeader from "./_components/selected-work/section-header";

const SelectedWork = () => {
  return (
    <section className="relative bg-[#f6f2ec] px-6 pb-16 pt-16 lg:px-20 lg:pb-0 lg:pt-[100px]">
      <div className="relative mx-auto w-full max-w-[1280px]">
        <SelectedWorkHeader />
        <ProjectGrid />

        <div className="flex justify-center px-3 py-3 lg:mt-[17px]">
          <Link
            href={ROUTES.work}
            className="text-center text-[20px] leading-[1.5] text-[#1a1714] underline decoration-solid underline-offset-2"
          >
            More projects, websites and email explorations →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
