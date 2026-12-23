import {
  ACESFilmicToneMapping,
  Color,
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
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PMREMGenerator,
  Raycaster,
  SRGBColorSpace,
  Scene,
  ShapeGeometry,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { archFrameShape, archShape, letterShapes, starShape } from './shapes.js';

const SPACING = 0.62;
const COLUMNS = 27;
const ROWS = 19;
const FLOATERS = 11;
const INTRO_SECONDS = 2.4;

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const easeOut = (n) => 1 - (1 - clamp01(n)) ** 4;
const damp = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt));

/**
 * The hero: a tiled portal standing on a landscape of eight-point stars whose
 * heights move like a live chart. Returns a dispose function.
 * Throws if WebGL is unavailable, so the caller can show the flat portrait.
 */
export function createHeroScene(host, { portraitSrc, onReady }) {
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

  const sky = new HemisphereLight(0xffffff, 0x223033, 0.6);
  const sun = new DirectionalLight(0xffffff, 2.6);
  sun.position.set(-5, 9, 7);
  sun.castShadow = !small;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -6, near: 1, far: 26 });
  sun.shadow.normalBias = 0.03;
  scene.add(sky, sun);

  // ---------- Portal ----------
  const glaze = new MeshStandardMaterial({ roughness: 0.24, metalness: 0.1 });
  const stone = new MeshStandardMaterial({ roughness: 0.62 });
  const niche = new MeshStandardMaterial({ roughness: 0.9 });
  const ink = new MeshStandardMaterial({ roughness: 0.3, metalness: 0.05 });

  const portal = new Group();
  scene.add(portal);
  const frames = [
    { width: 3.7, height: 5.1, thickness: 0.3, depth: 0.55, z: 0, material: glaze },
    { width: 3.06, height: 4.6, thickness: 0.27, depth: 0.5, z: -0.42, material: stone },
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

  const backGeometry = new ShapeGeometry(archShape(2.4, 4.08), 32);
  const back = new Mesh(backGeometry, niche);
  back.position.z = -0.78;
  back.receiveShadow = true;
  portal.add(back);

  // ---------- Portrait or monogram ----------
  const centre = new Group();
  centre.position.set(0, 1.85, -0.1);
  portal.add(centre);
  let photo = null;
  if (portraitSrc) {
    const geometry = new ShapeGeometry(archShape(2.12, 3.86), 32);
    const { position, uv } = geometry.attributes;
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, position.getX(i) / 2.12 + 0.5, position.getY(i) / 3.86);
    // Unlit, so the scene's lighting never changes the photo's colors.
    photo = new MeshBasicMaterial({ toneMapped: false, fog: false });
    new TextureLoader().load(portraitSrc, (texture) => {
      // Cover the arch without stretching the picture.
      const image = texture.image.width / texture.image.height;
      const frame = 2.12 / 3.86;
      if (image > frame) texture.repeat.set(frame / image, 1);
      else texture.repeat.set(1, image / frame);
      texture.offset.set((1 - texture.repeat.x) / 2, 1 - texture.repeat.y);
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      photo.map = texture;
      photo.needsUpdate = true;
      renderStill();
    });
    const mesh = new Mesh(geometry, photo);
    mesh.position.set(0, 0, -0.7);
    portal.add(mesh);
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

  const floaterMaterial = glaze;
  const floaterGeometry = new ExtrudeGeometry(starShape(0.17), {
    depth: 0.09,
    bevelEnabled: true,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    bevelSegments: 2,
  });
  floaterGeometry.center();
  const floaters = Array.from({ length: FLOATERS }, (_, i) => {
    const mesh = new Mesh(floaterGeometry, floaterMaterial);
    const angle = -0.45 + (i / (FLOATERS - 1)) * 2.35;
    mesh.userData = {
      angle,
      radius: 2.5 + ((i * 7) % 5) * 0.22,
      size: 0.6 + ((i * 3) % 4) * 0.24,
      speed: 0.3 + (i % 3) * 0.13,
    };
    mesh.castShadow = true;
    scene.add(mesh);
    return mesh;
  });

  // ---------- Theme ----------
  const low = new Color();
  const high = new Color();
  const readTheme = () => {
    const css = getComputedStyle(document.documentElement);
    const value = (name) => css.getPropertyValue(name).trim();
    const dark = document.documentElement.dataset.theme === 'dark';
    glaze.color.set(dark ? '#2fa5a5' : '#0b7a7f');
    stone.color.set(dark ? '#3a4144' : '#f3f2ec');
    niche.color.set(dark ? '#23282a' : '#d9dcd7');
    ink.color.set(dark ? '#f4f5f3' : '#1b1f20');
    low.set(dark ? '#2b3133' : '#dbe5e1');
    high.set(dark ? '#38b3b2' : '#0c7f84');
    scene.fog.color.set(value('--bg'));
    scene.environmentIntensity = dark ? 0.35 : 0.6;
    sky.intensity = dark ? 0.5 : 0.9;
    sun.intensity = dark ? 2.4 : 2.5;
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
  let hovering = false;
  let elapsed = 0;
  let last = 0;
  let frame = 0;
  let visible = false;
  let scroll = 0;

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
        const height =
          (0.06 + amount ** 1.7 * 1.05 * path + lift[index] * 0.6) * easeOut(intro * 2.1 - distance * 0.1);
        dummy.position.set(x, -0.02, z);
        dummy.scale.set(1, Math.max(0.001, height), 1);
        dummy.updateMatrix();
        tiles.setMatrixAt(index, dummy.matrix);
        tiles.setColorAt(
          index,
          tint.copy(low).lerp(high, clamp01(amount ** 1.8 * 1.35 * path + lift[index])),
        );
        index += 1;
      }
    }
    tiles.instanceMatrix.needsUpdate = true;
    tiles.instanceColor.needsUpdate = true;

    frames.forEach((mesh, i) => {
      const grow = easeOut(intro * 1.7 - 0.12 - i * 0.16);
      mesh.scale.set(1, Math.max(0.001, grow), 1);
    });
    back.scale.y = Math.max(0.001, easeOut(intro * 1.7 - 0.4));

    const spin = easeOut(intro * 1.5 - 0.5);
    centre.scale.setScalar(Math.max(0.001, spin));
    centre.rotation.set(-ease.y * 0.16, (1 - spin) * -3 + ease.x * 0.45 + Math.sin(t * 0.6) * 0.16, 0);
    centre.position.y = 1.85 + Math.sin(t * 0.9) * 0.06;

    floaters.forEach((mesh) => {
      const { angle, radius, size, speed } = mesh.userData;
      // Drift along an arc over the top and right, clear of the headline.
      const a = angle + Math.sin(t * 0.22 + angle * 3) * 0.12;
      mesh.position.set(
        Math.cos(a) * radius * 1.12,
        2.7 + Math.sin(a) * radius * 0.74,
        -0.5 + Math.sin(a * 2) * 0.9,
      );
      mesh.rotation.set(t * speed, t * speed * 1.3 + angle, 0);
      mesh.scale.setScalar(Math.max(0.001, size * easeOut(intro * 1.5 - 0.5)));
    });
  };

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
    renderer.setSize(width, height);
    camera.aspect = width / height;
    // Narrow boxes need a wider lens to keep the whole portal in view.
    camera.fov = camera.aspect < 0.95 ? 36 : 30;
    camera.updateProjectionMatrix();
    renderStill();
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
  window.addEventListener('scroll', onScroll, { passive: true });
  renderer.domElement.addEventListener('webglcontextlost', onLost);
  onReady?.();

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    intersection.disconnect();
    themeChange.disconnect();
    reduced.removeEventListener('change', refresh);
    document.removeEventListener('visibilitychange', refresh);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('scroll', onScroll);
    scene.traverse((object) => object.geometry?.dispose());
    [glaze, stone, niche, ink, tileMaterial, photo].forEach((material) => {
      material?.map?.dispose();
      material?.dispose();
    });
    tiles.dispose();
    room.dispose();
    scene.environment.dispose();
    environment.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
