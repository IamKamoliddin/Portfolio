import {
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  CircleGeometry,
  CylinderGeometry,
  Float32BufferAttribute,
  LatheGeometry,
  Points,
  PointLight,
  PointsMaterial,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  ACESFilmicToneMapping,
  Color,
  DoubleSide,
  DirectionalLight,
  DynamicDrawUsage,
  ExtrudeGeometry,
  Fog,
  Group,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NormalBlending,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  PMREMGenerator,
  Raycaster,
  SRGBColorSpace,
  Scene,
  Shape,
  ShapeGeometry,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createCarpet, createLampTowers, createSkyLife, mosaicTexture } from './heroExtras.js';
import { archFrameShape, archShape, letterShapes, starShape } from './shapes.js';

const SPACING = 0.62;
const COLUMNS = 27;
const ROWS = 19;
const SPARKS = 70;
const STUDS = 27;
const RIPPLES = 4;
const FIGURE_WIDTH = 2.42;
const INTRO_SECONDS = 2.4;

/**
 * The four skies. `at` is where the sun or moon stands, `light` its color and
 * strength, `room` the ambient light, `lamps` how far the gold trim glows.
 */
const SKIES = {
  dawn: {
    at: [6.9, 3.5],
    size: 0.95,
    disc: ['#ff9a80', '#ffb09a'],
    light: '#ffd9cc',
    power: 0.95,
    room: 0.95,
    from: [6, 6, 7],
    stars: 0.35,
    lamps: 0.12,
  },
  day: {
    at: [5.9, 5.7],
    size: 0.62,
    disc: ['#ffe48f', '#ffd257'],
    light: '#ffffff',
    power: 1.2,
    room: 1.3,
    from: [-2, 11, 6],
    stars: 0,
    lamps: 0,
  },
  dusk: {
    at: [6.3, 4.5],
    size: 1,
    disc: ['#ffb44d', '#ffc062'],
    light: '#ffe9d0',
    power: 1,
    room: 1,
    from: [-5, 9, 7],
    stars: 0.6,
    lamps: 0.08,
  },
  night: {
    at: [6.1, 5.2],
    size: 0.72,
    disc: ['#f6edcf', '#8c9ce6'],
    light: '#b4c4ff',
    power: 0.7,
    room: 0.72,
    from: [5, 9, 6],
    stars: 1,
    lamps: 0.5,
  },
};

// Where each tool floats: x, y, z and size. Clear of the face and the headline.
const TOKEN_SPOTS = [
  [-1.72, 4.72, 0.35, 0.95],
  [1.78, 4.62, 0.4, 1.05],
  [2.5, 3.72, 0.7, 0.9],
  [2.42, 2.5, 1.0, 1.05],
  [2.75, 1.3, 1.5, 0.85],
];

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const easeOut = (n) => 1 - (1 - clamp01(n)) ** 4;
const damp = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt));

/**
 * The hero: a lapis portal with gold trim under the sky of the moment (see
 * SKIES), on a landscape of eight-point stars whose heights move like a live
 * chart. Clicking the ground sends a wave through it. Returns a dispose
 * function
 * and `setPhase` to change the time of day.
 * Throws if WebGL is unavailable, so the caller can show the flat portrait.
 */
