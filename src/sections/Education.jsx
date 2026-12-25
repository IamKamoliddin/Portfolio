import { CalendarDays, Cpu, MapPin, ScrollText } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import StarMark from '../components/StarMark.jsx';
import StarSky from '../components/StarSky.jsx';
import StudyPortal from '../components/StudyPortal.jsx';
import { personalInfo } from '../data/personalInfo.js';

export default function Education() {
  const { university, field, degree, status, location, start } = personalInfo.education;
  const facts = [
    [Cpu, 'Field', field],
    [ScrollText, 'Degree', `${degree} (${status.toLowerCase().replaceAll(' ', '\u00a0')})`],
    [CalendarDays, 'Started', start],
    [MapPin, 'Location', location],
  ];

  return (
    <section id="education" data-nav-section="journey" aria-labelledby="education-title">
      <div className="shell pb-[clamp(4.5rem,10vw,8rem)]">
        <Reveal>
          <div className="deep lapis fold-grid relative grid items-center gap-x-10 gap-y-9 overflow-hidden rounded-card border border-line px-5 pt-8 shadow-card sm:px-10 sm:pt-10 md:grid-cols-[1.3fr_1fr] md:pt-0 lg:gap-x-16 lg:px-14">
            <StarSky className="absolute inset-0 size-full" />
            <div className="relative min-w-0 md:py-12">
              <h2 id="education-title" className="text-lg font-medium text-accent">
                Education
              </h2>
              <p className="display raised mt-2 text-[clamp(1.75rem,3.7vw,2.75rem)] text-balance">
                {university}
              </p>
              <dl className="mt-7 grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {facts.map(([Icon, label, value]) => (
                  <div key={label} className="study-fact group grid min-h-[4.75rem] content-center py-3 pr-3">
                    <dt className="text-[0.9375rem] text-muted">{label}</dt>
                    <dd className="font-semibold leading-snug">
                      {value}
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center"
                      >
                        <StarMark className="absolute inset-0 size-full text-gold transition-transform duration-700 ease-out-soft group-hover:rotate-[135deg]" />
                        <Icon className="relative size-5 text-[#241900]" />
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <StudyPortal className="relative mx-auto w-[min(100%,21rem)] self-end md:w-full md:pt-10" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
