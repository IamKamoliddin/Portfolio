import * as m from 'framer-motion/m';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import Button from '../components/Button.jsx';
import HeroStage from '../components/HeroStage.jsx';
import SocialLink from '../components/SocialLink.jsx';
import { useLocalTime } from '../hooks/useLocalTime.js';
import { personalInfo } from '../data/personalInfo.js';

const ease = [0.2, 0.7, 0.2, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

/** Letters tip up into place one after another. */
function NameLine({ children, delay }) {
  return (
    <span className="block whitespace-nowrap [perspective:900px]">
      {[...children].map((letter, index) => (
        <m.span
          key={index}
          className="inline-block origin-bottom will-change-transform"
          initial={{ opacity: 0, y: '45%', rotateX: -95 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.85, delay: delay + index * 0.045, ease }}
        >
          {letter}
        </m.span>
      ))}
    </span>
  );
}

function LocalTime({ timeZone }) {
  return <span className="tabular-nums">{useLocalTime(timeZone)} local time</span>;
}

export default function Hero() {
  const { name, role, firstName, lastName, hero, location, availability, links, cvUrl } = personalInfo;

  return (
    <section id="home" aria-labelledby="hero-title" className="relative scroll-mt-20 overflow-hidden">
      <div className="shell pointer-events-none relative z-10 flex flex-col justify-center pt-10 lg:min-h-[min(46rem,calc(100dvh-4rem))] lg:py-14">
        <div className="pointer-events-auto min-w-0 lg:max-w-[40rem]">
          <m.p {...rise(0.35)} className="text-lg font-medium text-accent">
            {role}
          </m.p>

          <h1
            id="hero-title"
            aria-label={name}
            className="mt-3 text-[clamp(2.25rem,10.6vw,4.875rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.035em] [font-stretch:120%] lg:text-[clamp(3.5rem,6vw,4.875rem)]"
          >
            <NameLine delay={0.05}>{firstName}</NameLine>
            <NameLine delay={0.3}>{lastName}</NameLine>
          </h1>

          <m.p
            {...rise(0.5)}
            className="mt-6 max-w-[24ch] text-[clamp(1.375rem,3.2vw,1.875rem)] font-medium leading-[1.25] tracking-[-0.01em] text-balance"
          >
            {hero.headline}
          </m.p>
          <m.p {...rise(0.58)} className="mt-4 max-w-[52ch] text-muted">
            {hero.description}
          </m.p>

          <m.div {...rise(0.66)} className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <Button href="#projects">
              Explore My Work
              <ArrowDown
                className="size-4 transition-transform group-hover/button:translate-y-0.5"
                aria-hidden="true"
              />
            </Button>
            <Button variant="secondary" href="#contact">
              Contact Me
            </Button>
            {cvUrl && (
              <Button variant="secondary" href={cvUrl} download>
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </Button>
            )}
          </m.div>

          <m.div {...rise(0.74)} className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-1">
            <SocialLink icon="github" label="GitHub" href={links.github} />
            <SocialLink icon="linkedin" label="LinkedIn" href={links.linkedin} />
          </m.div>

          <m.div {...rise(0.82)} className="mt-4 flex flex-col gap-1.5 text-[0.9375rem]">
            {availability.show && (
              <p className="flex items-center gap-2.5 font-medium">
                <span className="mx-1 size-2 rounded-full bg-accent" aria-hidden="true" />
                {availability.label}
              </p>
            )}
            <p className="flex flex-wrap items-center gap-x-2.5 text-muted">
              <MapPin className="size-4" aria-hidden="true" />
              {location.city}, {location.country}
              <LocalTime timeZone={location.timeZone} />
            </p>
          </m.div>
        </div>
      </div>
      <HeroStage />
    </section>
  );
}
