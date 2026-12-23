import { GraduationCap } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import Tilt from '../components/Tilt.jsx';
import { personalInfo } from '../data/personalInfo.js';

export default function Education() {
  const { university, field, degree, status, location, start } = personalInfo.education;
  const facts = [
    ['Field', field],
    ['Degree', `${degree} (${status.toLowerCase()})`],
    ['Started', start],
    ['Location', location],
  ];

  return (
    <section id="education" data-nav-section="journey" aria-labelledby="education-title">
      <div className="shell pb-[clamp(4.5rem,10vw,8rem)]">
        <Reveal>
          <Tilt max={3}>
            <div className="card tilt-light grid gap-x-14 gap-y-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <div>
                <GraduationCap className="size-8 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <h2 id="education-title" className="mt-4 text-muted">
                  Education
                </h2>
                <p className="display mt-1 text-[clamp(1.5rem,3.4vw,2.25rem)]">{university}</p>
              </div>
              <dl className="grid gap-x-10 sm:grid-cols-2">
                {facts.map(([label, value]) => (
                  <div key={label} className="border-t border-line py-4">
                    <dt className="text-[0.9375rem] text-muted">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
