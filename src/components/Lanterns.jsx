// Where each lantern starts (percent), its size, pace and head start. The two
// at the edges climb high; the rest stay over the city, clear of the text.
const lanterns = [
  [4, 0.95, 26, 9, true],
  [15, 0.6, 19, 14],
  [27, 0.75, 17, 5],
  [38, 0.5, 21, 11],
  [60, 0.55, 20, 2],
  [70, 0.8, 16, 9],
  [81, 0.6, 19, 16],
  [94, 0.85, 29, 20, true],
];

/** A paper lantern with a flame inside. */
export function Lantern({ className = '' }) {
  return (
    <svg viewBox="0 0 48 62" className={className} aria-hidden="true">
      <path d="M9 8Q24 0 39 8L43 36Q41 48 33 52H15Q7 48 5 36Z" fill="#f59a34" />
      <path d="M14 7Q24 2 34 7L37 36Q35 48 30 52H18Q13 48 11 36Z" fill="#ffbf5a" />
      <path d="M19 5.5Q24 3.5 29 5.5L30.5 36Q30 48 27 52H21Q18 48 17.5 36Z" fill="#ffe6ae" />
      <path d="M24 32c5 6 5 9 5 11a5 5 0 0 1-10 0c0-2 0-5 5-11z" fill="#fffbe9" />
      <path d="M6.4 26Q24 32 41.6 26" fill="none" stroke="#c9671c" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M14 53H34" stroke="#a4541a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Paper lanterns drifting over the city, and the ones the visitor lights. */
export default function Lanterns({ lit = [], onGone, className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      {lanterns.map(([left, scale, pace, start, high]) => (
        <span
          key={left}
          className={`lantern ${high ? 'lantern-high' : ''}`}
          style={{ left: `${left}%`, '--scale': scale, '--pace': `${pace}s`, '--start': `-${start}s` }}
        >
          <Lantern className="w-11" />
        </span>
      ))}
      {lit.map(({ id, left, drift, scale }) => (
        <span
          key={id}
          className="lantern lantern-lit"
          style={{ left: `${left}%`, '--drift': `${drift}rem`, '--scale': scale }}
          onAnimationEnd={() => onGone(id)}
        >
          <Lantern className="w-11" />
        </span>
      ))}
    </div>
  );
}
