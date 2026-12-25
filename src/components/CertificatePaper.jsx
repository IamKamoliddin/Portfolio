import StarMark from './StarMark.jsx';

/** Gold seal with two ribbon tails. Its rays turn slowly. */
function Seal() {
  return (
    <span className="seal">
      <span className="seal-tail" />
      <span className="seal-tail seal-tail-right" />
      <StarMark className="seal-rays text-[#e59a1c]" />
      <StarMark className="seal-rays seal-rays-back text-[#ffce6b]" />
      <StarMark className="relative size-[34%] text-[#8a4f0c]" />
    </span>
  );
}

/**
 * A certificate drawn as paper. `planned` draws only its dashed outline, for a
 * certificate that does not exist yet.
 */
export default function CertificatePaper({ planned = false, children }) {
  if (planned) {
    return (
      <div className="paper paper-planned">
        <StarMark hollow className="size-12 text-gold" />
        {children}
        <span className="paper-line w-3/5" />
        <span className="paper-line w-2/5" />
      </div>
    );
  }
  return (
    <div className="paper tilt-light">
      <span className="paper-frame" />
      {['left-[5%] top-[7%]', 'right-[5%] top-[7%]', 'bottom-[7%] left-[5%]', 'bottom-[7%] right-[5%]'].map(
        (corner) => (
          <StarMark key={corner} className={`absolute size-5 text-[#d8931f] ${corner}`} />
        ),
      )}
      {children}
      <Seal />
      <span className="paper-shine" />
    </div>
  );
}
