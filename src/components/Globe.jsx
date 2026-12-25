import { useEffect, useRef } from 'react';
import { land } from '../data/land.js';
import { sunOverhead } from '../lib/sky.js';

const RAD = Math.PI / 180;
const TILT = 24 * RAD;
const SIZE = 0.345;
const GOLD = '#ffce6b';

// Evenly spaced dots on land, as [longitude, sin(latitude), cos(latitude)].
const dots = land.flatMap(([lat, ...spans]) => {
  const step = 3 / Math.cos(lat * RAD);
  const row = [];
  for (let lon = -180; lon < 180; lon += step) {
    for (let i = 0; i < spans.length; i += 2) {
      if (lon >= spans[i] - 1 && lon <= spans[i + 1] + 1) {
        row.push([lon * RAD, Math.sin(lat * RAD), Math.cos(lat * RAD)]);
        break;
      }
    }
  }
  return row;
});

const vectors = dots.map(([lon, sin, cos]) => [cos * Math.sin(lon), sin, cos * Math.cos(lon)]);

/** Longitude and latitude in degrees -> [longitude, sin(latitude), cos(latitude)]. */
const spot = (lon, lat) => [lon * RAD, Math.sin(lat * RAD), Math.cos(lat * RAD)];
const vector = ([lon, sin, cos]) => [cos * Math.sin(lon), sin, cos * Math.cos(lon)];

// Where the flight paths lead: every direction, to show "open to the world".
const FAR_AWAY = [
  [-0.1, 51.5],
  [55.3, 25.2],
  [103.8, 1.3],
  [139.7, 35.7],
  [-74, 40.7],
  [18.4, -33.9],
].map(([lon, lat]) => spot(lon, lat));

/** Points along the shortest way between two spots, rising in the middle. */
function flight(from, to, steps = 44) {
  const a = vector(from);
  const b = vector(to);
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const p = Math.sin((1 - t) * angle) / Math.sin(angle);
    const q = Math.sin(t * angle) / Math.sin(angle);
    const [x, y, z] = a.map((value, k) => value * p + b[k] * q);
    return { at: [Math.atan2(x, z), y, Math.hypot(x, z)], rise: 1 + Math.sin(Math.PI * t) * angle * 0.13 };
  });
}

