import { Tile } from './JourneyScene.jsx';
import Tilt from './Tilt.jsx';

/** Pointed arch, centered on x = 200 and standing on the bottom edge. */
const arch = (half, top) => {
  const spring = top + half * 1.05;
  return `M${200 - half} 460V${spring}C${200 - half} ${spring - half * 0.5} ${200 - half * 0.42} ${top + half * 0.24} 200 ${top}C${200 + half * 0.42} ${top + half * 0.24} ${200 + half} ${spring - half * 0.5} ${200 + half} ${spring}V460Z`;
};

const stars = Array.from({ length: 26 }, (_, i) => ({
  x: 96 + ((i * 83) % 208),
  y: 96 + ((i * 47) % 190),
  r: 0.9 + ((i * 7) % 5) * 0.35,
}));

const books = [
  { x: 112, y: 424, w: 176, h: 26, color: '#c96f73' },
  { x: 126, y: 400, w: 156, h: 24, color: '#4168f2' },
  { x: 118, y: 379, w: 148, h: 21, color: '#f1ead8' },
];

/** One sheet of the scene. `depth` pushes it back or pulls it forward. */
function Layer({ depth, children }) {
  return (
    <svg
      viewBox="0 0 400 460"
      className="absolute inset-0 size-full overflow-visible"
      style={{ transform: `translateZ(${depth}px)` }}
    >
      {children}
    </svg>
  );
}

function Cap() {
  return (
    <g className="cap">
      <path d="M150 262v34c14 20 86 20 100 0v-34z" fill="#1d2f94" />
      <path d="M150 262v34c14 20 50 21 50 15v-49z" fill="#2a41b8" />
      <path d="M96 246l104 40 104-40v9l-104 40-104-40z" fill="#16236f" />
      <path d="M96 246l104-40 104 40-104 40z" fill="#5475ff" />
      <path d="M112 246l88-34 88 34-88 34z" fill="none" stroke="#ffce6b" strokeWidth="1.5" opacity="0.75" />
      <path d="M200 246l74 9" stroke="#ffce6b" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="200" cy="245" rx="7" ry="4" fill="#ffce6b" />
      <g className="tassel">
        <path d="M274 255v36" stroke="#ffce6b" strokeWidth="3" />
        <path d="M268 289h12l4 30h-20z" fill="#ffce6b" />
        <path d="M268 295h12" stroke="#a8741a" strokeWidth="2.5" />
      </g>
    </g>
  );
}

/**
 * A portal like those of the Registan, whose great buildings were places of
 * study, with a graduation cap floating over a pile of books. The sheets sit
 * at different depths, so the scene opens up as it tilts. Decorative.
 */
export default function StudyPortal({ className = '' }) {
  return (
    <Tilt max={11} className={`portal ${className}`}>
      <div aria-hidden="true" className="portal-scene relative mx-auto aspect-[400/460] w-full max-w-[25rem]">
        <Layer depth={-70}>
          <defs>
            <linearGradient id="portal-night" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.1" stopColor="var(--sky-1)" />
              <stop offset="0.55" stopColor="var(--sky-2)" />
              <stop offset="0.8" stopColor="var(--sky-3)" />
              <stop offset="1" stopColor="var(--sky-4)" />
            </linearGradient>
            <radialGradient id="portal-glow">
              <stop offset="0" stopColor="#ffdc9a" stopOpacity="0.85" />
              <stop offset="0.45" stopColor="#ffbe68" stopOpacity="0.28" />
              <stop offset="1" stopColor="#ffb057" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="70" y="50" width="260" height="410" fill="url(#portal-night)" />
          {stars.map(({ x, y, r }, i) => (
            <circle
              key={i}
              className="lamp"
              style={{ '--delay': `${(i * 1.3) % 6}s` }}
              cx={x}
              cy={y}
              r={r}
              fill="#e6ebff"
            />
          ))}
          <circle cx="200" cy="330" r="190" fill="url(#portal-glow)" />
        </Layer>
        <Layer depth={-35}>
          <path d={`M60 40H340V460H60Z${arch(98, 96)}`} fillRule="evenodd" fill="var(--recess)" />
          <path d={arch(98, 96)} fill="none" stroke="#5b76ea" strokeWidth="2" />
        </Layer>
        <Layer depth={0}>
          <defs>
            <pattern id="portal-tiles" width="34" height="34" patternUnits="userSpaceOnUse">
              <rect width="34" height="34" fill="#2445c4" />
              <path
                transform="scale(1.5455) translate(-1 -1)"
                d="M12 1l3.22 3.22h4.56v4.56L23 12l-3.22 3.22v4.56h-4.56L12 23l-3.22-3.22H4.22v-4.56L1 12l3.22-3.22V4.22h4.56z"
                fill="#3b60ee"
                stroke="#ffce6b"
                strokeWidth="0.7"
              />
              <circle cx="17" cy="17" r="3" fill="#ffce6b" />
            </pattern>
          </defs>
          <path
            d={`M14 12a8 8 0 0 1 8-8H378a8 8 0 0 1 8 8V460H14Z${arch(118, 74)}`}
            fillRule="evenodd"
            fill="var(--near)"
          />
          <path
            d={`M30 20H370V460H30Z${arch(130, 60)}`}
            fillRule="evenodd"
            fill="url(#portal-tiles)"
            stroke="#ffce6b"
            strokeWidth="2"
          />
          <path d={arch(118, 74)} fill="none" stroke="#ffce6b" strokeWidth="3" />
        </Layer>
        <Layer depth={25}>
          {books.map(({ x, y, w, h, color }) => (
            <g key={y}>
              <rect x={x} y={y} width={w} height={h} rx="3" fill={color} />
              <rect x={x + w - 16} y={y + 4} width="16" height={h - 8} fill="#fff8e6" />
              <rect x={x} y={y + h - 4} width={w} height="4" rx="2" fill="#0a1030" opacity="0.28" />
              <rect x={x + 14} y={y} width="5" height={h} fill="#ffce6b" />
              <rect x={x + 24} y={y} width="2" height={h} fill="#ffce6b" />
            </g>
          ))}
        </Layer>
        <Layer depth={70}>
          <Cap />
        </Layer>
        <Layer depth={95}>
          {[
            [-6, 128, 'python', '#3f7cc4'],
            [338, 176, 'pandas', '#6d59e8'],
            [2, 326, 'javascript', '#d8b40c'],
          ].map(([x, y, icon, color], i) => (
            <g key={icon} className="study-tile" style={{ '--delay': `${i * -1.7}s` }}>
              <Tile x={x} y={y} size={56} icon={icon} color={color} />
            </g>
          ))}
        </Layer>
      </div>
    </Tilt>
  );
}
