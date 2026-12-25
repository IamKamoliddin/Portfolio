import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import ChannelCard from '../components/ChannelCard.jsx';
import ContactForm from '../components/ContactForm.jsx';
import Lanterns, { Lantern } from '../components/Lanterns.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Skyline from '../components/Skyline.jsx';
import StarSky from '../components/StarSky.jsx';
import { useLocalTime } from '../hooks/useLocalTime.js';
import { contactEndpoint } from '../lib/contactForm.js';
import { describeOffset, minutesAheadOfVisitor } from '../lib/tashkentTime.js';
import { personalInfo } from '../data/personalInfo.js';

const { contact, links, location, name } = personalInfo;

const lastPart = (url) => url.replace(/\/+$/, '').split('/').pop();
const channels = [
  {
    icon: 'github',
    label: 'GitHub',
    action: 'See my code',
    href: links.github,
    handle: (url) => lastPart(url),
  },
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    action: 'Connect',
    href: links.linkedin,
    handle: () => name,
  },
  {
    icon: 'telegram',
    label: 'Telegram',
    action: 'Message me',
    href: links.telegram,
    handle: (url) => `@${lastPart(url)}`,
  },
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

/** The most lanterns a visitor can have in the sky at once. */
const MOST = 12;

export default function Contact() {
  const time = useLocalTime(location.timeZone);
  const minutes = minutesAheadOfVisitor(location.timeZone);
  const [lit, setLit] = useState([]);
  const nextId = useRef(0);

  const lightLantern = () => {
    const id = nextId.current++;
    const lantern = {
      id,
      left: 46 + Math.random() * 7,
      drift: (Math.random() - 0.5) * 26,
      scale: 0.9 + Math.random() * 0.4,
    };
    setLit((all) => [...all.slice(1 - MOST), lantern]);
  };
  const removeLantern = useCallback((id) => setLit((all) => all.filter((one) => one.id !== id)), []);

  return (
    <section id="contact" aria-labelledby="contact-title" className="deep twilight relative overflow-clip">
      <StarSky className="star-sky absolute inset-x-0 top-0 h-[78%] w-full" />
      <Skyline className="skyline absolute inset-x-0 bottom-0" />
      <Lanterns lit={lit} onGone={removeLantern} className="absolute inset-0" />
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
                <ChannelCard {...channel} />
              </Reveal>
            </li>
          ))}
        </ul>

        {contactEndpoint && (
          <Reveal className="mt-8 max-w-3xl">
            <ContactForm />
          </Reveal>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="text-muted">
            It’s <span className="font-semibold tabular-nums text-ink">{time}</span> in {location.city},{' '}
            {minutes === 0 ? 'the same time as yours' : describeOffset(minutes)}.
          </p>
          <button
            type="button"
            onClick={lightLantern}
            className="lantern-button group inline-flex min-h-12 items-center gap-2.5 rounded-full py-2 pl-3.5 pr-5 font-semibold"
          >
            <Lantern className="w-5 transition-transform duration-300 group-hover:-translate-y-1" />
            Light a lantern
          </button>
        </div>
      </div>
    </section>
  );
}
