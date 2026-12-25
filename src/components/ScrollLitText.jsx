import { useRef } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';

/**
 * A paragraph whose words brighten as it scrolls up the screen. Unlit words
 * use the muted text color, so everything stays readable at any point. Phrases
 * in `highlights` light up in the accent color.
 */
/** Which words belong to a highlighted phrase (its first appearance). */
function findHighlights(words, phrases) {
  const bare = words.map((word) => word.replace(/[^\p{L}\p{N}’'-]/gu, ''));
  const found = new Set();
  phrases.forEach((phrase) => {
    const parts = phrase.split(' ');
    const at = bare.findIndex((_, i) => parts.every((part, k) => bare[i + k] === part));
    if (at >= 0) parts.forEach((_, k) => found.add(at + k));
  });
  return found;
}

export default function ScrollLitText({ text, highlights = [], className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  useMotionValueEvent(scrollYProgress, 'change', (value) => ref.current?.style.setProperty('--lit', value));

  const words = text.split(' ');
  const bright = findHighlights(words, highlights);
  return (
    <p ref={ref} className={className} style={{ '--lit': reduced ? 1 : scrollYProgress.get() }}>
      {words.map((word, index) => (
        <span
          key={index}
          style={{
            color: `color-mix(in srgb, var(${bright.has(index) ? '--accent' : '--ink'}) clamp(0%, calc((var(--lit) * ${words.length + 4} - ${index}) * 25%), 100%), var(--muted))`,
          }}
        >
          {word}{' '}
        </span>
      ))}
    </p>
  );
}
