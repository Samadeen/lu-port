import { HALDEN_BOOKING } from "../constants";
import { DesignShot } from "./shot";
import {
  DesignSection,
  designBodyClassName,
  designKickerClassName,
  designTitleClassName,
} from "./section-shell";

export default function HaldenBooking() {
  return (
    <DesignSection className="pt-16 lg:pt-[120px]">
      <p className={designKickerClassName}>{HALDEN_BOOKING.kicker}</p>
      <div className="mt-3.5 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,360px)_minmax(0,420px)_minmax(0,420px)] lg:gap-10">
        <div>
          <h2 className={designTitleClassName}>{HALDEN_BOOKING.title}</h2>
          <div className="mt-5 flex flex-col gap-5">
            {HALDEN_BOOKING.paragraphs.map((paragraph) => (
              <p key={paragraph} className={designBodyClassName}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <DesignShot
          src={HALDEN_BOOKING.error.src}
          alt={HALDEN_BOOKING.error.alt}
          width={HALDEN_BOOKING.error.width}
          height={HALDEN_BOOKING.error.height}
          caption={HALDEN_BOOKING.error.caption}
          sizes="(max-width: 1023px) min(420px, calc(100vw - 48px)), 420px"
          className="mx-auto w-full max-w-[420px] lg:mx-0 lg:max-w-none"
        />

        <DesignShot
          src={HALDEN_BOOKING.sent.src}
          alt={HALDEN_BOOKING.sent.alt}
          width={HALDEN_BOOKING.sent.width}
          height={HALDEN_BOOKING.sent.height}
          caption={HALDEN_BOOKING.sent.caption}
          sizes="(max-width: 1023px) min(420px, calc(100vw - 48px)), 420px"
          className="mx-auto w-full max-w-[420px] lg:mx-0 lg:max-w-none"
        />
      </div>
    </DesignSection>
  );
}
