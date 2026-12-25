import { useEffect, useRef } from 'react';
import { land } from '../data/land.js';

const RAD = Math.PI / 180;
const TILT = 24 * RAD;
const SIZE = 0.395;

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

/**
 * A dotted globe that spins round to one place and then sways around it. Drag
 * it to look elsewhere. Draws only while visible, and holds still for visitors
 * who prefer reduced motion.
 */
export default function Globe({ latitude, longitude, label, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const gold = '#ffce6b';
    const pale = '#ffffff';
    const css = getComputedStyle(canvas);
    const home = [longitude * RAD, Math.sin(latitude * RAD), Math.cos(latitude * RAD)];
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
          context.translate(Math.cos(angle) * radius * 1.24, Math.sin(angle) * radius * 0.34);
          context.rotate(t);
          context.globalAlpha = 1;
          context.fillStyle = gold;
          context.beginPath();
          for (let i = 0; i < 16; i += 1) {
            const r = i % 2 ? size * 0.7 : size;
            context.lineTo(Math.cos((i * Math.PI) / 8) * r, Math.sin((i * Math.PI) / 8) * r);
          }
          context.fill();
        }
        context.restore();
      };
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

      context.fillStyle = pale;
      for (const dot of dots) {
        const [x, y, z] = place(dot, center);
        if (z < 0.04) continue;
        context.globalAlpha = 0.25 + z * 0.75;
        const size = radius * 0.0125 * (0.55 + z * 0.55);
        context.beginPath();
        context.arc(cx + x * radius, cy + y * radius, size, 0, 7);
        context.fill();
      }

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
        context.beginPath();
        for (let i = 0; i < 16; i += 1) {
          const r = i % 2 ? 6.5 : 9.5;
          context.lineTo(px + Math.cos((i * Math.PI) / 8) * r, py + Math.sin((i * Math.PI) / 8) * r);
        }
        context.fill();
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
