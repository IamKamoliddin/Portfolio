import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DoubleSide,
  DynamicDrawUsage,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  RepeatWrapping,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
} from 'three';

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const dummy = new Object3D();

function canvasTexture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'));
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Traces an eight-point star. */
function star(pen, x, y, radius) {
  pen.beginPath();
  for (let k = 0; k < 16; k += 1) {
    const r = radius * (k % 2 ? 0.765 : 1);
    pen.lineTo(x + Math.cos((k * Math.PI) / 8) * r, y + Math.sin((k * Math.PI) / 8) * r);
  }
  pen.closePath();
}

/** Glazed mosaic for the inside of the arch: turquoise and gold stars on lapis. */
export function mosaicTexture() {
  const texture = canvasTexture(256, 256, (pen) => {
    pen.fillStyle = '#2340b8';
    pen.fillRect(0, 0, 256, 256);
    const spots = [
      [128, 128, '#ffce6b', '#1b2f92'],
      [0, 0, '#3fb4cf', '#1b2f92'],
      [256, 0, '#3fb4cf', '#1b2f92'],
      [0, 256, '#3fb4cf', '#1b2f92'],
      [256, 256, '#3fb4cf', '#1b2f92'],
    ];
    spots.forEach(([x, y, outer, inner]) => {
      star(pen, x, y, 84);
      pen.fillStyle = outer;
      pen.fill();
      star(pen, x, y, 44);
      pen.fillStyle = inner;
      pen.fill();
    });
  });
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  // The arch's texture coordinates are its own measurements.
  texture.repeat.set(1 / 0.27, 1 / 0.27);
  return texture;
}

/** A Samarkand carpet that flies round the portal, carrying a live bar chart. */
export function createCarpet() {
  const [length, width] = [1.75, 1.05];
  const map = canvasTexture(512, 308, (pen) => {
    pen.strokeStyle = '#f6e3b0';
    pen.lineWidth = 5;
    for (let y = 8; y < 306; y += 12) {
      pen.beginPath();
      pen.moveTo(0, y);
      pen.lineTo(512, y);
      pen.stroke();
    }
    const panel = (inset, color) => {
      pen.fillStyle = color;
      pen.fillRect(26 + inset, inset, 460 - inset * 2, 308 - inset * 2);
    };
    panel(0, '#ffce6b');
    panel(9, '#a51f3b');
    for (let x = 52; x < 480; x += 34) {
      [27, 281].forEach((y) => {
        star(pen, x, y, 11);
        pen.fillStyle = '#ffce6b';
        pen.fill();
      });
    }
    for (let y = 60; y < 270; y += 32) {
      [52, 460].forEach((x) => {
        star(pen, x, y, 11);
        pen.fillStyle = '#ffce6b';
        pen.fill();
      });
    }
    panel(46, '#ffce6b');
    panel(52, '#2443c6');
    [
      [105, '#ffce6b'],
      [92, '#a51f3b'],
      [62, '#f6e3b0'],
      [46, '#2443c6'],
    ].forEach(([radius, color]) => {
      star(pen, 256, 154, radius * 0.92);
      pen.fillStyle = color;
      pen.fill();
    });
  });
  const cloth = new MeshStandardMaterial({
    map,
    emissive: 0xffffff,
    emissiveMap: map,
    emissiveIntensity: 0.28,
    roughness: 0.85,
    side: DoubleSide,
    alphaTest: 0.5,
    fog: false,
  });
  const geometry = new PlaneGeometry(length, width, 22, 6);
  geometry.rotateX(-Math.PI / 2);
  const points = geometry.attributes.position;
  points.setUsage(DynamicDrawUsage);
  const mesh = new Mesh(geometry, cloth);
  mesh.frustumCulled = false;

  const colors = ['#5fd0dc', '#ffce6b', '#ff8f7a', '#a583ea', '#ffffff'];
  const barMaterial = new MeshStandardMaterial({ roughness: 0.35, fog: false });
  const bars = new InstancedMesh(new BoxGeometry(0.13, 1, 0.13), barMaterial, colors.length);
  bars.frustumCulled = false;
  colors.forEach((color, i) => bars.setColorAt(i, new Color(color)));

  const rider = new Group();
  rider.add(mesh, bars);
  const root = new Group();
  root.add(rider);
  const ripple = (x, z, t) => Math.sin(x * 4.2 - t * 5) * 0.055 + Math.sin(z * 3 + t * 2.4) * 0.025;
  let roll = 0;

  return {
    root,
    mesh,
    materials: [cloth, barMaterial],
    spin: () => {
      if (!roll) roll = 1;
    },
    update(t, dt, arrive, stacked) {
      // Beside the text it stays on the right, so it never flies behind the name.
      const [middle, reach] = stacked ? [0.1, 2.9] : [2.75, 2.55];
      roll = Math.max(0, roll - dt * 0.8);
      const turn = t * 0.3 - 0.9;
      root.position.set(
        middle + Math.cos(turn) * reach,
        4.15 + Math.sin(turn * 2) * 0.28 + Math.sin(t * 1.4) * 0.05 + (1 - arrive) * 3,
        -2.5 + Math.sin(turn) * 0.9,
      );
      // Leaning toward the visitor shows the pattern from below.
      root.rotation.x = 0.62;
      rider.rotation.set(
        (1 - (1 - roll) ** 2) * Math.PI * 2,
        Math.atan2(-Math.cos(turn) * 0.9, -Math.sin(turn) * reach),
        Math.sin(t * 0.9) * 0.07,
        'YXZ',
      );
      for (let i = 0; i < points.count; i += 1) {
        points.setY(i, ripple(points.getX(i), points.getZ(i), t));
      }
      points.needsUpdate = true;
      geometry.computeVertexNormals();
      for (let i = 0; i < colors.length; i += 1) {
        const x = (i - 2) * 0.19;
        const height = 0.2 + (0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.9)) * 0.42;
        dummy.position.set(x, ripple(x, 0, t) + height / 2, 0);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, height, 1);
        dummy.updateMatrix();
        bars.setMatrixAt(i, dummy.matrix);
      }
      bars.instanceMatrix.needsUpdate = true;
    },
    dispose: () => bars.dispose(),
  };
}

