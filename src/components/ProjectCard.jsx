import { ArrowUpRight } from 'lucide-react';
import Button from './Button.jsx';
import ProjectPreview from './ProjectPreview.jsx';
import TechIcon from './TechIcon.jsx';
import Tilt from './Tilt.jsx';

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
        <span className="rounded-[3px] border border-line-strong px-2 py-px text-sm font-medium text-ink">
          {project.status}
        </span>
      )}
    </p>
  );
}

/** `wide` puts the preview beside the text on large screens. */
export default function ProjectCard({ project, wide = false, activeSkill, onOpen }) {
  return (
    <Tilt max={wide ? 3 : 5} className="h-full">
      <article
        className={`card tilt-light group flex h-full flex-col overflow-hidden transition-[box-shadow,border-color] duration-300 ease-out-soft hover:border-line-strong hover:shadow-card ${
          wide ? 'lg:grid lg:grid-cols-[1.15fr_1fr]' : ''
        }`}
      >
        <ProjectPreview
          project={project}
          className={`aspect-[400/236] w-full border-line ${wide ? 'border-b lg:aspect-auto lg:h-full lg:border-b-0 lg:border-r' : 'border-b'}`}
        />
        <div className={`flex flex-1 flex-col p-6 sm:p-7 ${wide ? 'lg:p-10' : ''}`}>
          <ProjectMeta project={project} />
          <h3 className={`display mt-3 ${wide ? 'text-[clamp(1.5rem,2.8vw,2rem)]' : 'text-2xl'}`}>
            {project.title}
          </h3>
          <p className="mt-3 text-muted">{project.description}</p>
          <ul aria-label="Technologies" className="mb-7 mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className={`rounded-[3px] px-2.5 py-1 text-[0.9375rem] font-medium ${
                  tech === activeSkill ? 'bg-accent text-on-accent' : 'bg-surface-2'
                }`}
              >
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-3">
            <Button
              onClick={() => onOpen(project)}
              aria-haspopup="dialog"
              aria-label={`View details about ${project.title}`}
            >
              View details
            </Button>
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </Tilt>
  );
}
