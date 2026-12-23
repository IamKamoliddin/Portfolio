import { useRef } from 'react';

/**
 * Leans its child toward the pointer and moves a soft light across it.
 * Works through CSS variables, so moving the mouse never re-renders React.
 * Styles are in index.css (.tilt); touch and reduced motion stay flat.
 */
export default function Tilt({ max = 5, className = '', children }) {
  const ref = useRef(null);

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    const { style } = ref.current;
    style.setProperty('--tilt-x', `${(0.5 - y) * max * 2}deg`);
    style.setProperty('--tilt-y', `${(x - 0.5) * max * 2}deg`);
    style.setProperty('--light-x', `${x * 100}%`);
    style.setProperty('--light-y', `${y * 100}%`);
  };

  const onPointerLeave = () => {
    ref.current.style.setProperty('--tilt-x', '0deg');
    ref.current.style.setProperty('--tilt-y', '0deg');
  };

  // The outer box stays still, so the hover area never moves under the pointer.
  return (
    <div className={`tilt-area ${className}`} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div ref={ref} className="tilt h-full">
        {children}
      </div>
    </div>
  );
}