function star(context, x, y, size, turn = 0) {
  context.beginPath();
  for (let i = 0; i < 16; i += 1) {
    const r = i % 2 ? size * 0.7 : size;
    const a = (i * Math.PI) / 8 + turn;
    context.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  context.fill();
}

/**
 * A dotted globe that spins round to one place and then sways around it. Drag
 * it to look elsewhere. Day and night are the real ones: where it is dark now,
 * the dots turn into gold city lights. Draws only while visible, and holds still for visitors
 * who prefer reduced motion.
 */
export default function Globe({ latitude, longitude, label, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const gold = GOLD;
    const css = getComputedStyle(canvas);
    const home = spot(longitude, latitude);
    const flights = FAR_AWAY.map((to) => flight(home, to));
    let sun = null;
    let sunTime = 0;
    let width = 0;
    let height = 0;
    let frame = 0;
    let started = 0;
    let drag = null;
    let turned = 0;

    const place = ([lon, sin, cos], center) => {
      const a = lon - center;
      const x = cos * Math.sin(a);
      const z = cos * Math.cos(a);
      return [x, -(sin * Math.cos(TILT) - z * Math.sin(TILT)), sin * Math.sin(TILT) + z * Math.cos(TILT)];
    };

    const draw = (now) => {
      const still = reduced.matches || !started;
      const t = still ? 9 : (now - started) / 1000;
      const arrival = (1 - Math.min(1, t / 2.6)) ** 3;
      if (!drag) turned *= 0.95;
      const center =
        longitude * RAD -
        0.25 -
        arrival * 5 +
        (still ? 0 : Math.sin((t - 2.6) * 0.22) * 0.55 * (1 - arrival)) -
        turned;
      const radius = Math.min(width, height) * SIZE;
      const cx = width / 2;
      const cy = height / 2;

      context.clearRect(0, 0, width, height);
      // A gold orbit: its far half goes behind the globe, its near half in front.
      const orbit = (near) => {
        context.save();
        context.translate(cx, cy);
        context.rotate(-0.38);
        context.strokeStyle = gold;
        context.lineWidth = 1.75;
        context.globalAlpha = near ? 0.95 : 0.45;
        context.beginPath();
        context.ellipse(
          0,
          0,
          radius * 1.24,
          radius * 0.34,
          0,
          near ? 0 : Math.PI,
          near ? Math.PI : Math.PI * 2,
        );
        context.stroke();
        const angle = (t * 0.55 + 0.7) % (Math.PI * 2);
        if (angle < Math.PI === near) {
          const size = 8 + Math.sin(angle) * 3;
          context.globalAlpha = 1;
          context.fillStyle = gold;
          star(context, Math.cos(angle) * radius * 1.24, Math.sin(angle) * radius * 0.34, size, t);
        }
        context.restore();
      };

      // A glow around the globe, like air lit by the sun.
      const air = context.createRadialGradient(cx, cy, radius * 0.96, cx, cy, radius * 1.34);
      const glow = css.getPropertyValue('--air').trim();
      air.addColorStop(0, `rgb(${glow} / 0.5)`);
      air.addColorStop(1, `rgb(${glow} / 0)`);
      context.fillStyle = air;
      context.fillRect(0, 0, width, height);

      // An astrolabe ring, as astronomers used in Samarkand, turning slowly.
      const brass = css.getPropertyValue('--brass').trim();
      context.strokeStyle = brass;
      context.fillStyle = brass;
      context.lineWidth = 1;
      context.globalAlpha = 0.5;
      for (const r of [1.3, 1.4]) {
        context.beginPath();
        context.arc(cx, cy, radius * r, 0, 7);
        context.stroke();
      }
      context.globalAlpha = 0.75;
      context.beginPath();
      for (let i = 0; i < 120; i += 1) {
        const a = (i * Math.PI) / 60 + t * 0.03;
        const inner = radius * (i % 5 ? 1.37 : 1.34);
        context.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        context.lineTo(cx + Math.cos(a) * radius * 1.4, cy + Math.sin(a) * radius * 1.4);
      }
      context.stroke();
      context.globalAlpha = 1;
      for (let i = 0; i < 8; i += 1) {
        const a = (i * Math.PI) / 4 + t * 0.03;
        star(context, cx + Math.cos(a) * radius * 1.4, cy + Math.sin(a) * radius * 1.4, i % 2 ? 4 : 6.5, a);
      }

      orbit(false);
      const ball = context.createRadialGradient(
        cx - radius * 0.4,
        cy - radius * 0.5,
        radius * 0.1,
        cx,
        cy,
        radius,
      );
      ball.addColorStop(0, css.getPropertyValue('--ball-lit').trim());
      ball.addColorStop(0.7, css.getPropertyValue('--ball').trim());
      ball.addColorStop(1, css.getPropertyValue('--ball-edge').trim());
      context.fillStyle = ball;
      context.beginPath();
      context.arc(cx, cy, radius * 1.02, 0, 7);
      context.fill();

      // The night side: everything beyond the line where the sun sets.
      if (!sun || now - sunTime > 60000) {
        const over = sunOverhead();
        sun = spot(over.longitude, over.latitude);
        sunTime = now;
      }
      const [sunX, sunY, sunZ] = place(sun, center);
      const toward = Math.atan2(sunY, sunX);
      context.fillStyle = '#050a2c';
      context.globalAlpha = 0.042;
      // Many thin layers make a soft edge, like real twilight.
      for (let i = 0; i < 16; i += 1) {
        const bulge = Math.max(-1, Math.min(1, sunZ - 0.2 + i * 0.027));
        context.beginPath();
        context.arc(cx, cy, radius * 1.02, toward + Math.PI / 2, toward - Math.PI / 2 + Math.PI * 2);
        context.ellipse(
          cx,
          cy,
          radius * 1.02 * Math.abs(bulge),
          radius * 1.02,
          toward,
          -Math.PI / 2,
          Math.PI / 2,
          bulge > 0,
        );
        context.fill();
      }

      const facing = vector(sun);
      for (let i = 0; i < dots.length; i += 1) {
        const [x, y, z] = place(dots[i], center);
        if (z < 0.04) continue;
        const [a, up, b] = vectors[i];
        const daylight = a * facing[0] + up * facing[1] + b * facing[2];
        const dark = daylight < -0.05;
        // Not every dark place has a city, and lights flicker a little.
        const light = dark ? 0.35 + ((i * 7919) % 13) / 18 + Math.sin(t * 1.6 + i) * 0.08 : 1;
        context.fillStyle = dark ? '#ffd27a' : '#ffffff';
        context.globalAlpha = Math.max(0, Math.min(1, (0.25 + z * 0.75) * light));
        const size = radius * 0.0125 * (0.55 + z * 0.55);
        context.beginPath();
        context.arc(cx + x * radius, cy + y * radius, size, 0, 7);
        context.fill();
      }

      // Flight paths: a faint line, and a light travelling along it.
      context.lineCap = 'round';
      flights.forEach((points, k) => {
        const seen = points.map(({ at, rise }) => {
          const [x, y, z] = place(at, center);
          const hidden = z < 0 && Math.hypot(x, y) * rise < 1.02;
          return hidden ? null : [cx + x * radius * rise, cy + y * radius * rise];
        });
        const head = still ? 1 : ((t * 0.22 + k * 0.37) % 1.5) * points.length;
        context.strokeStyle = gold;
        for (let i = 1; i < seen.length; i += 1) {
          if (!seen[i] || !seen[i - 1]) continue;
          const behind = head - i;
          const bright = behind >= 0 && behind < 12 ? 1 - behind / 12 : 0;
          context.globalAlpha = (0.3 + bright * 0.7) * (1 - arrival);
          context.lineWidth = 1.2 + bright * 1.6;
          context.beginPath();
          context.moveTo(...seen[i - 1]);
          context.lineTo(...seen[i]);
          context.stroke();
        }
        const end = seen.at(-1);
        if (end) {
          context.globalAlpha = 1 - arrival;
          context.fillStyle = gold;
          context.beginPath();
          context.arc(...end, 3, 0, 7);
          context.fill();
        }
      });

      orbit(true);

      const [x, y, z] = place(home, center);
      if (z > 0) {
        const px = cx + x * radius;
        const py = cy + y * radius;
        context.fillStyle = gold;
        context.strokeStyle = gold;
        for (const offset of still ? [0.4] : [0, 0.5]) {
          const wave = (t * 0.45 + offset) % 1;
          context.globalAlpha = (1 - wave) * z;
          context.lineWidth = 2;
          context.beginPath();
          context.arc(px, py, 6 + wave * radius * 0.2, 0, 7);
          context.stroke();
        }
        context.globalAlpha = Math.min(1, z * 2);
        star(context, px, py, 10);
        context.font = `600 ${Math.max(14, radius * 0.085)}px Archivo, sans-serif`;
        const wide = context.measureText(label).width;
        context.fillStyle = '#0d1540';
        context.beginPath();
        // Near the right edge the name moves to the other side.
        const from = px + 34 + wide > width ? px - 34 - wide : px + 16;
        context.roundRect(from, py - 14, wide + 18, 28, 4);
        context.fill();
        context.fillStyle = '#ffffff';
        context.fillText(label, from + 9, py + 5);
      }
      context.globalAlpha = 1;
    };

    const loop = (now) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    let visible = false;
    const refresh = () => {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) {
        started ||= performance.now();
        frame = requestAnimationFrame(loop);
      } else draw(performance.now());
    };

    const resize = new ResizeObserver(([entry]) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now());
    });
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        refresh();
      },
      { threshold: 0.15 },
    );

    const onDown = (event) => {
      if (reduced.matches) return;
      drag = { x: event.clientX, from: turned };
      canvas.setPointerCapture(event.pointerId);
    };
    const onMove = (event) => {
      if (drag) turned = drag.from + (event.clientX - drag.x) / (Math.min(width, height) * SIZE);
    };
    const onUp = () => {
      drag = null;
    };

    resize.observe(canvas);
    intersection.observe(canvas);
    reduced.addEventListener('change', refresh);
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      reduced.removeEventListener('change', refresh);
    };
  }, [latitude, longitude, label]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block cursor-grab touch-pan-y active:cursor-grabbing ${className}`}
    />
  );
}
