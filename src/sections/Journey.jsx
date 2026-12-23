import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import * as m from 'framer-motion/m';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import StarMark from '../components/StarMark.jsx';
import { journey } from '../data/journey.js';

export default function Journey() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 70%'] });

  return (
    <section id="journey" aria-labelledby="journey-title" className="border-t border-line">
      <div className="shell section-space grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading id="journey-title" title="My journey" className="lg:sticky lg:top-28">
            How I got here, and where I want to go next.
          </SectionHeading>
        </div>

        <div className="relative" ref={listRef}>
          <div aria-hidden="true" className="absolute bottom-8 left-[11px] top-4 border-l-2 border-dashed border-line-strong/60" />
          <m.div
            aria-hidden="true"
            className="absolute bottom-8 left-[11px] top-4 w-0.5 origin-top bg-accent"
            style={{ scaleY: scrollYProgress }}
          />
          <ol>
            {journey.map(({ period, title, description, upcoming }) => (
              <li key={period} className="relative pb-12 pl-12 last:pb-0 sm:pl-16">
                <m.span
                  className="absolute left-0 top-1.5 block"
                  initial={{ scale: 0, rotate: -135 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: '0px 0px -22% 0px' }}
                  transition={{ type: 'spring', stiffness: 170, damping: 14 }}
                >
                  <StarMark hollow={upcoming} className="size-6 text-accent" />
                </m.span>
                <Reveal>
                  <p className="display text-[clamp(2.25rem,6vw,4rem)] tabular-nums">{period}</p>
                  <h3 className="mt-2 flex flex-wrap items-center gap-3 text-xl font-semibold">
                    {title}
                    {upcoming && (
                      <span className="rounded-[3px] border border-line-strong px-2 py-px text-sm font-medium">Goal</span>
                    )}
                  </h3>
                  <p className="mt-1.5 max-w-[54ch] text-muted">{description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
