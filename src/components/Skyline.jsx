import { useRef } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';

const GROUND = 340;

function Dome({ x, w, h, drum = 40 }) {
  const top = GROUND - h;
  const base = top + w * 0.62;
  return (
    <path
      d={`M${x - w * 0.42} ${GROUND}V${base + drum}H${x - w * 0.44}V${base}C${x - w * 0.62} ${base - w * 0.34} ${x - w * 0.2} ${top + w * 0.1} ${x} ${top}C${x + w * 0.2} ${top + w * 0.1} ${x + w * 0.62} ${base - w * 0.34} ${x + w * 0.44} ${base}V${base + drum}H${x + w * 0.42}V${GROUND}ZM${x - 1.5} ${top + 4}V${top - 20}H${x + 1.5}V${top + 4}Z`}
    />
  );
}

function Minaret({ x, h, w = 22 }) {
  const top = GROUND - h;
  return (
    <path
      d={`M${x - w * 0.62} ${GROUND}L${x - w * 0.38} ${top + 26}H${x - w * 0.72}V${top + 17}H${x - w * 0.36}V${top}Q${x - w * 0.36} ${top - 12} ${x} ${top - 24}Q${x + w * 0.36} ${top - 12} ${x + w * 0.36} ${top}V${top + 17}H${x + w * 0.72}V${top + 26}H${x + w * 0.38}L${x + w * 0.62} ${GROUND}Z`}
    />
  );
}

const arch = (x, w, h, ground = GROUND) =>
  `M${x - w / 2} ${ground}V${ground - h * 0.55}C${x - w / 2} ${ground - h * 0.82} ${x - w * 0.16} ${ground - h * 0.9} ${x} ${ground - h}C${x + w * 0.16} ${ground - h * 0.9} ${x + w / 2} ${ground - h * 0.82} ${x + w / 2} ${ground - h * 0.55}V${ground}Z`;

/** A portal with lamplight inside its arch. */
function Iwan({ x, w, h }) {
  return (
    <>
      <rect x={x - w / 2} y={GROUND - h} width={w} height={h} />
      <path d={arch(x, w * 0.62, h * 0.84)} fill="url(#lamplight)" />
      <path d={arch(x, w * 0.62, h * 0.84)} fill="none" stroke="var(--gold)" strokeWidth="2.5" />
    </>
  );
}

/** A low arcade of small lit arches. */
function Arcade({ from, count, step = 34, h = 58 }) {
  return (
    <>
      <rect x={from - step / 2} y={GROUND - h - 14} width={count * step} height={h + 14} />
      {Array.from({ length: count }, (_, i) => (
        <path
          key={i}
          className="lamp"
          style={{ '--delay': `${(i * 1.7) % 6}s` }}
          d={arch(from + i * step, step * 0.52, h * 0.78)}
          fill="var(--gold)"
        />
      ))}
    </>
  );
}

/** Domes, minarets and portals at sunset. The layers part slightly on scroll. */
export default function Skyline({ className = '' }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const far = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [90, 0]);
  const middle = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [50, 0]);
  const sun = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [-120, 0]);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <svg
        viewBox="0 0 1600 340"
        preserveAspectRatio="xMidYMax slice"
        className="block size-full overflow-visible"
      >
        <defs>
          <linearGradient id="lamplight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--lamp-top)" />
            <stop offset="1" stopColor="#ffce6b" />
          </linearGradient>
          <radialGradient id="sunglow">
            <stop offset="0" stopColor="#ffcf7d" stopOpacity="0.75" />
            <stop offset="0.35" stopColor="#ffc36b" stopOpacity="0.5" />
            <stop offset="0.65" stopColor="#ffb860" stopOpacity="0.16" />
            <stop offset="1" stopColor="#ffb057" stopOpacity="0" />
          </radialGradient>
        </defs>
        <m.g style={{ y: sun }}>
          <circle cx="800" cy="200" r="380" fill="url(#sunglow)" />
          <circle cx="800" cy="200" r="130" fill="#ffc365" />
        </m.g>
        <m.g style={{ y: far }} fill="var(--far)">
          <Dome x={120} w={130} h={170} />
          <Minaret x={250} h={230} />
          <Dome x={400} w={96} h={130} />
          <Dome x={590} w={150} h={196} />
          <Minaret x={990} h={236} />
          <Dome x={1100} w={120} h={160} />
          <Dome x={1330} w={150} h={204} />
          <Minaret x={1470} h={190} />
          <rect x="-40" y={GROUND - 60} width="1680" height="160" />
        </m.g>
        <m.g style={{ y: middle }} fill="var(--middle)">
          <Dome x={290} w={150} h={190} />
          <Iwan x={470} w={150} h={150} />
          <Minaret x={372} h={214} w={24} />
          <Minaret x={568} h={214} w={24} />
          <Iwan x={1130} w={150} h={150} />
          <Minaret x={1032} h={214} w={24} />
          <Minaret x={1228} h={214} w={24} />
          <Dome x={1310} w={150} h={190} />
          <rect x="-40" y={GROUND - 34} width="1680" height="120" />
        </m.g>
        <g fill="var(--near)">
          <Arcade from={30} count={9} />
          <Dome x={690} w={92} h={132} drum={30} />
          <Dome x={910} w={92} h={132} drum={30} />
          <Iwan x={800} w={176} h={188} />
          <Minaret x={690 - 74} h={196} w={24} />
          <Minaret x={910 + 74} h={196} w={24} />
          <Arcade from={1298} count={9} />
          <rect x="-40" y={GROUND - 10} width="1680" height="20" />
        </g>
      </svg>
    </div>
  );
}
