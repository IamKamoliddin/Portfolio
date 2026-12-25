import StarMark from './StarMark.jsx';
import TechIcon from './TechIcon.jsx';

const GOLD = '#ffce6b';
const PANEL = '#17225c';
const LINE = '#4a5cae';

/* ---------- Skills shown as code ---------- */

// Each line is a list of [text, color] pieces: k keyword, s string, f function, p plain.
const code = {
  python: {
    file: 'learn.py',
    lines: [
      [['def ', 'k'], ['learn', 'f'], ['(topic):']],
      [['    while ', 'k'], ['curious:']],
      [['        practice', 'f'], ['(topic)']],
      [[' ']],
      [['learn', 'f'], ['('], ['"data"', 's'], [')']],
    ],
  },
  javascript: {
    file: 'ideas.js',
    lines: [
      [['const ', 'k'], ['steps = ['], ["'learn'", 's'], [', '], ["'build'", 's'], ['];']],
      [[' ']],
      [['steps.'], ['forEach', 'f'], ['((step) '], ['=>', 'k'], [' {']],
      [['  goFurther', 'f'], ['(step);']],
      [['});']],
    ],
  },
  java: {
    file: 'Journey.java',
    lines: [
      [['class ', 'k'], ['Journey', 'f'], [' {']],
      [['  void ', 'k'], ['grow', 'f'], ['() {']],
      [['    while ', 'k'], ['(learning)']],
      [['      practice', 'f'], ['();']],
      [['  }']],
      [['}']],
    ],
  },
  csharp: {
    file: 'Program.cs',
    lines: [
      [['var ', 'k'], ['ideas = '], ['new ', 'k'], ['List', 'f'], ['<'], ['string', 'k'], ['>();']],
      [['ideas.'], ['Add', 'f'], ['('], ['"Build it"', 's'], [');']],
      [[' ']],
      [['Console.'], ['WriteLine', 'f'], ['(ideas['], ['0', 's'], [']);']],
    ],
    output: 'Build it',
  },
  kotlin: {
    file: 'Main.kt',
    lines: [
      [['fun ', 'k'], ['main', 'f'], ['() {']],
      [['    val ', 'k'], ['city = '], ['"Tashkent"', 's']],
      [['    println', 'f'], ['('], ['"Salom, $city!"', 's'], [')']],
      [['}']],
    ],
    output: 'Salom, Tashkent!',
  },
  sql: {
    file: 'report.sql',
    lines: [
      [['SELECT ', 'k'], ['region, '], ['SUM', 'f'], ['(total)']],
      [['FROM ', 'k'], ['orders']],
      [['GROUP BY ', 'k'], ['region']],
      [['ORDER BY ', 'k'], ['SUM', 'f'], ['(total) '], ['DESC', 'k'], [';']],
    ],
  },
  html: {
    file: 'index.html',
    lines: [
      [['<main>', 'k']],
      [['  <h1>', 'k'], ['Kamoliddin'], ['</h1>', 'k']],
      [['  <p>', 'k'], ['Hello, world!'], ['</p>', 'k']],
      [['</main>', 'k']],
    ],
  },
  css: {
    file: 'star.css',
    lines: [
      [['.star', 'f'], [' {']],
      [['  color', 'k'], [': '], ['gold', 's'], [';']],
      [['  rotate', 'k'], [': '], ['360deg', 's'], [';']],
      [['}']],
    ],
    aside: <StarMark className="scene-star size-20 shrink-0 text-gold sm:size-24" />,
  },
};

function CodeWindow({ file, lines, output, aside }) {
  return (
    <div className="flex items-center justify-center gap-5">
      <div className="code-window">
        <div className="code-bar">
          <i />
          <i />
          <i />
          <span>{file}</span>
        </div>
        <pre>
          {lines.map((line, i) => (
            <span key={i} className="type-line" style={{ '--delay': `${0.15 + i * 0.22}s` }}>
              {line.map(([text, kind], k) => (
                <span key={k} className={kind && `code-${kind}`}>
                  {text}
                </span>
              ))}
            </span>
          ))}
          {output && (
            <span className="type-line code-out" style={{ '--delay': `${0.4 + lines.length * 0.22}s` }}>
              ▸ {output}
            </span>
          )}
        </pre>
      </div>
      {aside}
    </div>
  );
}

/* ---------- Skills shown as pictures (320 × 200) ---------- */

