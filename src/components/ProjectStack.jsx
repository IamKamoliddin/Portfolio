import { useRef } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';
import ProjectCard from './ProjectCard.jsx';

function Layer({ index, count, progress, children }) {
  const still = useReducedMotion();
  const behind = count - 1 - index;
  const scale = useTransform(progress, [index / count, 1], [1, still ? 1 : 1 - behind * 0.035]);
  return (
    <m.div className="h-full origin-top" style={{ scale }}>
      {children}
    </m.div>
  );
}

/**
 * Cards that pin under the header and pile up as you scroll (.stack in
 * index.css). Small or short screens get a plain list instead.
 */
export default function ProjectStack({ projects, activeSkill, onOpen }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // Tabbing to a control on a covered card brings that card back into view.
  const onFocus = (event) => {
    const item = event.target.closest('li.stack-item');
    if (!item || !event.target.matches(':focus-visible') || getComputedStyle(item).position !== 'sticky')
      return;
    const items = [...ref.current.children];
    const step = items[0].offsetHeight + parseFloat(getComputedStyle(ref.current).rowGap);
    const top = ref.current.getBoundingClientRect().top + window.scrollY + items.indexOf(item) * step;
    window.scrollTo({ top: top - parseFloat(getComputedStyle(item).top) });
  };

  return (
    <ol ref={ref} className="stack" onFocus={onFocus}>
      {projects.map((project, index) => (
        <li key={project.id} className="stack-item" style={{ '--index': index }}>
          <Layer index={index} count={projects.length} progress={scrollYProgress}>
            <ProjectCard project={project} activeSkill={activeSkill} onOpen={onOpen} />
          </Layer>
        </li>
      ))}
    </ol>
  );
}
