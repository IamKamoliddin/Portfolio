import { ArrowRight } from 'lucide-react';
import TechIcon from './TechIcon.jsx';

/** A keycap. With projects behind it, it is a real button that opens them. */
function Key({ skill, count, long, active, onShow, onPress }) {
  const { name, icon, color } = skill;
  const Tag = count ? 'button' : 'div';
  return (
    <Tag
      {...(count && {
        type: 'button',
        onClick: () => onPress(name),
        onFocus: () => onShow(name),
      })}
      onPointerEnter={() => onShow(name)}
      className={`key group/key ${long ? 'key-long' : ''} ${active ? 'key-active' : ''}`}
      style={{ '--key': color }}
    >
      <span className="key-cap">
        <TechIcon name={icon} className="key-icon" />
        <span className="font-semibold leading-tight">{name}</span>{' '}
        <span className="flex min-h-6 items-center text-sm text-muted">
          {count > 0 && (
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              {count} {count === 1 ? 'project' : 'projects'}
              <ArrowRight
                className="size-3.5 transition-transform group-hover/key:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          )}
        </span>
      </span>
    </Tag>
  );
}

/** One block of the keyboard. A category with a single skill gets a long key. */
export default function SkillCard({ category, projectCounts, active, onShow, onShowProjects }) {
  const { title, skills } = category;
  return (
    <div className="key-plate h-full">
      <h3 className="px-1 text-lg font-semibold">{title}</h3>
      <ul
        className={`mt-3 grid flex-1 gap-2.5 sm:gap-3 ${
          skills.length === 1
            ? 'grid-cols-1'
            : skills.length === 4
              ? 'grid-cols-2 sm:grid-cols-4'
              : 'grid-cols-3 max-xs:grid-cols-2'
        }`}
      >
        {skills.map((skill) => (
          <li key={skill.name}>
            <Key
              skill={skill}
              long={skills.length === 1}
              count={projectCounts[skill.name] ?? 0}
              active={active === skill.name}
              onShow={onShow}
              onPress={onShowProjects}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
