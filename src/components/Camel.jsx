/** A Silk Road camel in profile, facing right. Its legs move while `.walking`. */
export default function Camel({ className = '' }) {
  return (
    <svg viewBox="0 0 72 64" className={className} aria-hidden="true">
      <g fill="none" stroke="#a8691c" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="leg leg-b" d="M21 38L23 47L21 57H23.5" />
        <path className="leg leg-a" d="M45 38L46 47L45 57H47.5" />
      </g>
      <path d="M12.5 33Q8 37 9.5 44" fill="none" stroke="#a8691c" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M12 34C11 27 16 23 20 23C22 15 28 14 31 23C32 26 34 26 35 23C38 14 44 15 46 23C48 28 51 30 53 26L55 15C55 10 58 8 62 9L68 12Q70 14 68 16L62 17C61 25 60 34 54 38C50 41 46 41 41 41H22C16 41 12 39 12 34Z"
        fill="#e0a043"
      />
      <path d="M57 9.5L56 5.5L59.5 8.4Z" fill="#c9862c" />
      <circle cx="61.5" cy="12" r="1.1" fill="#3a2205" />
      <path d="M26 22Q33 27 40 22L43 37Q33 41 23 37Z" fill="#c23f4a" />
      <path d="M24 33.5Q33 37.5 42.4 33.5" fill="none" stroke="#ffce6b" strokeWidth="2" />
      <path d="M33 25.5l2.6 3.2-2.6 3.2-2.6-3.2z" fill="#ffce6b" />
      <path d="M25 38v3M29 39v3M33 39.4v3M37 39v3M41 38v3" stroke="#ffce6b" strokeWidth="1.4" />
      <path d="M61 17L57 27" stroke="#c23f4a" strokeWidth="1.6" />
      <g fill="none" stroke="#d08f35" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round">
        <path className="leg leg-a" d="M17 37L19 47L17 57.5H20" />
        <path className="leg leg-b" d="M50 37L50.5 47L49.5 57.5H52.5" />
      </g>
    </svg>
  );
}