const Bar = ({ delay = 0, ...props }) => (
  <rect rx="3" className="scene-grow-x" style={{ '--delay': `${delay}s` }} {...props} />
);

function Excel() {
  return (
    <>
      <rect x="14" y="18" width="212" height="164" rx="10" fill="#f7faf8" />
      <path d="M14 28a10 10 0 0 1 10-10H216a10 10 0 0 1 10 10V44H14Z" fill="#1f8a58" />
      {['A', 'B', 'C', 'D'].map((letter, i) => (
        <text
          key={letter}
          x={62 + i * 46}
          y="36"
          fill="#fff"
          fontSize="13"
          fontWeight="600"
          textAnchor="middle"
        >
          {letter}
        </text>
      ))}
      <path
        d="M39 44V182M85 44V182M131 44V182M177 44V182M14 71.6H226M14 99.2H226M14 126.8H226M14 154.4H226"
        stroke="#c5d6cd"
      />
      {Array.from({ length: 20 }, (_, i) => (
        <Bar
          key={i}
          delay={0.1 + (i % 4) * 0.08 + Math.floor(i / 4) * 0.08}
          x={46 + (i % 4) * 46}
          y={54 + Math.floor(i / 4) * 27.6}
          width={18 + ((i * 7) % 15)}
          height="7"
          fill={i % 4 === 3 ? '#2fa36b' : '#93a79c'}
        />
      ))}
      <rect
        className="scene-cell"
        x="39"
        y="44"
        width="46"
        height="27.6"
        fill="none"
        stroke="#e59a12"
        strokeWidth="3"
      />
      <rect x="196" y="78" width="112" height="108" rx="10" fill={PANEL} stroke="#5fd39c" strokeWidth="1.5" />
      {[34, 52, 44, 74].map((h, i) => (
        <rect
          key={i}
          className="scene-grow-y"
          style={{ '--delay': `${0.6 + i * 0.12}s` }}
          x={210 + i * 23}
          y={174 - h}
          width="15"
          height={h}
          rx="3"
          fill={i === 3 ? GOLD : '#46c78a'}
        />
      ))}
    </>
  );
}

function Pandas() {
  return (
    <>
      <rect x="30" y="16" width="260" height="168" rx="12" fill={PANEL} stroke={LINE} />
      <path d="M30 28a12 12 0 0 1 12-12H278a12 12 0 0 1 12 12V46H30Z" fill="#6d59e8" />
      {[82, 152, 222].map((x) => (
        <rect key={x} x={x} y="27" width="44" height="8" rx="4" fill="#fff" />
      ))}
      <rect className="scene-column" x="74" y="46" width="70" height="138" fill={GOLD} opacity="0.2" />
      {[0, 1, 2, 3, 4].map((row) => (
        <g key={row} className="scene-slide" style={{ '--delay': `${0.1 + row * 0.13}s` }}>
          <text x="51" y={65 + row * 27} fill="#b9c4f5" fontSize="13" textAnchor="middle">
            {row}
          </text>
          {[82, 152, 222].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={56 + row * 27}
              width={26 + ((row * 13 + i * 17) % 26)}
              height="9"
              rx="4.5"
              fill={['#a99bff', '#7fd6ff', '#ff9fc3'][i]}
            />
          ))}
          {row > 0 && <path d={`M42 ${46 + row * 27}H278`} stroke={LINE} strokeOpacity="0.6" />}
        </g>
      ))}
    </>
  );
}

function Numpy() {
  const cubes = [];
  for (let z = 0; z < 3; z += 1)
    for (let y = 0; y < 3; y += 1)
      for (let x = 0; x < 3; x += 1) if (x === 2 || y === 2 || z === 2) cubes.push([x, y, z]);
  return cubes.map(([x, y, z]) => {
    const cx = 160 + (x - y) * 29;
    const cy = 100 + (x + y) * 16 - z * 32;
    const gold = (x + y + z) % 4 === 0;
    return (
      <g key={`${x}${y}${z}`} className="scene-cube" style={{ '--delay': `${(x + y + z) * 0.22}s` }}>
        <path d={`M${cx} ${cy}l26-14.4 -26-14.4 -26 14.4z`} fill={gold ? '#ffe3a3' : '#a9dcff'} />
        <path d={`M${cx - 26} ${cy - 14.4}l26 14.4v29l-26-14.4z`} fill={gold ? '#f0ac34' : '#4d9fe0'} />
        <path d={`M${cx + 26} ${cy - 14.4}l-26 14.4v29l26-14.4z`} fill={gold ? '#bb7a16' : '#2a6db0'} />
      </g>
    );
  });
}

