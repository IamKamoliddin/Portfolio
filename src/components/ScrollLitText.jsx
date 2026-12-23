import { useRef } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';

/**
 * A paragraph whose words brighten as it scrolls up the screen. Unlit words
 * use the muted text color, so everything stays readable at any point.
 */
export default function ScrollLitText({ text, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  useMotionValueEvent(scrollYProgress, 'change', (value) => ref.current?.style.setProperty('--lit', value));

  const words = text.split(' ');
  return (
    <p ref={ref} className={className} style={{ '--lit': reduced ? 1 : scrollYProgress.get() }}>
      {words.map((word, index) => (
        <span
          key={index}
          style={{
            color: `color-mix(in srgb, var(--ink) clamp(0%, calc((var(--lit) * ${words.length + 4} - ${index}) * 25%), 100%), var(--muted))`,
          }}
        >
          {word}{' '}
        </span>
      ))}
    </p>
  );
}
