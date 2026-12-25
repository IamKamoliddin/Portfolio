import { useRef } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';

// The drawing is 1600 x 430. The city stands on GROUND; the pool lies below it.
const GROUND = 340;
const STAR =
  'M12 1l3.22 3.22h4.56v4.56L23 12l-3.22 3.22v4.56h-4.56L12 23l-3.22-3.22H4.22v-4.56L1 12l3.22-3.22V4.22h4.56z';

const arch = (x, w, h, ground = GROUND) =>
  `M${x - w / 2} ${ground}V${ground - h * 0.55}C${x - w / 2} ${ground - h * 0.82} ${x - w * 0.16} ${ground - h * 0.9} ${x} ${ground - h}C${x + w * 0.16} ${ground - h * 0.9} ${x + w / 2} ${ground - h * 0.82} ${x + w / 2} ${ground - h * 0.55}V${ground}Z`;

/** Gold rod, ball and crescent on top of a dome or minaret. */
function Finial({ x, y, size = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} fill="var(--gold)">
      <path d="M-1.2 4V-20H1.2V4Z" />
      <circle cy="-7" r="3.6" />
      <path d="M2.5-31a6 6 0 1 0 3 8.5 5.2 5.2 0 1 1-3-8.5z" />
    </g>
  );
}

/** Far away: outline only. */
function DistantDome({ x, w, h }) {
  const top = GROUND - h;
  const base = top + w * 0.62;
  return (
    <path
      d={`M${x - w * 0.42} ${GROUND}V${base}C${x - w * 0.62} ${base - w * 0.34} ${x - w * 0.2} ${top + w * 0.1} ${x} ${top}C${x + w * 0.2} ${top + w * 0.1} ${x + w * 0.62} ${base - w * 0.34} ${x + w * 0.42} ${base}V${GROUND}ZM${x - 1.5} ${top + 4}V${top - 20}H${x + 1.5}V${top + 4}Z`}
    />
  );
}

/** Glazed, ribbed dome on a drum of small lit windows. */
function Dome({ x, w, h, drum = 34 }) {
  const top = GROUND - h;
  const base = top + w * 0.62;
  // The outline of the dome, squeezed toward the middle by `k` for each rib.
  const curve = (k) =>
    `M${x + k * w * 0.44} ${base}C${x + k * w * 0.62} ${base - w * 0.34} ${x + k * w * 0.2} ${top + w * 0.1} ${x} ${top}`;
  const windows = Math.max(3, Math.round(w / 20));
  const step = (w * 0.8) / windows;
  return (
    <g>
      <rect x={x - w * 0.42} y={base} width={w * 0.84} height={GROUND - base} fill="var(--wall)" />
      {Array.from({ length: windows }, (_, i) => (
        <path
          key={i}
          d={arch(x - w * 0.4 + step * (i + 0.5), step * 0.46, drum * 0.62, base + drum * 0.86)}
          fill="var(--window)"
        />
      ))}
      <path
        d={`${curve(-1)}C${x + w * 0.2} ${top + w * 0.1} ${x + w * 0.62} ${base - w * 0.34} ${x + w * 0.44} ${base}Z`}
        fill="url(#glaze)"
      />
      <g fill="none" stroke="var(--rib)" strokeWidth="1.6">
        {[-0.75, -0.46, -0.16, 0.16, 0.46, 0.75].map((k) => (
          <path key={k} d={curve(k)} />
        ))}
      </g>
      <path
        d={`M${x - w * 0.47} ${base - 3}h${w * 0.94}v6h${-w * 0.94}zM${x - w * 0.43} ${base + drum}h${w * 0.86}v3h${-w * 0.86}z`}
        fill="var(--gold)"
      />
      <Finial x={x} y={top + 2} size={w / 130} />
    </g>
  );
}

/** Tower with bands of tile and a lamp under its cap. */
function Minaret({ x, h, w = 24, distant = false }) {
  const top = GROUND - h;
  const body = `M${x - w * 0.62} ${GROUND}L${x - w * 0.38} ${top + 26}H${x - w * 0.72}V${top + 17}H${x - w * 0.36}V${top}Q${x - w * 0.36} ${top - 12} ${x} ${top - 24}Q${x + w * 0.36} ${top - 12} ${x + w * 0.36} ${top}V${top + 17}H${x + w * 0.72}V${top + 26}H${x + w * 0.38}L${x + w * 0.62} ${GROUND}Z`;
  if (distant) return <path d={body} />;
  const half = (y) => w * (0.38 + (0.24 * (y - top - 26)) / (h - 26));
  return (
    <g>
      <path d={body} fill="url(#tower)" />
      {[0.24, 0.46, 0.7].map((t) => {
        const y = top + 26 + (h - 26) * t;
        return (
          <path
            key={t}
            d={`M${x - half(y)} ${y}h${half(y) * 2}v3h${-half(y) * 2}zM${x - half(y)} ${y + 13}h${half(y) * 2}v3h${-half(y) * 2}zM${x} ${y + 3.5}l4 4.5-4 4.5-4-4.5z`}
            fill="var(--gold)"
          />
        );
      })}
      <path d={`M${x - w * 0.74} ${top + 15}h${w * 1.48}v3.5h${-w * 1.48}z`} fill="var(--gold)" />
      <path d={arch(x, w * 0.36, 14, top + 14)} fill="var(--window)" />
      <Finial x={x} y={top - 22} size={0.62} />
    </g>
  );
}