function ReactAtom() {
  return (
    <>
      <circle cx="160" cy="100" r="88" fill="#2fb8dd" opacity="0.1" />
      {[0, 60, 120].map((angle, i) => (
        <g key={angle} transform={`rotate(${angle} 160 100)`} fill="none">
          <ellipse cx="160" cy="100" rx="92" ry="34" stroke="#5fd8f5" strokeWidth="4" />
          <ellipse
            className="scene-orbit"
            style={{ '--delay': `${i * -0.9}s` }}
            cx="160"
            cy="100"
            rx="92"
            ry="34"
            pathLength="100"
            stroke={GOLD}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="0.01 99.99"
          />
        </g>
      ))}
      <circle className="lamp" cx="160" cy="100" r="15" fill="#fff" />
    </>
  );
}

function Mysql() {
  return (
    <>
      {[2, 1, 0].map((i) => {
        const y = 46 + i * 42;
        return (
          <g key={i}>
            <path d={`M26 ${y}V${y + 34}a50 17 0 0 0 100 0V${y}z`} fill={i === 1 ? '#c97716' : '#e58e1a'} />
            <ellipse cx="76" cy={y} rx="50" ry="17" fill="#ffc46d" />
            <circle
              className="lamp"
              style={{ '--delay': `${i * -1.4}s` }}
              cx="108"
              cy={y + 28}
              r="4"
              fill="#fff"
            />
          </g>
        );
      })}
      <path
        className="flight"
        d="M134 102C152 102 150 100 172 100"
        fill="none"
        stroke={GOLD}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2 11"
      />
      <rect x="180" y="30" width="124" height="142" rx="10" fill={PANEL} stroke="#e58e1a" strokeWidth="1.5" />
      <path d="M180 40a10 10 0 0 1 10-10H294a10 10 0 0 1 10 10V54H180Z" fill="#e58e1a" />
      {[0, 1, 2, 3].map((row) => (
        <g key={row} className="scene-slide" style={{ '--delay': `${0.3 + row * 0.16}s` }}>
          <circle cx="197" cy={72 + row * 26} r="5" fill={GOLD} />
          <rect x="211" y={68 + row * 26} width={38 + ((row * 17) % 24)} height="8" rx="4" fill="#dbe3ff" />
          <rect x="278" y={68 + row * 26} width="16" height="8" rx="4" fill="#8fa8ff" />
        </g>
      ))}
    </>
  );
}

function Git() {
  return (
    <>
      <g fill="none" strokeWidth="6" strokeLinecap="round">
        <path className="scene-draw" pathLength="1" d="M24 132H296" stroke="#f0583a" />
        <path
          className="scene-draw"
          style={{ '--delay': '.35s' }}
          pathLength="1"
          d="M76 132C104 132 98 66 128 66H190C220 66 214 132 242 132"
          stroke="#7fd6ff"
        />
      </g>
      {[
        [30, 132, '#f0583a'],
        [76, 132, '#f0583a'],
        [132, 66, '#7fd6ff'],
        [186, 66, '#7fd6ff'],
        [242, 132, GOLD],
        [290, 132, '#f0583a'],
      ].map(([x, y, color], i) => (
        <g key={x} className="scene-pop" style={{ '--delay': `${0.2 + i * 0.17}s` }}>
          <circle cx={x} cy={y} r="13" fill="#fff" />
          <circle cx={x} cy={y} r="8" fill={color} />
        </g>
      ))}
      <g fontSize="14" fontWeight="600" fill="#fff" textAnchor="middle">
        <rect x="116" y="18" width="86" height="26" rx="13" fill="#2b64b8" />
        <text x="159" y="36">
          new-idea
        </text>
        <rect x="26" y="156" width="56" height="26" rx="13" fill="#a93720" />
        <text x="54" y="174">
          main
        </text>
      </g>
    </>
  );
}

