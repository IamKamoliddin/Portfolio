import Camel from './Camel.jsx';
import LuminaParts from './LuminaParts.jsx';
import ProjectWorld from './ProjectWorlds.jsx';
import TechIcon from './TechIcon.jsx';
import Tilt from './Tilt.jsx';
import { tools } from '../lib/tools.js';

/** `zoom` trims empty margins around the content of a screenshot. */
function Screen({ src, alt = '', zoom = 1, className = '' }) {
  return (
    <span className={`screen ${className}`}>
      <span className="screen-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="block overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="block w-full"
          style={zoom === 1 ? undefined : { scale: String(zoom) }}
        />
      </span>
    </span>
  );
}

/** This site in a browser and on a phone, in whichever theme is showing. */
function SitePreview({ shots, title }) {
  return ['light', 'dark'].map((theme) => (
    <span
      key={theme}
      className={`absolute inset-0 [transform-style:preserve-3d] ${theme === 'dark' ? 'hidden dark:block' : 'dark:hidden'}`}
    >
      <Screen src={shots[theme].wide} alt={`${title} in a desktop browser`} className="screen-site" />
      <span className="phone">
        <img
          src={shots[theme].phone}
          alt={`${title} on a phone`}
          loading="lazy"
          decoding="async"
          className="block w-full"
        />
      </span>
    </span>
  ));
}

/** The camel from the Journey section, passing under the site it lives on. */
function PassingCamel() {
  return (
    <span aria-hidden="true" className="passing">
      <span className="walker">
        <Camel className="w-full" />
      </span>
    </span>
  );
}

/** A pointed niche in the wall behind everything. */
function Niche() {
  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 size-full"
      aria-hidden="true"
    >
      <path
        d="M42 410V206C42 122 126 76 200 26C274 76 358 122 358 206V410Z"
        fill="#fff"
        fillOpacity="0.1"
        stroke="#ffce6b"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <path d="M66 410V212C66 140 138 98 200 56C262 98 334 140 334 212V410Z" fill="#fff" fillOpacity="0.1" />
    </svg>
  );
}

/** Some of the project's tools, floating around the scene. */
function Tools({ names, max }) {
  return names
    .filter((name) => tools[name])
    .slice(0, max)
    .map((name, index) => (
      <span
        key={name}
        aria-hidden="true"
        className={`tool tool-${index + 1}`}
        style={{ '--key': tools[name].color }}
      >
        <span className="tool-face">
          <TechIcon name={tools[name].icon} className="size-[55%]" />
        </span>
      </span>
    ));
}

/** A small 3D stage. It turns toward the pointer; styles are in index.css. */
export default function ProjectPreview({ project: item, className = '' }) {
  return (
    <div className={`preview-ground tone-${item.tone} relative overflow-hidden ${className}`}>
      <Niche />
      {item.shots && <PassingCamel />}
      <Tilt max={10} className="scene absolute inset-0">
        <div className="relative size-full [transform-style:preserve-3d]">
          {item.image && (
            <Screen
              src={item.image}
              alt={`Preview of ${item.title}`}
              zoom={item.imageZoom}
              className="screen-single"
            />
          )}
          {item.shots && <SitePreview shots={item.shots} title={item.title} />}
          {item.preview && <ProjectWorld name={item.preview} />}
          {item.parts ? (
            <LuminaParts />
          ) : (
            <Tools names={item.technologies} max={item.shots || item.preview ? 2 : 4} />
          )}
        </div>
      </Tilt>
    </div>
  );
}
