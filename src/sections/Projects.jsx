import { X } from 'lucide-react';
import ProjectCard from '../components/ProjectCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { projects } from '../data/projects.js';

export default function Projects({ skillFilter, onClearFilter, onOpenProject }) {
  const shown = skillFilter ? projects.filter((p) => p.technologies.includes(skillFilter)) : projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line">
      <div className="shell section-space">
        <SectionHeading id="projects-title" title="Featured projects">
          Data analysis, web development, and one idea I’d like to turn into a product.
        </SectionHeading>

        <div role="status" className="mt-8 min-h-11">
          {skillFilter && (
            <button
              type="button"
              onClick={onClearFilter}
              className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-accent px-4 text-base font-semibold text-on-accent"
            >
              Using {skillFilter}
              <X className="size-4" aria-hidden="true" />
              <span className="sr-only">Show all projects</span>
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {shown.map((project, index) => {
            // An odd number of cards leads with a wide one, so rows stay full.
            const wide = index === 0 && shown.length % 2 === 1;
            return (
              <Reveal key={project.id} className={wide ? 'md:col-span-2' : ''} delay={index === 2 ? 0.08 : 0}>
                <ProjectCard project={project} wide={wide} activeSkill={skillFilter} onOpen={onOpenProject} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