/** Two slim towers beside the portal, each with a lit lantern under its dome. */
export function createLampTowers({ stone, glaze, trim, glow }) {
  const root = new Group();
  const pieces = [
    [new CylinderGeometry(0.2, 0.24, 0.3, 8), trim, 0.35],
    [new CylinderGeometry(0.115, 0.15, 1.9, 20), stone, 1.4],
    [new CylinderGeometry(0.21, 0.12, 0.16, 8), trim, 2.4],
    [new CylinderGeometry(0.13, 0.13, 0.36, 8), glow, 2.66],
    [new CylinderGeometry(0.17, 0.2, 0.06, 8), trim, 2.86],
    [new SphereGeometry(0.16, 20, 14), glaze, 2.98, 1.25],
    [new CylinderGeometry(0.008, 0.02, 0.24, 8), trim, 3.28],
  ];
  const ring = new TorusGeometry(0.14, 0.02, 8, 24);
  ring.rotateX(Math.PI / 2 - 0.35);
  const post = new BoxGeometry(0.025, 0.36, 0.025);
  const towers = [-2.16, 2.2].map((x) => {
    const tower = new Group();
    const add = (geometry, material, px, y, pz) => {
      const mesh = new Mesh(geometry, material);
      mesh.position.set(px, y, pz);
      mesh.castShadow = material !== glow;
      tower.add(mesh);
      return mesh;
    };
    pieces.forEach(([geometry, material, y, stretch]) => {
      add(geometry, material, 0, y, 0).scale.y = stretch ?? 1;
    });
    for (let y = 0.7; y < 2.3; y += 0.3) add(ring, trim, 0, y, 0);
    for (let k = 0; k < 4; k += 1) {
      const angle = (k * Math.PI) / 2 + Math.PI / 4;
      add(post, trim, Math.cos(angle) * 0.14, 2.66, Math.sin(angle) * 0.14);
    }
    tower.position.set(x, 0, 0.1);
    root.add(tower);
    return tower;
  });
  return {
    root,
    update: (grow) => towers.forEach((tower) => tower.scale.set(1, Math.max(0.001, grow), 1)),
  };
}

const LANTERNS = 14;
const BIRDS = 7;

