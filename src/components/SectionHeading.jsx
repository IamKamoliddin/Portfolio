import * as m from 'framer-motion/m';
import Reveal from './Reveal.jsx';

const word = {
  hidden: { opacity: 0, y: '60%', rotateX: -80 },
  shown: (index) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.75, delay: index * 0.07, ease: [0.2, 0.7, 0.2, 1] },
  }),
};

/** `accent` is the word to light up. `large` is for the closing headline. */
export default function SectionHeading({ id, title, children, className = '', large = false, accent = '' }) {
  const words = title.split(' ');
  return (
    <div className={`${large ? 'max-w-[68rem]' : 'max-w-2xl'} ${className}`}>
      <m.h2
        id={id}
        className={`display raised [perspective:900px] ${large ? 'text-[clamp(2rem,4.2vw,3.75rem)] !leading-[1.1]' : 'text-[clamp(2rem,5vw,3.5rem)]'}`}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      >
        {words.map((text, index) => (
          <span key={index}>
            <m.span
              className={`inline-block origin-bottom ${accent && text.startsWith(accent) ? 'raised-gold' : ''}`}
              variants={word}
              custom={index}
            >
              {text}
            </m.span>
            {index < words.length - 1 && (large && text.endsWith('?') ? <br /> : ' ')}
          </span>
        ))}
      </m.h2>
      {children && (
        <Reveal delay={0.15} y={16} tip={0}>
          <p className={`mt-4 text-muted ${large ? 'max-w-[72ch]' : 'max-w-[56ch]'}`}>{children}</p>
        </Reveal>
      )}
    </div>
  );
}
