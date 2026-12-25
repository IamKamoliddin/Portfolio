import { useMemo, useState } from 'react';
import * as m from 'framer-motion/m';
import { Copy, CornerDownLeft, FileText, FolderOpen, Hash, Moon, Search, Sun } from 'lucide-react';
import { useDialog } from '../hooks/useDialog.js';
import { scrollToSection } from '../lib/scrollToSection.js';
import { navigation } from '../data/navigation.js';
import { personalInfo } from '../data/personalInfo.js';
import { projects } from '../data/projects.js';

export default function CommandMenu({ theme, onToggleTheme, onOpenProject, onClose }) {
  const dialogProps = useDialog(onClose);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);

  const commands = useMemo(() => {
    const { links, cvUrl } = personalInfo;
    return [
      ...navigation.map(({ id, label }) => ({
        label: `Go to ${label}`,
        Icon: Hash,
        run: () => scrollToSection(id),
      })),
      ...projects.map((project) => ({
        label: `Open ${project.title}`,
        Icon: FolderOpen,
        run: () => onOpenProject(project),
      })),
      {
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
        Icon: theme === 'dark' ? Sun : Moon,
        run: onToggleTheme,
      },
      ...(links.email
        ? [
            {
              label: 'Copy email address',
              Icon: Copy,
              run: () => navigator.clipboard?.writeText(links.email).catch(() => {}),
            },
          ]
        : []),
      ...(cvUrl
        ? [{ label: 'Open CV', Icon: FileText, run: () => window.open(cvUrl, '_blank', 'noopener') }]
        : []),
    ];
  }, [theme, onToggleTheme, onOpenProject]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = commands.filter(({ label }) => words.every((word) => label.toLowerCase().includes(word)));

  const run = (command) => {
    if (!command) return;
    onClose();
    // Wait for the dialog to release the page before scrolling or opening another.
    setTimeout(command.run, 180);
  };

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && results.length) {
      event.preventDefault();
      const next = (selected + step + results.length) % results.length;
      setSelected(next);
      document.getElementById(`command-${next}`)?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(results[selected]);
    }
  };

  return (
    <m.dialog
      {...dialogProps}
      aria-label="Command menu"
      className="window fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none items-start justify-center bg-black/65 px-4 pt-[min(12dvh,6rem)] text-ink backdrop:bg-transparent"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.14 }}
    >
      <div className="card w-full max-w-xl overflow-hidden shadow-card">
        <label className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-5 shrink-0 text-muted" aria-hidden="true" />
          <span className="sr-only">Search the site</span>
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={results.length ? `command-${selected}` : undefined}
            autoComplete="off"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Jump to a section or project"
            className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted"
          />
        </label>
        <ul
          id="command-list"
          role="listbox"
          aria-label="Commands"
          className="max-h-[min(24rem,56dvh)] overflow-y-auto p-2"
        >
          {results.map(({ label, Icon, run: action }, index) => (
            <li
              key={label}
              id={`command-${index}`}
              role="option"
              aria-selected={index === selected}
              onPointerMove={() => setSelected(index)}
              onClick={() => run({ run: action })}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[4px] px-3 text-base aria-selected:bg-surface-2"
            >
              <Icon className="size-[1.125rem] shrink-0 text-muted" aria-hidden="true" />
              <span className="min-w-0 truncate">{label}</span>
              {index === selected && (
                <CornerDownLeft className="ml-auto size-4 shrink-0 text-muted" aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
        <p role="status" className={results.length ? 'sr-only' : 'px-5 pb-5 text-muted'}>
          {results.length
            ? `${results.length} results`
            : 'Nothing matches that. Try “projects” or “contact”.'}
        </p>
      </div>
    </m.dialog>
  );
}
