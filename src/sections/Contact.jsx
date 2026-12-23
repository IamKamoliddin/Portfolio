import { Fragment, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import ContactForm from '../components/ContactForm.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import TechIcon from '../components/TechIcon.jsx';
import TileField from '../components/TileField.jsx';
import { contactEndpoint } from '../lib/contactForm.js';
import { describeOffset, minutesAheadOfVisitor } from '../lib/tashkentTime.js';
import { personalInfo } from '../data/personalInfo.js';

const { contact, links, location } = personalInfo;

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
    } catch {
      /* Clipboard blocked: the address is still visible and linked. */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Email copied' : 'Copy email address'}
      className="grid size-11 shrink-0 place-items-center rounded-[4px] text-muted transition-colors hover:bg-surface-2 hover:text-ink"
    >
      {copied ? <Check className="size-5 text-accent" /> : <Copy className="size-5" />}
    </button>
  );
}

function Channel({ icon, label, href, text, children }) {
  return (
    <li className="flex min-h-[4.5rem] items-center gap-4 border-t sm:gap-5 sm:text-lg border-line last:border-b">
      <span className="text-muted">{icon}</span>
      {href ? (
        <a
          href={href}
          className="group flex min-h-11 min-w-0 flex-1 items-center gap-2 font-medium transition-colors hover:text-accent"
          {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
        >
          <span className="min-w-0 wrap-anywhere">
            {/* Long addresses may only break before the @. */}
            {text
              ? text.split('@').map((part, index) => (
                  <Fragment key={part}>
                    {index > 0 && (
                      <>
                        <wbr />@
                      </>
                    )}
                    {part}
                  </Fragment>
                ))
              : label}
          </span>
          {href.startsWith('http') && (
            <>
              <span className="sr-only">(opens in a new tab)</span>
              <ArrowUpRight
                className="ml-auto size-5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </a>
      ) : (
        <span className="flex flex-1 justify-between gap-4">
          <span className="font-medium">{label}</span>
          <span className="text-muted">Coming soon</span>
        </span>
      )}
      {children}
    </li>
  );
}

export default function Contact() {
  const offset = describeOffset(minutesAheadOfVisitor(location.timeZone));

  return (
    <section id="contact" aria-labelledby="contact-title" className="deep relative overflow-hidden">
      <div aria-hidden="true" className="tile-band absolute inset-x-0 bottom-0 h-40">
        <TileField />
      </div>
      <div className="shell section-space relative grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.1fr]">
        <div className={contactEndpoint ? '' : 'contents'}>
          <SectionHeading id="contact-title" title={contact.headline} large>
            {contact.intro}
          </SectionHeading>
          <Reveal>
            <ul className={contactEndpoint ? 'mt-9' : 'lg:mt-2'}>
              <Channel
                icon={<Mail className="size-5" aria-hidden="true" />}
                label="Email"
                text={links.email}
                href={links.email && `mailto:${links.email}`}
              >
                {links.email && <CopyEmail />}
              </Channel>
              {['github', 'linkedin', 'telegram'].map((key) => (
                <Channel
                  key={key}
                  icon={<TechIcon name={key} />}
                  label={{ github: 'GitHub', linkedin: 'LinkedIn', telegram: 'Telegram' }[key]}
                  href={links[key]}
                />
              ))}
            </ul>
            <p className="mt-5 text-[0.9375rem] text-muted">
              {location.city} is {offset}.
            </p>
          </Reveal>
        </div>
        {contactEndpoint && (
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        )}
      </div>
    </section>
  );
}
