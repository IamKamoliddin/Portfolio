import { ArrowRight } from 'lucide-react';
import StarMark from './StarMark.jsx';
import TechIcon from './TechIcon.jsx';

/** A keycap. With projects behind it, it is a real button that opens them. */
function Key({ skill, count, long, active, onShow, onPress }) {
  const { name, icon, color, learning } = skill;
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
        <span className="key-tile">
          <TechIcon name={icon} className="size-[58%]" />
        </span>
        <span className="text-[0.9375rem] font-bold leading-tight sm:text-base">{name}</span>{' '}
        <span className="flex min-h-6 items-center text-[0.8125rem] font-medium sm:text-sm">
          {learning && !count && 'Learning'}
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

// Columns by number of keys. Five make rows of 2 + 2 + 1, then 3 + 2, then 5.
const columns = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  4: 'grid-cols-2 sm:grid-cols-4',
  5: 'grid-cols-2 xs:grid-cols-6 sm:grid-cols-5',
  8: 'grid-cols-2 sm:grid-cols-4 xl:grid-cols-8',
};
const spans = {
  3: 'max-xs:last:col-span-2',
  5: 'max-xs:last:col-span-2 xs:max-sm:col-span-2 xs:max-sm:nth-[n+4]:col-span-3',
};

/** One block of the keyboard. A category with a single skill gets a long key. */
export default function SkillCard({ category, projectCounts, active, onShow, onShowProjects }) {
  const { title, skills } = category;
  return (
    <div className="key-plate h-full">
      <h3 className="flex items-center gap-2.5 px-1 text-lg font-semibold">
        <StarMark className="size-4 shrink-0 text-gold" />
        {title}
      </h3>
      <ul
        className={`mt-3 grid flex-1 gap-2.5 sm:gap-3 ${
          columns[skills.length] ?? 'grid-cols-3 max-xs:grid-cols-2'
        }`}
      >
        {skills.map((skill) => (
          <li key={skill.name} className={spans[skills.length]}>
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