/** Paper lanterns rise once the stars are out; birds cross the sky until then. */
export function createSkyLife() {
  const root = new Group();
  // Brightest at the open bottom, where the flame is.
  const flame = canvasTexture(4, 64, (pen) => {
    const glow = pen.createLinearGradient(0, 0, 0, 64);
    glow.addColorStop(0, '#f07a2c');
    glow.addColorStop(0.55, '#ffb347');
    glow.addColorStop(1, '#fff3c4');
    pen.fillStyle = glow;
    pen.fillRect(0, 0, 4, 64);
  });
  const paper = new MeshBasicMaterial({ map: flame, transparent: true, fog: false, toneMapped: false });
  const shade = new LatheGeometry(
    [
      [0.1, -0.17],
      [0.15, 0.02],
      [0.14, 0.12],
      [0.08, 0.19],
      [0, 0.2],
    ].map(([x, y]) => new Vector2(x, y)),
    12,
  );
  const lanterns = new InstancedMesh(shade, paper, LANTERNS);
  lanterns.frustumCulled = false;
  for (let i = 0; i < LANTERNS; i += 1) {
    lanterns.setColorAt(i, new Color(['#ffffff', '#ffd9a0', '#ffc0a0'][i % 3]));
  }

  const wing = new BufferGeometry();
  wing.setAttribute(
    'position',
    new Float32BufferAttribute(
      [0, 0, 0.09, 0, 0, -0.07, 0.24, 0.02, 0.03, 0.24, 0.02, 0.03, 0, 0, -0.07, 0.5, 0, -0.1],
      3,
    ),
  );
  const feather = new MeshBasicMaterial({
    transparent: true,
    fog: false,
    toneMapped: false,
    side: DoubleSide,
  });
  const birds = new InstancedMesh(wing, feather, BIRDS * 2);
  birds.frustumCulled = false;
  root.add(lanterns, birds);

  return {
    root,
    materials: [paper, feather],
    setTheme: (dark) => feather.color.set(dark ? '#f6e3b0' : '#2443c6'),
    update(t, { stars, dark }) {
      paper.opacity = dark ? clamp01(stars * 2.4) : 0;
      lanterns.visible = paper.opacity > 0.02;
      for (let i = 0; lanterns.visible && i < LANTERNS; i += 1) {
        const life = (t * (0.012 + (i % 4) * 0.003) + i * 0.618) % 1;
        dummy.position.set(
          -2.2 + ((i * 3.7) % 10.5) + Math.sin(t * 0.35 + i * 2) * 0.3,
          0.8 + life * 8,
          -5.5 - ((i * 1.7) % 3),
        );
        dummy.rotation.set(0, t * 0.2 + i, Math.sin(t * 0.7 + i) * 0.1);
        // They grow in low down and shrink away at the top.
        dummy.scale.setScalar(
          Math.max(0.001, Math.min(1, life * 8, (1 - life) * 6) * (0.8 + (i % 3) * 0.25)),
        );
        dummy.updateMatrix();
        lanterns.setMatrixAt(i, dummy.matrix);
      }
      lanterns.instanceMatrix.needsUpdate = true;

      feather.opacity = clamp01(1 - (stars - 0.35) * 5);
      birds.visible = feather.opacity > 0.02;
      const lead = ((t * 0.45 + 9) % 18) - 7;
      for (let i = 0; birds.visible && i < BIRDS; i += 1) {
        // They fly in a V behind the first one.
        const rank = Math.ceil(i / 2);
        const side = i % 2 ? 1 : -1;
        const flap = Math.sin(t * 6 - rank * 0.7) * 0.5 + 0.12;
        for (let k = 0; k < 2; k += 1) {
          dummy.position.set(
            lead - rank * 0.42,
            5.35 + Math.sin(t * 0.5) * 0.15 + side * rank * 0.17,
            -5 + side * rank * 0.2,
          );
          dummy.rotation.set(0.5, k ? Math.PI : 0, flap, 'XYZ');
          dummy.scale.set(0.62, 0.62, k ? -0.62 : 0.62);
          dummy.updateMatrix();
          birds.setMatrixAt(i * 2 + k, dummy.matrix);
        }
      }
      birds.instanceMatrix.needsUpdate = true;
    },
    dispose: () => {
      lanterns.dispose();
      birds.dispose();
    },
  };
}
