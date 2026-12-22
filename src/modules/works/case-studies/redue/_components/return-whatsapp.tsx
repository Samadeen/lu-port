import Image from "next/image";
import { REDUE_ASSETS, REDUE_RETURN_WHATSAPP } from "../constants";
import {
  caseBodyClassName,
  caseKickerClassName,
  caseTitleClassName,
  CaseSection,
  readingColumnClassName,
} from "./section-shell";

export default function RedueReturnWhatsapp() {
  return (
    <CaseSection wide className="gap-8 pb-16 pt-8 lg:gap-8 lg:pb-20 lg:pt-10">
      <div className={readingColumnClassName}>
        <p className={caseKickerClassName}>{REDUE_RETURN_WHATSAPP.kicker}</p>
        <h2 className={caseTitleClassName}>{REDUE_RETURN_WHATSAPP.title}</h2>
        {REDUE_RETURN_WHATSAPP.paragraphs.map((paragraph) => (
          <p key={paragraph} className={caseBodyClassName}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="flex w-full max-w-[1200px] flex-col gap-4">
        <div className="relative aspect-[1200/900] w-full overflow-hidden rounded-[20px]">
          <Image
            src={REDUE_ASSETS.returnWhatsappMockup}
            alt="Re:Due WhatsApp send confirmation beside bounced email recovery"
            fill
            sizes="(max-width: 1280px) calc(100vw - 48px), 1200px"
            className="object-cover"
          />
        </div>
        <figcaption className="text-[13px] font-medium leading-[1.4] text-[#5f5a55]">
          {REDUE_RETURN_WHATSAPP.caption}
        </figcaption>
      </figure>
    </CaseSection>
  );
}
