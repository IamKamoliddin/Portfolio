import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import SkillCard from '../components/SkillCard.jsx';
import SkillScreen from '../components/SkillScreen.jsx';
import { projects } from '../data/projects.js';
import { skillCategories } from '../data/skills.js';

const projectCounts = {};
for (const { technologies } of projects) {
  for (const tech of technologies) projectCounts[tech] = (projectCounts[tech] ?? 0) + 1;
}

const keys = skillCategories.flatMap(({ title, skills }) =>
  skills.map((skill) => ({
    skill,
    category: title,
    usedIn: projects
      .filter(({ technologies }) => technologies.includes(skill.name))
      .map(({ title: name }) => name.split(' — ')[0]),
  })),
);

// How wide each block is, out of 12, so every row of the keyboard is full.
const widths = {
  'data-analytics': 'lg:col-span-12',
  programming: 'lg:col-span-12 xl:col-span-8',
  frontend: 'lg:col-span-7 xl:col-span-4',
  database: 'lg:col-span-5 xl:col-span-4',
  tools: 'lg:col-span-12 xl:col-span-8',
};

const allSkills = keys.map(({ skill }) => skill);

export default function Skills({ onShowProjects }) {
  const boardRef = useRef(null);
  const inView = useInView(boardRef, { amount: 0.3 });
  const still = useReducedMotion();
  // The keyboard lies back at first and stands up as it scrolls into view.
  const { scrollYProgress } = useScroll({ target: boardRef, offset: ['start end', 'start 40%'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [24, 0]);
  const [shown, setShown] = useState(0);
  const [touched, setTouched] = useState(false);

  // Runs through the keys once by itself, until a key is pointed at.
  const running = inView && !still && !touched && shown < keys.length - 1;
  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => setShown(shown + 1), 2600);
    return () => clearTimeout(timer);
  }, [running, shown]);

  const show = (name) => {
    setTouched(true);
    setShown(keys.findIndex(({ skill }) => skill.name === name));
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="wash">
      <div className="shell section-space">
        <SectionHeading id="skills-title" title="What I work with" accent="work">
          Press a key with projects on it to see where I used that skill.
        </SectionHeading>
        <div ref={boardRef} className="mt-10 lg:mt-12">
          <m.div className="keyboard" style={{ rotateX, transformPerspective: 1400 }}>
            <SkillScreen {...keys[shown]} all={allSkills} />
            <div className="mt-4 grid gap-4 lg:grid-cols-12">
              {skillCategories.map((category, index) => (
                <Reveal
                  key={category.id}
                  delay={(index % 3) * 0.06}
                  className={widths[category.id] ?? 'lg:col-span-6'}
                >
                  <SkillCard
                    category={category}
                    projectCounts={projectCounts}
                    active={keys[shown].skill.name}
                    onShow={show}
                    onShowProjects={onShowProjects}
                  />
                </Reveal>
              ))}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
