import TechIcon from './TechIcon.jsx';
import Tilt from './Tilt.jsx';
import { tools } from '../lib/tools.js';

/**
 * Isometric stand-ins for project images. They show what kind of work a project
 * is and carry no figures, so nothing here can be mistaken for real results.
 * Blocks drop into place on scroll and lift on hover (see .iso in index.css).
 */

const COS = Math.cos(Math.PI / 6);
const project = (x, y, z) => [(x - y) * COS, (x + y) / 2 - z];
const points = (...corners) =>
  corners
    .map((c) =>
      project(...c)
        .map((n) => n.toFixed(1))
        .join(','),
    )
    .join(' ');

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

const tileColor = 'var(--iso-tile)';
const accent = 'var(--iso-accent)';
const gold = 'var(--gold)';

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
          <Box
            key={`${r}-${c}`}
            x={c * 28}
            y={r * 28}
            w={20}
            d={20}
            h={h}
            color={h > 100 ? gold : c >= 4 ? accent : tileColor}
            order={r + c + 1}
          />
        )),
      )}
    </g>
  );
}

// Fixed scatter, so the drawing is the same on every render.
const scatter = Array.from({ length: 17 }, (_, i) => ({
  x: (i * 37) % 92,
  y: (i * 53) % 118,
  z: (i * 29) % 46,
})).sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z));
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
            <Box
              key={`${s}-${n}`}
              x={s * 27}
              y={0}
              z={n * 15}
              w={18}
              d={18}
              h={13}
              color={n === count - 1 ? gold : accent}
              order={s + n + 2}
            />
          )),
        )}
      </g>
    </>
  );
}

const previews = { sales: SalesPreview, platform: PlatformPreview };

function Screen({ src, alt = '', className = '' }) {
  return (
    <span className={`screen ${className}`}>
      <span className="screen-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="block w-full" />
    </span>
  );
}

/** This site in a browser and on a phone, in whichever theme is showing. */
function SitePreview({ shots, title }) {
  return ['light', 'dark'].map((theme) => (
    <span
      key={theme}
      className={`absolute inset-0 [transform-style:preserve-3d] ${theme === 'dark' ? 'hidden dark:block' : 'dark:hidden'}`}
    >
      <Screen src={shots[theme].wide} alt={`${title} in a desktop browser`} className="screen-site" />
      <span className="phone">
        <img
          src={shots[theme].phone}
          alt={`${title} on a phone`}
          loading="lazy"
          decoding="async"
          className="block w-full"
        />
      </span>
    </span>
  ));
}

/** Up to four of the project's tools, floating around the scene. */
function Tools({ names }) {
  return names
    .filter((name) => tools[name])
    .slice(0, 4)
    .map((name, index) => (
      <span
        key={name}
        aria-hidden="true"
        className={`tool tool-${index + 1}`}
        style={{ '--key': tools[name].color }}
      >
        <span className="tool-face">
          <TechIcon name={tools[name].icon} className="size-[55%]" />
        </span>
      </span>
    ));
}

/** A small 3D stage. It turns toward the pointer; styles are in index.css. */
export default function ProjectPreview({ project: item, className = '' }) {
  const Drawing = previews[item.preview];
  return (
    <div className={`preview-ground tone-${item.tone} relative overflow-hidden ${className}`}>
      <Tilt max={10} className="scene absolute inset-0">
        <div className="relative size-full [transform-style:preserve-3d]">
          {item.image && (
            <Screen src={item.image} alt={`Preview of ${item.title}`} className="screen-single" />
          )}
          {item.shots && <SitePreview shots={item.shots} title={item.title} />}
          {Drawing && (
            <svg viewBox="0 0 400 236" className="absolute inset-0 size-full" aria-hidden="true">
              <ellipse cx="200" cy="196" rx="170" ry="34" fill="#060a2c" opacity="0.28" />
              <Drawing />
            </svg>
          )}
          <Tools names={item.technologies} />
        </div>
      </Tilt>
    </div>
  );
}
