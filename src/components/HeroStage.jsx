import { useEffect, useRef, useState } from 'react';
import Portrait from './Portrait.jsx';
import { personalInfo } from '../data/personalInfo.js';
import { skillCategories } from '../data/skills.js';
import { brandPaths } from '../lib/brandPaths.js';

// Tools that float around the portal in 3D.
const skills = skillCategories.flatMap((category) => category.skills);
const tokens = ['python', 'react', 'javascript', 'pandas', 'jupyter'].flatMap((icon) => {
  const skill = skills.find((item) => item.icon === icon);
  return skill && brandPaths[icon] ? [{ path: brandPaths[icon], color: skill.color }] : [];
});

function supportsWebGL() {
  const context = document.createElement('canvas').getContext('webgl2');
  context?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(context);
}

/**
 * Hosts the 3D portal. three.js is loaded after the page is up, so it never
 * delays the text; devices without WebGL get the flat portrait instead.
 */
export default function HeroStage({ sky }) {
  const hostRef = useRef(null);
  const sceneRef = useRef(null);
  const skyRef = useRef(sky);
  const [state, setState] = useState('loading');
  const { src, cutout, alt } = personalInfo.portrait;

  useEffect(() => {
    if (!supportsWebGL()) {
      setState('flat');
      return undefined;
    }
    let cancelled = false;
    import('../three/heroScene.js')
      .then(({ createHeroScene }) => {
        if (cancelled) return;
        sceneRef.current = createHeroScene(hostRef.current, {
          portraitSrc: cutout ?? src,
          tokens,
          phase: skyRef.current,
          onReady: () => setState('ready'),
        });
      })
      .catch(() => !cancelled && setState('flat'));
    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [src, cutout]);

  useEffect(() => {
    skyRef.current = sky;
    sceneRef.current?.setPhase(sky);
  }, [sky]);

  if (state === 'flat') {
    return (
      <div className="shell stage-flat">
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
      className={`stage transition-opacity duration-700 ${state === 'ready' ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
