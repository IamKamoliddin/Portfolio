import SkillScene from './SkillScene.jsx';
import StarMark from './StarMark.jsx';
import TechIcon from './TechIcon.jsx';

/**
 * The screen on the keyboard: a moving picture of the skill under the pointer
 * and the projects behind it. Decorative, since the keys themselves say the same.
 */
export default function SkillScreen({ skill, category, usedIn, all }) {
  return (
    <div aria-hidden="true" className="skill-screen" style={{ '--key': skill.color }}>
      <div key={skill.name} className="skill-readout">
        <div className="flex min-w-0 flex-col justify-center">
          <div className="flex min-h-[5.75rem] items-center gap-4 sm:gap-5 md:min-h-0">
            <span className="skill-badge">
              <TechIcon name={skill.icon} className="size-8 sm:size-10" />
            </span>
            <span className="min-w-0">
              <span className="display block text-2xl leading-tight sm:text-[2.25rem]">{skill.name}</span>
              <span className="mt-1 block text-[#dbe3ff]">{category}</span>
            </span>
          </div>
          <div className="skill-used">
            <span className="text-[0.9375rem] text-[#dbe3ff]">
              {usedIn.length ? 'Used in' : skill.learning ? 'Learning now' : 'In my toolkit'}
            </span>
            {usedIn.map((project) => (
              <span key={project} className="skill-chip">
                <StarMark className="size-3 shrink-0 text-[#ffce6b]" />
                {project}
              </span>
            ))}
          </div>
        </div>
        <div className="skill-scene">
          <SkillScene name={skill.icon} />
        </div>
      </div>
      <div className="skill-pips">
        {all.map(({ name, color }) => (
          <i key={name} className={name === skill.name ? 'pip-on' : ''} style={{ '--key': color }} />
        ))}
      </div>
    </div>
  );
}
