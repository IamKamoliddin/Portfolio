import { X } from 'lucide-react';
import ProjectStack from '../components/ProjectStack.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { projects } from '../data/projects.js';

export default function Projects({ skillFilter, onClearFilter, onOpenProject }) {
  const shown = skillFilter ? projects.filter((p) => p.technologies.includes(skillFilter)) : projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="wash">
      <div className="shell section-space">
        <SectionHeading id="projects-title" title="Featured projects" accent="projects">
          Data analysis, web development, and one idea I’d like to turn into a product.
        </SectionHeading>

        <div role="status" className={skillFilter ? 'my-5' : 'mt-8'}>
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

        <ProjectStack projects={shown} activeSkill={skillFilter} onOpen={onOpenProject} />
      </div>
    </section>
  );
}
