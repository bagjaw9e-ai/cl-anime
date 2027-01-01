// Kebun di sekeliling rumah: pohon bercabang (ranting + daun), perdu, rumput, batu, pisang, pakis. Ribuan salinan, larut dalam kabut menurut jarak.
import React from 'react';
import * as THREE from 'three';
import {G, mg, rnd, V3} from './geo';
import {mat} from './mats';
import {Inst, IM, LEAF, leafMat, rng, tint} from './inst';
import {bark, soil, stone} from './surface';

const UP = new THREE.Vector3(0, 1, 0), q0 = new THREE.Quaternion();
const qTo = (d: THREE.Vector3) => new THREE.Quaternion().setFromUnitVectors(UP, d);
const qLeaf = (d: THREE.Vector3, tw: number) => qTo(d).multiply(q0.clone().setFromAxisAngle(UP, tw));
const GREEN = ['#5E8F45', '#4C7C3F', '#6F9C4B', '#3F6E3C', '#86A852'];
type Rn = (a?: number, b?: number) => number;
// tumbuhkan pohon: cabang bertingkat → ranting → daun di ujung ranting
const grow = (R: Rn, at: V3, H: number, wood: IM[], leaves: IM[], dens: number, col: string) => {
  const bc = new THREE.Color('#FFFFFF');
  const seg = (a: THREE.Vector3, d: THREE.Vector3, L: number, r: number, lv: number) => {
    const n = lv === 0 ? 4 : lv === 1 ? 3 : 2; let p = a.clone(), dir = d.clone(); for (let i = 0; i < n; i++) { const l = L / n; dir.add(new THREE.Vector3(R(-1, 1), R(-0.25, 0.5), R(-1, 1)).multiplyScalar(lv === 0 ? 0.10 : 0.24)).normalize(); const r0 = r * (1 - (i / n) * 0.5); wood.push({p: p.clone().addScaledVector(dir, l / 2).toArray() as V3, q: qTo(dir), s: [r0, l * 1.06, r0], c: bc.clone().multiplyScalar(R(0.7, 1.1))}); p = p.clone().addScaledVector(dir, l);
      if (lv < 2 && (lv > 0 || i >= 1)) { const m = lv === 0 ? 3 : 2; for (let k = 0; k < m; k++) { const az = R(0, 6.283), nd = dir.clone().multiplyScalar(0.55).add(new THREE.Vector3(Math.cos(az), R(0.1, 0.7), Math.sin(az))).normalize(); seg(p, nd, L * R(0.42, 0.62), r0 * 0.5, lv + 1); } }
      if (lv === 2) for (let k = 0; k < 5; k++) { const td = dir.clone().add(new THREE.Vector3(R(-1, 1), R(-0.4, 0.8), R(-1, 1))).normalize(), tl = R(0.14, 0.34) * H * 0.28; wood.push({p: p.clone().addScaledVector(td, tl / 2).toArray() as V3, q: qTo(td), s: [0.006, tl, 0.006], c: bc});
        for (let z = 0; z < 7 * dens; z++) { const ld = td.clone().multiplyScalar(0.5).add(new THREE.Vector3(R(-1, 1), R(-0.9, 0.5), R(-1, 1))).normalize(), lp = p.clone().addScaledVector(td, tl * R(0.25, 1.05)).add(new THREE.Vector3(R(-0.1, 0.1), R(-0.08, 0.1), R(-0.1, 0.1))); const sh = 0.62 + 0.5 * Math.min(1, Math.max(0, (lp.y - at[1]) / (H * 1.3))); leaves.push({p: lp.toArray() as V3, q: qLeaf(ld, R(0, 6.28)), s: R(0.15, 0.34) * (0.7 + H * 0.12), c: tint(col, R, 0.24, 0.035).multiplyScalar(sh)}); } } } };
  seg(new THREE.Vector3(...at), new THREE.Vector3(R(-0.12, 0.12), 1, R(-0.12, 0.12)).normalize(), H, 0.05 * H * 0.42, 0);
};
export type Rect = [number, number, number, number]; // x0, x1, z0, z1 = tapak rumah (dikosongkan)
type Gen = {wood: IM[]; leaves: IM[]; banana: IM[]; grass: IM[]; fern: IM[]; rocks: IM[]; bush: IM[]};
const gen = (key: string, R4: Rect, seed: number, o: {trees?: number; grass?: number; bushes?: number; y?: number; clear?: Rect[]; holes?: Rect[]}): Gen => {
  const inR = (x: number, z: number, L: Rect[] | undefined, m: number) => !!L?.some(([a, b, c, d]) => x > a - m && x < b + m && z > c - m && z < d + m); // clear = jalur kamera (tanpa pohon/perdu), holes = bangunan lain
  const R = rng(seed), g: Gen = {wood: [], leaves: [], banana: [], grass: [], fern: [], rocks: [], bush: []}; const [x0, x1, z0, z1] = R4, y = o.y ?? -0.1; void key;
  const ring = (d0: number, d1: number): [number, number] => { const d = R(d0, d1), w = x1 - x0 + 2 * d, h = z1 - z0 + 2 * d; let t = R(0, 2 * (w + h)); if (t < w) return [x0 - d + t, z0 - d]; t -= w; if (t < h) return [x1 + d, z0 - d + t]; t -= h; if (t < w) return [x1 + d - t, z1 + d]; t -= w; return [x0 - d, z1 + d - t]; };
  const nt = o.trees ?? 15; for (let i = 0; i < nt; i++) { const t = (i + R(0.2, 0.8)) / nt, dd = R(1.5, 5.5), w = x1 - x0 + 2 * dd, h = z1 - z0 + 2 * dd; let u = t * 2 * (w + h); let p: [number, number]; if (u < w) p = [x0 - dd + u, z0 - dd]; else if ((u -= w) < h) p = [x1 + dd, z0 - dd + u]; else if ((u -= h) < w) p = [x1 + dd - u, z1 + dd]; else p = [x0 - dd, z1 + dd - (u - w)]; if (inR(p[0], p[1], o.clear, 1.6) || inR(p[0], p[1], o.holes, 1.2)) continue; grow(R, [p[0], y, p[1]], R(2.0, 3.4), g.wood, g.leaves, 1, GREEN[i % 5]); }
  for (let i = 0; i < 7; i++) { const [bx, bz] = ring(1.75, 3.6), n = 9; if (inR(bx, bz, o.clear, 1.7) || inR(bx, bz, o.holes, 1.8)) continue; const hh = R(1.5, 2.4); const col = tint('#7FA84E', R, 0.12, 0.02); g.wood.push({p: [bx, y + hh / 2, bz], s: [0.085, hh, 0.085], c: new THREE.Color('#B9C98A')}); for (let k = 0; k < n; k++) { const a = k * 2.4 + R(0, 0.5), til = R(0.25, 1.05), d = new THREE.Vector3(Math.cos(a) * Math.sin(til), Math.cos(til), Math.sin(a) * Math.sin(til)).normalize(); const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), d, new THREE.Vector3().crossVectors(new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), d))); g.banana.push({p: [bx, y + hh, bz], q, s: R(1.3, 1.9), c: col.clone().multiplyScalar(R(0.72, 1.12))}); } }
  for (let i = 0; i < (o.bushes ?? 26); i++) { const [bx, bz] = ring(0.35, 2.4), r = R(0.35, 0.75), col = GREEN[i % 5]; if (inR(bx, bz, o.clear, 0.5) || inR(bx, bz, o.holes, 0.6)) continue; for (let k = 0; k < 130; k++) { const a = R(0, 6.283), b = Math.acos(R(-0.15, 1)), d = new THREE.Vector3(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)); const rr = r * R(0.55, 1.05); g.bush.push({p: [bx + d.x * rr, y + 0.1 + d.y * rr * 0.9 + r * 0.25, bz + d.z * rr], q: qLeaf(d.clone().add(new THREE.Vector3(R(-0.7, 0.7), R(-0.5, 0.6), R(-0.7, 0.7))).normalize(), R(0, 6.28)), s: R(0.10, 0.24), c: tint(col, R, 0.25, 0.04).multiplyScalar(0.5 + 0.6 * (rr / r) * (0.5 + 0.5 * d.y))}); } }
  for (let i = 0; i < (o.grass ?? 5200); i++) { const near = R() < 0.55, [bx, bz] = near ? ring(0.02, 1.1) : ring(0.3, 7); if (inR(bx, bz, o.holes, 0)) continue; const a = R(0, 6.283), lean = R(0.02, 0.5); g.grass.push({p: [bx, y, bz], q: qLeaf(new THREE.Vector3(Math.cos(a) * lean, 1, Math.sin(a) * lean).normalize(), R(0, 6.28)), s: [R(0.7, 1.5) * 0.5, R(0.10, 0.34) * (near ? 1 : 1.3), 0.3], c: tint(rnd(i) > 0.82 ? '#A9A85A' : '#6E9A48', R, 0.25, 0.03)}); }
  for (let i = 0; i < 34; i++) { const [bx, bz] = ring(0.08, 1.4); if (inR(bx, bz, o.holes, 0.1)) continue; for (let k = 0; k < 8; k++) { const a = k * 0.785 + R(0, 0.6), l = R(0.4, 1.0); g.fern.push({p: [bx, y, bz], q: qLeaf(new THREE.Vector3(Math.cos(a) * l, 1, Math.sin(a) * l).normalize(), -a), s: R(0.24, 0.5), c: tint('#5B8C43', R, 0.2, 0.03)}); } }
  for (let i = 0; i < 260; i++) { const [bx, bz] = R() < 0.6 ? ring(0.02, 0.7) : ring(0.3, 5); if (inR(bx, bz, o.holes, 0)) continue; const s = Math.pow(R(), 2.2) * 0.16 + 0.025; g.rocks.push({p: [bx, y + s * 0.2, bz], r: [R(0, 6), R(0, 6), R(0, 6)], s: [s * R(0.8, 1.4), s * R(0.55, 0.9), s], c: new THREE.Color('#ffffff').multiplyScalar(R(0.7, 1.2))}); }
  return g;
};
const gc = new Map<string, Gen>();
// batu tak beraturan
export const rockGeo = (k = 0) => mg('batu' + k, () => { const g = new THREE.IcosahedronGeometry(1, 2), a = g.getAttribute('position') as THREE.BufferAttribute, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).normalize(); const n = 1 + 0.16 * Math.sin(v.x * 4.1 + k * 2 + v.y * 2.3) + 0.12 * Math.sin(v.y * 5.3 + k + v.z * 3.1) + 0.07 * Math.sin(v.z * 9.7 + v.x * 7 + k * 5); v.multiplyScalar(n); a.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; });
export const Garden: React.FC<{k: string; rect: Rect; seed?: number; trees?: number; grass?: number; bushes?: number; y?: number; ground?: boolean; clear?: Rect[]; holes?: Rect[]}> = ({k, rect, seed = 1, trees, grass, bushes, y = -0.1, ground = true, clear, holes}) => {
  let g = gc.get(k); if (!g) { g = gen(k, rect, seed, {trees, grass, bushes, y, clear, holes}); gc.set(k, g); } const q = g; const wd = mat('#ffffff', {sf: bark(), box: 0.5, rough: 0.95, env: 0.3, wx: [0, 0, 0.35]});
  const cx = (rect[0] + rect[1]) / 2, cz = (rect[2] + rect[3]) / 2;
  return <group>
    {ground ? <mesh rotation={[-Math.PI / 2, 0, 0]} position={[cx, y - 0.005, cz]} geometry={mg('tanah', () => { const p = new THREE.PlaneGeometry(36, 36, 72, 72), u = p.getAttribute('uv') as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 22.5, u.getY(i) * 22.5); return p; })} material={mat('#ffffff', {sf: soil(), rough: 0.95, env: 0.25, wx: [0.3, 0, 0.4]})} receiveShadow /> : null}
    <Inst k={k + 'w'} g={G.cyl(0.8, 1, 1, 7, true)} m={wd} f={() => q.wood} recv={false} />
    <Inst k={k + 'l'} g={LEAF.mangga()} m={leafMat(1, 1)} f={() => q.leaves} />
    <Inst k={k + 'p'} g={LEAF.pisang()} m={leafMat(0.5, 1)} f={() => q.banana} />
    <Inst k={k + 'b'} g={LEAF.mangga()} m={leafMat(1, 1)} f={() => q.bush} />
    <Inst k={k + 'g'} g={LEAF.rumput()} m={leafMat(1.6, 0)} f={() => q.grass} />
    <Inst k={k + 'f'} g={LEAF.pakis()} m={leafMat(0.8, 1)} f={() => q.fern} />
    <Inst k={k + 'r'} g={rockGeo(1)} m={mat('#ffffff', {sf: stone('kerikil', '#8C8F94', {moss: 0.35}), box: 0.5, rough: 0.9, env: 0.3})} f={() => q.rocks} />
  </group>;
};
// sulur sirih menggantung dari tepi atas tembok: titik a → b (di muka tembok), n = arah keluar tembok
export const Vine: React.FC<{k: string; a: V3; b: V3; n: V3; seed?: number; dens?: number; drop?: number; cast?: boolean}> = ({k, a, b, n, seed = 5, dens = 1, drop = 0.5, cast = true}) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const f = (wood: boolean) => { const R = rng(seed), W: IM[] = [], V: IM[] = []; const N = new THREE.Vector3(...n), D = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); const strands = Math.round(L * 7 * dens);
    for (let i = 0; i < strands; i++) { const t = R(), clump = 0.5 + 0.5 * Math.sin(t * L * 3.1 + seed * 1.7); const len = drop * (0.15 + clump * clump * R(0.4, 1.25)); let p = new THREE.Vector3(...a).addScaledVector(D, t * L).addScaledVector(N, R(0.005, 0.03)); p.y += R(0, 0.06); let dir = new THREE.Vector3(0, -1, 0).addScaledVector(D, R(-0.5, 0.5)).normalize(); const st = 0.055, m = Math.max(2, Math.round(len / st));
      for (let j = 0; j < m; j++) { dir.addScaledVector(D, R(-0.35, 0.35)).normalize(); W.push({p: p.clone().addScaledVector(dir, st / 2).toArray() as V3, q: qTo(dir), s: [0.0032, st * 1.1, 0.0032], c: new THREE.Color('#7A8A4E')}); p = p.clone().addScaledVector(dir, st); const m2 = R() < 0.75 ? 2 : 1; for (let z = 0; z < m2; z++) { const ld = new THREE.Vector3(0, R(-1.1, -0.1), 0).addScaledVector(D, R(-1, 1)).addScaledVector(N, R(0.15, 0.7)).normalize(); const X = new THREE.Vector3().crossVectors(ld, N).normalize(), Z = new THREE.Vector3().crossVectors(X, ld); const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, ld, Z)); V.push({p: p.clone().addScaledVector(N, R(0.005, 0.03)).toArray() as V3, q, s: R(0.045, 0.095), c: tint(R() > 0.86 ? '#B9B65A' : ['#5E9147', '#4B7D3F', '#78A24E'][Math.floor(R(0, 3))], R, 0.22, 0.03).multiplyScalar(R(0.72, 1.1))}); } } }
    return wood ? W : V; };
  return <group><Inst k={k + 'vw'} g={G.cyl(1, 1, 1, 5, true)} m={mat('#ffffff', {rough: 0.9})} f={() => f(true)} /><Inst k={k + 'vl'} g={LEAF.sirih()} m={leafMat(0.5, 1)} f={() => f(false)} cast={cast} /></group>; };
// rumpun kecil pakis/rumput di kaki tembok lembap
export const Tuft: React.FC<{k: string; at: V3[]; seed?: number; s?: number; fern?: boolean}> = ({k, at, seed = 2, s = 1, fern = false}) => <Inst k={'tuft' + k} g={fern ? LEAF.pakis() : LEAF.rumput()} m={leafMat(0.9, fern ? 1 : 0)} cast f={() => { const R = rng(seed), L: IM[] = []; at.forEach((p) => { for (let i = 0; i < (fern ? 7 : 16); i++) { const a = R(0, 6.283), l = R(0.1, fern ? 1.1 : 0.7); L.push({p: [p[0] + R(-0.03, 0.03) * s, p[1], p[2] + R(-0.03, 0.03) * s], q: qLeaf(new THREE.Vector3(Math.cos(a) * l, 1, Math.sin(a) * l).normalize(), -a), s: fern ? R(0.07, 0.15) * s : [R(0.2, 0.4) * s, R(0.05, 0.13) * s, 0.12 * s], c: tint(fern ? '#5B8C43' : '#7FA24C', R, 0.22, 0.03)}); } }); return L; }} />;
