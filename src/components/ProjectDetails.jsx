import * as m from 'framer-motion/m';
import { X } from 'lucide-react';
import { ProjectLinks, ProjectMeta } from './ProjectCard.jsx';
import ProjectPreview from './ProjectPreview.jsx';
import { useDialog } from '../hooks/useDialog.js';

function Block({ title, children }) {
  return (
    <section className="grid gap-x-8 gap-y-2 border-t border-line py-6 sm:grid-cols-[9rem_1fr]">
      <h3 className="font-semibold">{title}</h3>
      <div className="min-w-0 text-muted">{children}</div>
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Case-study dialog for one project. Sections without content are left out. */
export default function ProjectDetails({ project, onClose }) {
  const dialogProps = useDialog(onClose);
  const { overview, problem, solution, features, featuresTitle, lessons } = project.details;

  return (
    <m.dialog
      {...dialogProps}
      aria-labelledby="project-details-title"
      className="window fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none items-end justify-center bg-black/65 text-ink backdrop:bg-transparent sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <m.div
        className="card relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-b-none sm:max-h-[88dvh] sm:rounded-b-card"
        initial={{ y: 36 }}
        animate={{ y: 0 }}
        exit={{ y: 24 }}
        transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-[clamp(0.75rem,2.5dvh,1.5rem)] sm:px-8">
          <div>
            <ProjectMeta project={project} />
            <h2 id="project-details-title" className="display mt-2 text-[clamp(1.375rem,3.4vw,1.875rem)]">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center rounded-[4px] text-muted transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div
          className="overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8"
          tabIndex={0}
          role="group"
          aria-label="Project details"
        >
          <figure className="py-6">
            <ProjectPreview
              project={project}
              className="preview-wide aspect-[400/236] w-full rounded-[4px] sm:aspect-[2/1]"
            />
            {project.preview && (
              <figcaption className="mt-2 text-sm text-muted">Illustration, not project data.</figcaption>
            )}
          </figure>
          {overview && <Block title="Overview">{overview}</Block>}
          {problem && <Block title="Problem">{problem}</Block>}
          {solution && <Block title="Solution">{solution}</Block>}
          <Block title="Technologies">{project.technologies.join(', ')}</Block>
          {features?.length > 0 && (
            <Block title={featuresTitle ?? 'Key features'}>
              <List items={features} />
            </Block>
          )}
          {project.screenshots?.length > 0 && (
            <Block title="Screenshots">
              <div className="grid gap-4">
                {project.screenshots.map(({ src, alt }) => (
                  <img
                    key={src}
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="w-full rounded-[4px] border border-line"
                  />
                ))}
              </div>
            </Block>
          )}
          {lessons?.length > 0 && (
            <Block title="Lessons learned">
              <List items={lessons} />
            </Block>
          )}
          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap gap-3 border-t border-line pt-6">
              <ProjectLinks project={project} />
            </div>
          )}
        </div>
      </m.div>
    </m.dialog>
  );
}
