import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';
import { Moon, Sun, Sunrise, Sunset } from 'lucide-react';
import Camel from '../components/Camel.jsx';
import Compass from '../components/Compass.jsx';
import JourneyScene from '../components/JourneyScene.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import StarMark from '../components/StarMark.jsx';
import { journey } from '../data/journey.js';

// The trip takes one day: every stop has its own time and light.
const times = {
  start: ['dawn', Sunrise],
  foundations: ['day', Sun],
  data: ['dusk', Sunset],
  ahead: ['night', Moon],
};
const timeOf = (scene) => times[scene] ?? times.foundations;
const thisYear = String(new Date().getFullYear());

const COUNT = journey.length;
const stopAt = (index) => (index + 0.5) / COUNT;
/** The road swings from side to side and turns at every stop. In percent. */
const roadX = (t) => 50 - 42 * Math.cos(Math.PI * COUNT * (t - stopAt(0)));
const road = Array.from(
  { length: 121 },
  (_, i) => `${i ? 'L' : 'M'}${roadX(i / 120).toFixed(2)} ${(i / 1.2).toFixed(2)}`,
).join('');
// The camel waits a little way down the road, clear of the heading.
const START = 0.035;
// The road is only travelled up to today. What lies ahead stays dashed.
const today = stopAt(journey.filter(({ upcoming }) => !upcoming).length - 1);

/** `kind` sets the width and dashes of the line: see .road in index.css. */
function Road({ kind, className }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`road road-${kind} absolute inset-0 size-full overflow-visible ${className}`}
    >
      <path
        d={road}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Year, title and text of one stop, in the light of its time of day. */
function Milestone({ stop, lit, flip }) {
  const { period, scene, title, description, topics = [], upcoming } = stop;
  const badge = upcoming ? 'Goal' : period === thisYear ? 'Now' : null;
  return (
    <div className={`milestone time-${timeOf(scene)[0]} ${flip ? 'milestone-flip' : ''}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p
          className={`display raised text-[clamp(2.25rem,5vw,4rem)] !leading-none tabular-nums ${
            lit ? 'raised-gold' : 'raised-off'
          }`}
        >
          {period}
        </p>
        {badge && (
          <span className="rounded-full bg-gold px-3 py-0.5 text-sm font-semibold text-[#241900]">
            {badge}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-xl font-semibold lg:text-2xl">{title}</h3>
      <p className="mt-2 max-w-[44ch] text-muted lg:text-lg">{description}</p>
      {topics.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {topics.map((topic) => (
            <li key={topic} className="topic">
              <StarMark className="size-3 shrink-0 text-gold" />
              {topic}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Journey() {
  const roadRef = useRef(null);
  const still = useReducedMotion();
  const [reached, setReached] = useState(-1);
  const { scrollYProgress } = useScroll({ target: roadRef, offset: ['start 62%', 'end 62%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const travelled = useTransform(smooth, (value) =>
    still ? today : Math.min(today, Math.max(START, value)),
  );
  const clip = useTransform(travelled, (t) => `inset(-1% -20% ${100 - t * 100}% -20%)`);
  const left = useTransform(travelled, (t) => `${roadX(t)}%`);
  const top = useTransform(travelled, (t) => `${t * 100}%`);
  const needle = useTransform(smooth, [0, 1], still ? [40, 40] : [-50, 310]);
  // The camel looks where the road leads: it turns round at every stop.
  const facing = useTransform(travelled, (t) =>
    Math.sin(Math.PI * COUNT * (t + 0.004 - stopAt(0))) >= 0 ? 1 : -1,
  );
  const camelRef = useRef(null);
  const resting = useRef(0);
  useMotionValueEvent(travelled, 'change', (t) => {
    setReached(journey.findLastIndex((_, index) => t >= stopAt(index) - 0.01));
    camelRef.current?.classList.add('walking');
    clearTimeout(resting.current);
    resting.current = setTimeout(() => camelRef.current?.classList.remove('walking'), 180);
  });
  useEffect(() => () => clearTimeout(resting.current), []);
  const lit = (index) => (still ? !journey[index].upcoming : index <= reached);

  return (
    <section id="journey" aria-labelledby="journey-title" className="voyage girih girih-left overflow-x-clip">
      <div className="shell section-space !pb-16">
        <div className="flex items-center justify-between gap-8">
          <SectionHeading id="journey-title" title="My journey" accent="journey">
            How I got here, and where I want to go next.
          </SectionHeading>
          <Compass turn={needle} className="hidden shrink-0 sm:block sm:w-36 lg:w-52" />
        </div>

        <div className="relative mt-8 md:mt-10">
          <div
            ref={roadRef}
            aria-hidden="true"
            className="absolute inset-y-0 left-1 w-9 md:left-1/2 md:w-28 md:-translate-x-1/2 lg:w-40"
          >
            <Road kind="edge" className="text-line-strong opacity-60" />
            <Road kind="bed" className="text-[var(--road)]" />
            <Road kind="dots" className="text-line-strong" />
            <m.div className="absolute inset-0" style={{ clipPath: clip }}>
              <Road kind="edge" className="text-[#ffce6b]" />
              <Road kind="bed" className="text-[#2d50de]" />
              <Road kind="dots" className="text-[#ffdf96]" />
            </m.div>
            {journey.map(({ period, scene }, index) => {
              const Icon = timeOf(scene)[1];
              return (
                <span
                  key={period}
                  className={`stop ${lit(index) ? 'stop-lit' : ''}`}
                  style={{ left: `${roadX(stopAt(index))}%`, top: `${stopAt(index) * 100}%` }}
                >
                  <StarMark hollow={!lit(index)} className="stop-star" />
                  <Icon className="relative size-4 md:size-7" />
                </span>
              );
            })}
            <m.span ref={camelRef} className="traveller" style={{ left, top }}>
              <m.span className="block" style={{ scaleX: facing }}>
                <Camel className="w-full" />
              </m.span>
            </m.span>
          </div>

          <ol className="relative grid auto-rows-fr">
            {journey.map((stop, index) => {
              const { period, scene, upcoming } = stop;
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
                    className={`md:row-start-1 ${flip ? 'md:col-start-1' : 'md:col-start-3'}`}
                  >
                    <Milestone stop={stop} lit={lit(index)} flip={flip} />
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
