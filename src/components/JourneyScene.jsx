import Tilt from './Tilt.jsx';
import { brandPaths } from '../lib/brandPaths.js';

const FLOOR = 380;
const STAR =
  'M12 1l3.22 3.22h4.56v4.56L23 12l-3.22 3.22v4.56h-4.56L12 23l-3.22-3.22H4.22v-4.56L1 12l3.22-3.22V4.22h4.56z';

/** Control points of one side of a pointed arch, from its spring to its tip. */
const side = (half, top) => {
  const spring = top + half * 1.05;
  return [
    [half, spring],
    [half, spring - half * 0.5],
    [half * 0.42, top + half * 0.24],
    [0, top],
  ];
};
const arch = (half, top) => {
  const [a, b, c, d] = side(half, top);
  const left = ([x, y]) => `${200 - x} ${y}`;
  const right = ([x, y]) => `${200 + x} ${y}`;
  return `M${200 - half} ${FLOOR}V${a[1]}C${left(b)} ${left(c)} ${left(d)}C${right(c)} ${right(b)} ${right(a)}V${FLOOR}Z`;
};

// Gold stars set along the frame at even distances, mirrored left and right.
const studs = (() => {
  const curve = side(139, 27);
  const line = [];
  for (let y = 362; y > curve[0][1]; y -= 1) line.push([139, y]);
  for (let i = 0; i <= 200; i += 1) {
    const t = i / 200;
    const w = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3];
    line.push([0, 1].map((axis) => w.reduce((sum, weight, k) => sum + weight * curve[k][axis], 0)));
  }
  const picked = [];
  let gone = 0;
  line.forEach((point, i) => {
    if (i) gone += Math.hypot(point[0] - line[i - 1][0], point[1] - line[i - 1][1]);
    if (!i || gone >= 32) {
      picked.push(point);
      gone = 0;
    }
  });
  return picked.flatMap(([x, y]) =>
    x < 8
      ? []
      : [
          [200 - x, y],
          [200 + x, y],
        ],
  );
})();

const times = {
  dawn: { sky: ['#5b55b8', '#ee93a6', '#ffd9ae'], far: '#b977a8', near: '#7d4f93', sand: '#e9a28c' },
  day: { sky: ['#3f82f2', '#9fcbff', '#eaf5ff'], far: '#8db4f2', near: '#4f7fe0', sand: '#f3d9a4' },
  dusk: { sky: ['#4b2f83', '#e2706c', '#ffc36a'], far: '#a8527e', near: '#5c2f70', sand: '#c9705f' },
  night: { sky: ['#080d30', '#1d2c80', '#4a4aa8'], far: '#2b3a94', near: '#18225f', sand: '#24317c' },
};

/** One sheet of the scene, `depth` pixels in front of or behind the gate. */
function Layer({ depth, className = '', children }) {
  return (
    <svg
      viewBox="0 0 400 380"
      className={`absolute inset-x-0 top-0 aspect-[400/380] w-full overflow-visible ${className}`}
      style={{ transform: `translateZ(${depth}px)` }}
    >
      {children}
    </svg>
  );
}

const domes =
  'M0 380V300H70V270C52 250 74 232 92 218C110 232 132 250 114 270V300H150V236L154 226L158 236V300H232V262C206 236 238 212 262 192C286 212 318 236 292 262V300H330V244L334 234L338 244V300H400V380Z';