function Github() {
  return (
    <g transform="translate(0 9)">
      <path
        className="scene-float"
        d="M96 98a34 34 0 0 1 2-67 50 50 0 0 1 94-8 38 38 0 0 1 36 75z"
        fill="#e9eeff"
      />
      <g className="scene-float" color="#1b2560">
        <svg x="133" y="28" width="54" height="54" viewBox="0 0 24 24">
          <TechIcon name="github" className="" />
        </svg>
      </g>
      {[66, 160, 254].map((x, i) => (
        <g key={x}>
          <path
            className="flight"
            d={`M${x} 142C${x} 122 ${140 + i * 20} 128 ${140 + i * 20} 106`}
            fill="none"
            stroke={GOLD}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="2 11"
          />
          <path d={`M${x - 27} 150a6 6 0 0 1 6-6h42a6 6 0 0 1 6 6v28h-54z`} fill="#8fa8ff" />
          <rect x={x - 22} y="149" width="44" height="25" rx="2" fill="#0e1746" />
          <path
            d={`M${x - 5} 156l-6 5.5 6 5.5M${x + 5} 156l6 5.5-6 5.5`}
            fill="none"
            stroke={GOLD}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d={`M${x - 35} 178h70l-4 8h-62z`} fill="#dbe3ff" />
        </g>
      ))}
    </g>
  );
}

function Vscode() {
  return (
    <>
      <rect
        x="18"
        y="14"
        width="284"
        height="172"
        rx="12"
        fill="#101a4d"
        stroke="#2d95e8"
        strokeWidth="1.5"
      />
      <path d="M18 26a12 12 0 0 1 12-12H48V186H30a12 12 0 0 1-12-12Z" fill="#2d95e8" />
      {[36, 62, 88].map((y) => (
        <rect key={y} x="26" y={y} width="14" height="14" rx="4" fill="#fff" opacity={y === 36 ? 1 : 0.55} />
      ))}
      <rect x="48" y="14" width="68" height="172" fill={PANEL} />
      {[34, 54, 74, 94, 114].map((y, i) => (
        <g key={y}>
          {i === 1 && <rect x="48" y={y - 6} width="68" height="20" fill="#2d95e8" opacity="0.4" />}
          <circle cx="60" cy={y + 4} r="4" fill={[GOLD, '#5fd8f5', '#ff9fc3', '#5fd39c', GOLD][i]} />
          <rect x="70" y={y} width={24 + ((i * 11) % 14)} height="8" rx="4" fill="#b9c4f5" />
        </g>
      ))}
      {[
        [0, 62, '#ff9fc3', 48],
        [14, 88, '#7fd6ff', 30],
        [14, 54, GOLD, 58],
        [28, 76, '#a99bff', 0],
        [14, 40, '#5fd39c', 0],
        [0, 30, '#ff9fc3', 0],
      ].map(([x, w, color, extra], i) => (
        <g key={i}>
          <Bar delay={0.15 + i * 0.16} x={132 + x} y={36 + i * 23} width={w} height="9" fill={color} />
          {extra > 0 && (
            <Bar
              delay={0.25 + i * 0.16}
              x={140 + x + w}
              y={36 + i * 23}
              width={extra}
              height="9"
              fill="#dbe3ff"
            />
          )}
        </g>
      ))}
      <rect className="scene-caret" x="168" y="147" width="3" height="18" fill="#fff" />
    </>
  );
}

function Jupyter() {
  return (
    <>
      <rect x="26" y="12" width="268" height="176" rx="12" fill="#fffaf2" />
      <rect x="26" y="26" width="6" height="52" fill="#f08a2c" />
      <text x="42" y="50" fontSize="13" fill="#a4540c" fontFamily="ui-monospace, monospace">
        [1]:
      </text>
      <rect x="82" y="26" width="198" height="52" rx="6" fill="#efe6d8" />
      <Bar delay={0.1} x="94" y="38" width="46" height="8" fill="#6d59e8" />
      <Bar delay={0.2} x="146" y="38" width="78" height="8" fill="#6d7597" />
      <Bar delay={0.35} x="94" y="58" width="108" height="8" fill="#2f8f63" />
      <path d="M86 92V174H280" fill="none" stroke="#8b7f6b" strokeWidth="2" strokeLinecap="round" />
      <path
        className="scene-fade"
        d="M90 158L122 140L154 148L186 120L218 126L250 102L274 98V172H90Z"
        fill="#f08a2c"
        opacity="0.25"
      />
      <path
        className="scene-draw"
        style={{ '--delay': '.6s' }}
        pathLength="1"
        d="M90 158L122 140L154 148L186 120L218 126L250 102L274 98"
        fill="none"
        stroke="#f08a2c"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [122, 140],
        [186, 120],
        [250, 102],
      ].map(([x, y], i) => (
        <circle
          key={x}
          className="scene-pop"
          style={{ '--delay': `${0.9 + i * 0.25}s` }}
          cx={x}
          cy={y}
          r="6.5"
          fill="#2443c6"
          stroke="#fff"
          strokeWidth="2.5"
        />
      ))}
    </>
  );
}

