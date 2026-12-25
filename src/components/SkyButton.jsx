import { Moon, Sun, Sunrise, Sunset } from 'lucide-react';

const skies = {
  dawn: { Icon: Sunrise, label: 'Dawn' },
  day: { Icon: Sun, label: 'Daytime' },
  dusk: { Icon: Sunset, label: 'Sunset' },
  night: { Icon: Moon, label: 'Night' },
};

/** Names the sky in the 3D scene; pressing it moves on to the next one. */
export default function SkyButton({ sky }) {
  const { Icon, label } = skies[sky.phase];
  const text = sky.isLive ? `${label} there now` : label;
  return (
    <button
      type="button"
      onClick={sky.showNext}
      className="group/sky -ml-2 inline-flex min-h-11 items-center gap-2.5 self-start rounded-[4px] px-2 text-left font-medium transition-colors hover:bg-surface-2"
    >
      <Icon className="size-4 text-accent" aria-hidden="true" />
      <span aria-live="polite">{text}</span>
      <span className="text-muted underline decoration-line-strong underline-offset-4 group-hover/sky:text-ink">
        Show {skies[sky.next].label.toLowerCase()}
      </span>
    </button>
  );
}
