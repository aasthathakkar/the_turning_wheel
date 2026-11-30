// Hero: the gold TW mark sits over the faded name. As you scroll it flips over, becomes a
// wooden cart wheel during the flip, and rolls out. The hero is tall and its stage is sticky,
// so scroll position drives the scene. It also tells the intro where the mark sits on screen.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { TTFLoader } from 'three/addons/loaders/TTFLoader.js';
import { Font } from 'three/addons/loaders/FontLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ringShape, markShapes, brushedTexture, RING_OUTER as R } from './logo-shapes.js';

const NAME_FONT = 'https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/cormorant/Cormorant%5Bwght%5D.ttf';
const NAME_Z = -1.6; // just behind the mark

const section = document.getElementById('hero');

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x) => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const easeIn = (x) => { x = clamp01(x); return x * x * (2 - x) * x; };

function init() {
  const canvas = document.getElementById('heroCanvas');
  const stage = section.querySelector('.hero-stage');
  const name = section.querySelector('.hero-name');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap; // soft, blurred edges like a real contact shadow
  renderer.localClippingEnabled = true; // lets the rolling wheel uncover the 3D name
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new THREE.HemisphereLight(0xfff3d6, 0x1a1408, 1.0));
  const key = new THREE.DirectionalLight(0xfff1d6, 1.8);
  key.position.set(4, 6, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xc9a24b, 1.2);
  rim.position.set(-6, 2, -4);
  scene.add(rim);
  // A light from above whose only job is the soft shadow the mark and wheel cast on the table.
  const sun = new THREE.DirectionalLight(0xffffff, 0.0001);
  sun.position.set(1.5, 14, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 14;
  sun.shadow.blurSamples = 20;
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 12, bottom: -12, near: 1, far: 40 });
  scene.add(sun);
  scene.add(sun.target);
  // An invisible table: it draws nothing but the shadow.
  const table = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), new THREE.ShadowMaterial({ opacity: 0.55 }));
  table.rotation.x = -Math.PI / 2;
  table.receiveShadow = true;
  scene.add(table);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);

  const extrude = (shapes, depth) => {
    const g = new THREE.ExtrudeGeometry(shapes, {
      depth, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.035, bevelSegments: 3, curveSegments: 96,
    });
    g.translate(0, 0, -depth / 2);
    return g;
  };

  // tilt: placement, pointer and flip. wheel: everything that rolls.
  const tilt = new THREE.Group();
  const wheel = new THREE.Group();
  tilt.add(wheel);
  scene.add(tilt);

  // Same brushed gold as the intro, so the hand-over is invisible.
  const GOLD = new THREE.Color(0xe2c47a);
  const IRON = new THREE.Color(0x34302b);
  const grainGold = brushedTexture();
  const goldMat = (extra = {}) => new THREE.MeshStandardMaterial({
    color: GOLD.clone(), metalness: 0.85, roughness: 0.26, roughnessMap: grainGold, bumpMap: grainGold, bumpScale: 0.6,
    emissive: 0x6b4f14, emissiveIntensity: 0.2, envMapIntensity: 1.8, ...extra,
  });

  const ringMat = goldMat();
  const ring = new THREE.Mesh(extrude([ringShape()], 0.34), ringMat);
  wheel.add(ring);
  const markMat = goldMat({ transparent: true });
  const marks = new THREE.Mesh(extrude(markShapes(), 0.34), markMat);
  wheel.add(marks);

  // ── Wood: aged oak, grain drawn in code ──
  const grain = woodTexture();
  const wood = (hex) => new THREE.MeshStandardMaterial({ map: grain, color: hex, roughness: 0.82, bumpMap: grain, bumpScale: 1.2 });
  const spokeMats = [wood(0xe8cfb0), wood(0xd9bd98), wood(0xf0dcc0)];
  const iron = new THREE.MeshStandardMaterial({ color: IRON, metalness: 0.7, roughness: 0.55 });

  // Six felloes (curved rim pieces) with hairline joints.
  const felloeMat = wood(0xcfae86);
  felloeMat.transparent = true;
  const felloes = new THREE.Group();
  for (let k = 0; k < 6; k++) {
    const a0 = (k * Math.PI) / 3 + 0.012;
    const a1 = ((k + 1) * Math.PI) / 3 - 0.012;
    const s = new THREE.Shape();
    s.absarc(0, 0, 3.47, a0, a1, false);
    s.absarc(0, 0, 2.95, a1, a0, true);
    felloes.add(new THREE.Mesh(extrude([s], 0.5), felloeMat));
  }
  wheel.add(felloes);

  // Twelve tapering spokes that grow out from the hub in turn.
  const SPOKE_LEN = 2.42;
  const spokeGeo = new THREE.CylinderGeometry(0.085, 0.125, SPOKE_LEN, 14);
  spokeGeo.translate(0, SPOKE_LEN / 2, 0);
  const spokes = [];
  for (let i = 0; i < 12; i++) {
    const pivot = new THREE.Object3D();
    pivot.rotation.z = (i / 12) * Math.PI * 2;
    const spoke = new THREE.Mesh(spokeGeo, spokeMats[i % 3]);
    spoke.position.y = 0.56;
    pivot.add(spoke);
    wheel.add(pivot);
    spokes.push(spoke);
  }

  // Hub, two iron bands and the axle end.
  const hub = new THREE.Group();
  const hubBody = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 1.1, 48), wood(0xb8946c));
  hubBody.rotation.x = Math.PI / 2;
  hub.add(hubBody);
  for (const z of [-0.42, 0.42]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.045, 10, 64), iron);
    band.position.z = z;
    hub.add(band);
  }
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.5, 32), iron);
  axle.rotation.x = Math.PI / 2;
  hub.add(axle);
  wheel.add(hub);

  // Rivets on both faces of the tyre, so they show after the flip too.
  const rivets = new THREE.Group();
  const rivetGeo = new THREE.SphereGeometry(0.055, 12, 8);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    for (const z of [-0.3, 0.3]) {
      const r = new THREE.Mesh(rivetGeo, iron);
      r.position.set(Math.cos(a) * 3.59, Math.sin(a) * 3.59, z);
      rivets.add(r);
    }
  }
  wheel.add(rivets);

  // The ground the wheel rolls along, in the wheel's own plane, starting under it and running
  // toward local −x, which faces right after the flip.
  const groundMat = new THREE.LineBasicMaterial({ color: 0xc9a24b, transparent: true, opacity: 0 });
  const ground = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(R * 1.4, -R - 0.02, 0), new THREE.Vector3(-40, -R - 0.02, 0)]),
    groundMat,
  );
  tilt.add(ground);

  // ── The name in real 3D antique gold: chamfered letters, worn surface ──
  // Built from Cormorant once the font arrives; until then (or without it) the DOM text stands in.
  const nameClip = new THREE.Plane(new THREE.Vector3(-1, 0, 0), -1e4); // shows x <= constant
  let nameLeft = 0, nameRight = 0;
  const patina = patinaTexture();
  const nameMat = new THREE.MeshStandardMaterial({
    color: 0xeccb78, metalness: 0.9, roughness: 0.34, map: patina, roughnessMap: patina,
    bumpMap: grainGold, bumpScale: 1.4, envMapIntensity: 2.4, emissive: 0x3a2c0c, emissiveIntensity: 0.25,
    clippingPlanes: [nameClip],
  });
  const nameGroup = new THREE.Group();
  nameGroup.position.z = NAME_Z;
  scene.add(nameGroup);
  const nameLight = new THREE.DirectionalLight(0xfff2d2, 2.6);
  nameLight.position.set(-6, 8, 6);
  nameLight.target = nameGroup;
  scene.add(nameLight);
  let nameFont = null;
  let nameKey = '';
  let lastLayout = null;

  // TTFLoader stores glyphs so that 1 em = 100000/72 font units at resolution 1000, i.e. 1.39 em
  // per "size". Scale by 0.72 so a size matches a CSS font-size of the same value.
  const EM = 0.72;
  const lineGeometry = (text, emSize, tracking) => {
    const res = nameFont.data.resolution;
    const size = emSize * EM;
    const parts = [];
    let x = 0;
    for (const ch of text) {
      const g = nameFont.data.glyphs[ch] || nameFont.data.glyphs['?'];
      if (ch !== ' ') {
        const geo = new THREE.ExtrudeGeometry(nameFont.generateShapes(ch, size), {
          depth: size * 0.14, bevelEnabled: true, bevelThickness: size * 0.035, bevelSize: size * 0.022,
          bevelSegments: 1, curveSegments: 6, // one bevel segment = a flat chamfer, like cut metal
        });
        geo.translate(x, 0, 0);
        parts.push(geo);
      }
      x += (g.ha / res) * size + tracking * emSize;
    }
    const merged = mergeGeometries(parts);
    parts.forEach((p) => p.dispose());
    const width = x - tracking * emSize;
    merged.translate(-width / 2, 0, -size * 0.07);
    return { geo: merged, width };
  };

  // Mirror the DOM lockup: a small spaced THE over TURNING WHEEL (stacked on phones).
  function layoutName(box, dist, fontPx) {
    lastLayout = [box, dist, fontPx];
    nameGroup.position.y = tilt.position.y;
    if (!nameFont || !fontPx) return;
    const narrow = box.width < 640;
    const perPx = (2 * (dist - NAME_Z) * half) / box.height;
    const fs = fontPx * perPx;
    const key = [narrow, fs.toFixed(3)].join();
    if (key === nameKey) return;
    nameKey = key;
    nameGroup.children.forEach((m) => m.geometry.dispose());
    nameGroup.clear();
    const main = narrow ? ['TURNING', 'WHEEL'] : ['TURNING WHEEL'];
    const CAP = 0.63, THE_SIZE = 0.22, GAP = 0.33, LEAD = 0.95;
    const total = THE_SIZE * CAP + GAP + CAP + (main.length - 1) * LEAD;
    let y = (total / 2) * fs;
    const add = (text, size, tracking, baseline) => {
      const { geo, width } = lineGeometry(text, size, tracking);
      const mesh = new THREE.Mesh(geo, nameMat);
      mesh.position.y = baseline;
      nameGroup.add(mesh);
      nameLeft = Math.min(nameLeft, -width / 2);
      nameRight = Math.max(nameRight, width / 2);
    };
    nameLeft = 0; nameRight = 0;
    add('THE', THE_SIZE * fs, 0.6, y - THE_SIZE * CAP * fs);
    y -= (THE_SIZE * CAP + GAP + CAP) * fs;
    main.forEach((line, i) => add(line, fs, 0.06, y - i * LEAD * fs));
    nameLeft -= fs * 0.2;
    nameRight += fs * 0.2;
    stage.classList.add('name-3d');
  }

  new TTFLoader().load(NAME_FONT, (json) => {
    nameFont = new Font(json);
    if (lastLayout) { nameKey = ''; layoutName(...lastLayout); }
    if (!running) draw(cur);
  }, undefined, (err) => console.warn('3D name font unavailable, using page text:', err));

  // ── Layout: centre the mark on the name, sized to sit over it ──
  const half = Math.tan((camera.fov * Math.PI) / 360);
  const resize = () => {
    const box = stage.getBoundingClientRect();
    const nb = name.getBoundingClientRect();
    if (!box.width || !box.height) return;
    renderer.setSize(box.width, box.height, false);
    camera.aspect = box.width / box.height;
    camera.updateProjectionMatrix();
    // Diameter in pixels: most of the name's height, never wider than the screen allows.
    const d = Math.min(nb.height * 0.92, box.width * 0.72, box.height * 0.56);
    const dist = (R * box.height) / (d * half);
    camera.position.set(0, 0, dist);
    camera.lookAt(0, 0, 0);
    const cy = nb.top - box.top + nb.height / 2;
    tilt.position.set(0, -((cy / box.height) * 2 - 1) * dist * half, 0);
    table.position.y = tilt.position.y - R - 0.03;
    sun.target.position.set(0, table.position.y, 0);
    // Where the intro should land: the mark's centre and diameter in viewport pixels.
    window.twHeroMark = { cx: box.left + box.width / 2, cy: box.top + cy, d };
    layoutName(box, dist, parseFloat(getComputedStyle(name).fontSize));
    if (!running) draw(cur);
  };

  const pointer = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  const progress = () => {
    const r = section.getBoundingClientRect();
    const travel = r.height - innerHeight;
    return travel > 0 ? clamp01(-r.top / travel) : 0;
  };

  let cur = reduceMotion ? 0 : progress();

  function draw(p) {
    const flip = smooth((p - 0.06) / 0.4);   // the mark turns over...
    const m = smooth((p - 0.12) / 0.36);      // ...and becomes the wheel while it turns
    const roll = easeIn((p - 0.55) / 0.38);  // then the wheel rolls out
    const iron2 = smooth((m - 0.3) / 0.6);

    marks.scale.setScalar(1 - 0.2 * m);
    markMat.opacity = 1 - smooth(m * 1.8);
    marks.visible = markMat.opacity > 0.01;

    hub.scale.setScalar(Math.max(0.001, smooth((m - 0.12) / 0.3)));
    spokes.forEach((s, i) => {
      const g = smooth((m - 0.22 - i * 0.022) / 0.3);
      s.scale.set(1, Math.max(0.001, g), 1);
      s.visible = g > 0.001;
    });
    const fe = smooth((m - 0.45) / 0.4);
    felloeMat.opacity = fe;
    felloes.visible = fe > 0.01;
    felloes.scale.setScalar(0.94 + 0.06 * fe);

    ring.scale.z = 1 + 0.7 * iron2;
    ringMat.color.lerpColors(GOLD, IRON, iron2);
    ringMat.metalness = 0.85 - 0.15 * iron2;
    ringMat.roughness = 0.26 + 0.29 * iron2;
    ringMat.emissiveIntensity = 0.2 * (1 - iron2);
    rivets.scale.setScalar(Math.max(0.001, iron2));

    // Flip 180° and come to rest at a three-quarter view, so the wheel reads as solid.
    const t = performance.now() / 1000;
    const sway = reduceMotion ? 0 : Math.sin(t * 0.6) * 0.1 * (1 - flip);
    tilt.rotation.y = Math.PI * flip - 0.55 * smooth((p - 0.3) / 0.25) + sway + pointer.x * 0.08;
    tilt.rotation.x = 0.06 * m - pointer.y * 0.05;

    // Roll without slipping: distance = angle × radius. After the flip local +x points left,
    // so roll toward local −x to leave on the right of the screen.
    wheel.position.x = -roll * 20;
    wheel.rotation.z = -wheel.position.x / R;
    groundMat.opacity = 0.4 * smooth((p - 0.48) / 0.1) * (1 - smooth((p - 0.88) / 0.08));
    const lift = smooth((p - 0.58) / 0.34);
    stage.style.setProperty('--name-lift', lift.toFixed(3));
    // The 3D name is uncovered left to right, a hard clean edge sweeping across it.
    nameClip.constant = reduceMotion ? 1e4 : nameLeft + (nameRight - nameLeft) * lift;

    renderer.render(scene, camera);
  }

  // ── Loop, only while the hero is on screen ──
  let running = false;
  let frame = 0;
  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min(64, now - last);
    last = now;
    const target = progress();
    cur = target + (cur - target) * Math.exp(-dt / 90);
    draw(cur);
    if (running) frame = requestAnimationFrame(loop);
  };
  new IntersectionObserver(([entry]) => {
    if (reduceMotion) { draw(0); return; }
    if (entry.isIntersecting && !running) { running = true; last = performance.now(); frame = requestAnimationFrame(loop); }
    else if (!entry.isIntersecting && running) { running = false; cancelAnimationFrame(frame); }
  }).observe(section);
  new ResizeObserver(resize).observe(stage);
  document.fonts?.ready.then(resize);
  resize();
  wheel.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  section.classList.add('scene-ready');
}

