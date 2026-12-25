import { useEffect, useRef } from 'react';

const SPACING = 46;
const REACH = 190;

/**
 * Night sky of eight-point stars. They twinkle, grow and turn gold around the
 * pointer, and pass on a wave from every click or tap in the section. Draws
 * only while visible; visitors who prefer reduced motion get a still sky.
 */
export default function StarSky({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const host = canvas.closest('section');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const css = getComputedStyle(canvas);
    let gold;
    let pale;
    const readColors = () => {
      gold = css.getPropertyValue('--gold').trim();
      pale = css.getPropertyValue('--star').trim();
    };
    readColors();
    let stars = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let pointer = null;
    let waves = [];

    const star = (x, y, size, turn) => {
      context.beginPath();
      for (let i = 0; i < 16; i += 1) {
        const radius = i % 2 ? size * 0.68 : size;
        const angle = turn + (i * Math.PI) / 8;
        context.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
      }
      context.fill();
    };

    const draw = (now) => {
      const t = now / 1000;
      waves = waves.filter(({ start }) => t - start < 2.6);
      context.clearRect(0, 0, width, height);
      for (const { x, y, base, phase } of stars) {
        const near = pointer ? Math.max(0, 1 - Math.hypot(pointer.x - x, pointer.y - y) / REACH) : 0;
        let lift = near * near * (3 - 2 * near);
        for (const wave of waves) {
          const age = t - wave.start;
          const offset = Math.hypot(wave.x - x, wave.y - y) - age * 520;
          lift = Math.max(lift, Math.exp(-(offset * offset) / 5200) * (1 - age / 2.6));
        }
        const twinkle = 0.5 + 0.5 * Math.sin(t * 1.1 + phase);
        context.globalAlpha = Math.min(1, 0.16 + twinkle * 0.3 + lift * 0.5);
        context.fillStyle = lift > 0.12 ? gold : pale;
        star(x, y, base + lift * 8, phase + lift * 1.2);
      }
    };

    let odd = false;
    const loop = (now) => {
      // Slow twinkling needs only every other frame; touching the sky, all.
      odd = !odd;
      if (odd || pointer || waves.length) draw(now);
      frame = requestAnimationFrame(loop);
    };
    const refresh = () => {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) frame = requestAnimationFrame(loop);
      else draw(0);
    };

    const resize = new ResizeObserver(([entry]) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = [];
      for (let row = 0; row * SPACING < height; row += 1) {
        for (let column = 0; column * SPACING < width + SPACING; column += 1) {
          const seed = Math.abs(Math.sin(row * 12.9898 + column * 78.233) * 43758.5453) % 1;
          stars.push({
            x: (column + (row % 2) / 2) * SPACING + (seed - 0.5) * 12,
            y: (row + 0.5) * SPACING + (((seed * 7) % 1) - 0.5) * 12,
            base: 1.1 + seed * seed * 2.4,
            phase: seed * 6.28,
          });
        }
      }
      draw(0);
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });

    const place = (event) => {
      const box = canvas.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const onMove = (event) => {
      if (event.pointerType === 'mouse' && !reduced.matches) pointer = place(event);
    };
    const onLeave = () => {
      pointer = null;
    };
    const onClick = (event) => {
      if (reduced.matches || !event.detail) return;
      waves = [...waves.slice(-3), { ...place(event), start: performance.now() / 1000 }];
    };

    const theme = new MutationObserver(() => {
      readColors();
      refresh();
    });

    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    resize.observe(canvas);
    intersection.observe(canvas);
    reduced.addEventListener('change', refresh);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    host.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(frame);
      theme.disconnect();
      resize.disconnect();
      intersection.disconnect();
      reduced.removeEventListener('change', refresh);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('click', onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block ${className}`} aria-hidden="true" />;
}
