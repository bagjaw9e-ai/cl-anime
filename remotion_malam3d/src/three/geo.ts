// Geometri bersama (low-poly, dipakai ulang lewat scale) — hemat segitiga & memori.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three-stdlib';

const memo = new Map<string, THREE.BufferGeometry>();
const m = <T extends THREE.BufferGeometry>(k: string, f: () => T): T => {
  let g = memo.get(k) as T | undefined;
  if (!g) { g = f(); memo.set(k, g); }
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