function Sky({ time }) {
  const { sky, far, near, sand } = times[time];
  return (
    <>
      <Layer depth={-60}>
        <defs>
          <linearGradient id={`sky-${time}`} x1="0" y1="0" x2="0" y2="1">
            {sky.map((color, i) => (
              <stop key={color} offset={0.1 + i * 0.36} stopColor={color} />
            ))}
          </linearGradient>
          <clipPath id={`gate-${time}`}>
            <path d={arch(140, 26)} />
          </clipPath>
        </defs>
        <g clipPath={`url(#gate-${time})`}>
          <path d={arch(140, 26)} fill={`url(#sky-${time})`} />
          {time === 'dawn' && (
            <>
              <circle cx="262" cy="262" r="92" fill="#ffe3b0" opacity="0.35" />
              <circle cx="262" cy="262" r="52" fill="#fff0c4" />
            </>
          )}
          {time === 'day' && (
            <>
              <circle cx="262" cy="130" r="52" fill="#fff3bf" opacity="0.4" />
              <circle cx="262" cy="130" r="30" fill="#ffe27a" />
              <g className="cloud" fill="#fff" opacity="0.9">
                <path d="M96 176a16 16 0 0 1 14-24 24 24 0 0 1 44-4 17 17 0 0 1 18 28z" />
                <path d="M236 206a11 11 0 0 1 10-16 17 17 0 0 1 31-3 12 12 0 0 1 13 19z" />
              </g>
            </>
          )}
          {time === 'dusk' && (
            <>
              <circle cx="200" cy="226" r="122" fill="#ffcf7d" opacity="0.3" />
              <circle cx="200" cy="226" r="76" fill="#ffc65c" />
            </>
          )}
          {time === 'night' && (
            <>
              <path d="M150 96a34 34 0 1 0 30 50 28 28 0 0 1-30-50z" fill="#ffeec0" />
              {Array.from({ length: 34 }, (_, i) => (
                <circle
                  key={i}
                  className="lamp"
                  style={{ '--delay': `${(i * 1.3) % 6}s` }}
                  cx={72 + ((i * 97) % 256)}
                  cy={62 + ((i * 53) % 200)}
                  r={0.9 + ((i * 7) % 5) * 0.4}
                  fill="#fff"
                />
              ))}
            </>
          )}
          <path d={domes} fill={far} />
        </g>
      </Layer>
      <Layer depth={-28}>
        <g clipPath={`url(#gate-${time})`}>
          <path d="M40 322C110 288 170 300 226 320S330 330 372 300V390H40Z" fill={near} />
          <path d="M40 352C100 330 150 338 214 350S320 360 372 336V390H40Z" fill={sand} />
        </g>
      </Layer>
    </>
  );
}

/** A slim tower beside the gate, with a lamp under its dome. */
export function Tower({ x, planned }) {
  const body = `M${x - 15} 380L${x - 11} 142H${x + 11}L${x + 15} 380Z`;
  const dome = `M${x - 12} 104C${x - 18} 90 ${x - 5} 82 ${x} 70C${x + 5} 82 ${x + 18} 90 ${x + 12} 104Z`;
  if (planned) {
    return (
      <g fill="var(--gate-plan)" stroke="var(--gold)" strokeWidth="2" strokeDasharray="7 6">
        <path d={body} />
        <path d={`M${x - 11} 134V104H${x + 11}V134`} />
        <path d={dome} />
      </g>
    );
  }
  return (
    <g>
      <path d={body} fill="#2443c6" />
      <path d={`M${x + 2} 142H${x + 11}L${x + 15} 380H${x + 2}Z`} fill="#1b349f" />
      {[170, 226, 282, 338].map((y) => (
        <path
          key={y}
          d={`M${x - 14} ${y}h28v3h-28zM${x - 14} ${y + 17}h28v3h-28zM${x} ${y + 4}l6 6-6 6-6-6z`}
          fill="#ffce6b"
        />
      ))}
      <rect x={x - 10} y="104" width="20" height="32" fill="#1b349f" />
      <path className="lamp" d={`M${x - 5} 134V116Q${x} 108 ${x + 5} 116V134Z`} fill="#ffe39c" />
      <path d={`M${x - 18} 134h36v8h-36zM${x - 13} 102h26v4h-26z`} fill="#ffce6b" />
      <path d={dome} fill="#4f74f5" />
      <path
        d={`M${x} 70C${x + 5} 82 ${x + 18} 90 ${x + 12} 104H${x + 3}Q${x + 7} 88 ${x} 70Z`}
        fill="#2f50d6"
      />
      <path d={`M${x - 1.2} 72V54h2.4v18z`} fill="#ffce6b" />
      <circle cx={x} cy="60" r="3.6" fill="#ffce6b" />
    </g>
  );
}

