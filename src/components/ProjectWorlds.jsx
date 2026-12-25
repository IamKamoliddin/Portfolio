/**
 * The drawn worlds behind the projects. They show what kind of work a project is
 * and carry no figures, so nothing here can be mistaken for real results.
 * Blocks drop into place on scroll and lift on hover (.iso in index.css).
 */

const COS = Math.cos(Math.PI / 6);
const at = (x, y, z = 0) => [(x - y) * COS, (x + y) / 2 - z];
const points = (...corners) =>
  corners
    .map((c) =>
      at(...c)
        .map((n) => n.toFixed(1))
        .join(','),
    )
    .join(' ');

const TILE = 'var(--iso-tile)';
const ACCENT = 'var(--iso-accent)';
const GOLD = 'var(--gold)';
const STAR =
  'M12 1l3.22 3.22h4.56v4.56L23 12l-3.22 3.22v4.56h-4.56L12 23l-3.22-3.22H4.22v-4.56L1 12l3.22-3.22V4.22h4.56z';

/** A lit box: bright top, mid left face, dark right face. */
function Box({ x, y, z = 0, w, d, h, color, order = 0 }) {
  const X = x + w;
  const Y = y + d;
  const Z = z + h;
  return (
    <g className="iso-block" style={{ '--order': order }}>
      <polygon
        points={points([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z])}
        fill={`color-mix(in srgb, ${color} 86%, #070c24)`}
      />
      <polygon
        points={points([X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z])}
        fill={`color-mix(in srgb, ${color} 62%, #070c24)`}
      />
      <polygon
        points={points([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])}
        fill={`color-mix(in srgb, ${color} 84%, #fff)`}
      />
    </g>
  );
}

/** Draws flat children on the left (`y` constant) or right (`x` constant) face of a box. */
function Face({ side = 'left', x, y, z, children }) {
  const [px, py] = at(x, y, z);
  const skew = side === 'left' ? `${COS} 0.5` : `${COS} -0.5`;
  return <g transform={`matrix(${skew} 0 1 ${px} ${py})`}>{children}</g>;
}

