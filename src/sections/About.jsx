import { Hand, Lightbulb, Rocket } from 'lucide-react';
import FactScene from '../components/FactScene.jsx';
import Globe from '../components/Globe.jsx';
import Reveal from '../components/Reveal.jsx';
import ScrollLitText from '../components/ScrollLitText.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import StarMark from '../components/StarMark.jsx';
import StarSky from '../components/StarSky.jsx';
import Tilt from '../components/Tilt.jsx';
import { useLocalTime } from '../hooks/useLocalTime.js';
import { personalInfo } from '../data/personalInfo.js';

function Home() {
  const { location } = personalInfo;
  const time = useLocalTime(location.timeZone);
  return (
    <figure className="deep lapis relative overflow-hidden rounded-card border border-line shadow-card">
      <StarSky className="absolute inset-0 size-full" />
      <Globe
        latitude={location.latitude}
        longitude={location.longitude}
        label={location.city}
        className="relative mx-auto aspect-square w-[min(100%,34rem)]"
      />
      <figcaption className="relative flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t border-line bg-surface/60 px-5 py-4 sm:px-6">
        <span>
          <span className="display block text-[2rem] leading-none tabular-nums">{time}</span>
          <span className="mt-1.5 block font-semibold">
            {location.city}, {location.country}
          </span>
        </span>
        <span className="text-[0.9375rem] leading-snug text-muted">
          <span className="block">Gold lights: where it’s night now</span>
          <span className="globe-hint mt-1 flex items-center gap-1.5">
            <Hand className="size-4" aria-hidden="true" />
            Drag the globe to turn it
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

const tones = ['lapis', 'plum', 'rose', 'indigo'];

function Fact({ icon, field, value, tone }) {
  return (
    <Tilt max={8} className="h-full">
      <div className={`fact tone-${tone} tilt-light flex h-full sm:flex-col`}>
        <FactScene name={icon} />
        <div className="min-w-0 flex-1 self-center px-4 py-4 sm:self-stretch sm:px-5 sm:pb-5">
          <p className="text-[0.9375rem] text-muted">{field}</p>
          <p className="mt-0.5 text-lg font-semibold leading-snug">{value}</p>
        </div>
      </div>
    </Tilt>
  );
}

const marks = [Lightbulb, Rocket];

/** A paragraph hanging on a gold thread, with a star for its knot. */
function Thought({ index, children }) {
  const Icon = marks[index % marks.length];
  return (
    <li className="thought">
      <span aria-hidden="true" className="relative grid size-12 shrink-0 place-items-center">
        <StarMark className="absolute inset-0 size-full translate-y-1 text-[#a8640f]" />
        <StarMark className="absolute inset-0 size-full text-gold" />
        <Icon className="relative size-5 text-[#241900]" />
      </span>
      <p className="text-muted">{children}</p>
    </li>
  );
}

export default function About() {
  const { facts, highlights, paragraphs } = personalInfo.about;
  const [lead, ...rest] = paragraphs;

  return (
    <section id="about" aria-labelledby="about-title" className="girih girih-right">
      <div className="shell section-space">
        <div className="fold-grid grid items-center gap-x-10 gap-y-10 md:grid-cols-[1.15fr_1fr] lg:gap-x-16">
          <div className="max-w-[62ch]">
            <SectionHeading id="about-title" title="A little about me." accent="me" />
            <ScrollLitText
              text={lead}
              highlights={highlights}
              className="mt-8 text-[clamp(1.25rem,2.3vw,1.625rem)] font-medium leading-[1.42] tracking-[-0.01em]"
            />
            <ul className="mt-8">
              {rest.map((paragraph, index) => (
                <Thought key={paragraph} index={index}>
                  {paragraph}
                </Thought>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1}>
            <Home />
          </Reveal>
        </div>
        <ul className="fold-grid mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
          {facts.map((fact, index) => (
            <li key={fact.field}>
              <Reveal delay={index * 0.07} className="h-full">
                <Fact {...fact} tone={tones[index % tones.length]} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
