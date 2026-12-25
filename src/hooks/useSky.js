import { useCallback, useEffect, useState } from 'react';
import { PHASES, skyPhase } from '../lib/sky.js';

/** Live time of day at a place, with a way to preview the others. */
export function useSky(place) {
  const [live, setLive] = useState(() => skyPhase(place));
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setLive(skyPhase(place)), 60000);
    return () => clearInterval(timer);
  }, [place]);

  const phase = preview ?? live;
  const next = PHASES[(PHASES.indexOf(phase) + 1) % PHASES.length];
  // Coming back round to the real time of day returns to live.
  const showNext = useCallback(() => setPreview(next === live ? null : next), [next, live]);
  return { phase, next, isLive: preview === null, showNext };
}
