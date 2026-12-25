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

/** Paper lanterns drifting up over the city. */
export default function Lanterns({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      {lanterns.map(([left, scale, pace, start, high]) => (
        <span
          key={left}
          className={`lantern ${high ? 'lantern-high' : ''}`}
          style={{ left: `${left}%`, '--scale': scale, '--pace': `${pace}s`, '--start': `-${start}s` }}
        >
          <svg viewBox="0 0 48 60" className="w-11">
            <path d="M9 8Q24 0 39 8L43 36Q41 48 33 51H15Q7 48 5 36Z" fill="#ffb547" />
            <path d="M17 6Q24 3 31 6L33 34Q32 47 28 51H20Q16 47 15 34Z" fill="#ffe0a0" />
            <path d="M14 51H34" stroke="#b4641a" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </span>
      ))}
    </div>
  );
}
