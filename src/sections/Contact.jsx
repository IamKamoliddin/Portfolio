import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import ContactForm from '../components/ContactForm.jsx';
import Lanterns from '../components/Lanterns.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Skyline from '../components/Skyline.jsx';
import StarMark from '../components/StarMark.jsx';
import StarSky from '../components/StarSky.jsx';
import TechIcon from '../components/TechIcon.jsx';
import Tilt from '../components/Tilt.jsx';
import { useLocalTime } from '../hooks/useLocalTime.js';
import { contactEndpoint } from '../lib/contactForm.js';
import { describeOffset, minutesAheadOfVisitor } from '../lib/tashkentTime.js';
import { personalInfo } from '../data/personalInfo.js';

const { contact, links, location, name } = personalInfo;

const lastPart = (url) => url.replace(/\/+$/, '').split('/').pop();
const channels = [
  { icon: 'github', label: 'GitHub', href: links.github, handle: (url) => lastPart(url) },
  { icon: 'linkedin', label: 'LinkedIn', href: links.linkedin, handle: () => name },
  { icon: 'telegram', label: 'Telegram', href: links.telegram, handle: (url) => `@${lastPart(url)}` },
].filter(({ href }) => href);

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

  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-[6px] border border-line-strong bg-surface px-5 font-semibold transition-colors hover:border-ink hover:bg-surface-2"
    >
      <Icon className="size-5" aria-hidden="true" />
      <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
    </button>
  );
}

/** A glazed tile with the brand's mark set in an eight-point star. */
function Channel({ icon, label, href, handle }) {
  return (
    <Tilt max={9} className="h-full">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="channel tilt-light group flex h-full items-center gap-4 rounded-card border border-line bg-surface p-4 sm:flex-col sm:items-start sm:gap-6 sm:p-6"
      >
        <span className="relative grid size-14 shrink-0 place-items-center sm:size-[4.5rem]">
          <StarMark className="absolute inset-0 size-full text-gold transition-transform duration-700 ease-out-soft group-hover:rotate-[135deg]" />
          <span className="relative text-[#241900]">
            <TechIcon name={icon} className="size-5 sm:size-7" />
          </span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="display block text-xl sm:text-2xl">{label}</span>
          <span className="block truncate text-muted">{handle(href)}</span>
          <span className="sr-only">(opens in a new tab)</span>
        </span>
        <ArrowUpRight
          className="size-6 shrink-0 text-muted transition-[translate,color] duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent sm:absolute sm:right-5 sm:top-5"
          aria-hidden="true"
        />
      </a>
    </Tilt>
  );
}

export default function Contact() {
  const time = useLocalTime(location.timeZone);
  const minutes = minutesAheadOfVisitor(location.timeZone);

  return (
    <section id="contact" aria-labelledby="contact-title" className="deep twilight relative overflow-hidden">
      <StarSky className="star-sky absolute inset-x-0 top-0 h-[78%] w-full" />
      <Lanterns className="absolute inset-0" />
      <Skyline className="skyline absolute inset-x-0 bottom-0" />
      <div aria-hidden="true" className="battlement absolute inset-x-0 top-0" />

      <div className="shell relative pt-[clamp(5rem,9vw,7.5rem)]">
        <SectionHeading
          id="contact-title"
          title={contact.headline}
          accent={contact.headline.split(' ').at(-1)}
          large
        >
          {contact.intro}
        </SectionHeading>

        {links.email && (
          <Reveal className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" tip={0}>
            <a
              href={`mailto:${links.email}`}
              className="button-3d inline-flex min-h-14 min-w-0 items-center justify-center gap-3 rounded-[6px] bg-accent px-4 font-semibold text-on-accent transition-[translate,box-shadow] duration-200 xs:text-lg sm:px-7"
            >
              <Mail className="size-5 shrink-0" aria-hidden="true" />
              <span className="min-w-0 wrap-anywhere">{links.email}</span>
            </a>
            <CopyEmail />
          </Reveal>
        )}

        <ul className="fold-grid mt-8 grid gap-3 sm:grid-cols-3 sm:gap-5">
          {channels.map((channel, index) => (
            <li key={channel.icon}>
              <Reveal delay={index * 0.1} className="h-full">
                <Channel {...channel} />
              </Reveal>
            </li>
          ))}
        </ul>

        {contactEndpoint && (
          <Reveal className="mt-8 max-w-3xl">
            <ContactForm />
          </Reveal>
        )}

        <p className="mt-8 text-muted">
          It’s <span className="font-semibold tabular-nums text-ink">{time}</span> in {location.city},{' '}
          {minutes === 0 ? 'the same time as yours' : describeOffset(minutes)}.
        </p>
      </div>
    </section>
  );
}
