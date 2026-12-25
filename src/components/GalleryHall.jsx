import { useRef } from 'react';
import { useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';
import CertificatePaper from './CertificatePaper.jsx';
import Gilded from './Gilded.jsx';
import StarMark from './StarMark.jsx';
import Tilt from './Tilt.jsx';

/** The arched recess a picture hangs in. */
function Niche() {
  return (
    <svg viewBox="0 0 300 330" preserveAspectRatio="none" className="hall-niche">
      <path d="M4 330V120C4 62 86 44 150 4C214 44 296 62 296 120V330Z" fill="var(--hall-recess)" />
      <path
        d="M4 330V120C4 62 86 44 150 4C214 44 296 62 296 120V330"
        fill="none"
        stroke="#ffce6b"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M14 330V124C14 72 92 54 150 18C208 54 286 72 286 124V330"
        fill="none"
        stroke="#ffce6b"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Silk over a picture that is not ready to be shown. Pointing at it lifts it. */
function Cloth({ tone }) {
  return (
    <svg viewBox="0 0 320 260" preserveAspectRatio="none" className={`cloth tone-${tone}`}>
      <path
        d="M10 6Q160-6 310 6L318 232Q300 258 280 236Q258 214 238 240Q216 264 194 238Q172 214 150 240Q128 264 106 238Q84 214 64 240Q42 262 24 236Q10 226 2 234Z"
        fill="var(--tone)"
      />
      <g fill="var(--tone-lit)" opacity="0.55">
        <path d="M46 4Q30 120 22 236Q34 252 48 248Q52 120 66 3Z" />
        <path d="M128 2Q118 120 108 240Q122 256 134 250Q138 120 146 1Z" />
        <path d="M206 1Q212 120 212 250Q226 252 238 240Q230 120 226 2Z" />
        <path d="M276 4Q288 120 296 246Q308 246 316 232Q306 120 292 5Z" />
      </g>
      <g fill="#070c24" opacity="0.2">
        <path d="M88 3Q78 120 76 226Q90 218 104 236Q106 120 108 2Z" />
        <path d="M170 1Q174 120 172 222Q184 226 194 238Q190 120 186 1Z" />
        <path d="M250 3Q258 120 260 224Q270 226 280 236Q272 120 264 3Z" />
      </g>
      <path
        d="M2 234Q10 226 24 236Q42 262 64 240Q84 214 106 238Q128 264 150 240Q172 214 194 238Q216 264 238 240Q258 214 280 236Q300 258 318 232"
        fill="none"
        stroke="#ffce6b"
        strokeWidth="5"
      />
    </svg>
  );
}

function Covered({ tone }) {
  return (
    <div className="hall-bay hall-side">
      <Niche />
      <div className="covered">
        <Gilded>
          <CertificatePaper planned>
            <span className="display text-xl">Soon</span>
          </CertificatePaper>
        </Gilded>
        <Cloth tone={tone} />
      </div>
      <span className="plaque">
        <StarMark className="size-3" />
      </span>
    </div>
  );
}

/** Two velvet curtains that part as the hall scrolls into view. */
function Curtains({ progress }) {
  const scaleX = useTransform(progress, [0, 1], [1, 0.13]);
  return (
    <span className="curtains">
      <m.span className="curtain" style={{ scaleX, originX: 0 }} />
      <m.span className="curtain curtain-right" style={{ scaleX, originX: 1 }} />
      <span className="pelmet" />
    </span>
  );
}

/** Gold posts and velvet rope, as long as the hall is wide. */
function Rope() {
  return (
    <svg className="hall-rope">
      <defs>
        <pattern id="rope" width="260" height="130" patternUnits="userSpaceOnUse">
          <path
            d="M130 36Q260 122 390 36M-130 36Q0 122 130 36"
            fill="none"
            stroke="#7d1f35"
            strokeWidth="13"
          />
          <path
            d="M130 33Q260 117 390 33M-130 33Q0 117 130 33"
            fill="none"
            stroke="#d2506a"
            strokeWidth="6"
          />
          <ellipse cx="130" cy="120" rx="24" ry="7" fill="#7a4a12" />
          <ellipse cx="130" cy="116" rx="24" ry="7" fill="#e0a43a" />
          <rect x="125" y="28" width="10" height="88" fill="#c98a24" />
          <rect x="125" y="28" width="4" height="88" fill="#ffe09a" />
          <rect x="120" y="28" width="20" height="9" rx="3" fill="#ffce6b" />
          <circle cx="130" cy="18" r="10" fill="#e0a43a" />
          <circle cx="127" cy="15" r="4" fill="#fff0c2" />
        </pattern>
      </defs>
      <rect width="100%" height="130" fill="url(#rope)" />
    </svg>
  );
}

/** A museum hall getting ready for its first pictures. Decorative. */
export default function GalleryHall() {
  const hallRef = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hallRef, offset: ['start 85%', 'start 48%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 20 });
  const opened = useTransform(smooth, (value) => (still ? 1 : Math.min(1, Math.max(0, value))));

  return (
    <div ref={hallRef} aria-hidden="true" className="hall">
      <div className="hall-cornice" />
      <div className="hall-floor">
        <span />
      </div>
      <div className="shell hall-row">
        <Covered tone="rose" />
        <div className="hall-bay hall-main">
          <Niche />
          <div className="relative">
            <Tilt max={7}>
              <Gilded>
                <CertificatePaper>
                  <span className="paper-label">Certificate</span>
                  <span className="display paper-soon">Coming soon</span>
                  <span className="paper-line w-1/2" />
                </CertificatePaper>
              </Gilded>
            </Tilt>
            <Curtains progress={opened} />
          </div>
          <span className="plaque">
            <StarMark className="size-3" />
            Reserved
            <StarMark className="size-3" />
          </span>
        </div>
        <Covered tone="plum" />
      </div>
      <Rope />
    </div>
  );
}