function Gate({ planned }) {
  const ring = `${arch(150, 12)}${arch(128, 42)}`;
  // Not built yet, so the last gate exists only as a drawing.
  if (planned) {
    return (
      <Layer depth={0}>
        <path d={ring} fillRule="evenodd" fill="var(--gate-plan)" />
        <g fill="none" stroke="var(--gold)" strokeWidth="2.5" strokeDasharray="9 7">
          <path d={arch(150, 12)} />
          <path d={arch(128, 42)} />
        </g>
        <Tower x={26} planned />
        <Tower x={374} planned />
        <path
          d="M8 382H392V394H8ZM-10 394H410V407H-10Z"
          fill="var(--gate-plan)"
          stroke="var(--gold)"
          strokeWidth="2"
          strokeDasharray="7 6"
        />
        {studs.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="var(--gold)" />
        ))}
      </Layer>
    );
  }
  return (
    <>
      <Layer depth={-22}>
        <Tower x={26} />
        <Tower x={374} />
      </Layer>
      <Layer depth={-14}>
        <path d={ring} fillRule="evenodd" fill="#14247a" />
      </Layer>
      <Layer depth={0}>
        <path d={ring} fillRule="evenodd" fill="#2d50de" />
        <path d={arch(150, 12)} fill="none" stroke="#ffce6b" strokeWidth="5" />
        <path d={arch(128, 42)} fill="none" stroke="#ffce6b" strokeWidth="3" />
        {studs.map(([x, y]) => (
          <path
            key={`${x}-${y}`}
            d={STAR}
            transform={`translate(${x} ${y}) scale(.62) translate(-12 -12)`}
            fill="#ffdf96"
          />
        ))}
        <path d="M8 380H392V393H8Z" fill="#f3e3bd" />
        <path d="M8 388H392V394H8Z" fill="#cdb27c" />
        <path d="M-10 394H410V404H-10Z" fill="#fff3d6" />
        <path d="M-10 402H410V409H-10Z" fill="#bb9d62" />
        <path d="M8 379H392V382H8Z" fill="#ffce6b" />
      </Layer>
    </>
  );
}

