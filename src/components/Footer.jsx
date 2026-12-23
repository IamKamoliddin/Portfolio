import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/personalInfo.js';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-[0.9375rem] text-muted">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. {personalInfo.location.city}, {personalInfo.location.country}.
        </p>
        <a href="#home" className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-ink">
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
