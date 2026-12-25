import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Button from './Button.jsx';
import ProjectPreview from './ProjectPreview.jsx';
import StarMark from './StarMark.jsx';
import TechIcon from './TechIcon.jsx';
import { tools } from '../lib/tools.js';

export function ProjectLinks({ project }) {
  return (
    <>
      {project.githubUrl && (
        <Button variant="secondary" href={project.githubUrl}>
          <TechIcon name="github" className="size-4" />
          GitHub
        </Button>
      )}
      {project.liveUrl && (
        <Button variant="secondary" href={project.liveUrl}>
          Live demo
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Button>
      )}
    </>
  );
}

export function ProjectMeta({ project }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.9375rem] text-muted">
      {project.category}
      {project.status && (
        <span className="rounded-full bg-gold px-2.5 py-px text-sm font-semibold text-[#241900]">
          {project.status}
        </span>
      )}
    </p>
  );
}

/** Text beside a colored stage on wide screens, below it on narrow ones. */
export default function ProjectCard({ project, activeSkill, onOpen }) {
  const { features = [], featuresTitle } = project.details;
  const [name, subtitle] = project.title.split(' — ');
  return (
    <article className={`project-card tone-${project.tone} group grid h-full md:grid-cols-[1.12fr_1fr]`}>
      <ProjectPreview
        project={project}
        className="aspect-[400/330] w-full rounded-t-[17px] md:aspect-auto md:h-full md:rounded-r-none md:rounded-bl-[17px]"
      />
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:px-10 lg:py-6">
        <ProjectMeta project={project} />
        <h3 className="mt-3">
          <span
            className={`display raised block !leading-[1.05] ${
              subtitle ? 'text-[clamp(2rem,3.6vw,3rem)]' : 'text-[clamp(1.75rem,2.7vw,2.25rem)]'
            }`}
          >
            {name}
          </span>
          {subtitle && (
            <>
              <span className="sr-only"> — </span>
              <span className="mt-2 block text-lg font-semibold lg:text-xl">{subtitle}</span>
            </>
          )}
        </h3>
        <p className="mt-3 text-muted">{project.description}</p>
        {features.length > 0 && (
          <div className="project-features mt-4">
            <h4 className={featuresTitle ? 'mb-1.5 text-[0.9375rem] font-semibold' : 'sr-only'}>
              {featuresTitle ?? 'Key features'}
            </h4>
            <ul className="grid gap-1.5">
              {features.slice(0, 3).map((feature) => (
                <li key={feature} className="flex gap-2.5 text-[0.9375rem] leading-snug">
                  <StarMark className="mt-[0.2em] size-3.5 shrink-0 text-gold" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
        <ul aria-label="Technologies" className="mb-6 mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className={`tech ${tech === activeSkill ? 'tech-on' : ''}`}
              style={{ '--key': tools[tech]?.color }}
            >
              {tools[tech] && (
                <span className="tech-tile">
                  <TechIcon name={tools[tech].icon} className="size-4" />
                </span>
              )}
              {tech}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            aria-label={`View details about ${project.title}`}
          >
            View details
            <ArrowRight
              className="size-4 transition-transform group-hover/button:translate-x-0.5"
              aria-hidden="true"
            />
          </Button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
