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

export default function SectionHeading({ id, title, children, className = '', large = false }) {
  const words = title.split(' ');
  return (
    <div className={`max-w-2xl ${className}`}>
      <m.h2
        id={id}
        className={`display [perspective:900px] ${large ? 'text-[clamp(2.125rem,5.4vw,3.75rem)]' : 'text-[clamp(2rem,5vw,3.5rem)]'}`}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      >
        {words.map((text, index) => (
          <span key={index}>
            <m.span className="inline-block origin-bottom" variants={word} custom={index}>
              {text}
            </m.span>
            {index < words.length - 1 && ' '}
          </span>
        ))}
      </m.h2>
      {children && (
        <Reveal delay={0.15} y={16} tip={0}>
          <p className="mt-4 max-w-[56ch] text-muted">{children}</p>
        </Reveal>
      )}
    </div>
  );
}
