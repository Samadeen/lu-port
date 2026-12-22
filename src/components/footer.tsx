import Link from "next/link";
import BackToTop from "@/src/components/back-to-top";
import Button from "@/src/components/button";
import FooterDecorations from "@/src/components/footer-decorations";
import {
  CAL_CHAT_URL,
  CONTACT_EMAIL,
  NAV_LINKS,
  RESUME_PDF_URL,
  SOCIAL_LINKS,
} from "@/src/constants";

const footerLinkClassName =
  "text-[17px] font-normal leading-[23px] text-[#f6f2ec] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#c2363c]";

const Footer = () => {
  return (
    <footer className="bg-[#f6f2ec] pt-10 lg:pt-[60px]">
      <div className="relative overflow-clip bg-[#f6f2ec] lg:min-h-[1070px]">
        <FooterDecorations />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-12 lg:px-[72px] lg:pt-[110px]">
          <div className="flex max-w-[628px] flex-col items-start gap-5 lg:min-h-[455px] lg:pl-2">
            <div className="flex flex-col items-start gap-4">
              <p className="font-[family-name:var(--font-gelasio)] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.96px] text-[#e5484d]">
                Let’s talk
              </p>
              <h2 className="max-w-[620px] font-[family-name:var(--font-schibsted)] text-[40px] font-extrabold leading-[0.95] tracking-[-1.2px] text-[#1a1714] sm:text-[56px] lg:text-[72px] lg:tracking-[-2.16px]">
                Have an idea you keep coming back to?
              </h2>
            </div>

            <p className="max-w-[520px] text-[17px] font-normal leading-[1.5] text-[#5f5a55] lg:text-[20px]">
              A product, a website, an email, or a knotty design problem. Tell me
              what you have in mind.
            </p>

            <div className="flex flex-col items-start gap-6 pt-2">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                target="_blank"
                rel="noreferrer"
                className="text-[20px] font-bold leading-[36px] text-[#1a1714] underline decoration-solid [text-underline-position:from-font] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#c2363c] lg:text-[26px]"
              >
                {CONTACT_EMAIL}
              </a>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  href={CAL_CHAT_URL}
                  target="_self"
                  className="footer-btn px-[22px] py-[13px]"
                >
                  Book a chat
                </Button>
                <Button
                  href={RESUME_PDF_URL}
                  download
                  style="secondary"
                  className="footer-btn px-[22px] py-[13px]"
                >
                  Download résumé
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-12 bg-[#40715E] lg:mt-0 lg:bg-transparent">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col px-6 pb-8 pt-12 lg:px-[72px] lg:pb-0 lg:pt-[209px]">
            <div className="flex gap-12 lg:gap-[122px] lg:pl-2">
              <div className="flex flex-col items-start gap-3">
                <p className="text-[12px] font-bold leading-[16px] tracking-[1.2px] text-[#d1e0d6]">
                  PAGES
                </p>
                <div className="flex flex-col items-start gap-[7px]">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={footerLinkClassName}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start gap-3">
                <p className="text-[12px] font-bold leading-[16px] tracking-[1.2px] text-[#d1e0d6]">
                  ELSEWHERE
                </p>
                <div className="flex flex-col items-start gap-[7px]">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={footerLinkClassName}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-12 lg:pt-[83px]">
              <div className="h-px w-full bg-[#f6f2ec]" />
              <div className="mt-[7px] flex h-16 items-center justify-between gap-4 pl-0 text-[#f6f2ec] lg:pl-3">
                <p className="font-[family-name:var(--font-figtree)] text-[15px] font-normal leading-[1.55]">
                  © 2026 Ugonwa Ohagwasi
                </p>
                <BackToTop />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