function DataStore({ x, y }) {
  const [cx, cy] = at(x, y);
  return (
    <g className="iso-block" style={{ '--order': 5 }}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${cx} ${cy - i * 25})`}>
          <path d="M-31-21V0A31 17 0 0 0 31 0V-21Z" fill="#c97716" />
          <path d="M8-21V16.4A31 17 0 0 0 31 0V-21Z" fill="#9a570c" />
          <ellipse cy="-21" rx="31" ry="17" fill="#ffc46d" />
          <circle
            className="lamp"
            style={{ '--delay': `${i * -1.3}s` }}
            cx="-18"
            cy="0"
            r="2.6"
            fill="#fff"
          />
        </g>
      ))}
    </g>
  );
}

function Parcel({ x, y, z = 0, size, order }) {
  return (
    <>
      <Box x={x} y={y} z={z} w={size} d={size} h={size * 0.8} color="#d99a55" order={order} />
      <g className="iso-block" style={{ '--order': order }}>
        <polygon
          points={points(
            [x + size * 0.38, y, z + size * 0.8],
            [x + size * 0.62, y, z + size * 0.8],
            [x + size * 0.62, y + size, z + size * 0.8],
            [x + size * 0.38, y + size, z + size * 0.8],
          )}
          fill="#fff3d6"
        />
      </g>
    </>
  );
}

/** An electronics shop whose sales run into a database and out into a chart. */
function Shop() {
  const stripes = Array.from({ length: 8 }, (_, i) => 6 + i * 13.5);
  return (
    <g transform="translate(192 118)">
      <Box x={0} y={0} z={-12} w={224} d={196} h={12} color={TILE} />
      <polygon points={points([8, 8], [216, 8], [216, 188], [8, 188])} fill="#fff" opacity="0.35" />

      <Box x={10} y={12} w={104} d={56} h={70} color={ACCENT} order={2} />
      <g className="iso-block" style={{ '--order': 2 }}>
        <Face x={10} y={68} z={0}>
          <rect x="8" y="-38" width="50" height="28" rx="2" fill="#ffe9b3" />
          <rect x="14" y="-28" width="17" height="11" rx="1.5" fill="#1b2560" />
          <path d="M11-16H34L32-13H13Z" fill="#8fa8ff" />
          <rect x="42" y="-31" width="9" height="17" rx="2" fill="#1b2560" />
          <rect x="68" y="-42" width="25" height="42" rx="2" fill="#14247a" />
          <rect x="71" y="-38" width="19" height="22" rx="1" fill="#ffe9b3" />
          <circle cx="88" cy="-11" r="1.8" fill="#ffce6b" />
        </Face>
        <Face side="right" x={114} y={68} z={0}>
          <rect x="10" y="-44" width="36" height="28" rx="2" fill="#ffe9b3" opacity="0.85" />
          <path d="M28-44V-16M10-30H46" stroke="#14247a" strokeWidth="2.5" />
        </Face>
      </g>
      <g className="iso-block" style={{ '--order': 4 }}>
        {stripes.map((x, i) => (
          <g key={x} fill={i % 2 ? '#fff7e6' : '#e2574f'}>
            <polygon points={points([x, 68, 58], [x + 13.5, 68, 58], [x + 13.5, 88, 44], [x, 88, 44])} />
            <polygon
              points={points([x, 88, 44], [x + 13.5, 88, 44], [x + 13.5, 88, 37], [x, 88, 37])}
              fill={i % 2 ? '#dccfb4' : '#a93b36'}
            />
          </g>
        ))}
      </g>
      <Box x={14} y={38} z={70} w={96} d={7} h={25} color="#2443c6" order={5} />
      <g className="iso-block" style={{ '--order': 5 }}>
        <Face x={14} y={45} z={70}>
          <rect x="2" y="-23" width="92" height="21" rx="2" fill="none" stroke="#ffce6b" strokeWidth="1.5" />
          <text x="48" y="-8" textAnchor="middle" fill="#fff" fontSize="13.5" fontWeight="700">
            ElectroMart
          </text>
        </Face>
      </g>

      {/* Sales on their way: from the door to the database to the chart. */}
      <polyline
        className="flight"
        points={points([91, 92], [91, 108], [176, 108], [176, 74])}
        fill="none"
        stroke="#2443c6"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="2 11"
      />
      <DataStore x={176} y={44} />
      <polyline
        className="flight"
        points={points([150, 108], [150, 134])}
        fill="none"
        stroke="#2443c6"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2 11"
      />

      <Parcel x={18} y={104} size={27} order={3} />
      <Parcel x={48} y={126} size={21} order={4} />
      <Parcel x={16} y={142} size={32} order={5} />
      <Parcel x={21} y={147} z={25.6} size={20} order={6} />

      {[26, 42, 58, 88].map((h, i) => (
        <Box
          key={h}
          x={92 + i * 31}
          y={144}
          w={22}
          d={28}
          h={h}
          color={i === 3 ? GOLD : ACCENT}
          order={4 + i}
        />
      ))}
    </g>
  );
}

const messy = [
  [4, 86, 0, 15],
  [30, 92, 0, 12],
  [10, 108, 0, 13],
  [50, 104, 0, 15],
  [12, 92, 16, 11],
  [34, 114, 0, 11],
  [40, 92, 26, 10],
  [6, 100, 44, 9],
  [62, 90, 40, 9],
];

function BeltCubes({ from, color, count }) {
  const [x, y] = at(from, 47, 10);
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} className="belt-cube" style={{ '--at': i / count }}>
          <Box x={0} y={0} w={16} d={16} h={16} color={color} order={3} />
        </g>
      ))}
    </g>
  );
}

/** A machine that takes in scattered blocks and gives back tidy ones. */
function Machine() {
  return (
    <g transform="translate(138 116)">
      <Box x={0} y={0} z={-12} w={292} d={134} h={12} color={TILE} />
      <polygon points={points([8, 8], [284, 8], [284, 126], [8, 126])} fill="#fff" opacity="0.3" />

      {[2, 3, 4, 6].map((count, s) =>
        Array.from({ length: count }, (_, n) => (
          <Box
            key={`${s}-${n}`}
            x={186 + s * 25}
            y={10}
            z={n * 17}
            w={18}
            d={18}
            h={15}
            color={n === count - 1 ? GOLD : ACCENT}
            order={s + n + 2}
          />
        )),
      )}

      <Box x={0} y={40} w={292} d={30} h={10} color="#33407f" order={1} />
      <Face x={0} y={70} z={0}>
        <path
          className="flight"
          d="M6-5H286"
          stroke="#ffce6b"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="2 11"
        />
      </Face>
      <BeltCubes from={2} color={TILE} count={3} />

      <Box x={104} y={26} w={62} d={60} h={84} color="#5a48d8" order={2} />
      <Box x={98} y={20} z={84} w={74} d={72} h={9} color={GOLD} order={3} />
      <Box x={118} y={38} z={93} w={34} d={34} h={14} color="#5a48d8" order={4} />
      <g className="iso-block" style={{ '--order': 3 }}>
        <Face x={104} y={86} z={0}>
          <circle cx="31" cy="-45" r="25" fill="#1a1650" />
          <circle cx="31" cy="-45" r="25" fill="none" stroke="#ffce6b" strokeWidth="2.5" />
          <g transform="translate(31 -45)">
            <g className="scene-star">
              <path d={STAR} transform="scale(1.7) translate(-12 -12)" fill="#ffce6b" />
            </g>
            <text y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1a1650">
              AI
            </text>
          </g>
          {[14, 25, 36, 47].map((x, i) => (
            <circle
              key={x}
              className="lamp"
              style={{ '--delay': `${i * -0.8}s` }}
              cx={x}
              cy="-10"
              r="3"
              fill="#7fe0c4"
            />
          ))}
        </Face>
        <Face side="right" x={166} y={86} z={0}>
          <path d="M13-10V-34Q13-46 31-54Q49-46 49-34V-10Z" fill="#120f3d" stroke="#ffce6b" strokeWidth="2" />
        </Face>
      </g>
      <BeltCubes from={168} color={GOLD} count={3} />

      {messy.map(([x, y, z, size], i) => (
        <Box
          key={i}
          x={x}
          y={y}
          z={z}
          w={size}
          d={size}
          h={size}
          color={i % 3 ? TILE : ACCENT}
          order={i % 6}
        />
      ))}
    </g>
  );
}

const worlds = { sales: Shop, platform: Machine };

/** `name` is the `preview` field in projects.js. */
export default function ProjectWorld({ name }) {
  const World = worlds[name];
  if (!World) return null;
  return (
    <svg viewBox="0 0 400 350" className="absolute inset-0 size-full" aria-hidden="true">
      <ellipse cx="204" cy="262" rx="186" ry="66" fill="#060a2c" opacity="0.28" />
      <World />
    </svg>
  );
}
