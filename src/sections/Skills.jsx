import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import SkillCard from '../components/SkillCard.jsx';
import { projects } from '../data/projects.js';
import { skillCategories } from '../data/skills.js';

const projectCounts = {};
for (const { technologies } of projects) {
  for (const tech of technologies) projectCounts[tech] = (projectCounts[tech] ?? 0) + 1;
}

export default function Skills({ onShowProjects }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line">
      <div className="shell section-space">
        <SectionHeading id="skills-title" title="What I work with">
          Where a skill appears in one of my projects, you can jump straight to it.
        </SectionHeading>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={(index % 3) * 0.06} className={category.wide ? 'sm:col-span-2' : ''}>
              <SkillCard category={category} projectCounts={projectCounts} onShowProjects={onShowProjects} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
