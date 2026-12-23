import { useEffect, useRef } from 'react';

const SPACING = 30;
const FRAME_MS = 1000 / 30;

/**
 * A lattice of eight-point stars whose sizes follow a slow wave, like a
 * halftone chart, and swell near the pointer. Draws only while visible, and
 * draws a single still frame for visitors who prefer reduced motion.
 */
export default function TileField({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let color = '';
    let frame = 0;
    let last = 0;
    let visible = false;
    let pointer = null;

    const draw = (time) => {
      const t = time / 1000;
      context.clearRect(0, 0, width, height);
      context.fillStyle = color;
      const columns = Math.ceil(width / SPACING);
      const rows = Math.ceil(height / SPACING);
      const left = (width - (columns - 1) * SPACING) / 2;
      const top = (height - (rows - 1) * SPACING) / 2;

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const x = left + column * SPACING;
          const y = top + row * SPACING;
          const wave =
            Math.sin(column * 0.55 + t * 0.5) + Math.sin(row * 0.42 - t * 0.36) + Math.sin((column + row) * 0.28 + t * 0.22);
          let size = 5.6 + wave * 1.7;
          if (pointer) {
            const distance = Math.hypot(pointer.x - x, pointer.y - y);
            size += Math.max(0, 1 - distance / 110) * 4;
          }
          context.globalAlpha = Math.min(1, 0.16 + size / 13);
          // Two overlapping squares, one turned 45 degrees, make the star.
          context.beginPath();
          context.rect(x - size, y - size, size * 2, size * 2);
          const r = size * Math.SQRT2;
          context.moveTo(x, y - r);
          context.lineTo(x + r, y);
          context.lineTo(x, y + r);
          context.lineTo(x - r, y);
          context.closePath();
          context.fill();
        }
      }
    };

    const loop = (time) => {
      if (time - last >= FRAME_MS) {
        last = time;
        draw(time);
      }
      frame = requestAnimationFrame(loop);
    };

    const refresh = () => {
      cancelAnimationFrame(frame);
      if (reduced.matches || !visible) draw(0);
      else frame = requestAnimationFrame(loop);
    };

    const readColor = () => {
      color = getComputedStyle(canvas).color;
      if (reduced.matches || !visible) draw(0);
    };

    const resize = new ResizeObserver(([entry]) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(reduced.matches ? 0 : last);
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const themeChange = new MutationObserver(readColor);

    const host = canvas.parentElement;
    const onMove = (event) => {
      if (event.pointerType !== 'mouse' || reduced.matches) return;
      const box = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const onLeave = () => {
      pointer = null;
    };

    readColor();
    resize.observe(canvas);
    intersection.observe(canvas);
    themeChange.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    reduced.addEventListener('change', refresh);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      themeChange.disconnect();
      reduced.removeEventListener('change', refresh);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block size-full text-accent ${className}`} aria-hidden="true" />;
}