function Sheets() {
  return (
    <>
      <rect x="14" y="14" width="292" height="172" rx="10" fill="#f5fbfa" />
      <path d="M14 24a10 10 0 0 1 10-10H296a10 10 0 0 1 10 10V42H14Z" fill="#12857b" />
      <rect x="26" y="23" width="70" height="9" rx="4.5" fill="#fff" />
      <path
        d="M14 70H306M14 98H306M14 126H306M14 154H306M62 42V186M124 42V186M186 42V186M248 42V186"
        stroke="#c0dad7"
      />
      {Array.from({ length: 20 }, (_, i) => (
        <Bar
          key={i}
          delay={0.1 + (i % 4) * 0.08 + Math.floor(i / 4) * 0.08}
          x={70 + (i % 4) * 62}
          y={52 + Math.floor(i / 4) * 28}
          width={24 + ((i * 11) % 22)}
          height="8"
          fill={i < 4 ? '#12857b' : '#8fa9a6'}
        />
      ))}
      {/* Two people editing the same sheet. */}
      {[
        [124, 70, '#e0567f', 0.7],
        [186, 126, '#6d59e8', 1],
      ].map(([x, y, color, delay]) => (
        <g key={x} className="scene-pop" style={{ '--delay': `${delay}s` }}>
          <rect
            x={x}
            y={y}
            width="62"
            height="28"
            fill={color}
            fillOpacity="0.14"
            stroke={color}
            strokeWidth="3"
          />
          <circle cx={x + 62} cy={y} r="9" fill={color} />
          <circle cx={x + 62} cy={y - 2} r="3" fill="#fff" />
          <path d={`M${x + 57} ${y + 5}a5 4 0 0 1 10 0z`} fill="#fff" />
        </g>
      ))}
    </>
  );
}

function PowerBi() {
  return (
    <>
      <rect x="14" y="12" width="292" height="176" rx="12" fill={PANEL} stroke="#f0bd1c" strokeWidth="1.5" />
      {[26, 118, 210].map((x, i) => (
        <g key={x} className="scene-pop" style={{ '--delay': `${0.1 + i * 0.12}s` }}>
          <rect x={x} y="24" width="84" height="40" rx="8" fill="#24327a" />
          <rect x={x + 10} y="33" width="30" height="6" rx="3" fill="#b9c4f5" />
          <rect
            x={x + 10}
            y="46"
            width={42 + i * 9}
            height="9"
            rx="4.5"
            fill={['#f0bd1c', '#5fd8f5', '#ff9fc3'][i]}
          />
        </g>
      ))}
      <rect x="26" y="74" width="158" height="102" rx="8" fill="#24327a" />
      {[38, 56, 46, 70, 62, 82].map((h, i) => (
        <rect
          key={i}
          className="scene-grow-y"
          style={{ '--delay': `${0.4 + i * 0.1}s` }}
          x={38 + i * 23}
          y={168 - h}
          width="15"
          height={h}
          rx="3"
          fill={i === 5 ? '#fff' : '#f0bd1c'}
        />
      ))}
      <rect x="194" y="74" width="100" height="102" rx="8" fill="#24327a" />
      <g fill="none" strokeWidth="16" transform="rotate(-90 244 125)">
        <circle cx="244" cy="125" r="31" stroke="#5fd8f5" />
        <circle cx="244" cy="125" r="31" stroke="#ff9fc3" pathLength="100" strokeDasharray="62 100" />
        <circle cx="244" cy="125" r="31" stroke="#f0bd1c" pathLength="100" strokeDasharray="38 100" />
      </g>
    </>
  );
}

