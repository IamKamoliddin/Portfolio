import TileField from './TileField.jsx';
import { personalInfo } from '../data/personalInfo.js';

// Arch outline in a 0-1 box, shared by the clip path and the drawn border.
const ARCH = 'M0 1V0.4C0 0.2 0.2 0.12 0.5 0C0.8 0.12 1 0.2 1 0.4V1Z';

/** Portrait set in a tiled portal. Shows a monogram until a photo is added. */
export default function Portrait() {
  const { portrait, initials } = personalInfo;

  return (
    <div className="relative h-[21rem] max-h-[80dvh] overflow-hidden rounded-card border border-line bg-surface sm:h-[26rem] lg:h-[33rem]">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id="arch-clip" clipPathUnits="objectBoundingBox">
          <path d={ARCH} />
        </clipPath>
      </svg>

      <TileField className="absolute inset-0" />

      <div className="absolute inset-x-0 bottom-0 mx-auto h-[84%] w-[min(68%,20rem)]">
        <div className="arch absolute -inset-x-3 -top-4 bottom-0 bg-surface" />
        <div className="arch absolute inset-0 bg-accent" />
        <div className="arch absolute inset-x-[3px] bottom-0 top-[5px] grid place-items-center overflow-hidden bg-surface-2">
          {portrait.src ? (
            <img
              src={portrait.src}
              alt={portrait.alt}
              width="640"
              height="880"
              fetchPriority="high"
              className="size-full object-cover"
            />
          ) : (
            <span aria-hidden="true" className="display pt-[18%] text-[clamp(4.5rem,9vw,7rem)] text-ink">
              {initials}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
