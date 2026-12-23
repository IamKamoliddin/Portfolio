import Reveal from '../components/Reveal.jsx';
import ScrollLitText from '../components/ScrollLitText.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Tilt from '../components/Tilt.jsx';
import { personalInfo } from '../data/personalInfo.js';

/** Personal facts printed the way a notebook prints a small DataFrame. */
function ProfileCell() {
  const { about, firstName } = personalInfo;
  return (
    <figure className="card tilt-light overflow-hidden shadow-card font-mono text-[0.875rem] leading-6">
      <div className="border-b border-line bg-surface-2 px-5 py-3.5" aria-hidden="true">
        <span className="text-accent">profile</span>.loc[
        <span className="text-muted">"{firstName.toLowerCase()}"</span>]
      </div>
      <dl className="px-5 py-2">
        {about.facts.map(({ field, value }) => (
          <div
            key={field}
            className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3 last:border-b-0"
          >
            <dt className="text-muted">{field}</dt>
            <dd className="min-w-0">{value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export default function About() {
  const [lead, ...rest] = personalInfo.about.paragraphs;

  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line">
      <div className="shell section-space">
        <SectionHeading id="about-title" title="A little about me." />
        <div className="mt-10 grid items-start gap-x-16 gap-y-10 lg:mt-14 lg:grid-cols-[1.25fr_1fr]">
          <div className="max-w-[62ch]">
            <ScrollLitText
              text={lead}
              className="text-[clamp(1.375rem,2.9vw,1.9375rem)] font-medium leading-[1.38] tracking-[-0.01em]"
            />
            {rest.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <Reveal delay={0.1}>
            <Tilt max={7}>
              <ProfileCell />
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
