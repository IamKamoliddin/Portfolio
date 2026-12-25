import * as m from 'framer-motion/m';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import Button from '../components/Button.jsx';
import HeroStage from '../components/HeroStage.jsx';
import SkillRibbon from '../components/SkillRibbon.jsx';
import StarMark from '../components/StarMark.jsx';
import StarSky from '../components/StarSky.jsx';
import TechIcon from '../components/TechIcon.jsx';
import SkyButton from '../components/SkyButton.jsx';
import { useSky } from '../hooks/useSky.js';
import { useLocalTime } from '../hooks/useLocalTime.js';
import { personalInfo } from '../data/personalInfo.js';

const ease = [0.2, 0.7, 0.2, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

/** Square icon link. Hidden until its URL has been provided. */
function ProfileLink({ icon, label, href }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={label}
      className="hero-link grid size-12 place-items-center rounded-[4px]"
    >
      <TechIcon name={icon} className="size-5" />
      <span className="sr-only">{label} (opens in a new tab)</span>
    </a>
  );
}

/** Letters tip up into place one after another. */
function NameLine({ children, delay, className = '' }) {
  return (
    <span className={`block whitespace-nowrap [perspective:900px] ${className}`}>
      {[...children].map((letter, index) => (
        <m.span
          key={index}
          className="name-letter inline-block origin-bottom will-change-transform"
          initial={{ opacity: 0, y: '45%', rotateX: -95 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.85, delay: delay + index * 0.045, ease }}
        >
          <span>{letter}</span>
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
  const sky = useSky(location);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative scroll-mt-20 overflow-clip pb-20">
      <div className="dusk girih girih-left relative" data-sky={sky.phase}>
        <StarSky className="hero-stars pointer-events-none absolute inset-0 size-full" />
        <div className="shell pointer-events-none relative z-10 flex flex-col justify-center hero-copy">
          <div className="hero-text pointer-events-auto min-w-0">
            <m.div {...rise(0.35)} className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="flex items-center gap-2 text-lg font-medium text-accent">
                <StarMark className="size-4 text-gold" />
                {role}
              </p>
              {availability.show && (
                <p className="hero-badge inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium">
                  <span className="hero-pulse size-2 rounded-full" aria-hidden="true" />
                  {availability.label}
                </p>
              )}
            </m.div>

            <h1
              id="hero-title"
              aria-label={name}
              className="hero-name raised mt-3 font-extrabold uppercase leading-[0.98] tracking-[-0.035em] [font-stretch:120%]"
            >
              <NameLine delay={0.05}>{firstName}</NameLine>
              <NameLine delay={0.3} className="raised-gold">
                {lastName}
              </NameLine>
            </h1>

            <m.p
              {...rise(0.5)}
              className="hero-headline mt-5 max-w-[24ch] text-[clamp(1.375rem,3.2vw,1.875rem)] font-medium leading-[1.25] tracking-[-0.01em] text-balance"
            >
              {hero.headline}
            </m.p>
            <m.p {...rise(0.58)} className="hero-description mt-4 max-w-[52ch] text-muted">
              {hero.description}
            </m.p>

            <m.div {...rise(0.66)} className="hero-actions mt-7 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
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
              <div className="flex gap-3">
                <ProfileLink icon="github" label="GitHub" href={links.github} />
                <ProfileLink icon="linkedin" label="LinkedIn" href={links.linkedin} />
              </div>
            </m.div>

            <m.div
              {...rise(0.76)}
              className="hero-status mt-5 flex flex-wrap items-center gap-x-5 text-[0.9375rem]"
            >
              <p className="flex items-center gap-2 text-muted">
                <MapPin className="size-4 text-accent" aria-hidden="true" />
                {location.city}, {location.country}
                <LocalTime timeZone={location.timeZone} />
              </p>
              <SkyButton sky={sky} />
            </m.div>
          </div>
        </div>
        <HeroStage sky={sky.phase} />
      </div>
      <SkillRibbon />
    </section>
  );
}
