import { useEffect, useRef } from 'react';
import StarMark from './StarMark.jsx';
import TechIcon from './TechIcon.jsx';
import { skillCategories } from '../data/skills.js';

const skills = skillCategories.flatMap((category) => category.skills);
const areas = skillCategories.map(({ title }) => title);

/** One endless band: its content is laid out twice, so the loop has no seam. */
export function Band({ className, children }) {
  return (
    <div className={`ribbon ${className}`}>
      <div className="ribbon-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Two silk ribbons crossing under the hero: tools on the gold one, skill areas
 * on the blue one. They run faster while the page scrolls and stop under the
 * pointer. Decorative: the Skills section has the real list.
 */
export default function SkillRibbon() {
  const ref = useRef(null);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    let speed = 1;
    let tracks = [];
    const tick = () => {
      const moved = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      speed += (1 + Math.min(moved * 0.22, 7) - speed) * 0.12;
      const settled = moved === 0 && speed < 1.03;
      tracks.forEach((track) => track.updatePlaybackRate(settled ? 1 : speed));
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (frame || ref.current.getBoundingClientRect().bottom < 0) return;
      tracks = [...ref.current.querySelectorAll('.ribbon-track')].flatMap((track) => track.getAnimations());
      if (tracks.length) frame = requestAnimationFrame(tick);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="ribbons relative z-10">
      <Band className="ribbon-lapis">
        {[...areas, ...areas, ...areas].map((area, index) => (
          <span key={index} className="display ribbon-area flex items-center whitespace-nowrap">
            {area}
            <StarMark className="ribbon-star text-[#ffce6b]" />
          </span>
        ))}
      </Band>
      <Band className="ribbon-gold">
        {[...skills, ...skills].map(({ name, icon, color }, index) => (
          <span key={index} className="ribbon-tool display flex items-center whitespace-nowrap">
            <span className="ribbon-tile" style={{ '--key': color, '--lean': index % 2 ? '5deg' : '-4deg' }}>
              <TechIcon name={icon} className="size-[58%]" />
            </span>
            {name}
            <StarMark className="ribbon-star" />
          </span>
        ))}
      </Band>
    </div>
  );
}