// Worn gold: mostly bright, with soft darker patches and fine pitting, for colour and bump.
function patinaTexture() {
  const S = 512, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 90; i++) {
    const r = 10 + Math.random() * 60;
    const x = Math.random() * S, y = Math.random() * S;
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(90,60,15,${0.05 + Math.random() * 0.1})`);
    grad.addColorStop(1, 'rgba(70,45,10,0)');
    g.fillStyle = grad;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 2500; i++) {
    g.fillStyle = `rgba(60,40,8,${Math.random() * 0.14})`;
    g.fillRect(Math.random() * S, Math.random() * S, 1 + Math.random() * 1.5, 1 + Math.random() * 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(0.35, 0.35);
  return tex;
}

// Aged oak: warm base, long streaks along the length, a few darker flecks. Colour and bump.
function woodTexture() {
  const W = 256, H = 512, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#8a5a34';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 160; i++) {
    const x = Math.random() * W;
    const w = 0.6 + Math.random() * 3;
    g.fillStyle = Math.random() < 0.55 ? `rgba(52,30,14,${0.12 + Math.random() * 0.3})` : `rgba(196,150,100,${0.08 + Math.random() * 0.2})`;
    g.beginPath();
    g.moveTo(x, 0);
    for (let y = 0; y <= H; y += 32) g.lineTo(x + Math.sin(y * 0.02 + i) * 3, y);
    g.lineTo(x + w, H);
    g.lineTo(x + w, 0);
    g.fill();
  }
  for (let i = 0; i < 26; i++) {
    g.fillStyle = `rgba(40,22,10,${0.2 + Math.random() * 0.3})`;
    g.beginPath();
    g.ellipse(Math.random() * W, Math.random() * H, 1 + Math.random() * 2, 4 + Math.random() * 10, 0, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Start last, after every helper above is defined.
if (section) {
  try { init(); } catch (err) { console.warn('Hero scene disabled:', err); section.classList.add('no-webgl'); }
}
