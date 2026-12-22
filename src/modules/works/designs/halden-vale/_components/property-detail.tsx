import { HALDEN_ASSETS, HALDEN_PROPERTY } from "../constants";
import { DesignShot } from "./shot";
import {
  DesignSection,
  designBodyClassName,
  designKickerClassName,
  designTitleClassName,
} from "./section-shell";

export default function HaldenPropertyDetail() {
  return (
    <DesignSection className="pt-16 lg:pt-[68px]">
      <p className={designKickerClassName}>{HALDEN_PROPERTY.kicker}</p>
      <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,720fr)_minmax(0,560fr)] lg:gap-0">
        <DesignShot
          src={HALDEN_ASSETS.propertyDetail}
          alt={HALDEN_PROPERTY.alt}
          width={HALDEN_PROPERTY.width}
          height={HALDEN_PROPERTY.height}
          sizes="(max-width: 1023px) calc(100vw - 48px), 720px"
        />
        <div className="lg:pl-[52px]">
          <h2 className={designTitleClassName}>{HALDEN_PROPERTY.title}</h2>
          <div className="mt-5 flex flex-col gap-5">
            {HALDEN_PROPERTY.paragraphs.map((paragraph) => (
              <p key={paragraph} className={designBodyClassName}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </DesignSection>
  );
}