/** A tool's mark on a thick white tile, like the ones floating in the hero. */
export function Tile({ x, y, size = 72, icon, color }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 72})`}>
      <rect y="9" width="72" height="72" rx="17" fill={color} />
      <rect y="9" width="72" height="72" rx="17" fill="#0a1030" opacity="0.3" />
      <rect width="72" height="72" rx="17" fill="#fff" />
      {icon ? (
        <path d={brandPaths[icon]} transform="translate(17 17) scale(1.583)" fill={color} />
      ) : (
        <path d={STAR} transform="translate(14 14) scale(1.83)" fill={color} />
      )}
    </g>
  );
}

const code = [
  [0, 34, '#ffce6b'],
  [42, 60, '#93a8ff'],
  [16, 70, '#ffffff'],
  [16, 46, '#7fe0c4'],
  [16, 88, '#93a8ff'],
  [0, 22, '#ffce6b'],
];

/** 2024: a first laptop, with a few books beside it. */
function StartingOut() {
  return (
    <>
      <Layer depth={34}>
        <ellipse cx="200" cy="376" rx="146" ry="9" fill="#0a1030" opacity="0.35" />
        <rect x="102" y="222" width="172" height="124" rx="10" fill="#cdd7fb" />
        <rect x="109" y="229" width="158" height="110" rx="5" fill="#0d1540" />
        {code.map(([x, w, color], i) => (
          <rect
            key={i}
            className="code-line"
            style={{ '--delay': `${i * 0.45}s` }}
            x={122 + x}
            y={244 + (i > 1 ? i - 1 : 0) * 17}
            width={w}
            height="8"
            rx="4"
            fill={color}
          />
        ))}
        <path d="M84 346H292L306 366a4 4 0 0 1-4 6H74a4 4 0 0 1-4-6Z" fill="#eef2ff" />
        <path d="M70 366H306a4 4 0 0 1-4 8H74a4 4 0 0 1-4-8Z" fill="#8ea0e0" />
        <path d="M160 354h56l4 7h-64z" fill="#b9c6f6" />
      </Layer>
      <Layer depth={62}>
        {[
          [286, 350, 78, '#d9706f'],
          [292, 330, 66, '#f1ead8'],
          [284, 310, 72, '#4168f2'],
        ].map(([x, y, w, color]) => (
          <g key={y}>
            <rect x={x} y={y} width={w} height="20" rx="3" fill={color} />
            <rect x={x + w - 11} y={y + 3} width="11" height="13" fill="#fff8e6" />
            <rect x={x} y={y + 16} width={w} height="4" rx="2" fill="#0a1030" opacity="0.25" />
            <rect x={x + 9} y={y} width="4" height="20" fill="#ffce6b" />
          </g>
        ))}
      </Layer>
    </>
  );
}

/** 2025: foundations, stacked one tile on another. */
function Foundations() {
  return (
    <>
      <Layer depth={34}>
        <ellipse cx="200" cy="376" rx="140" ry="9" fill="#0a1030" opacity="0.3" />
        <Tile x={82} y={294} icon="html" color="#e8602c" />
        <Tile x={164} y={294} icon="css" color="#3f7fe8" />
        <Tile x={246} y={294} icon="javascript" color="#d8b40c" />
      </Layer>
      <Layer depth={50}>
        <Tile x={123} y={209} icon="python" color="#3f7cc4" />
        <Tile x={205} y={209} icon="git" color="#ec5637" />
      </Layer>
      <Layer depth={72} className="hover-high">
        <Tile x={164} y={112} color="#f2a51c" />
      </Layer>
    </>
  );
}

const bars = [
  [88, 66, '#5f80ff', '#3754cc', '#a9bcff'],
  [134, 104, '#5f80ff', '#3754cc', '#a9bcff'],
  [180, 84, '#5f80ff', '#3754cc', '#a9bcff'],
  [226, 152, '#ffc34f', '#c9871d', '#ffe2a0'],
];

/** 2026: data work, as bars and a database. */
function PracticalWork() {
  return (
    <>
      <Layer depth={34}>
        <ellipse cx="200" cy="376" rx="146" ry="9" fill="#0a1030" opacity="0.4" />
        {bars.map(([x, h, front, dark, top], i) => (
          <g key={x} className="bar" style={{ '--delay': `${i * 0.35}s` }}>
            <rect x={x} y={372 - h} width="34" height={h} fill={front} />
            <path d={`M${x + 34} ${372 - h}l11-9V${363}l-11 9z`} fill={dark} />
            <path d={`M${x} ${372 - h}l11-9h34l-11 9z`} fill={top} />
          </g>
        ))}
      </Layer>
      <Layer depth={64}>
        {[340, 312, 284].map((y) => (
          <g key={y}>
            <path d={`M278 ${y}v22c0 14 72 14 72 0v-22z`} fill="#2443bd" />
            <path d={`M278 ${y}v22c0 14 36 12 36 10v-32z`} fill="#4166ee" />
            <ellipse cx="314" cy={y} rx="36" ry="10" fill="#93a9ff" />
            <circle
              className="lamp"
              style={{ '--delay': `${y % 5}s` }}
              cx="336"
              cy={y + 18}
              r="3"
              fill="#ffce6b"
            />
          </g>
        ))}
      </Layer>
    </>
  );
}

/** The future: a flight over the curve of the Earth. */
function Ahead() {
  return (
    <>
      <Layer depth={-10}>
        <g clipPath="url(#gate-night)">
          <circle cx="200" cy="470" r="176" fill="#7fa0ff" opacity="0.25" />
          <circle cx="200" cy="470" r="164" fill="#2f55e6" />
          <g fill="none" stroke="#a9bcff" strokeWidth="1.5" opacity="0.6">
            <ellipse cx="200" cy="470" rx="58" ry="164" />
            <ellipse cx="200" cy="470" rx="120" ry="164" />
            <path d="M200 306V380M44 420C130 382 270 382 356 420M88 350C150 330 250 330 312 350" />
          </g>
        </g>
      </Layer>
      <Layer depth={70}>
        <path
          className="flight"
          d="M70 340C110 300 120 236 178 232S248 250 286 178"
          fill="none"
          stroke="#ffce6b"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="2 11"
        />
        <g className="plane">
          <path d="M260 170L356 92L318 200L298 168Z" fill="#fff" />
          <path d="M260 170L356 92L290 176L286 204Z" fill="#c3d0ff" />
          <path d="M290 176L286 204L304 184Z" fill="#8297e6" />
        </g>
      </Layer>
    </>
  );
}

const scenes = {
  start: [StartingOut, 'dawn'],
  foundations: [Foundations, 'day'],
  data: [PracticalWork, 'dusk'],
  ahead: [Ahead, 'night'],
};

/** A gateway on the road with one stop of the journey inside. Decorative. */
export default function JourneyScene({ scene, planned = false, className = '' }) {
  if (!scenes[scene]) return null;
  const [Art, time] = scenes[scene];
  return (
    <Tilt max={12} className={`gate ${className}`}>
      {/* Never clickable: Chrome can place these 3D sheets over links elsewhere on the page. */}
      <div aria-hidden="true" className={`gate-glow glow-${time}`} />
      <div
        aria-hidden="true"
        className="pointer-events-none relative aspect-[400/410] w-full [transform-style:preserve-3d]"
      >
        <Sky time={time} />
        <Gate planned={planned} />
        <Art />
      </div>
    </Tilt>
  );
}