export function createHeroScene(host, { portraitSrc, tokens = [], phase = 'dusk', onReady }) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 63.99rem)').matches;

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = !small;
  renderer.shadowMap.type = PCFShadowMap;
  host.append(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 60);
  const environment = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = environment.fromScene(room, 0.04).texture;
  scene.fog = new Fog(0x000000, 13, 23);

  const fill = new HemisphereLight(0xffffff, 0x223033, 0.6);
  const sun = new DirectionalLight(0xffffff, 2.6);
  sun.position.set(-5, 9, 7);
  sun.castShadow = !small;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -6, near: 1, far: 26 });
  sun.shadow.normalBias = 0.03;
  scene.add(fill, sun);

  // ---------- Portal ----------
  const glaze = new MeshStandardMaterial({ roughness: 0.24, metalness: 0.1 });
  const stone = new MeshStandardMaterial({ roughness: 0.62 });
  const ink = new MeshStandardMaterial({ roughness: 0.3, metalness: 0.05 });
  const trim = new MeshStandardMaterial({ roughness: 0.28, metalness: 0.85 });

  const mosaic = new MeshStandardMaterial({ map: mosaicTexture(), roughness: 0.3, metalness: 0.1 });

  const portal = new Group();
  scene.add(portal);
  const frames = [
    { width: 3.7, height: 5.1, thickness: 0.3, depth: 0.55, z: 0, material: glaze },
    { width: 3.06, height: 4.6, thickness: 0.27, depth: 0.5, z: -0.42, material: mosaic },
    { width: 2.48, height: 4.14, thickness: 0.17, depth: 0.45, z: -0.8, material: glaze },
  ].map(({ width, height, thickness, depth, z, material }) => {
    const geometry = new ExtrudeGeometry(archFrameShape(width, height, thickness), {
      depth,
      bevelEnabled: true,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      bevelSegments: 3,
      curveSegments: 32,
    });
    const mesh = new Mesh(geometry, material);
    mesh.position.z = z;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    portal.add(mesh);
    return mesh;
  });

  // Thin gold edges between the glazed frames.
  [
    { width: 3.78, height: 5.17, thickness: 0.06, depth: 0.12, z: 0.5 },
    { width: 3.14, height: 4.67, thickness: 0.05, depth: 0.1, z: 0.08 },
    { width: 2.54, height: 4.2, thickness: 0.05, depth: 0.1, z: -0.36 },
  ].forEach(({ width, height, thickness, depth, z }) => {
    const mesh = new Mesh(
      new ExtrudeGeometry(archFrameShape(width, height, thickness), {
        depth,
        bevelEnabled: false,
        curveSegments: 40,
      }),
      trim,
    );
    mesh.position.z = z;
    portal.add(mesh);
    frames.push(mesh);
  });

  // Gold stars inlaid along the outer frame.
  const studGeometry = new ExtrudeGeometry(starShape(0.085), {
    depth: 0.05,
    bevelEnabled: true,
    bevelSize: 0.01,
    bevelThickness: 0.015,
    bevelSegments: 2,
  });
  const studs = new InstancedMesh(studGeometry, trim, STUDS);
  const studPoints = archShape(3.4, 4.88)
    .getSpacedPoints(400)
    .filter(({ y }) => y > 0.45);
  portal.add(studs);

  const backGeometry = new ShapeGeometry(archShape(2.4, 4.08), 32);
  // The wall behind the portrait: tiled, and lit from behind the head.
  const wallCanvas = document.createElement('canvas');
  wallCanvas.width = 512;
  wallCanvas.height = 870;
  const wallTexture = new CanvasTexture(wallCanvas);
  wallTexture.colorSpace = SRGBColorSpace;
  const wall = new MeshBasicMaterial({ map: wallTexture, toneMapped: false, fog: false });
  {
    const { position, uv } = backGeometry.attributes;
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, position.getX(i) / 2.4 + 0.5, position.getY(i) / 4.08);
  }
  const paintWall = ([centre, middle, edge, line]) => {
    const { width, height } = wallCanvas;
    const brush = wallCanvas.getContext('2d');
    const glow = brush.createRadialGradient(
      width / 2,
      height * 0.36,
      0,
      width / 2,
      height * 0.36,
      height * 0.6,
    );
    glow.addColorStop(0, centre);
    glow.addColorStop(0.42, middle);
    glow.addColorStop(1, edge);
    brush.fillStyle = glow;
    brush.fillRect(0, 0, width, height);
    brush.strokeStyle = line;
    brush.lineWidth = 2;
    const step = width / 6;
    for (let y = step / 2; y < height + step; y += step) {
      for (let x = step / 2; x < width; x += step) {
        brush.beginPath();
        for (let k = 0; k < 16; k += 1) {
          const angle = (k * Math.PI) / 8;
          const r = (k % 2 ? 0.383 : 0.5) * step;
          brush.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
        }
        brush.closePath();
        brush.stroke();
      }
    }
    wallTexture.needsUpdate = true;
  };
  const back = new Mesh(backGeometry, wall);
  back.position.z = -0.78;
  portal.add(back);

  // Two gold star rings turn slowly behind the head, like a dome's rosette.
  const rosette = new Group();
  rosette.position.set(0, 2.78, -0.7);
  portal.add(rosette);
  const rings = [0.98, 0.76].map((radius) => {
    const outline = starShape(radius);
    outline.holes.push(starShape(radius - 0.035));
    const ring = new Mesh(new ExtrudeGeometry(outline, { depth: 0.02, bevelEnabled: false }), trim);
    rosette.add(ring);
    return ring;
  });

  // Lamplight that spills from the doorway onto the path.
  const lamp = new PointLight(0xffb650, 0, 7, 1.6);
  lamp.position.set(0, 1.1, 1.5);
  scene.add(lamp);

  // ---------- Portrait or monogram ----------
  const centre = new Group();
  centre.position.set(0, 1.85, -0.1);
  portal.add(centre);
  let photo = null;
  let figure = null;
  if (portraitSrc) {
    // Unlit, so the scene's lighting never changes the photo's colors.
    photo = new MeshBasicMaterial({ toneMapped: false, fog: false, transparent: true, visible: false });
    figure = new Mesh(new PlaneGeometry(1, 1), photo);
    figure.position.z = -0.25; // in the gap between two rows of tiles
    figure.renderOrder = 2;
    portal.add(figure);
    new TextureLoader().load(portraitSrc, (texture) => {
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      figure.scale.set(FIGURE_WIDTH, (FIGURE_WIDTH * texture.image.height) / texture.image.width, 1);
      photo.map = texture;
      photo.visible = true;
      photo.needsUpdate = true;
      renderStill();
    });
  } else {
    letterShapes().forEach((shape, i) => {
      const geometry = new ExtrudeGeometry(shape, {
        depth: 0.3,
        bevelEnabled: true,
        bevelSize: 0.018,
        bevelThickness: 0.025,
        bevelSegments: 3,
        curveSegments: 20,
      });
      geometry.translate(i ? 0.05 : -1.0, -0.5, -0.15);
      const mesh = new Mesh(geometry, ink);
      mesh.scale.setScalar(0.88);
      mesh.castShadow = true;
      centre.add(mesh);
    });
  }

  // ---------- Skyline: a ribbed dome and two minarets ----------
  const skyline = new Group();
  scene.add(skyline);
  const add = (geometry, material, x, y, z) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = !small;
    mesh.receiveShadow = true;
    skyline.add(mesh);
    return mesh;
  };
  const profile = [
    [0.98, 0],
    [1.1, 0.2],
    [1.16, 0.5],
    [1.1, 0.86],
    [0.9, 1.22],
    [0.6, 1.55],
    [0.28, 1.8],
    [0, 1.98],
  ];
  const domeGeometry = new LatheGeometry(
    profile.map(([x, y]) => new Vector2(x, y)),
    96,
  );
  // Push alternate slices out to form the melon ribs.
  const ribs = domeGeometry.attributes.position;
  for (let i = 0; i < ribs.count; i += 1) {
    const x = ribs.getX(i);
    const z = ribs.getZ(i);
    const swell = 1 + Math.abs(Math.sin(Math.atan2(z, x) * 12)) * 0.07;
    ribs.setXYZ(i, x * swell, ribs.getY(i), z * swell);
  }
  domeGeometry.computeVertexNormals();
  const domeX = 4.35;
  const domeZ = -4.2;
  add(new CylinderGeometry(1.25, 1.35, 1.7, 8), stone, domeX, 0.85, domeZ);
  add(new CylinderGeometry(1.0, 1.0, 0.7, 48), glaze, domeX, 2.05, domeZ);
  add(new CylinderGeometry(1.05, 1.05, 0.08, 48), trim, domeX, 2.4, domeZ);
  add(domeGeometry, glaze, domeX, 2.44, domeZ);
  add(new CylinderGeometry(0.02, 0.035, 0.5, 8), trim, domeX, 4.62, domeZ);
  add(new SphereGeometry(0.08, 16, 12), trim, domeX, 4.62, domeZ);
  [
    [2.75, -3.5, 4.3],
    [6.0, -3.4, 3.7],
  ].forEach(([x, z, height]) => {
    add(new CylinderGeometry(0.16, 0.25, height, 20), stone, x, height / 2, z);
    [0.35, 0.6, 0.85].forEach((at) =>
      add(new CylinderGeometry(0.235 - at * 0.07, 0.245 - at * 0.07, 0.1, 20), trim, x, height * at, z),
    );
    add(new CylinderGeometry(0.27, 0.17, 0.2, 20), glaze, x, height + 0.08, z);
    add(new CylinderGeometry(0.12, 0.12, 0.34, 12), stone, x, height + 0.33, z);
    add(new SphereGeometry(0.17, 20, 14), glaze, x, height + 0.56, z).scale.y = 1.35;
  });

  // Windows that light up as it gets dark.
  const windowGlow = new MeshBasicMaterial({ color: 0xffc659, toneMapped: false, transparent: true });
  const windowGeometry = new ShapeGeometry(archShape(0.2, 0.4), 12);
  const doorGeometry = new ShapeGeometry(archShape(0.42, 0.95), 12);
  const windows = [-1.2, -0.72, -0.24, 0.24, 0.72, 1.2].map((angle) => [windowGeometry, angle, 1.015, 1.84]);
  // The base has eight flat sides; these sit in the middle of the front ones.
  [-Math.PI / 8, Math.PI / 8].forEach((angle) => windows.push([doorGeometry, angle, 1.235, 0.45]));
  windows.forEach(([geometry, angle, radius, y]) => {
    const pane = new Mesh(geometry, windowGlow);
    pane.position.set(domeX + Math.sin(angle) * radius, y, domeZ + Math.cos(angle) * radius);
    pane.rotation.y = angle;
    skyline.add(pane);
  });

  const towers = createLampTowers({ stone, glaze, trim, glow: windowGlow });
  const carpet = createCarpet();
  const skyLife = createSkyLife();
  scene.add(towers.root, carpet.root, skyLife.root);

  // ---------- Sun and stars ----------
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 256;
  glowCanvas.height = 256;
  const paint = glowCanvas.getContext('2d');
  const gradient = paint.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, 'rgba(255,255,255,0.85)');
  gradient.addColorStop(0.35, 'rgba(255,255,255,0.32)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  paint.fillStyle = gradient;
  paint.fillRect(0, 0, 256, 256);
  const halo = new Sprite(
    new SpriteMaterial({ map: new CanvasTexture(glowCanvas), depthWrite: false, fog: false }),
  );
  halo.scale.setScalar(11);
  const disc = new Mesh(
    new CircleGeometry(2.35, 72),
    new MeshBasicMaterial({ fog: false, toneMapped: false }),
  );
  // A crescent takes the sun's place at night.
  const crescent = new Shape();
  const [outer, inner, shift] = [2.35, 2.0, 0.95];
  const reach = Math.acos((outer ** 2 + shift ** 2 - inner ** 2) / (2 * outer * shift));
  const edge = Math.atan2(outer * Math.sin(reach), outer * Math.cos(reach) - shift);
  crescent.absarc(0, 0, outer, reach, 2 * Math.PI - reach, false);
  crescent.absarc(shift, 0, inner, 2 * Math.PI - edge, edge, true);
  const moon = new Mesh(new ShapeGeometry(crescent, 48), disc.material);
  moon.rotation.z = -0.5;
  const sunset = new Group();
  sunset.add(halo, disc, moon);
  // Well behind the disc, so the two never cut through each other.
  halo.position.z = -2.5;
  scene.add(sunset);

  const starPositions = Array.from({ length: 340 }, (_, i) => [
    ((i * 7.31) % 26) - 10,
    3.2 + ((i * 3.77) % 8),
    -11 - ((i * 2.13) % 3),
  ]).flat();
  const starGeometry = new BufferGeometry();
  starGeometry.setAttribute('position', new Float32BufferAttribute(starPositions, 3));
  const night = new Points(
    starGeometry,
    new PointsMaterial({
      color: 0xffffff,
      size: 0.05,
      transparent: true,
      opacity: 0.8,
      fog: false,
      depthWrite: false,
    }),
  );
  scene.add(night);

  // A shooting star crosses now and then.
  const streakGeometry = new BufferGeometry();
  streakGeometry.setAttribute(
    'position',
    new Float32BufferAttribute([0, 0, 0, -1.9, 0.62, 0, -1.87, 0.66, 0], 3),
  );
  const streak = new Mesh(
    streakGeometry,
    new MeshBasicMaterial({ color: 0xfff1cf, transparent: true, opacity: 0, fog: false, side: DoubleSide }),
  );
  scene.add(streak);

  // Gold dust rising from the doorway.
  const sparkGeometry = new BufferGeometry();
  const sparkPositions = new Float32BufferAttribute(new Float32Array(SPARKS * 3), 3);
  sparkPositions.setUsage(DynamicDrawUsage);
  sparkGeometry.setAttribute('position', sparkPositions);
  const sparkMap = new CanvasTexture(glowCanvas);
  const sparks = new Points(
    sparkGeometry,
    new PointsMaterial({ map: sparkMap, size: 0.13, transparent: true, depthWrite: false, fog: false }),
  );
  sparks.frustumCulled = false;
  sparks.renderOrder = 3;
  scene.add(sparks);

  // ---------- Star landscape ----------
  const tileGeometry = new ExtrudeGeometry(starShape(0.29), {
    depth: 1,
    bevelEnabled: true,
    bevelSize: 0.018,
    bevelThickness: 0.012,
    bevelSegments: 1,
  });
  tileGeometry.rotateX(-Math.PI / 2);
  const tileMaterial = new MeshStandardMaterial({ roughness: 0.34, metalness: 0.06 });
  const tiles = new InstancedMesh(tileGeometry, tileMaterial, COLUMNS * ROWS);
  tiles.instanceMatrix.setUsage(DynamicDrawUsage);
  tiles.castShadow = !small;
  tiles.receiveShadow = true;
  tiles.frustumCulled = false;
  scene.add(tiles);
  const lift = new Float32Array(COLUMNS * ROWS);

  // ---------- Tools, floating over the portal's shoulders ----------
  const tokenShape = new Shape();
  const [half, corner] = [0.25, 0.13];
  tokenShape.moveTo(-half + corner, -half);
  tokenShape.absarc(half - corner, -half + corner, corner, -Math.PI / 2, 0, false);
  tokenShape.absarc(half - corner, half - corner, corner, 0, Math.PI / 2, false);
  tokenShape.absarc(-half + corner, half - corner, corner, Math.PI / 2, Math.PI, false);
  tokenShape.absarc(-half + corner, -half + corner, corner, Math.PI, Math.PI * 1.5, false);
  const tokenGeometry = new ExtrudeGeometry(tokenShape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    bevelSegments: 4,
    curveSegments: 10,
  });
  tokenGeometry.translate(0, 0, -0.05);
  const glyphGeometry = new PlaneGeometry(0.34, 0.34);
  const tokenFace = new MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 0.4,
    roughness: 0.3,
  });
  const tokenMaterials = [];
  const floaters = tokens.slice(0, TOKEN_SPOTS.length).map(({ path, color }, i) => {
    const side = new MeshStandardMaterial({ color, roughness: 0.35 });
    const mesh = new Mesh(tokenGeometry, [tokenFace, side]);
    mesh.castShadow = !small;
    const glyphCanvas = document.createElement('canvas');
    glyphCanvas.width = 192;
    glyphCanvas.height = 192;
    const pen = glyphCanvas.getContext('2d');
    pen.scale(8, 8);
    pen.fillStyle = color;
    pen.fill(new Path2D(path));
    const map = new CanvasTexture(glyphCanvas);
    map.colorSpace = SRGBColorSpace;
    const glyph = new MeshBasicMaterial({ map, transparent: true, toneMapped: false, fog: false });
    tokenMaterials.push(side, glyph);
    // On both faces, so a turning token never looks blank.
    [0, Math.PI].forEach((turn) => {
      const plane = new Mesh(glyphGeometry, glyph);
      plane.position.z = turn ? -0.08 : 0.08;
      plane.rotation.y = turn;
      mesh.add(plane);
    });
    mesh.userData = { spot: TOKEN_SPOTS[i], hop: 0 };
    scene.add(mesh);
    return mesh;
  });

  // ---------- Theme ----------
  const low = new Color();
  const high = new Color();
  const peak = new Color();
  // What is on screen glides toward the chosen sky.
  let sky = SKIES[phase];
  const shownSky = {
    x: sky.at[0],
    y: sky.at[1],
    size: sky.size,
    power: sky.power,
    room: sky.room,
    stars: sky.stars,
    lamps: sky.lamps,
    moon: phase === 'night' ? 1 : 0,
    disc: new Color(),
    light: new Color(sky.light),
    from: new Vector3(...sky.from),
  };
  const discColor = new Color();
  const lightColor = new Color();
  const lightFrom = new Vector3();
  let dark = true;
  let base = {};
  const applySky = (dt, jump) => {
    const rate = jump ? 1 : 1 - Math.exp(-2.6 * dt);
    const glide = (key, to) => (shownSky[key] += (to - shownSky[key]) * rate);
    glide('x', sky.at[0]);
    glide('y', sky.at[1]);
    glide('size', sky.size);
    glide('power', sky.power);
    glide('room', sky.room);
    glide('stars', sky.stars);
    glide('lamps', sky.lamps);
    glide('moon', sky === SKIES.night ? 1 : 0);
    shownSky.disc.lerp(discColor.set(sky.disc[dark ? 0 : 1]), rate);
    shownSky.light.lerp(lightColor.set(sky.light), rate);
    shownSky.from.lerp(lightFrom.set(...sky.from), rate);
    disc.material.color.copy(shownSky.disc);
    halo.material.color.copy(shownSky.disc);
    disc.scale.setScalar(Math.max(0.001, 1 - shownSky.moon * 1.6));
    disc.visible = shownSky.moon < 0.6;
    moon.scale.setScalar(Math.max(0.001, shownSky.moon * 1.6 - 0.6));
    moon.visible = shownSky.moon > 0.4;
    sun.color.copy(shownSky.light);
    sun.position.copy(shownSky.from);
    sun.intensity = base.sun * shownSky.power;
    fill.intensity = base.fill * shownSky.room;
    scene.environmentIntensity = base.room * shownSky.room;
    trim.emissive.copy(trim.color);
    trim.emissiveIntensity = dark ? shownSky.lamps : shownSky.lamps * 0.3;
  };
  const readTheme = () => {
    const css = getComputedStyle(document.documentElement);
    const value = (name) => css.getPropertyValue(name).trim();
    dark = document.documentElement.dataset.theme === 'dark';
    glaze.color.set(value('--glaze'));
    stone.color.set(value('--stone'));
    paintWall(
      dark
        ? ['#ffd277', '#e08a2b', '#1c2f9f', 'rgba(255,222,150,0.42)']
        : ['#fffaf0', '#ffdc93', '#8fb0ff', 'rgba(255,255,255,0.75)'],
    );
    skyLife.setTheme(dark);
    sparks.material.color.set(dark ? '#ffcf6e' : '#ffb52e');
    sparks.material.blending = dark ? AdditiveBlending : NormalBlending;
    sparks.material.needsUpdate = true;
    ink.color.set(value('--ink'));
    trim.color.set(value('--trim'));
    low.set(value('--tile-low'));
    high.set(value('--tile-high'));
    peak.set(value('--trim'));
    halo.material.opacity = dark ? 0.6 : 0.9;
    night.visible = dark;
    scene.fog.color.set(value('--bg'));
    base = dark ? { room: 0.5, fill: 0.6, sun: 2.6, lamp: 26 } : { room: 0.62, fill: 0.9, sun: 2.5, lamp: 5 };
    applySky(0, true);
    renderer.toneMappingExposure = dark ? 1.05 : 1.12;
  };

  // ---------- Frame ----------
  const dummy = new Object3D();
  const tint = new Color();
  const pointer = new Vector2(0, 0);
  const ease = new Vector2(0, 0);
  const raycaster = new Raycaster();
  const ground = new Plane(new Vector3(0, 1, 0), 0);
  const touch = new Vector3(99, 0, 99);
  const ripples = Array.from({ length: RIPPLES }, () => ({ x: 0, z: 0, start: -99 }));
  let nextRipple = 0;
  let nextPulse = INTRO_SECONDS + 0.6;
  let hovering = false;
  let elapsed = 0;
  let last = 0;
  let frame = 0;
  let visible = false;
  let scroll = 0;
  // On phones the scene sits under the text instead of beside it.
  let stacked = false;

  const update = (dt) => {
    elapsed += dt;
    const t = elapsed;
    const still = reduced.matches;
    const intro = still ? 1 : clamp01(t / INTRO_SECONDS);

    ease.x = damp(ease.x, pointer.x, 4, dt);
    ease.y = damp(ease.y, pointer.y, 4, dt);

    // The camera drifts with the pointer and walks into the portal on scroll.
    const arrive = 1 - easeOut(intro);
    camera.position.set(
      -2.1 + ease.x * 0.9 + scroll * 2.1,
      2.75 + ease.y * 0.4 + arrive * 1.6 - scroll * 0.55,
      13.2 + arrive * 3 - scroll * 6.4,
    );
    camera.lookAt(scroll * 0.1, 2.05, 0);

    if (hovering) {
      raycaster.setFromCamera(pointer, camera);
      if (!raycaster.ray.intersectPlane(ground, touch)) touch.set(99, 0, 99);
    }

    // A quiet pulse leaves the portal now and then; clicks add their own.
    if (!still && t > nextPulse) {
      ripple(0, 0.6);
      nextPulse = t + 6.5;
    }

    let index = 0;
    for (let row = 0; row < ROWS; row += 1) {
      for (let column = 0; column < COLUMNS; column += 1) {
        const x = (column - (COLUMNS - 1) / 2) * SPACING;
        const z = 4.4 - row * SPACING;
        const distance = Math.hypot(x, z);
        const wave =
          Math.sin(x * 0.85 + t * 0.7) + Math.sin(z * 0.95 - t * 0.55) + Math.sin((x + z) * 0.5 + t * 0.4);
        const near = hovering ? Math.max(0, 1 - Math.hypot(touch.x - x, touch.z - z) / 1.7) : 0;
        lift[index] = damp(lift[index], near, 7, dt);
        // Keep the ground in front of the portal low, so it reads as a path.
        const path = Math.abs(x) < 1.6 && z > -1.3 ? 0.35 : 1;
        const amount = clamp01((wave + 3) / 6);
        let surge = 0;
        for (const { x: rx, z: rz, start } of ripples) {
          const age = t - start;
          if (age < 0 || age > 3) continue;
          const offset = Math.hypot(x - rx, z - rz) - age * 4.2;
          surge += Math.exp(-offset * offset * 2.6) * (1 - age / 3);
        }
        surge = Math.min(1, surge);
        const height =
          (0.06 + amount ** 1.7 * 1.05 * path + lift[index] * 0.6 + surge * 0.5) *
          easeOut(intro * 2.1 - distance * 0.1);
        dummy.position.set(x, -0.02, z);
        dummy.scale.set(1, Math.max(0.001, height), 1);
        dummy.updateMatrix();
        tiles.setMatrixAt(index, dummy.matrix);
        tint.copy(low).lerp(high, clamp01(amount ** 1.5 * 1.5 * path + lift[index] + surge));
        // The tallest stars catch the sun.
        tint.lerp(peak, clamp01((amount * path - 0.76) * 40 + lift[index] * 0.9 + surge * 0.75));
        tiles.setColorAt(index, tint);
        index += 1;
      }
    }
    tiles.instanceMatrix.needsUpdate = true;
    tiles.instanceColor.needsUpdate = true;

    frames.forEach((mesh, i) => {
      const grow = easeOut(intro * 1.7 - 0.12 - (i % 3) * 0.16);
      mesh.scale.set(1, Math.max(0.001, grow), 1);
    });
    back.scale.y = Math.max(0.001, easeOut(intro * 1.7 - 0.4));

    studs.count = STUDS;
    for (let i = 0; i < STUDS; i += 1) {
      const point = studPoints[Math.round((i / (STUDS - 1)) * (studPoints.length - 1))];
      const pop = easeOut(intro * 2.6 - 1.1 - (i / STUDS) * 0.5);
      dummy.position.set(point.x, point.y, 0.57);
      dummy.rotation.set(0, 0, t * 0.35 + i);
      // A shimmer runs up both sides and meets at the point.
      const climb = 1 - Math.abs(i / (STUDS - 1) - 0.5) * 2;
      const shimmer = still ? 0 : Math.max(0, 1 - Math.abs(((t * 0.45) % 1.8) - climb) * 5);
      dummy.scale.setScalar(Math.max(0.001, pop * (1 + shimmer * 0.5)));
      dummy.updateMatrix();
      studs.setMatrixAt(i, dummy.matrix);
    }
    dummy.rotation.set(0, 0, 0);
    studs.instanceMatrix.needsUpdate = true;

    towers.update(easeOut(intro * 1.8 - 0.5));
    carpet.update(t, dt, easeOut(intro * 1.6 - 0.6), stacked);
    skyLife.update(t, { stars: shownSky.stars, dark });

    skyline.position.y = (1 - easeOut(intro * 1.5 - 0.25)) * -5.5;
    // The sun rises into place, then sinks a little as you scroll away.
    applySky(dt, still);
    sunset.scale.setScalar(shownSky.size);
    sunset.position.set(shownSky.x, shownSky.y - (1 - easeOut(intro * 1.2)) * 4 - scroll * 1.6, -9);
    sunset.lookAt(camera.position);
    night.material.opacity = shownSky.stars * (0.72 + Math.sin(t * 1.3) * 0.2);

    const spin = easeOut(intro * 1.5 - 0.5);
    centre.scale.setScalar(Math.max(0.001, spin));
    centre.rotation.set(-ease.y * 0.16, (1 - spin) * -3 + ease.x * 0.45 + Math.sin(t * 0.6) * 0.16, 0);
    centre.position.y = 1.85 + Math.sin(t * 0.9) * 0.06;

    floaters.forEach((mesh, i) => {
      const { spot, hop } = mesh.userData;
      const [x, y, z, size] = spot;
      const pop = easeOut(intro * 2.4 - 1 - i * 0.12);
      mesh.userData.hop = Math.max(0, hop - dt * 0.9);
      // Each one bobs in place, leans with the pointer and spins when tapped.
      mesh.position.set(
        x + Math.sin(t * 0.5 + i * 2) * 0.07 + ease.x * 0.12 * z,
        y + Math.sin(t * 0.9 + i * 1.7) * 0.11 + Math.sin(hop * Math.PI) * 0.35,
        z,
      );
      mesh.rotation.set(
        -ease.y * 0.35 + Math.sin(t * 0.6 + i) * 0.14,
        ease.x * 0.6 -
          0.16 +
          Math.sin(t * 0.7 + i * 1.3) * 0.34 +
          easeOut(1 - hop) * Math.PI * 2 +
          (1 - pop) * 4,
        Math.sin(t * 0.45 + i * 2.1) * 0.14,
      );
      mesh.scale.setScalar(Math.max(0.001, size * pop));
    });

    if (figure) {
      const step = easeOut(intro * 1.8 - 0.7);
      // A little parallax, so the figure stands in front of the wall.
      figure.position.x = ease.x * 0.05;
      figure.position.y = figure.scale.y / 2 - 0.12 - (1 - step) * 1.2;
      photo.opacity = clamp01(step * 1.4);
    }
    rings.forEach((ring, i) => {
      ring.rotation.z = t * (i ? -0.1 : 0.07);
      ring.scale.setScalar(Math.max(0.001, easeOut(intro * 2 - 0.8 - i * 0.12)));
    });
    lamp.intensity =
      base.lamp *
      (0.35 + shownSky.lamps * 1.6) *
      easeOut(intro * 1.6 - 0.5) *
      (0.96 + Math.sin(t * 2.1) * 0.04);
    windowGlow.opacity = clamp01(0.25 + shownSky.lamps * 1.6 + shownSky.stars * 0.3);

    for (let i = 0; i < SPARKS; i += 1) {
      const life = (t * (0.05 + (i % 7) * 0.008) + i * 0.618) % 1;
      const sway = Math.sin(t * 0.6 + i * 2.4) * 0.16;
      sparkPositions.setXYZ(
        i,
        (((i * 0.754) % 1) - 0.5) * 4.6 * (0.6 + life * 0.6) + sway,
        0.1 + life * 5.2,
        0.7 + ((i * 0.37) % 1) * 1.5,
      );
    }
    sparkPositions.needsUpdate = true;
    sparks.material.opacity = (dark ? 0.75 : 0.5) * easeOut(intro * 1.5 - 0.5);

    // One streak every nine seconds, each on its own path.
    const flight = (t % 9) / 0.9;
    const turn = Math.floor(t / 9);
    streak.material.opacity = flight < 1 && !still ? Math.sin(flight * Math.PI) * 0.9 * shownSky.stars : 0;
    streak.visible = dark && streak.material.opacity > 0.01;
    streak.position.set(-3 + ((turn * 2.7) % 5) + flight * 5, 8 - ((turn * 1.3) % 2) - flight * 1.65, -10);
  };

  function ripple(x, z) {
    ripples[nextRipple] = { x, z, start: elapsed };
    nextRipple = (nextRipple + 1) % RIPPLES;
  }

  const render = () => renderer.render(scene, camera);

  function renderStill() {
    if (frame) return;
    update(0);
    render();
  }

  const loop = (now) => {
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    frame = requestAnimationFrame(loop);
  };

  const refresh = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (visible && !document.hidden && !reduced.matches) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    } else if (reduced.matches) {
      renderStill();
    }
  };

  // ---------- Events ----------
  const resize = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (!width || !height) return;
    stacked = width > window.innerWidth * 0.9;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    // Narrow boxes need a wider lens to keep the whole portal in view.
    const fit = (Math.atan(0.205 / camera.aspect) * 360) / Math.PI;
    camera.fov = Math.max(camera.aspect < 0.95 ? 36 : 30, fit);
    camera.updateProjectionMatrix();
    // Resizing clears the canvas, so draw at once instead of flashing blank.
    if (frame) render();
    else renderStill();
  });
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  const themeChange = new MutationObserver(() => {
    readTheme();
    renderStill();
  });
  const onMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = renderer.domElement.getBoundingClientRect();
    pointer.set(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      1 - ((event.clientY - box.top) / box.height) * 2,
    );
    hovering = Math.abs(pointer.x) <= 1 && Math.abs(pointer.y) <= 1;
    pointer.clampScalar(-1.2, 1.2);
  };
  const onPress = (event) => {
    if (reduced.matches || event.target.closest('a, button, input, dialog, header')) return;
    const box = renderer.domElement.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 2 - 1;
    const y = 1 - ((event.clientY - box.top) / box.height) * 2;
    if (Math.abs(x) > 1 || Math.abs(y) > 1) return;
    raycaster.setFromCamera(new Vector2(x, y), camera);
    const token = raycaster.intersectObjects(floaters)[0]?.object;
    const tapped = floaters.find((mesh) => mesh === token || mesh === token?.parent);
    if (tapped) tapped.userData.hop = 1;
    if (raycaster.intersectObject(carpet.mesh)[0]) carpet.spin();
    const hit = new Vector3();
    if (raycaster.ray.intersectPlane(ground, hit) && hit.z > -9) ripple(hit.x, hit.z);
    else ripple(0, 0.6);
  };
  const onScroll = () => {
    if (!reduced.matches) {
      const box = host.getBoundingClientRect();
      scroll = clamp01((64 - box.top) / Math.max(1, box.height));
    }
  };
  const onLost = (event) => event.preventDefault();

  readTheme();
  onScroll();
  resize.observe(host);
  intersection.observe(host);
  themeChange.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  reduced.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onPress, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  renderer.domElement.addEventListener('webglcontextlost', onLost);
  onReady?.();

  const dispose = () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    intersection.disconnect();
    themeChange.disconnect();
    reduced.removeEventListener('change', refresh);
    document.removeEventListener('visibilitychange', refresh);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerdown', onPress);
    window.removeEventListener('scroll', onScroll);
    scene.traverse((object) => object.geometry?.dispose());
    [
      glaze,
      stone,
      mosaic,
      ...carpet.materials,
      ...skyLife.materials,
      wall,
      windowGlow,
      streak.material,
      sparks.material,
      tokenFace,
      ...tokenMaterials,
      ink,
      trim,
      tileMaterial,
      photo,
      halo.material,
      disc.material,
      night.material,
    ].forEach((material) => {
      material?.map?.dispose();
      material?.dispose();
    });
    tiles.dispose();
    studs.dispose();
    carpet.dispose();
    skyLife.dispose();
    room.dispose();
    scene.environment.dispose();
    environment.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
  const setPhase = (next) => {
    sky = SKIES[next];
    renderStill();
  };
  return { dispose, setPhase };
}
