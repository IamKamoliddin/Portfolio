import * as m from 'framer-motion/m';

const ticks = Array.from({ length: 72 }, (_, i) => i * 5);

/** A brass compass. `turn` is a motion value with the needle's angle. */
export default function Compass({ turn, className = '' }) {
  return (
    <div aria-hidden="true" className={`compass ${className}`}>
      <svg viewBox="0 0 240 240" className="absolute inset-0 size-full overflow-visible">
        <circle cx="120" cy="125" r="112" fill="#7a4a12" />
        <circle cx="120" cy="120" r="112" fill="#f0b040" />
        <circle cx="120" cy="120" r="104" fill="#a8691c" />
        <circle cx="120" cy="120" r="101" fill="var(--dial)" />
        <g stroke="var(--dial-ink)">
          {ticks.map((a) => (
            <path
              key={a}
              d={`M120 ${a % 45 ? 25 : 23}V${a % 45 ? 31 : 38}`}
              strokeWidth={a % 45 ? 1 : 2.5}
              transform={`rotate(${a} 120 120)`}
            />
          ))}
        </g>
        <circle cx="120" cy="120" r="66" fill="none" stroke="var(--dial-ink)" strokeOpacity="0.4" />
        {[45, 135, 225, 315].map((a) => (
          <path
            key={a}
            d="M120 62L132 108L120 120L108 108Z"
            fill="#6f8fff"
            transform={`rotate(${a} 120 120)`}
          />
        ))}
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a} 120 120)`}>
            <path d="M120 44L136 104L120 120Z" fill="#2443c6" />
            <path d="M120 44L104 104L120 120Z" fill="#5b7dfa" />
          </g>
        ))}
      </svg>
      <m.svg viewBox="0 0 240 240" className="absolute inset-0 size-full" style={{ rotate: turn }}>
        <path d="M120 30L130 120H110Z" fill="#e2524f" />
        <path d="M120 30L130 120H120Z" fill="#b53a3c" />
        <path d="M120 200L130 120H110Z" fill="#fff6e0" />
        <path d="M120 200L130 120H120Z" fill="#d9c79f" />
        <circle cx="120" cy="120" r="11" fill="#7a4a12" />
        <circle cx="120" cy="119" r="8.5" fill="#ffce6b" />
      </m.svg>
    </div>
  );
}
