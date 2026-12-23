import { ArrowRight } from 'lucide-react';
import TechIcon from './TechIcon.jsx';
import Tilt from './Tilt.jsx';

export default function SkillCard({ category, projectCounts, onShowProjects }) {
  return (
    <Tilt className="h-full">
      <div className="card tilt-light h-full p-6 transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-card sm:p-7">
        <h3 className="text-xl font-semibold">{category.title}</h3>
        <ul className={`mt-4 ${category.wide ? 'sm:grid sm:grid-cols-2 sm:gap-x-10' : ''}`}>
          {category.skills.map(({ name, icon }) => {
            const count = projectCounts[name] ?? 0;
            return (
              <li
                key={name}
                className={`group/skill flex min-h-16 items-center gap-4 border-t border-line first:border-t-0 ${
                  category.wide ? 'sm:nth-[2]:border-t-0' : ''
                }`}
              >
                <span className="keycap">
                  <TechIcon name={icon} className="size-5" />
                </span>
                <span className="font-medium">{name}</span>
                {count > 0 && (
                  <button
                    type="button"
                    onClick={() => onShowProjects(name)}
                    aria-label={`${count} ${count === 1 ? 'project' : 'projects'} using ${name}`}
                    className="group/link ml-auto inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] text-muted transition-colors hover:text-accent"
                  >
                    {count} {count === 1 ? 'project' : 'projects'}
                    <ArrowRight
                      className="size-4 transition-transform group-hover/link:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Tilt>
  );
}
