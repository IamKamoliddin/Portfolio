import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle }) {
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="group grid size-11 place-items-center rounded-[4px] text-muted transition-colors hover:bg-surface-2 hover:text-ink"
    >
      <span className="transition-transform duration-500 ease-out-soft group-hover:rotate-45">
        {theme === 'dark' ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
      </span>
    </button>
  );
}
