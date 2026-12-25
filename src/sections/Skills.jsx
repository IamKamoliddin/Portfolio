import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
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

export default function Skills({ onShowProjects }) {
  const boardRef = useRef(null);
  const inView = useInView(boardRef, { amount: 0.3 });
  const still = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [touched, setTouched] = useState(false);

  // Runs through the keys once by itself, until a key is pointed at.
  const running = inView && !still && !touched && shown < keys.length - 1;
  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => setShown(shown + 1), 1700);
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
        <div ref={boardRef} className="keyboard mt-10 lg:mt-12">
          <SkillScreen {...keys[shown]} />
          <div className="mt-4 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {skillCategories.map((category, index) => (
              <Reveal
                key={category.id}
                delay={(index % 3) * 0.06}
                className={category.wide ? 'lg:col-span-2' : ''}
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
        </div>
      </div>
    </section>
  );
}
