// Opening sequence on black: the TW logo in brushed, softly glowing gold fades up, turns 180°
// to face us, then glides onto the hero's own mark while the black fades, so the intro hands
// straight over to the hero. Plays once per browser tab.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { logoShapes, brushedTexture } from './logo-shapes.js';

const root = document.documentElement;
const overlay = document.getElementById('intro');
let done = false;
let cleanup = () => {};

function finish() {
  if (done) return;
  done = true;
  try { sessionStorage.setItem('tw-intro', '1'); } catch {}
  overlay.classList.add('intro-out');
  root.classList.remove('intro-playing');
  window.dispatchEvent(new Event('intro:done'));
  setTimeout(() => { root.classList.add('no-intro'); cleanup(); }, 600);
}


function play() {
  const canvas = document.getElementById('introCanvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // ── The mark: logo gold (#e2c47a) with a fine brushed grain ──
  const grain = brushedTexture();
  const geometry = new THREE.ExtrudeGeometry(logoShapes(), {
    depth: 0.34, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.035, bevelSegments: 3, curveSegments: 96,
  });
  geometry.translate(0, 0, -0.17);
  const material = new THREE.MeshStandardMaterial({
    color: 0xe2c47a, metalness: 0.85, roughness: 0.26, roughnessMap: grain, bumpMap: grain, bumpScale: 0.6,
    emissive: 0x6b4f14, emissiveIntensity: 0.2, envMapIntensity: 1.8, transparent: true, opacity: 0,
  });
  const logo = new THREE.Mesh(geometry, material);
  scene.add(logo);

  // Slightly below full metalness so the logo's own gold reads, lit from the front.
  scene.add(new THREE.HemisphereLight(0xfff3d6, 0x1a1408, 1.0));
  const key = new THREE.DirectionalLight(0xfff1d6, 1.8);
  key.position.set(4, 6, 8);
  scene.add(key);
  // A small warm light that sweeps across the face so the metal catches a moving glint.
  const sweep = new THREE.PointLight(0xffe4a8, 0, 14, 2);
  scene.add(sweep);

  // Same lens as the hero scene, so the mark can land exactly on the hero's mark.
  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 200);
  const half = Math.tan((34 * Math.PI) / 360);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.3, 0.35, 0.82);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  let rest = 14;
  const resize = () => {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    composer.setPixelRatio(Math.min(devicePixelRatio, 2));
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Fit the 7.4-unit mark into ~58% of the shorter side.
    const needH = 7.4 / 0.58 / Math.min(camera.aspect, 1);
    rest = needH / 2 / half;
  };
  resize();
  addEventListener('resize', resize);

  // Where the hero scene drew its mark; if it isn't ready, settle in the middle.
  const landing = () => {
    const w = innerWidth, h = innerHeight;
    const m = window.twHeroMark || { cx: w / 2, cy: h / 2, d: Math.min(w, h) * 0.5 };
    const dist = (3.68 * h) / (m.d * half);
    return {
      dist,
      x: ((m.cx / w) * 2 - 1) * dist * half * camera.aspect,
      y: -((m.cy / h) * 2 - 1) * dist * half,
    };
  };

  const easeOut = (t) => 1 - Math.pow(1 - t, 4);
  const easeInOut = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2);
  const clamp = (t) => Math.min(Math.max(t, 0), 1);
  const start = performance.now();
  let pageShown = false;
  let frame = 0;
  let target = null;

  const tick = (now) => {
    const t = (now - start) / 1000;
    const appear = easeOut(clamp((t - 0.3) / 1.0));   // black, then the mark fades up
    const turn = easeInOut(clamp((t - 1.2) / 1.2));   // 180° turn, ending face-on like the hero
    const settle = easeInOut(clamp((t - 2.5) / 0.8)); // glide onto the hero's mark

    material.opacity = appear;
    logo.scale.setScalar(0.9 + 0.1 * appear);
    logo.rotation.y = -Math.PI * (1 - turn) - 0.25 * (1 - appear);
    logo.rotation.x = Math.sin(Math.PI * turn) * 0.18;

    sweep.intensity = 3.5 * Math.sin(Math.PI * clamp((t - 1.0) / 1.6));
    sweep.position.set(-6 + 12 * clamp((t - 1.0) / 1.6), 2.5, 3);

    if (t > 2.5 && !target) target = landing();
    const end = target || { dist: rest, x: 0, y: 0 };
    logo.position.set(end.x * settle, end.y * settle, 0);
    camera.position.set(0, 0, rest + (end.dist - rest) * settle);
    camera.lookAt(0, 0, camera.position.z - 1);
    bloom.strength = 0.3 * (1 - settle);

    // The hero's own mark is underneath in the same spot, so fading the black layer hands over.
    overlay.style.setProperty('--veil', String(1 - clamp((t - 3.0) / 0.45)));
    if (!pageShown && t > 3.0) { pageShown = true; window.dispatchEvent(new Event('intro:reveal')); }

    composer.render();
    if (t >= 3.5) finish();
    if (!done) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  cleanup = () => {
    cancelAnimationFrame(frame);
    removeEventListener('resize', resize);
    [geometry, material, grain].forEach((o) => o.dispose());
    composer.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    overlay.remove();
  };
}

// Start last, after every helper above is defined.
if (overlay && !root.classList.contains('no-intro')) {
  document.getElementById('introSkip').addEventListener('click', finish);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') finish(); });
  try { play(); } catch (err) { console.warn('Intro skipped:', err); finish(); }
}
