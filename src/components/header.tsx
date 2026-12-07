import Link from "next/link";
import Button from "@/src/components/button";
import { ASSETS, CAL_CHAT_URL, NAV_LINKS, ROUTES } from "@/src/constants";

const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full border border-[#8a847d] bg-[#f6f2ec]">
      <nav
        aria-label="Primary"
        className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 md:flex-nowrap md:px-16"
      >
        <Link
          href={ROUTES.home}
          aria-label="nwa home"
          data-header-logo
          className="relative block h-[18px] w-[82px] shrink-0 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#c2363c]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.logo} alt="" />
        </Link>

        <div className="flex min-w-0 flex-wrap items-center justify-end gap-4 overflow-clip md:flex-nowrap md:gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[17px] font-normal leading-[1.55] text-[#1a1714] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#c2363c]"
            >
              {link.label}
            </Link>
          ))}

          <div className="flex items-start gap-3 overflow-clip">
            <Button href={ROUTES.resume} style="secondary">
              Résumé
            </Button>
            <Button href={CAL_CHAT_URL} className="w-[126px]" target="_self">
              Talk to me
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
