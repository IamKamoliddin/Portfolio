import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, useScroll } from 'framer-motion';
import * as m from 'framer-motion/m';
import { Menu, Search, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { navigation } from '../data/navigation.js';
import { personalInfo } from '../data/personalInfo.js';

const ids = navigation.map((item) => item.id);
const shortcut = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘K' : 'Ctrl K';

export default function Navbar({ theme, onToggleTheme, onOpenMenu }) {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const { scrollYProgress } = useScroll();

  // While the mobile menu is open: lock the page, and close on Escape or when
  // the window grows into the desktop layout.
  useEffect(() => {
    if (!open) return undefined;
    const page = [document.getElementById('main'), document.querySelector('footer')];
    const desktop = matchMedia('(min-width: 48rem)');
    const close = () => setOpen(false);
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      close();
      toggleRef.current?.focus();
    };
    page.forEach((el) => (el.inert = true));
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      page.forEach((el) => (el.inert = false));
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header className="sticky top-0 pt-[env(safe-area-inset-top)] z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <nav aria-label="Main" className="shell flex h-(--header) items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="display -ml-1 flex min-h-11 min-w-11 items-center px-1 text-xl transition-colors hover:text-accent"
          aria-label={`${personalInfo.initials}, ${personalInfo.name}, back to top`}
        >
          {personalInfo.initials}
        </a>

        <ul className="hidden items-center md:flex">
          {navigation.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className="group relative flex h-(--header) items-center px-3 lg:px-4 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink aria-[current]:text-ink"
              >
                {label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 -bottom-px lg:inset-x-4 h-0.5 origin-left scale-x-0 bg-line-strong transition-transform duration-300 ease-out-soft group-hover:scale-x-100 group-aria-[current]:scale-x-100 group-aria-[current]:bg-accent"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="-mr-2 flex items-center">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenMenu();
            }}
            className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-[4px] px-2 text-muted transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <Search className="size-5" aria-hidden="true" />
            <span className="sr-only">Open command menu</span>
            <kbd className="hidden font-sans text-sm lg:pointer-fine:inline">{shortcut}</kbd>
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-[4px] hover:bg-surface-2 md:hidden"
          >
            {open ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <m.div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent md:hidden"
        style={{ scaleX: scrollYProgress }}
      />

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full h-[calc(100dvh-var(--header))] overflow-y-auto border-t border-line bg-bg md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="shell flex flex-col py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {navigation.map(({ id, label }, index) => (
                <m.li
                  key={id}
                  className="border-b border-line"
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * index, duration: 0.3 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === id ? 'location' : undefined}
                    className="display flex items-center py-[clamp(0.625rem,2dvh,1rem)] text-[clamp(1.375rem,4dvh,1.875rem)] aria-[current]:text-accent"
                  >
                    {label}
                  </a>
                </m.li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
