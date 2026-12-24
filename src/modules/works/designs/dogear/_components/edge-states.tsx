import { DOGEAR_EDGE } from "../constants";
import {
  DesignSection,
  designCaptionClassName,
  designKickerClassName,
  designTitleClassName,
} from "./section-shell";
import { DogearShot } from "./shot";

export default function DogearEdgeStates() {
  return (
    <DesignSection className="pt-16 lg:pt-[107px]">
      <p className={designKickerClassName}>{DOGEAR_EDGE.kicker}</p>
      <h2 className={`mt-3.5 max-w-[900px] ${designTitleClassName}`}>
        {DOGEAR_EDGE.title}
      </h2>

      <ul className="mt-10 grid list-none grid-cols-2 gap-x-4 gap-y-8 p-0 sm:grid-cols-3 xl:flex xl:flex-nowrap xl:justify-between xl:gap-x-0 xl:gap-y-0">
        {DOGEAR_EDGE.shots.map((shot) => (
          <li key={shot.src} className="min-w-0 xl:w-[196px] xl:shrink-0">
            <DogearShot
              src={shot.src}
              alt={shot.alt}
              width={196}
              height={426}
              radius={18}
              sizes="(max-width: 639px) calc((100vw - 64px) / 2), (max-width: 1279px) calc((100vw - 80px) / 3), 196px"
              className="mx-auto w-full max-w-[196px] xl:mx-0"
            />
            <p className={`mt-2.5 max-w-[196px] ${designCaptionClassName}`}>
              {shot.caption}
            </p>
          </li>
        ))}
      </ul>
    </DesignSection>
  );
}
