import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../components/Button.jsx';
import CertificatePaper from '../components/CertificatePaper.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { Band } from '../components/SkillRibbon.jsx';
import StarMark from '../components/StarMark.jsx';
import Tilt from '../components/Tilt.jsx';
import { certificates } from '../lib/certificates.js';

/** How many show before the "Show all" button. */
const FIRST = 6;

function CertificateLink({ href, title, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2"
    >
      {children}
      <span className="sr-only"> {title} (opens in a new tab)</span>
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}

/** An earned certificate: its photo, or a drawn one for a PDF or no file. */
function Certificate({ title, issuer, date, file, isPdf, url }) {
  const picture = (
    <Tilt max={8}>
      {file && !isPdf ? (
        <img src={file} alt="" loading="lazy" decoding="async" className="paper-photo" />
      ) : (
        <CertificatePaper>
          <span className="paper-label">Certificate</span>
          <span className="display paper-title">{title}</span>
          {issuer && <span className="line-clamp-1 max-w-[80%] text-[0.9375rem]">{issuer}</span>}
        </CertificatePaper>
      )}
    </Tilt>
  );
  return (
    <article>
      {/* The picture opens the file too; keyboards and screen readers use the link below. */}
      {file ? (
        <a
          href={file}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="block"
        >
          {picture}
        </a>
      ) : (
        <div aria-hidden="true">{picture}</div>
      )}
      <h3 className="mt-6 text-xl font-semibold leading-snug [overflow-wrap:anywhere]">{title}</h3>
      {(issuer || date) && <p className="mt-1 text-muted">{[issuer, date].filter(Boolean).join(', ')}</p>}
      {(file || url) && (
        <div className="mt-1 flex flex-wrap gap-x-6">
          {file && (
            <CertificateLink href={file} title={title}>
              {isPdf ? 'View PDF' : 'View'}
            </CertificateLink>
          )}
          {url && (
            <CertificateLink href={url} title={title}>
              Verify
            </CertificateLink>
          )}
        </div>
      )}
    </article>
  );
}

/** All certificates; a long list starts with the newest few. */
function CertificateList() {
  const [open, setOpen] = useState(false);
  const listRef = useRef(null);
  const more = certificates.length > FIRST;
  const shown = open ? certificates : certificates.slice(0, FIRST);

  const toggle = () => {
    setOpen(!open);
    // Folding a long list would otherwise leave the visitor far down the page.
    if (open) listRef.current.scrollIntoView({ block: 'start' });
  };

  return (
    <div className="shell pb-[clamp(4.5rem,10vw,8rem)] pt-10">
      <ul id="certificate-list" ref={listRef} className="certificate-list">
        {shown.map((certificate, index) => (
          <li key={certificate.id}>
            <Reveal delay={(index % 3) * 0.08}>
              <Certificate {...certificate} />
            </Reveal>
          </li>
        ))}
      </ul>
      {more && (
        <div className="mt-12 flex justify-center">
          <Button variant="secondary" onClick={toggle} aria-expanded={open} aria-controls="certificate-list">
            {open ? 'Show fewer' : `Show all ${certificates.length} certificates`}
            {open ? (
              <ChevronUp className="size-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="size-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      )}
    </div>
  );
}

/** An empty wall, waiting: one sealed certificate between two outlines. */
function ComingSoon() {
  return (
    <div aria-hidden="true" className="certificate-wall">
      <div className="shell relative">
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="certificate-cord">
          <path
            d="M-60 -38Q50 58 160 -38"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="certificate-row">
          {[true, false, true].map((planned, index) => (
            <div key={index} className={`hanging ${planned ? 'hanging-side' : 'hanging-main'}`}>
              <StarMark className="hanging-pin text-gold" />
              <Tilt max={10}>
                <CertificatePaper planned={planned}>
                  <span className="paper-label">Certificate</span>
                  <span className="display paper-soon">Coming soon</span>
                  <span className="paper-line w-1/2" />
                  <span className="paper-line w-1/3" />
                </CertificatePaper>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
      <Band className="ribbon-lapis certificate-ribbon">
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} className="display ribbon-area flex items-center whitespace-nowrap">
            Coming soon
            <StarMark className="ribbon-star text-[#ffce6b]" />
          </span>
        ))}
      </Band>
    </div>
  );
}

export default function Certificates() {
  const waiting = certificates.length === 0;
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-title"
      className="wash girih girih-right relative overflow-clip"
    >
      <div className="shell pt-[clamp(3.5rem,7vw,5.5rem)]">
        <SectionHeading id="certificates-title" title="My certificates" accent="certificates">
          {waiting
            ? 'Coming soon. I’m still learning, and each certificate I earn will hang here.'
            : 'What I’ve studied and completed.'}
        </SectionHeading>
      </div>
      {waiting ? <ComingSoon /> : <CertificateList />}
    </section>
  );
}
