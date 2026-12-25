import { Tower } from './JourneyScene.jsx';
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
  { x: 112, y: 432, w: 176, h: 26, color: '#c96f73' },
  { x: 128, y: 410, w: 148, h: 22, color: '#4168f2' },
];

const spines = ['#c96f73', '#ffce6b', '#5b7dfa', '#f1ead8', '#6d59e8', '#3fae8a'];

/** Shelves along both walls of the room. */
function Shelves() {
  return [104, 250].map((left) => (
    <g key={left}>
      <rect x={left - 4} y="196" width="54" height="270" fill="#5a3413" />
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <rect x={left} y={202 + row * 62} width="46" height="54" fill="#2b1708" />
          {[0, 1, 2, 3, 4].map((n) => {
            const h = 34 + ((n * 7 + row * 5 + left) % 13);
            return (
              <rect
                key={n}
                x={left + 1 + n * 9}
                y={256 + row * 62 - h}
                width="8"
                height={h}
                rx="1.5"
                fill={spines[(n * 2 + row + (left > 200 ? 3 : 0)) % spines.length]}
              />
            );
          })}
          <rect x={left - 4} y={256 + row * 62} width="54" height="6" fill="#8a5524" />
        </g>
      ))}
    </g>
  ));
}

/** What rises out of the book, page after page. Centered on 0, 0. */
const lessons = [
  <>
    <rect x="-42" y="-30" width="84" height="60" rx="8" fill="#101a4d" stroke="#8fa8ff" strokeWidth="2" />
    <path d="M-42-16H42" stroke="#8fa8ff" strokeWidth="2" />
    <path
      d="M-15-5l-12 11 12 11M15-5l12 11-12 11M6-7l-11 27"
      fill="none"
      stroke="#ffce6b"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
  <>
    <rect x="-44" y="-32" width="88" height="64" rx="8" fill="#fff" />
    <path d="M-44-24a8 8 0 0 1 8-8H36a8 8 0 0 1 8 8V-18H-44Z" fill="#e2574f" />
    <circle cx="-35" cy="-25" r="2.6" fill="#fff" />
    <circle cx="-26" cy="-25" r="2.6" fill="#fff" />
    <rect x="-36" y="-10" width="34" height="34" rx="4" fill="#5b7dfa" />
    <path d="M6-6H34M6 5H34M6 16H24" stroke="#8a96c4" strokeWidth="5" strokeLinecap="round" />
  </>,
  <>
    {[16, 0, -16].map((y) => (
      <g key={y}>
        <path d={`M-32 ${y - 8}V${y + 6}A32 11 0 0 0 32 ${y + 6}V${y - 8}Z`} fill="#e58e1a" />
        <ellipse cy={y - 8} rx="32" ry="11" fill="#ffc46d" stroke="#b56c0e" />
      </g>
    ))}
  </>,
  <>
    <path d="M-42 32H42" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    {[22, 36, 30, 58].map((h, i) => (
      <rect
        key={i}
        x={-38 + i * 20}
        y={29 - h}
        width="15"
        height={h}
        rx="3"
        fill={i === 3 ? '#ffce6b' : '#8fa8ff'}
      />
    ))}
  </>,
];

function Book() {
  return (
    <>
      <path d="M200 398L142 236H258Z" fill="url(#book-light)" />
      {lessons.map((lesson, i) => (
        <g key={i} transform="translate(200 296)">
          <g className={`lesson ${i ? '' : 'lesson-first'}`} style={{ '--delay': `${i * 3.5}s` }}>
            {lesson}
          </g>
        </g>
      ))}
      <path
        d="M100 376Q152 358 200 384Q248 358 300 376V410Q248 394 200 414Q152 394 100 410Z"
        fill="#8e3b4a"
      />
      <path d="M108 366Q156 350 200 376V406Q156 382 108 398Z" fill="#fffaf0" />
      <path d="M292 366Q244 350 200 376V406Q244 382 292 398Z" fill="#f3e7cd" />
      <path
        d="M122 374Q152 366 184 380M122 384Q152 376 184 390M278 374Q248 366 216 380M278 384Q248 376 216 390"
        fill="none"
        stroke="#c9b27e"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g className="page-turn">
        <path d="M292 366Q244 350 200 376V406Q244 382 292 398Z" fill="#f3e7cd" />
        <path
          d="M278 374Q248 366 216 380M278 384Q248 376 216 390"
          fill="none"
          stroke="#c9b27e"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
    </>
  );
}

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
 * study: a room of books, one of them open and showing something new on every
 * page, and a graduation cap still floating overhead. The sheets sit
 * at different depths, so the scene opens up as it tilts. Decorative.
 */
export default function StudyPortal({ className = '' }) {
  return (
    <Tilt max={11} className={`portal ${className}`}>
      <div aria-hidden="true" className="portal-scene relative mx-auto aspect-[400/460] w-full max-w-[27rem]">
        <Layer depth={-90}>
          <g transform="translate(0 40) scale(1 1.18)">
            <Tower x={-12} />
            <Tower x={412} />
          </g>
        </Layer>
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
          <Shelves />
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
          <defs>
            <linearGradient id="book-light" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#ffe6a6" stopOpacity="0.85" />
              <stop offset="1" stopColor="#ffe6a6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <Book />
        </Layer>
        <Layer depth={70}>
          <g transform="translate(42 -52) scale(0.79)">
            <Cap />
          </g>
        </Layer>
      </div>
    </Tilt>
  );
}
