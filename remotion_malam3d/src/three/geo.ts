// Geometri bersama (low-poly, dipakai ulang lewat scale) — hemat segitiga & memori.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three-stdlib';

const memo = new Map<string, THREE.BufferGeometry>();
// normal NaN / nol (titik kutub ParametricGeometry, mis. ubun-ubun tutup rambut) → shader toon membaca gradien di NaN = bercak PUTIH.
// Perbaiki sekali saat geometri dibuat: normal rusak diganti arah posisi dari pusat bounding box (bentuk kubah/bola).
export const fixNormals = (g: THREE.BufferGeometry) => {
  const n = g.getAttribute('normal') as THREE.BufferAttribute | undefined, pa = g.getAttribute('position') as THREE.BufferAttribute | undefined;
  if (!n || !pa) return;
  g.computeBoundingBox(); const c = new THREE.Vector3(); g.boundingBox!.getCenter(c);
  const v = new THREE.Vector3();
  let fixed = 0;
  for (let i = 0; i < n.count; i++) {
    v.set(n.getX(i), n.getY(i), n.getZ(i));
    const L = v.length();
    if (Number.isFinite(L) && L > 0.5) continue;
    v.set(pa.getX(i), pa.getY(i), pa.getZ(i)).sub(c);
    if (!(v.lengthSq() > 1e-12)) v.set(0, 1, 0);
    v.normalize(); n.setXYZ(i, v.x, v.y, v.z); fixed++;
  }
  if (fixed) n.needsUpdate = true;
};
const m = <T extends THREE.BufferGeometry>(k: string, f: () => T): T => {
  let g = memo.get(k) as T | undefined;
  if (!g) { g = f(); fixNormals(g); memo.set(k, g); }
  return g;
};
export const G = {
  sphere: (seg = 24) => m('sph' + seg, () => new THREE.SphereGeometry(1, seg, Math.round(seg * 0.66))),
  box: () => m('box', () => new THREE.BoxGeometry(1, 1, 1)),
  rbox: (r = 0.08, seg = 2) => m('rbox' + r + '|' + seg, () => new RoundedBoxGeometry(1, 1, 1, seg, r)),
  cyl: (seg = 16, top = 1, bot = 1) => m(`cyl${seg}|${top}|${bot}`, () => new THREE.CylinderGeometry(top, bot, 1, seg)),
  cap: (seg = 12) => m('cap' + seg, () => new THREE.CapsuleGeometry(1, 1, 4, seg)), // radius 1, panjang badan 1 (total 3)
  torus: (tube = 0.3, seg = 24, arc = Math.PI * 2) => m(`tor${tube}|${seg}|${arc}`, () => new THREE.TorusGeometry(1, tube, 8, seg, arc)),
  cone: (seg = 16) => m('cone' + seg, () => new THREE.ConeGeometry(1, 1, seg)),
  plane: () => m('plane', () => new THREE.PlaneGeometry(1, 1)),
  circle: (seg = 32) => m('circ' + seg, () => new THREE.CircleGeometry(1, seg)),
  lathe: (k: string, pts: Array<[number, number]>, seg = 24) => m('lathe' + k, () => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg)),
  custom: <T extends THREE.BufferGeometry>(k: string, f: () => T) => m('c' + k, f),
};
