// The TW mark traced from l2.png (740×740 px, ring centred at 370, 370), as three.js shapes.
// Shared by the intro and the logo-to-wheel scroll scene.
import * as THREE from 'three';

export const P = (x, y) => new THREE.Vector2((x - 370) / 100, (370 - y) / 100);
export const RING_OUTER = 3.68;

export function ringShape() {
  const ring = new THREE.Shape().absarc(0, 0, RING_OUTER, 0, Math.PI * 2, false);
  ring.holes.push(new THREE.Path().absarc(0, 0, 3.5, 0, Math.PI * 2, true));
  return ring;
}

/** Everything inside the ring: the T, the two V legs and the two arcs of the W. */
export function markShapes() {
  const shapes = [];
  const poly = (pts) => shapes.push(new THREE.Shape(pts.map(([x, y]) => P(x, y))));
  poly([[200, 108], [548, 108], [548, 141], [390, 141], [390, 405], [357, 405], [357, 141], [200, 141]]);
  poly([[357, 405], [390, 405], [290, 630], [272, 588]]);
  poly([[400, 425], [475, 587], [458, 628], [385, 470]]);
  const arc = (mirror) => {
    const pts = [];
    const at = (r, deg) => {
      const a = (deg * Math.PI) / 180;
      const x = 370 + r * Math.cos(a);
      return [mirror ? 740 - x : x, 375 + r * Math.sin(a)];
    };
    for (let d = 221; d >= 108; d -= 3) pts.push(at(287, d));
    for (let d = 108; d <= 228; d += 3) pts.push(at(252, d));
    poly(mirror ? pts.reverse() : pts);
  };
  arc(false);
  arc(true);
  return shapes;
}

export const logoShapes = () => [ringShape(), ...markShapes()];

// Fine horizontal grain, like brushed or spun metal. Used for roughness and a faint bump.
export function brushedTexture() {
  const size = 512, c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = '#7a7a7a';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 2600; i++) {
    const v = 90 + Math.random() * 90;
    g.fillStyle = `rgba(${v},${v},${v},${0.25 + Math.random() * 0.35})`;
    g.fillRect(Math.random() * size, Math.random() * size, 30 + Math.random() * 140, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(0.35, 0.35);
  return tex;
}
