/**
 * Isometric stand-ins for project images. They show what kind of work a project
 * is and carry no figures, so nothing here can be mistaken for real results.
 * Blocks drop into place on scroll and lift on hover (see .iso in index.css).
 */

const COS = Math.cos(Math.PI / 6);
const project = (x, y, z) => [(x - y) * COS, (x + y) / 2 - z];
const points = (...corners) => corners.map((c) => project(...c).map((n) => n.toFixed(1)).join(',')).join(' ');

/** A lit box: bright top, mid left face, dark right face. */
function Box({ x, y, z = 0, w, d, h, color, order = 0 }) {
  const X = x + w;
  const Y = y + d;
  const Z = z + h;
  return (
    <g className="iso-block" style={{ '--order': order }}>
      <polygon points={points([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z])} fill={`color-mix(in srgb, ${color} 86%, #04181a)`} />
      <polygon points={points([X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z])} fill={`color-mix(in srgb, ${color} 62%, #04181a)`} />
      <polygon points={points([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} fill={`color-mix(in srgb, ${color} 84%, #fff)`} />
    </g>
  );
}

const tileColor = 'var(--iso-tile)';
const accent = 'var(--iso-accent)';

const sales = [
  [26, 34, 30, 44, 52, 60],
  [36, 30, 48, 42, 66, 78],
  [22, 40, 38, 58, 72, 104],
];

function SalesPreview() {
  return (
    <g transform="translate(168 88)">
      <Box x={-12} y={-12} z={-8} w={186} d={104} h={8} color={tileColor} />
      {sales.map((row, r) =>
        row.map((h, c) => (
          <Box key={`${r}-${c}`} x={c * 28} y={r * 28} w={20} d={20} h={h} color={c >= 4 ? accent : tileColor} order={r + c + 1} />
        )),
      )}
    </g>
  );
}

/** Flat artwork laid onto the isometric ground, `lift` units up. */
function Sheet({ lift, order, children }) {
  return (
    <g className="iso-sheet" style={{ '--order': order }}>
      <g transform={`translate(188 ${46 - lift}) matrix(${COS} 0.5 ${-COS} 0.5 0 0)`}>{children}</g>
    </g>
  );
}

function PortfolioPreview() {
  return (
    <>
      <Sheet lift={0} order={0}>
        <rect x="6" y="6" width="196" height="140" rx="5" fill="#04181a" opacity="0.22" />
        <rect width="196" height="140" rx="5" fill="var(--surface)" stroke="var(--line-strong)" />
        <path d="M0 18H196" stroke="var(--line-strong)" />
      </Sheet>
      <Sheet lift={9} order={1}>
        <rect x="12" y="6" width="14" height="6" fill="var(--ink)" />
        {[118, 136, 154, 172].map((x) => (
          <rect key={x} x={x} y="7" width="12" height="4" fill="var(--line-strong)" />
        ))}
        <rect x="12" y="38" width="86" height="13" fill="var(--ink)" />
        <rect x="12" y="56" width="64" height="13" fill="var(--ink)" />
        <rect x="12" y="80" width="80" height="4" fill="var(--line-strong)" />
        <rect x="12" y="89" width="68" height="4" fill="var(--line-strong)" />
      </Sheet>
      <Sheet lift={18} order={2}>
        <rect x="12" y="104" width="36" height="14" rx="2" fill="var(--iso-accent)" />
        <path d="M116 122V66C116 50 130 44 148 32C166 44 180 50 180 66V122Z" fill="var(--iso-accent)" />
        <path d="M128 122V72C128 60 137 55 148 47C159 55 168 60 168 72V122Z" fill="var(--surface)" />
      </Sheet>
    </>
  );
}

// Fixed scatter, so the drawing is the same on every render.
const scatter = Array.from({ length: 17 }, (_, i) => ({ x: (i * 37) % 92, y: (i * 53) % 118, z: (i * 29) % 46 }))
  .sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z));
const stacks = [2, 3, 5, 4, 7];

function PlatformPreview() {
  return (
    <>
      <g transform="translate(112 92)">
        {scatter.map(({ x, y, z }, i) => (
          <Box key={i} x={x} y={y - 20} z={z} w={11} d={11} h={11} color={tileColor} order={i % 7} />
        ))}
      </g>
      <g transform="translate(252 104)">
        <Box x={-10} y={-10} z={-8} w={150} d={38} h={8} color={tileColor} />
        {stacks.map((count, s) =>
          Array.from({ length: count }, (_, n) => (
            <Box key={`${s}-${n}`} x={s * 27} y={0} z={n * 15} w={18} d={18} h={13} color={accent} order={s + n + 2} />
          )),
        )}
      </g>
    </>
  );
}

const previews = { sales: SalesPreview, portfolio: PortfolioPreview, platform: PlatformPreview };

export default function ProjectPreview({ project: item, className = '' }) {
  if (item.image) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img
          src={item.image}
          alt={`Preview of ${item.title}`}
          width="1400"
          height="826"
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
      </div>
    );
  }
  const Drawing = previews[item.preview];
  return (
    <div className={`preview-ground grid place-items-center overflow-hidden ${className}`}>
      {Drawing && (
        <svg viewBox="0 0 400 236" className="iso size-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <Drawing />
        </svg>
      )}
    </div>
  );
}
