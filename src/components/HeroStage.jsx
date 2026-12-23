import { useEffect, useRef, useState } from 'react';
import Portrait from './Portrait.jsx';
import { personalInfo } from '../data/personalInfo.js';

function supportsWebGL() {
  const context = document.createElement('canvas').getContext('webgl2');
  context?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(context);
}

/**
 * Hosts the 3D portal. three.js is loaded after the page is up, so it never
 * delays the text; devices without WebGL get the flat portrait instead.
 */
export default function HeroStage() {
  const hostRef = useRef(null);
  const [state, setState] = useState('loading');
  const { src, alt } = personalInfo.portrait;

  useEffect(() => {
    if (!supportsWebGL()) {
      setState('flat');
      return undefined;
    }
    let dispose;
    let cancelled = false;
    import('../three/heroScene.js')
      .then(({ createHeroScene }) => {
        if (cancelled) return;
        dispose = createHeroScene(hostRef.current, { portraitSrc: src, onReady: () => setState('ready') });
      })
      .catch(() => !cancelled && setState('flat'));
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [src]);

  if (state === 'flat') {
    return (
      <div className="shell lg:absolute lg:inset-y-0 lg:right-[max(0px,calc((100vw-76rem)/2))] lg:flex lg:w-[42%] lg:items-center">
        <div className="w-full">
          <Portrait />
        </div>
      </div>
    );
  }
  return (
    <div
      ref={hostRef}
      {...(src ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
      className={`stage h-[25rem] transition-opacity duration-700 sm:h-[32rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[57%] xl:w-[64%] ${
        state === 'ready' ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