/** A tiled portal with a gold frame and lamplight deep inside its arch. */
function Portal({ x, w, h }) {
  const left = x - w / 2;
  const top = GROUND - h;
  const edge = w * 0.045;
  return (
    <g>
      <rect x={left} y={top} width={w} height={h} fill="var(--wall)" />
      <rect x={left} y={top} width={w} height={h} fill="url(#tiles)" />
      <path d={`M${left - 4} ${top - 5}h${w + 8}v7h${-w - 8}z`} fill="var(--gold)" />
      <path
        d={`M${left + edge} ${GROUND}V${top + edge + 3}H${left + w - edge}V${GROUND}`}
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1.6"
      />
      <path d={arch(x, w * 0.68, h * 0.86)} fill="var(--wall)" stroke="var(--gold)" strokeWidth="3" />
      <path d={arch(x, w * 0.6, h * 0.79)} fill="url(#lamplight)" />
      {/* The vault: ribs that meet at the tip. */}
      <g fill="none" stroke="var(--vault)" strokeWidth="1.4">
        {[0.44, 0.28, 0.12].map((k) => (
          <path key={k} d={arch(x, w * k, h * 0.79)} />
        ))}
      </g>
      <path d={arch(x, w * 0.25, h * 0.4)} fill="var(--door)" stroke="var(--gold)" strokeWidth="2" />
      <path d={`M${x} ${GROUND}V${GROUND - h * 0.38}`} fill="none" stroke="var(--gold)" strokeWidth="1.2" />
      {[-1, 1].map((sideOf) => (
        <path
          key={sideOf}
          d={STAR}
          transform={`translate(${x + sideOf * w * 0.34 - 9} ${top + h * 0.12}) scale(.75)`}
          fill="var(--gold)"
        />
      ))}
    </g>
  );
}

/** A low wing of small arches, some of them lit. */
function Arcade({ from, count, step = 34, h = 58 }) {
  const left = from - step / 2;
  return (
    <g>
      <rect x={left} y={GROUND - h - 14} width={count * step} height={h + 14} fill="var(--wall)" />
      <rect x={left} y={GROUND - h - 14} width={count * step} height="13" fill="url(#tiles)" />
      <path
        d={`M${left} ${GROUND - h - 16}h${count * step}v3h${-count * step}zM${left} ${GROUND - h - 1}h${count * step}v1.5h${-count * step}z`}
        fill="var(--gold)"
      />
      {Array.from({ length: count }, (_, i) => (
        <path
          key={i}
          d={arch(from + i * step, step * 0.56, h * 0.82)}
          fill="var(--window)"
          opacity={[1, 0.55, 0.85, 0.4][(i * 3) % 4]}
        />
      ))}
    </g>
  );
}

function Cypress({ x, h }) {
  return (
    <path
      d={`M${x - 2} ${GROUND}v-8C${x - h * 0.17} ${GROUND - 14} ${x - h * 0.12} ${GROUND - h * 0.62} ${x} ${GROUND - h}C${x + h * 0.12} ${GROUND - h * 0.62} ${x + h * 0.17} ${GROUND - 14} ${x + 2} ${GROUND - 8}v8z`}
    />
  );
}

/** One sheet of the scene. Each is its own layer, so moving it costs nothing. */
function Sheet({ y, children }) {
  return (
    <m.div className="absolute inset-0" style={{ y }}>
      <svg
        viewBox="0 0 1600 430"
        preserveAspectRatio="xMidYMax slice"
        className="block size-full overflow-visible"
      >
        {children}
      </svg>
    </m.div>
  );
}

