import { HALDEN_FLOOR_PLANS } from "../constants";
import { DesignShot } from "./shot";
import {
  DesignSection,
  designBodyClassName,
  designKickerClassName,
  designTitleClassName,
} from "./section-shell";

export default function HaldenFloorPlans() {
  return (
    <DesignSection className="pt-16 lg:pt-[130px]">
      <p className={designKickerClassName}>{HALDEN_FLOOR_PLANS.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${designTitleClassName}`}>
        {HALDEN_FLOOR_PLANS.title}
      </h2>
      <p className={`mt-5 max-w-[760px] ${designBodyClassName}`}>
        {HALDEN_FLOOR_PLANS.body}
      </p>

      <DesignShot
        src={HALDEN_FLOOR_PLANS.featured.src}
        alt={HALDEN_FLOOR_PLANS.featured.alt}
        width={HALDEN_FLOOR_PLANS.featured.width}
        height={HALDEN_FLOOR_PLANS.featured.height}
        sizes="(max-width: 1023px) calc(100vw - 48px), 1280px"
        className="mt-12"
      />

      <div className="mt-8 grid grid-cols-1 items-start gap-4 md:grid-cols-3">
        {HALDEN_FLOOR_PLANS.shots.map((shot) => (
          <DesignShot
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(max-width: 767px) calc(100vw - 48px), 416px"
          />
        ))}
      </div>
    </DesignSection>
  );
}
