import StarMark from './StarMark.jsx';

const corners = ['left-0 top-0', 'right-0 top-0', 'bottom-0 left-0', 'bottom-0 right-0'];

/** A carved gold frame under a brass picture lamp. */
export default function Gilded({ children }) {
  return (
    <span className="gilded">
      <svg viewBox="0 0 120 40" aria-hidden="true" className="picture-lamp">
        <path d="M60 40V22" stroke="#8a5a1a" strokeWidth="5" />
        <path d="M60 24Q60 12 60 12" stroke="#e0a43a" strokeWidth="5" />
        <rect x="8" y="6" width="104" height="12" rx="6" fill="#e0a43a" />
        <rect x="8" y="6" width="104" height="5" rx="2.5" fill="#ffe09a" />
        <rect x="16" y="16" width="88" height="4" rx="2" fill="#fff6d8" />
      </svg>
      <span className="gilded-inner">{children}</span>
      {corners.map((corner) => (
        <span key={corner} aria-hidden="true" className={`gilded-corner ${corner}`}>
          <StarMark className="absolute inset-0 size-full text-[#8a4f0c]" />
          <StarMark className="absolute inset-[14%] size-[72%] text-[#ffdf96]" />
        </span>
      ))}
      <span aria-hidden="true" className="lamplight" />
    </span>
  );
}
