import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const STORAGE_KEY = 'theme';
const THEME_COLORS = { dark: '#16181a', light: '#f6f6f3' };

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

function readSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // Storage can be blocked; the theme still works for this visit.
  }
}

/** The first theme is set by the inline script in index.html. */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);

  // Follow the system setting until the visitor picks a theme.
  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: light)');
    const onChange = () => {
      if (readSaved()) return;
      const next = query.matches ? 'light' : 'dark';
      applyTheme(next);
      setTheme(next);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    const update = () => {
      applyTheme(next);
      flushSync(() => setTheme(next));
    };
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* see readSaved */
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !reduced && !document.hidden) {
      // Skipped transitions reject `ready`; the theme itself is still applied.
      document.startViewTransition(update).ready.catch(() => {});
    } else {
      update();
    }
  }, []);

  return { theme, toggleTheme };
}
