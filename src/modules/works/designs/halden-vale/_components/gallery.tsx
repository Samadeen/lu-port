import { HALDEN_ASSETS, HALDEN_GALLERY } from "../constants";
import { DesignShot } from "./shot";
import {
  DesignSection,
  designBodyClassName,
  designCaptionClassName,
  designKickerClassName,
  designTitleClassName,
} from "./section-shell";

export default function HaldenGallery() {
  return (
    <DesignSection className="pt-16 lg:pt-[93px]">
      <p className={designKickerClassName}>{HALDEN_GALLERY.kicker}</p>
      <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,893fr)_minmax(0,387fr)] lg:gap-0">
        <DesignShot
          src={HALDEN_ASSETS.galleryLightbox}
          alt={HALDEN_GALLERY.alt}
          width={HALDEN_GALLERY.width}
          height={HALDEN_GALLERY.height}
          sizes="(max-width: 1023px) calc(100vw - 48px), 893px"
        />
        <div className="lg:pl-[19px]">
          <h2 className={designTitleClassName}>{HALDEN_GALLERY.title}</h2>
          <p className={`mt-5 ${designBodyClassName}`}>{HALDEN_GALLERY.body}</p>
          <p className={`mt-5 ${designCaptionClassName}`}>{HALDEN_GALLERY.note}</p>
        </div>
      </div>
    </DesignSection>
  );
}
