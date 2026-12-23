import * as m from 'framer-motion/m';

/** Tips content up into place the first time it scrolls into view. */
export default function Reveal({ delay = 0, y = 36, tip = 10, className, children }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y, rotateX: tip, transformPerspective: 1100 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 1100, transitionEnd: { transform: 'none' } }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </m.div>
  );
}
