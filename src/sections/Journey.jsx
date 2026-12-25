import { useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';
import JourneyScene from '../components/JourneyScene.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import StarMark from '../components/StarMark.jsx';
import { journey } from '../data/journey.js';

const COUNT = journey.length;
const stopAt = (index) => (index + 0.5) / COUNT;
/** The road swings from side to side and turns at every stop. In percent. */
const roadX = (t) => 50 - 42 * Math.cos(Math.PI * COUNT * (t - stopAt(0)));
const road = Array.from(
  { length: 121 },
  (_, i) => `${i ? 'L' : 'M'}${roadX(i / 120).toFixed(2)} ${(i / 1.2).toFixed(2)}`,
).join('');
// The road is only travelled up to today. What lies ahead stays dashed.
const today = stopAt(journey.filter(({ upcoming }) => !upcoming).length - 1);

function Road({ dashed = false, width = 6, className }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`absolute inset-0 size-full overflow-visible ${className}`}
    >
      <path
        d={road}
        fill="none"
        stroke="currentColor"
        strokeWidth={dashed ? 2.5 : width}
        strokeDasharray={dashed ? '3 11' : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function Journey() {
  const roadRef = useRef(null);
  const still = useReducedMotion();
  const [reached, setReached] = useState(-1);
  const { scrollYProgress } = useScroll({ target: roadRef, offset: ['start 62%', 'end 62%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const travelled = useTransform(smooth, (value) => (still ? today : Math.min(today, Math.max(0, value))));
  const clip = useTransform(travelled, (t) => `inset(-1% -20% ${100 - t * 100}% -20%)`);
  const left = useTransform(travelled, (t) => `${roadX(t)}%`);
  const top = useTransform(travelled, (t) => `${t * 100}%`);
  useMotionValueEvent(travelled, 'change', (t) =>
    setReached(journey.findLastIndex((_, index) => t >= stopAt(index) - 0.01)),
  );
  const lit = (index) => (still ? !journey[index].upcoming : index <= reached);

  return (
    <section id="journey" aria-labelledby="journey-title" className="voyage girih girih-left">
      <div className="shell section-space !pb-16">
        <SectionHeading id="journey-title" title="My journey" accent="journey">
          How I got here, and where I want to go next.
        </SectionHeading>

        <div className="relative mt-8 md:mt-10">
          <div
            ref={roadRef}
            aria-hidden="true"
            className="absolute inset-y-0 left-1 w-9 md:left-1/2 md:w-28 md:-translate-x-1/2 lg:w-40"
          >
            <Road width={22} className="text-[var(--road)]" />
            <Road dashed className="text-line-strong" />
            <m.div className="absolute inset-0" style={{ clipPath: clip }}>
              <Road width={20} className="text-gold opacity-25" />
              <Road width={9} className="text-gold" />
            </m.div>
            {journey.map(({ period, upcoming }, index) => (
              <span
                key={period}
                className="absolute -translate-1/2"
                style={{ left: `${roadX(stopAt(index))}%`, top: `${stopAt(index) * 100}%` }}
              >
                <StarMark
                  hollow={!lit(index)}
                  className={`size-8 transition-[rotate,scale,color] duration-700 md:size-11 ${
                    lit(index) ? 'rotate-[135deg] text-gold' : 'text-line-strong'
                  } ${upcoming ? 'md:size-12' : ''}`}
                />
              </span>
            ))}
            <m.span className="traveller absolute -translate-1/2" style={{ left, top }}>
              <StarMark className="size-6 text-[#fff3d0]" />
            </m.span>
          </div>

          <ol className="relative grid auto-rows-fr">
            {journey.map(({ period, scene, title, description, upcoming }, index) => {
              const flip = index % 2 === 1;
              return (
                <li
                  key={period}
                  className="grid content-center gap-y-5 py-7 pl-16 md:grid-cols-[1fr_7rem_1fr] md:items-center md:py-5 md:pl-0 lg:grid-cols-[1fr_10rem_1fr] lg:gap-x-8"
                >
                  <Reveal className={`md:row-start-1 ${flip ? 'md:col-start-3' : 'md:col-start-1'}`}>
                    <JourneyScene
                      scene={scene}
                      planned={upcoming}
                      className={`w-full max-w-[17rem] transition-[opacity,filter] duration-1000 md:max-w-[24rem] ${
                        flip ? '' : 'md:ml-auto'
                      } ${lit(index) || upcoming ? '' : 'opacity-60 saturate-50'}`}
                    />
                  </Reveal>
                  <Reveal
                    delay={0.12}
                    className={`md:row-start-1 ${flip ? 'md:col-start-1 md:text-right' : 'md:col-start-3'}`}
                  >
                    <p
                      className={`display raised text-[clamp(2.25rem,5.4vw,4.25rem)] !leading-none tabular-nums ${
                        lit(index) ? 'raised-gold' : 'raised-off'
                      }`}
                    >
                      {period}
                    </p>
                    <h3
                      className={`mt-4 flex flex-wrap items-center gap-3 text-xl font-semibold lg:text-2xl ${
                        flip ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      {title}
                      {upcoming && (
                        <span className="rounded-full bg-gold px-3 py-0.5 text-sm font-semibold text-[#241900]">
                          Goal
                        </span>
                      )}
                    </h3>
                    <p className={`mt-2 max-w-[40ch] text-muted lg:text-lg ${flip ? 'md:ml-auto' : ''}`}>
                      {description}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
