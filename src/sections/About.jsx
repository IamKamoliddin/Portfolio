import { BookOpen, Compass, GraduationCap, Plane } from 'lucide-react';
import Globe from '../components/Globe.jsx';
import Reveal from '../components/Reveal.jsx';
import ScrollLitText from '../components/ScrollLitText.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import StarMark from '../components/StarMark.jsx';
import StarSky from '../components/StarSky.jsx';
import Tilt from '../components/Tilt.jsx';
import { useLocalTime } from '../hooks/useLocalTime.js';
import { personalInfo } from '../data/personalInfo.js';

const icons = { study: GraduationCap, interests: Compass, learning: BookOpen, travel: Plane };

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
        className="relative mx-auto mt-3 aspect-square w-[min(100%,30rem)]"
      />
      <figcaption className="relative flex flex-wrap items-baseline justify-between gap-x-6 px-6 pb-5 pt-3">
        <span className="font-semibold">
          {location.city}, {location.country}
        </span>
        <span className="tabular-nums text-muted">{time} local time</span>
      </figcaption>
    </figure>
  );
}

const tones = ['lapis', 'plum', 'rose', 'indigo'];

function Fact({ icon, field, value, tone }) {
  const Icon = icons[icon];
  return (
    <Tilt max={8} className="h-full">
      <div className={`fact tone-${tone} tilt-light group flex h-full items-center gap-4 p-5`}>
        <span className="relative grid size-[4.25rem] shrink-0 place-items-center">
          <StarMark className="absolute inset-0 size-full text-gold transition-transform duration-700 ease-out-soft group-hover:rotate-[135deg]" />
          {Icon && <Icon className="relative size-7 text-[#241900]" aria-hidden="true" />}
        </span>
        <div className="min-w-0">
          <p className="text-[0.9375rem] text-muted">{field}</p>
          <p className="font-semibold leading-snug">{value}</p>
        </div>
      </div>
    </Tilt>
  );
}

export default function About() {
  const { facts, paragraphs } = personalInfo.about;
  const [lead, ...rest] = paragraphs;

  return (
    <section id="about" aria-labelledby="about-title" className="girih girih-right">
      <div className="shell section-space">
        <div className="fold-grid grid items-center gap-x-10 gap-y-10 md:grid-cols-[1.15fr_1fr] lg:gap-x-16">
          <div className="max-w-[62ch]">
            <SectionHeading id="about-title" title="A little about me." accent="me" />
            <ScrollLitText
              text={lead}
              className="mt-8 text-[clamp(1.25rem,2.3vw,1.625rem)] font-medium leading-[1.42] tracking-[-0.01em]"
            />
            {rest.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-muted">
                {paragraph}
              </p>
            ))}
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