function Tableau() {
  const marks = [
    [70, 92, 20, '#ee7a45'],
    [112, 62, 11, '#5fd8f5'],
    [128, 116, 26, GOLD],
    [178, 80, 16, '#ff9fc3'],
    [90, 142, 10, '#a99bff'],
    [182, 138, 12, '#ee7a45'],
  ];
  return (
    <>
      <rect x="14" y="14" width="292" height="172" rx="12" fill="#fdf8f4" />
      <path d="M44 34V166H214M44 122H214M44 78H214" fill="none" stroke="#d8c9bf" strokeWidth="1.5" />
      {marks.map(([x, y, r, color], i) => (
        <g key={i} className="scene-pop" style={{ '--delay': `${0.15 + i * 0.12}s` }}>
          <circle cx={x} cy={y} r={r} fill={color} stroke="#1b2560" strokeWidth="2" />
        </g>
      ))}
      <rect x="226" y="26" width="68" height="148" rx="8" fill="#1b2560" />
      {[52, 40, 46, 26, 34, 18].map((w, i) => (
        <Bar
          key={i}
          delay={0.5 + i * 0.1}
          x="234"
          y={38 + i * 22}
          width={w}
          height="12"
          fill={['#ee7a45', GOLD, '#5fd8f5', '#ff9fc3', '#a99bff', '#fff'][i]}
        />
      ))}
    </>
  );
}

function Matplotlib() {
  return (
    <>
      <rect x="22" y="12" width="276" height="176" rx="10" fill="#fff" />
      <rect x="112" y="22" width="96" height="8" rx="4" fill="#4a5578" />
      <path
        d="M56 74H284M56 106H284M56 138H284M102 40V166M148 40V166M194 40V166M240 40V166"
        stroke="#dde3f2"
        strokeWidth="1.5"
      />
      <rect x="56" y="40" width="228" height="126" fill="none" stroke="#1b2560" strokeWidth="2" />
      <path
        d="M102 166v6M148 166v6M194 166v6M240 166v6M56 74h-6M56 106h-6M56 138h-6"
        stroke="#1b2560"
        strokeWidth="2"
      />
      <path
        className="scene-draw"
        pathLength="1"
        d="M58 104C78 44 98 44 114 104S150 164 170 104S206 44 226 104S262 164 282 104"
        fill="none"
        stroke="#1c8fc0"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        className="scene-draw"
        style={{ '--delay': '.5s' }}
        pathLength="1"
        d="M58 60C78 60 98 104 114 136S150 150 170 104S206 58 226 72S262 130 282 148"
        fill="none"
        stroke="#ee7a45"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  );
}

function Seaborn() {
  const shades = ['#fde3ea', '#f9b4c9', '#ec6f9c', '#a63a78', '#4e2063'];
  return (
    <>
      <rect x="22" y="10" width="276" height="180" rx="12" fill="#fffafc" />
      {Array.from({ length: 36 }, (_, i) => {
        const [row, column] = [Math.floor(i / 6), i % 6];
        // Symmetric and darkest on the diagonal, like a correlation heatmap.
        const shade = row === column ? 4 : 3 - ((Math.abs(row - column) + ((row * column) % 3)) % 4);
        return (
          <g key={i} className="scene-pop" style={{ '--delay': `${(row + column) * 0.07}s` }}>
            <rect
              x={38 + column * 33}
              y={22 + row * 26.5}
              width="31"
              height="24.5"
              rx="3"
              fill={shades[shade]}
            />
          </g>
        );
      })}
      {shades.map((color, i) => (
        <rect key={color} x="256" y={150.5 - i * 32} width="16" height="32" fill={color} />
      ))}
    </>
  );
}

const pictures = {
  sheets: Sheets,
  powerbi: PowerBi,
  tableau: Tableau,
  matplotlib: Matplotlib,
  seaborn: Seaborn,
  excel: Excel,
  pandas: Pandas,
  numpy: Numpy,
  react: ReactAtom,
  mysql: Mysql,
  git: Git,
  github: Github,
  vscode: Vscode,
  jupyter: Jupyter,
};

/**
 * A little moving picture of one skill, picked by its `icon` in skills.js. The
 * charts and tables are drawings, not real figures. Unknown skills show their icon.
 */
export default function SkillScene({ name }) {
  if (code[name]) return <CodeWindow {...code[name]} />;
  const Picture = pictures[name];
  if (!Picture) return <TechIcon name={name} className="mx-auto size-28 text-white" />;
  return (
    <svg viewBox="0 0 320 200" className="mx-auto h-full max-w-full overflow-visible">
      <Picture />
    </svg>
  );
}
