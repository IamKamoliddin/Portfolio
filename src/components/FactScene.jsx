const STAR =
  'M12 1l3.22 3.22h4.56v4.56L23 12l-3.22 3.22v4.56h-4.56L12 23l-3.22-3.22H4.22v-4.56L1 12l3.22-3.22V4.22h4.56z';

const Star = ({ x, y, size, ...props }) => (
  <path d={STAR} transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`} {...props} />
);
const Ground = ({ rx = 92 }) => <ellipse cx="160" cy="146" rx={rx} ry="8" fill="#050a2c" opacity="0.3" />;

/** A graduation cap on a stack of books. */
function Study() {
  return (
    <>
      <Ground />
      {[
        [96, 124, 124, '#f1ead8', '#cbbf9f'],
        [106, 104, 112, '#e2726d', '#a8433f'],
        [100, 84, 116, '#5b7dfa', '#2f4cc4'],
      ].map(([x, y, w, color, edge]) => (
        <g key={y}>
          <rect x={x} y={y} width={w} height="20" rx="4" fill={color} />
          <rect x={x} y={y + 15} width={w} height="5" rx="2.5" fill={edge} />
          <rect x={x + w - 14} y={y + 3} width="14" height="12" fill="#fffaf0" />
          <rect x={x + 14} y={y} width="5" height="20" fill="#ffce6b" />
        </g>
      ))}
      <g className="fact-float">
        <path d="M126 56V74C126 84 194 84 194 74V56Z" fill="#1c2f9c" />
        <path d="M160 24L228 50L160 76L92 50Z" fill="#14247a" transform="translate(0 6)" />
        <path d="M160 24L228 50L160 76L92 50Z" fill="#3d60ee" />
        <path d="M160 50L212 57V78" fill="none" stroke="#ffce6b" strokeWidth="3" strokeLinecap="round" />
        <path d="M208 76H216L218 92H206Z" fill="#ffce6b" />
        <circle cx="160" cy="50" r="4" fill="#ffce6b" />
      </g>
    </>
  );
}

/** Rising bars, a code window and a small network of nodes. */
function Interests() {
  return (
    <>
      <Ground rx={112} />
      <g transform="translate(22 21) scale(.855)">
        {[
          [36, 40, '#8fa8ff', '#5470e0', '#c6d3ff'],
          [62, 62, '#8fa8ff', '#5470e0', '#c6d3ff'],
          [88, 88, '#ffc34f', '#c9871d', '#ffe2a0'],
        ].map(([x, h, front, dark, top], i) => (
          <g key={x} className="bar" style={{ '--delay': `${i * 0.4}s` }}>
            <rect x={x} y={144 - h} width="19" height={h} fill={front} />
            <path d={`M${x + 19} ${144 - h}l7-6V138l-7 6z`} fill={dark} />
            <path d={`M${x} ${144 - h}l7-6h19l-7 6z`} fill={top} />
          </g>
        ))}
        <rect x="126" y="62" width="106" height="82" rx="9" fill="#0a1238" />
        <rect
          x="126"
          y="58"
          width="106"
          height="82"
          rx="9"
          fill="#17246b"
          stroke="#8fa8ff"
          strokeOpacity="0.5"
        />
        {['#ff8f86', '#ffce6b', '#7fe0c4'].map((color, i) => (
          <circle key={color} cx={138 + i * 10} cy="69" r="3" fill={color} />
        ))}
        <path
          d="M160 88l-15 13 15 13M198 88l15 13-15 13M186 84l-14 34"
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g stroke="#fff" strokeOpacity="0.75" strokeWidth="2">
          <path d="M250 62L278 40M250 62L290 78M250 62L268 104M278 40L290 78M290 78L268 104" />
        </g>
        {[
          [250, 62, 8],
          [278, 40, 6],
          [290, 78, 7],
          [268, 104, 6],
        ].map(([x, y, r], i) => (
          <circle
            key={x}
            className="lamp"
            style={{ '--delay': `${i * -1.5}s` }}
            cx={x}
            cy={y}
            r={r}
            fill={i ? '#fff' : '#ffce6b'}
          />
        ))}
      </g>
    </>
  );
}

/** An open book with stars rising out of it. */
function Learning() {
  return (
    <>
      <Ground rx={104} />
      <path d="M160 126L130 26H190Z" fill="url(#fact-light)" />
      {[
        [142, 66, 15],
        [178, 52, 20],
        [160, 84, 12],
        [150, 34, 11],
      ].map(([x, y, size], i) => (
        <g key={x} className="fact-rise" style={{ '--delay': `${i * -1.4}s` }}>
          <Star x={x} y={y} size={size} fill="#ffe08f" />
        </g>
      ))}
      <path
        d="M52 100C90 86 134 92 160 112C186 92 230 86 268 100V140C230 128 186 132 160 148C134 132 90 128 52 140Z"
        fill="#8e3b4a"
      />
      <path d="M60 92C96 80 136 86 160 106V140C136 122 96 118 60 130Z" fill="#fffaf0" />
      <path d="M260 92C224 80 184 86 160 106V140C184 122 224 118 260 130Z" fill="#f3e7cd" />
      <g fill="none" stroke="#c9b27e" strokeWidth="2.5" strokeLinecap="round">
        <path d="M76 98C100 93 126 97 146 109M76 108C100 103 126 107 146 119" />
        <path d="M244 98C220 93 194 97 174 109M244 108C220 103 194 107 174 119" />
      </g>
    </>
  );
}

/** A plane leaving over the curve of the Earth. */
function Travel() {
  return (
    <>
      <circle cx="160" cy="312" r="196" fill="#fff" opacity="0.16" />
      <circle cx="160" cy="318" r="194" fill="#2c50e0" />
      <g fill="none" stroke="#b9c8ff" strokeOpacity="0.55" strokeWidth="1.5">
        <ellipse cx="160" cy="318" rx="70" ry="194" />
        <ellipse cx="160" cy="318" rx="140" ry="194" />
        <path d="M-10 224C70 178 250 178 330 224" />
      </g>
      <g fill="#fff" opacity="0.75">
        <path d="M36 66a11 11 0 0 1 9-17 17 17 0 0 1 31-3 12 12 0 0 1 13 20z" />
        <path d="M242 98a8 8 0 0 1 7-12 12 12 0 0 1 22-2 9 9 0 0 1 9 14z" />
      </g>
      <path
        className="flight"
        d="M58 142C78 100 120 104 152 84S196 62 212 52"
        fill="none"
        stroke="#ffce6b"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="2 11"
      />
      <g className="fact-float">
        <path d="M196 52L268 14L236 84L224 58Z" fill="#fff" />
        <path d="M196 52L268 14L216 60L214 80Z" fill="#c3d0ff" />
        <path d="M216 60L214 80L225 66Z" fill="#8297e6" />
      </g>
    </>
  );
}

const scenes = { study: Study, interests: Interests, learning: Learning, travel: Travel };

/** The picture on top of a fact card. Decorative. */
export default function FactScene({ name }) {
  const Art = scenes[name];
  return (
    <div aria-hidden="true" className="fact-scene">
      <svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="fact-light" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ffe6a6" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ffe6a6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="84" r="70" fill="#fff" opacity="0.13" />
        <circle cx="160" cy="84" r="98" fill="#fff" opacity="0.08" />
        {Art && <Art />}
      </svg>
    </div>
  );
}
