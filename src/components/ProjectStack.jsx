import { useRef } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';
import ProjectCard from './ProjectCard.jsx';
import StarMark from './StarMark.jsx';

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
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // Pinned cards report where they are stuck, so their real place is worked out.
  const goTo = (item, behavior) => {
    const list = ref.current;
    const items = [...list.children];
    const style = getComputedStyle(item);
    const pinned = style.position === 'sticky';
    const step = items[0].offsetHeight + parseFloat(getComputedStyle(list).rowGap);
    const top = pinned
      ? list.getBoundingClientRect().top + items.indexOf(item) * step - parseFloat(style.top)
      : item.getBoundingClientRect().top - 88;
    window.scrollTo({ top: top + window.scrollY, behavior });
  };

  // Tabbing to a control on a covered card brings that card back into view.
  const onFocus = (event) => {
    const item = event.target.closest('li.stack-item');
    if (item && event.target.matches(':focus-visible') && getComputedStyle(item).position === 'sticky')
      goTo(item);
  };

  return (
    <>
      {projects.length > 1 && (
        <ul aria-label="Jump to a project" className="mb-8 flex flex-wrap gap-2.5">
          {projects.map(({ id, title, tone }, index) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => goTo(ref.current.children[index], still ? 'instant' : 'smooth')}
                className={`jump tone-${tone}`}
              >
                <StarMark className="size-4 shrink-0" />
                {title.split(' — ')[0]}
              </button>
            </li>
          ))}
        </ul>
      )}
      <ol ref={ref} className="stack" onFocus={onFocus}>
        {projects.map((project, index) => (
          <li key={project.id} className="stack-item" style={{ '--index': index }}>
            <Layer index={index} count={projects.length} progress={scrollYProgress}>
              <ProjectCard project={project} activeSkill={activeSkill} onOpen={onOpen} />
            </Layer>
          </li>
        ))}
      </ol>
    </>
  );
}
