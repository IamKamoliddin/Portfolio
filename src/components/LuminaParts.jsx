const days = Array.from({ length: 12 }, (_, i) => [22 + (i % 4) * 19, 48 + Math.floor(i / 4) * 17]);

function Calendar() {
  return (
    <>
      <path d="M8 16h84v12H8z" fill="#e2574f" />
      <rect x="8" y="10" width="84" height="20" rx="8" fill="#e2574f" />
      <path d="M28 4v12M72 4v12" stroke="#5a2150" strokeWidth="6" strokeLinecap="round" />
      {days.map(([x, y], i) => (
        <rect
          key={i}
          x={x - 6}
          y={y - 5}
          width="12"
          height="11"
          rx="3"
          fill={i === 6 ? '#ffb52e' : '#c9c3ea'}
        />
      ))}
      <path
        d="M56.5 65.5l2.5 2.5 5-5.5"
        fill="none"
        stroke="#241900"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

function Book() {
  return (
    <>
      <path d="M8 26Q30 16 50 28Q70 16 92 26V80Q70 72 50 84Q30 72 8 80Z" fill="#6a49ab" />
      <path d="M14 22Q34 14 50 26V76Q34 66 14 73Z" fill="#fff6e2" />
      <path d="M86 22Q66 14 50 26V76Q66 66 86 73Z" fill="#eadfc4" />
      <path
        d="M21 33q12-3 22 3M21 44q12-3 22 3M21 55q12-3 22 3M79 33q-12-3-22 3M79 44q-12-3-22 3"
        fill="none"
        stroke="#b9a67c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M68 19V44L73 39L78 44V20Q73 18 68 19Z" fill="#e2574f" />
    </>
  );
}

function Timer() {
  return (
    <>
      <circle cx="50" cy="52" r="34" fill="none" stroke="#dcd6f5" strokeWidth="11" />
      <circle
        className="focus-ring"
        cx="50"
        cy="52"
        r="34"
        pathLength="100"
        fill="none"
        stroke="#6a49ab"
        strokeWidth="11"
        strokeLinecap="round"
        strokeDasharray="100"
        strokeDashoffset="30"
        transform="rotate(-90 50 52)"
      />
      <path
        d="M50 34V52L62 60"
        fill="none"
        stroke="#2c1b52"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

function Assistant() {
  return (
    <>
      <path
        d="M20 14H80A12 12 0 0 1 92 26V60A12 12 0 0 1 80 72H46L26 88V72H20A12 12 0 0 1 8 60V26A12 12 0 0 1 20 14Z"
        fill="#6a49ab"
      />
      <path d="M44 24Q47 41 62 44Q47 47 44 64Q41 47 26 44Q41 41 44 24Z" fill="#ffce6b" />
      <path
        className="lamp"
        d="M70 24Q71.5 32 78 33.5Q71.5 35 70 43Q68.5 35 62 33.5Q68.5 32 70 24Z"
        fill="#fff"
      />
    </>
  );
}

/** Lumina's features as floating cards: calendar, library, focus timer, assistant. */
export default function LuminaParts() {
  return [Calendar, Assistant, Book, Timer].map((Part, index) => (
    <span
      key={index}
      aria-hidden="true"
      className={`tool part tool-${index + 1}`}
      style={{ '--key': '#6a49ab' }}
    >
      <span className="tool-face">
        <svg viewBox="0 0 100 100" className="size-[74%]">
          <Part />
        </svg>
      </span>
    </span>
  ));
}
