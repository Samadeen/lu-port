import Link from 'next/link';
import { ROUTES } from '@/src/constants';

const CoverlineBackLink = () => {
  return (
    <div className="bg-[#f6f2ec] px-6 pt-6 lg:px-20 lg:pt-[27px]">
      <div className="mx-auto w-full max-w-[1280px]">
        <Link
          href={ROUTES.work}
          className="text-[15px] flex items-center gap-2 font-bold leading-none text-[#5e5954] transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c2363c]"
        >
          <p>←</p>
          <p>Back to all work</p>
        </Link>
      </div>
    </div>
  );
};

export default CoverlineBackLink;