/** The city square at sunset, mirrored in a pool. The layers part on scroll. */
export default function Skyline({ className = '' }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const far = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [90, 0]);
  const middle = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [50, 0]);
  const sun = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [-110, 0]);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <Sheet y={sun}>
        <defs>
          <radialGradient id="sunglow">
            <stop offset="0" stopColor="#ffcf7d" stopOpacity="0.8" />
            <stop offset="0.35" stopColor="#ffc36b" stopOpacity="0.5" />
            <stop offset="0.65" stopColor="#ffb860" stopOpacity="0.16" />
            <stop offset="1" stopColor="#ffb057" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff0b8" />
            <stop offset="0.45" stopColor="#ffcb66" />
            <stop offset="1" stopColor="#ff8f4a" />
          </linearGradient>
        </defs>
        <circle cx="800" cy="142" r="400" fill="url(#sunglow)" />
        <g fill="none" stroke="#ffd992">
          <circle cx="800" cy="142" r="178" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle
            cx="800"
            cy="170"
            r="214"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="2 12"
            strokeLinecap="round"
          />
          <circle cx="800" cy="142" r="256" strokeOpacity="0.22" strokeWidth="1.5" />
        </g>
        <circle cx="800" cy="142" r="146" fill="url(#sun)" />
        <g fill="var(--cloud)">
          <path d="M566 118c30-12 52 2 78-4s46-16 72-6 40 6 66 8c-30 14-60 6-92 10s-86 8-124-8z" />
          <path d="M842 82c26-10 44 0 66-4s40-12 64-4 36 4 58 8c-28 10-54 4-82 8s-74 6-106-8z" />
          <path d="M300 176c34-12 58 0 88-4s54-14 84-4 46 4 74 8c-34 14-68 6-104 10s-100 6-142-10z" />
          <path d="M1070 190c32-12 56 0 84-4s50-14 80-4 44 4 70 8c-32 14-64 6-98 10s-96 6-136-10z" />
        </g>
      </Sheet>

      <Sheet y={far}>
        <g fill="var(--far)">
          <DistantDome x={120} w={130} h={170} />
          <Minaret distant x={236} h={230} />
          <DistantDome x={400} w={96} h={190} />
          <DistantDome x={612} w={150} h={206} />
          <DistantDome x={988} w={150} h={206} />
          <DistantDome x={1200} w={96} h={190} />
          <Minaret distant x={1364} h={230} />
          <DistantDome x={1480} w={140} h={176} />
          <rect x="-400" y={GROUND - 60} width="2400" height="160" />
        </g>
      </Sheet>

      <Sheet y={middle}>
        <defs>
          <linearGradient id="glaze">
            <stop offset="0" stopColor="var(--ball)" />
            <stop offset="0.32" stopColor="var(--ball-lit)" />
            <stop offset="0.62" stopColor="var(--ball)" />
            <stop offset="1" stopColor="var(--ball-edge)" />
          </linearGradient>
          <linearGradient id="tower">
            <stop offset="0" stopColor="var(--wall)" />
            <stop offset="0.35" stopColor="var(--wall-lit)" />
            <stop offset="1" stopColor="var(--wall)" />
          </linearGradient>
          <linearGradient id="lamplight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--lamp-top)" />
            <stop offset="1" stopColor="#ffce6b" />
          </linearGradient>
          <pattern id="tiles" width="13" height="13" patternUnits="userSpaceOnUse">
            <path d={STAR} transform="scale(.54)" fill="none" stroke="var(--tile)" strokeWidth="1.7" />
          </pattern>
        </defs>
        <Dome x={268} w={146} h={206} />
        <Dome x={1332} w={146} h={206} />
        <Portal x={446} w={166} h={164} />
        <Portal x={1154} w={166} h={164} />
        <Minaret x={345} h={222} />
        <Minaret x={547} h={222} />
        <Minaret x={1053} h={222} />
        <Minaret x={1255} h={222} />
        <rect x="-400" y={GROUND - 20} width="2400" height="110" fill="var(--wall)" />
      </Sheet>

      <Sheet>
        <defs>
          <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--water-top)" />
            <stop offset="1" stopColor="var(--water)" />
          </linearGradient>
          <radialGradient id="glint">
            <stop offset="0" stopColor="#ffd98f" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ffb860" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g id="square">
          <g fill="var(--tree)">
            <Cypress x={196} h={92} />
            <Cypress x={222} h={116} />
            <Cypress x={1378} h={116} />
            <Cypress x={1404} h={92} />
          </g>
          <Arcade from={-86} count={8} />
          <Arcade from={1448} count={8} />
          <Dome x={684} w={104} h={158} drum={26} />
          <Dome x={916} w={104} h={158} drum={26} />
          <Portal x={800} w={196} h={208} />
          <Minaret x={606} h={204} />
          <Minaret x={994} h={204} />
        </g>
        <rect x="-400" y="346" width="2400" height="90" fill="url(#water)" />
        <use href="#square" transform="matrix(1 0 0 -.44 0 495)" opacity="0.42" />
        <ellipse cx="800" cy="352" rx="330" ry="62" fill="url(#glint)" />
        <path d="M-400 338H2000V347H-400Z" fill="var(--stone)" />
        <path d="M-400 345.5H2000V348H-400Z" fill="var(--gold)" />
      </Sheet>

      <Sheet>
        <g fill="#ffe2a6">
          {[
            [800, 356, 190],
            [776, 366, 120],
            [838, 375, 150],
            [790, 386, 96],
            [812, 398, 128],
            [796, 412, 70],
            [446, 362, 84],
            [1154, 362, 84],
            [462, 378, 50],
            [1138, 378, 50],
          ].map(([x, y, w], i) => (
            <rect
              key={i}
              className="ripple"
              style={{ '--delay': `${-(i * 1.1) % 5}s` }}
              x={x - w / 2}
              y={y}
              width={w}
              height="2.4"
              rx="1.2"
            />
          ))}
        </g>
      </Sheet>
    </div>
  );
}
