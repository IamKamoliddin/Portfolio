import { Path, Shape } from 'three';

/** Pointed Central Asian arch, centred on x with its foot at y = 0. */
export function traceArch(target, width, height) {
  const w = width / 2;
  const at = (fraction) => height * (1 - fraction);
  target.moveTo(-w, 0);
  target.lineTo(-w, at(0.4));
  target.bezierCurveTo(-w, at(0.2), -w * 0.6, at(0.12), 0, height);
  target.bezierCurveTo(w * 0.6, at(0.12), w, at(0.2), w, at(0.4));
  target.lineTo(w, 0);
  target.closePath();
  return target;
}

export function archShape(width, height) {
  return traceArch(new Shape(), width, height);
}

/** An arch-shaped frame, open at the foot. */
export function archFrameShape(width, height, thickness) {
  const shape = archShape(width, height);
  shape.holes.push(traceArch(new Path(), width - thickness * 2, height - thickness * 1.5));
  return shape;
}

/** Eight-point star: two squares, one turned 45 degrees. */
export function starShape(radius) {
  const inner = radius * 0.765;
  const shape = new Shape();
  for (let i = 0; i < 16; i += 1) {
    const angle = (i * Math.PI) / 8;
    const r = i % 2 ? inner : radius;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i) shape.lineTo(x, y);
    else shape.moveTo(x, y);
  }
  shape.closePath();
  return shape;
}

const polygon = (points) => {
  const shape = new Shape();
  points.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  return shape;
};

/** Outlines for the monogram letters, one unit tall. */
export function letterShapes() {
  const k = polygon([
    [0, 0], [0.26, 0], [0.26, 0.31], [0.37, 0.43], [0.64, 0], [0.96, 0], [0.55, 0.62], [0.92, 1], [0.6, 1], [0.26, 0.63], [0.26, 1], [0, 1],
  ]);

  const r = new Shape();
  r.moveTo(0, 0);
  r.lineTo(0.26, 0);
  r.lineTo(0.26, 0.33);
  r.lineTo(0.42, 0.33);
  r.lineTo(0.62, 0);
  r.lineTo(0.93, 0);
  r.lineTo(0.69, 0.38);
  r.bezierCurveTo(0.82, 0.43, 0.89, 0.53, 0.89, 0.67);
  r.bezierCurveTo(0.89, 0.88, 0.76, 1, 0.54, 1);
  r.lineTo(0, 1);
  r.closePath();
  const bowl = new Path();
  bowl.moveTo(0.26, 0.55);
  bowl.lineTo(0.5, 0.55);
  bowl.bezierCurveTo(0.66, 0.55, 0.66, 0.78, 0.5, 0.78);
  bowl.lineTo(0.26, 0.78);
  bowl.closePath();
  r.holes.push(bowl);

  return [k, r];
}
