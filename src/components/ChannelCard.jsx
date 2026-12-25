import { ArrowUpRight } from 'lucide-react';
import StarMark from './StarMark.jsx';
import TechIcon from './TechIcon.jsx';
import Tilt from './Tilt.jsx';

const GATE = 'M96 170V92C96 48 138 40 160 14C182 40 224 48 224 92V170Z';

/** A link to one network, as a tiled wall with a lit gateway. */
export default function ChannelCard({ icon, label, action, href, handle }) {
  return (
    <Tilt max={9} className="h-full">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`channel channel-${icon} group flex h-full overflow-hidden rounded-card border border-line bg-surface sm:flex-col`}
      >
        <span aria-hidden="true" className="channel-wall">
          <svg
            viewBox="0 0 320 160"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 size-full"
          >
            <defs>
              <radialGradient id={`gate-${icon}`} cx="0.5" cy="0.62" r="0.6">
                <stop offset="0" stopColor="#fff3cf" />
                <stop offset="0.5" stopColor="var(--brand-lit)" />
                <stop offset="1" stopColor="var(--brand)" />
              </radialGradient>
            </defs>
            <path d={GATE} fill="#0a1030" fillOpacity="0.35" transform="translate(-19 -9) scale(1.12)" />
            <path d={GATE} fill={`url(#gate-${icon})`} stroke="#ffce6b" strokeWidth="4" />
          </svg>
          <span className="channel-medal">
            <StarMark className="absolute inset-0 size-full translate-y-1.5 text-[#b06c10]" />
            <StarMark className="absolute inset-0 size-full text-[#ffc552]" />
            <span className="relative text-[#241900]">
              <TechIcon name={icon} className="size-5 sm:size-8" />
            </span>
          </span>
        </span>
        <span className="flex min-w-0 flex-1 flex-col justify-center p-4 sm:justify-start sm:p-6 sm:pt-5">
          <span className="display block text-xl sm:text-2xl">{label}</span>
          <span className="block text-muted wrap-anywhere">{handle(href)}</span>
          <span className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-accent sm:mt-4">
            {action}
            <ArrowUpRight
              className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      </a>
    </Tilt>
  );
}
