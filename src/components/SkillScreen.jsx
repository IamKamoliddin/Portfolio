import TechIcon from './TechIcon.jsx';

/**
 * The little screen on the keyboard: shows the key under the pointer and the
 * projects behind it. Decorative, since the keys themselves say the same.
 */
export default function SkillScreen({ skill, category, usedIn }) {
  return (
    <div aria-hidden="true" className="skill-screen" style={{ '--key': skill.color }}>
      <div key={skill.name} className="skill-readout">
        <span className="skill-badge">
          <TechIcon name={skill.icon} className="size-7 sm:size-9" />
        </span>
        <span className="min-w-0">
          <span className="display block truncate text-2xl sm:text-3xl">{skill.name}</span>
          <span className="block text-[0.9375rem] text-[#dbe3ff]">{category}</span>
        </span>
        <span className="skill-used">
          <span className="block text-sm text-[#dbe3ff]">{usedIn.length ? 'Used in' : 'In my toolkit'}</span>
          {usedIn.length > 0 && <span className="block font-semibold leading-snug">{usedIn.join(', ')}</span>}
        </span>
      </div>
    </div>
  );
}
