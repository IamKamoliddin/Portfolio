/** A row of lit study rooms around a courtyard, as wide as its box. Decorative. */
export default function Arcade({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="arcade-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb347" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffe6a6" />
        </linearGradient>
        <pattern id="arcade" width="88" height="112" patternUnits="userSpaceOnUse">
          <rect y="14" width="88" height="98" fill="var(--near)" />
          <path d="M0 14V6H12V0H32V6H56V0H76V6H88V14Z" fill="var(--near)" />
          <path d="M0 15H88M0 23H88" stroke="#ffce6b" strokeWidth="2" />
          <path
            d="M14 112V66C14 50 30 44 44 32C58 44 74 50 74 66V112Z"
            fill="#2c50e0"
            stroke="#ffce6b"
            strokeWidth="1.5"
          />
          <path d="M22 112V69C22 57 34 52 44 43C54 52 66 57 66 69V112Z" fill="var(--recess)" />
          <path d="M29 112V74C29 65 37 61 44 55C51 61 59 65 59 74V112Z" fill="url(#arcade-light)" />
          <path d="M44 56V112M29 82H59" stroke="#7a4a12" strokeWidth="2" />
          <path d="M0 38l5 5-5 5zM88 38l-5 5 5 5z" fill="#ffce6b" />
        </pattern>
      </defs>
      <rect width="100%" height="112" fill="url(#arcade)" />
    </svg>
  );
}
