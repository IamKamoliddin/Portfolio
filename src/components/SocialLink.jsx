import TechIcon from './TechIcon.jsx';

/** A profile link, or plain text while its URL has not been provided. */
export default function SocialLink({ icon, label, href }) {
  if (!href) {
    return (
      <span className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] text-muted">
        <TechIcon name={icon} className="size-[1.125rem]" />
        {label} coming soon
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium transition-colors hover:text-accent"
    >
      <TechIcon name={icon} className="size-[1.125rem]" />
      {label}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
