// Geometri bersama + pembuat bentuk halus: tabung dinamis (lengan/kaki), badan lathe, SDF -> mesh (surface nets) untuk tangan & kaki.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three-stdlib';

export type V3 = [number, number, number];
const memo = new Map<string, THREE.BufferGeometry>();
export const mg = <T extends THREE.BufferGeometry>(k: string, f: () => T): T => {
  let g = memo.get(k) as T | undefined;
  if (!g) { g = f(); memo.set(k, g); }
  return g;
};
export const G = {
  sphere: (seg = 32) => mg('sph' + seg, () => new THREE.SphereGeometry(1, seg, Math.round(seg * 0.66))),
  box: () => mg('box', () => new THREE.BoxGeometry(1, 1, 1)),
  // kotak satuan yang dipetak ±0.4 m setelah diskala: swangle kadang membuang segitiga raksasa yang menembus ke belakang kamera
  boxS: (s: V3) => { const n = s.map((v) => Math.min(16, Math.max(1, Math.ceil(Math.abs(v) / 0.4)))); return n[0] * n[1] * n[2] === 1 ? G.box() : mg(`box${n}`, () => new THREE.BoxGeometry(1, 1, 1, n[0], n[1], n[2])); },
  // kotak membulat dengan ukuran ASLI (radius tidak ikut ter-scale)
  rbox: (w: number, h: number, d: number, r = 0.03, seg = 3) => mg(`rb${w}|${h}|${d}|${r}|${seg}`, () => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.01, h / 2.01, d / 2.01))),
  cyl: (top: number, bot: number, h: number, seg = 28, open = false) => mg(`cy${top}|${bot}|${h}|${seg}|${open}`, () => new THREE.CylinderGeometry(top, bot, h, seg, 1, open)),
  cap: (r: number, l: number, seg = 14) => mg(`cp${r}|${l}|${seg}`, () => new THREE.CapsuleGeometry(r, l, 6, seg)),
  torus: (r: number, t: number, seg = 32, arc = Math.PI * 2, ts = 10) => mg(`to${r}|${t}|${seg}|${arc}|${ts}`, () => new THREE.TorusGeometry(r, t, ts, seg, arc)),
  plane: (w = 1, h = 1, sx = Math.min(24, Math.max(1, Math.ceil(w / 0.4))), sy = Math.min(24, Math.max(1, Math.ceil(h / 0.4)))) => mg(`pl${w}|${h}|${sx}|${sy}`, () => new THREE.PlaneGeometry(w, h, sx, sy)),
  circle: (r = 1, seg = 40) => mg(`ci${r}|${seg}`, () => new THREE.CircleGeometry(r, seg)),
  lathe: (k: string, pts: Array<[number, number]>, seg = 40) => mg('la' + k, () => {
    const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
    return new THREE.LatheGeometry(c.getPoints(pts.length * 6).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), seg);
  }),
  // lathe bersudut (tanpa penghalusan)
  latheHard: (k: string, pts: Array<[number, number]>, seg = 40) => mg('lh' + k, () => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg)),
  extrude: (k: string, shape: () => THREE.Shape, depth: number, bevel = 0) => mg('ex' + k, () => new THREE.ExtrudeGeometry(shape(), {depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 16})),
  custom: mg,
};

// ---- tabung dinamis sepanjang titik (Catmull) dengan radius per posisi; dipakai lengan & kaki yang berubah tiap frame
export type TubeOpts = {seg?: number; rad?: number; r: (t: number) => number; from?: number; to?: number; capStart?: boolean; capEnd?: boolean; squash?: (t: number) => number; ref?: THREE.Vector3; repU?: number; repV?: number};
const T0 = new THREE.Vector3(), NN = new THREE.Vector3(), BB = new THREE.Vector3(), PP = new THREE.Vector3();
export const tubeGeo = (curve: THREE.Curve<THREE.Vector3>, o: TubeOpts, out?: THREE.BufferGeometry) => {
  const seg = o.seg ?? 22, rad = o.rad ?? 16, a = o.from ?? 0, b = o.to ?? 1;
  const capN = 4;
  const rings: Array<{t: number; k: number; off: number; ny: number}> = [];
  if (o.capStart) for (let i = 0; i < capN; i++) { const th = (Math.PI / 2) * (1 - i / capN); rings.push({t: a, k: Math.cos(th), off: -Math.sin(th), ny: -Math.sin(th)}); }
  for (let i = 0; i <= seg; i++) rings.push({t: a + ((b - a) * i) / seg, k: 1, off: 0, ny: 0});
  if (o.capEnd) for (let i = 1; i <= capN; i++) { const th = (Math.PI / 2) * (i / capN); rings.push({t: b, k: Math.cos(th), off: Math.sin(th), ny: Math.sin(th)}); }
  const n = rings.length, vc = n * (rad + 1);
  const g = out ?? new THREE.BufferGeometry();
  let pos = g.getAttribute('position') as THREE.BufferAttribute | undefined;
  if (!pos || pos.count !== vc) {
    pos = new THREE.BufferAttribute(new Float32Array(vc * 3), 3); g.setAttribute('position', pos);
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(vc * 3), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(vc * 2), 2));
    const idx: number[] = [];
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < rad; j++) { const p = i * (rad + 1) + j, q = p + rad + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); }
    g.setIndex(idx);
  }
  const nor = g.getAttribute('normal') as THREE.BufferAttribute, uv = g.getAttribute('uv') as THREE.BufferAttribute;
  // rangka: vektor acuan diproyeksikan (stabil, tidak terpuntir antar frame)
  const ref = o.ref ?? new THREE.Vector3(0, 0, 1);
  let prevN: THREE.Vector3 | null = null;
  for (let i = 0; i < n; i++) {
    const R = rings[i];
    curve.getPoint(R.t, PP); curve.getTangent(R.t, T0).normalize();
    if (!prevN) { NN.copy(ref).addScaledVector(T0, -ref.dot(T0)); if (NN.lengthSq() < 1e-4) NN.set(1, 0, 0).addScaledVector(T0, -T0.x); } else NN.copy(prevN).addScaledVector(T0, -prevN.dot(T0));
    NN.normalize(); prevN = NN.clone(); BB.crossVectors(T0, NN);
    const rr = o.r(R.t), sq = o.squash ? o.squash(R.t) : 1;
    const cy = Math.sqrt(Math.max(0, 1 - R.ny * R.ny));
    for (let j = 0; j <= rad; j++) {
      const th = (j / rad) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), id = i * (rad + 1) + j;
      const nx = NN.x * c + BB.x * s, ny = NN.y * c + BB.y * s, nz = NN.z * c + BB.z * s;
      const k = rr * R.k;
      pos.setXYZ(id, PP.x + (NN.x * c * sq + BB.x * s) * k + T0.x * R.off * rr, PP.y + (NN.y * c * sq + BB.y * s) * k + T0.y * R.off * rr, PP.z + (NN.z * c * sq + BB.z * s) * k + T0.z * R.off * rr);
      nor.setXYZ(id, nx * cy + T0.x * R.ny, ny * cy + T0.y * R.ny, nz * cy + T0.z * R.ny);
      uv.setXY(id, (j / rad) * (o.repU ?? 1), R.t * (o.repV ?? 1));
    }
  }
  pos.needsUpdate = nor.needsUpdate = uv.needsUpdate = true;
  g.computeBoundingSphere();
  return g;
};
// IK dua ruas: titik siku/lutut dari pangkal A ke target B dengan arah tekuk `pole`
export const ik2 = (A: THREE.Vector3, B: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3) => {
  const d = B.clone().sub(A); let L = d.length(); const max = (l1 + l2) * 0.999;
  const end = B.clone();
  if (L > max) { end.copy(A).addScaledVector(d.normalize(), max); L = max; }
  const dir = end.clone().sub(A).normalize();
  const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const p = pole.clone().addScaledVector(dir, -pole.dot(dir));
  if (p.lengthSq() < 1e-6) p.set(0, 0, 1); p.normalize();
  return {mid: A.clone().addScaledVector(dir, x).addScaledVector(p, h), end};
};
// kurva lengan/kaki: lurus-tekuk-lurus dengan sudut dibulatkan (gaya "mie" lembut referensi)
export const limbCurve = (A: THREE.Vector3, M: THREE.Vector3, B: THREE.Vector3, round = 0.55) => {
  const p1 = A.clone().lerp(M, 1 - round), p2 = B.clone().lerp(M, 1 - round);
  const c = new THREE.CatmullRomCurve3([], false, 'centripetal');
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 4; i++) pts.push(A.clone().lerp(p1, i / 4));
  for (let i = 1; i <= 8; i++) { const t = i / 9; pts.push(new THREE.Vector3().addScaledVector(p1, (1 - t) * (1 - t)).addScaledVector(M, 2 * t * (1 - t)).addScaledVector(p2, t * t)); }
  for (let i = 0; i <= 4; i++) pts.push(p2.clone().lerp(B, i / 4));
  c.points = pts;
  return c;
};

// ---- SDF -> mesh (naive surface nets) : bentuk organik menyatu (tangan, kaki, sandal)
export type SDF = (x: number, y: number, z: number) => number;
export const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
export const sdCap = (x: number, y: number, z: number, a: V3, b: V3, ra: number, rb = ra) => {
  const px = x - a[0], py = y - a[1], pz = z - a[2], bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2];
  const h = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz + 1e-12)));
  return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - (ra + (rb - ra) * h);
};
export const sdEll = (x: number, y: number, z: number, c: V3, r: V3) => {
  const px = (x - c[0]) / r[0], py = (y - c[1]) / r[1], pz = (z - c[2]) / r[2];
  const k0 = Math.hypot(px, py, pz), k1 = Math.hypot(px / r[0], py / r[1], pz / r[2]);
  return k1 < 1e-9 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1;
};
export const sdBox = (x: number, y: number, z: number, c: V3, h: V3, r: number) => {
  const qx = Math.abs(x - c[0]) - h[0] + r, qy = Math.abs(y - c[1]) - h[1] + r, qz = Math.abs(z - c[2]) - h[2] + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
};
export const sdfMesh = (key: string, f: SDF, lo: V3, hi: V3, cell: number) => mg('sdf' + key + cell, () => {
  const nx = Math.ceil((hi[0] - lo[0]) / cell) + 1, ny = Math.ceil((hi[1] - lo[1]) / cell) + 1, nz = Math.ceil((hi[2] - lo[2]) / cell) + 1;
  const v = new Float32Array(nx * ny * nz), I = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) v[I(i, j, k)] = f(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
  const vid = new Int32Array(nx * ny * nz).fill(-1), P: number[] = [], N: number[] = [], idx: number[] = [];
  const e = cell * 0.35;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let sx = 0, sy = 0, sz = 0, c = 0;
    const at = (a: number, b: number, d: number) => v[I(i + a, j + b, k + d)];
    const edge = (a: V3, b: V3) => { const va = at(...a), vb = at(...b); if (va < 0 === vb < 0) return; const t = va / (va - vb); sx += a[0] + (b[0] - a[0]) * t; sy += a[1] + (b[1] - a[1]) * t; sz += a[2] + (b[2] - a[2]) * t; c++; };
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { edge([0, a, b], [1, a, b]); edge([a, 0, b], [a, 1, b]); edge([a, b, 0], [a, b, 1]); }
    if (!c) continue;
    const x = lo[0] + (i + sx / c) * cell, y = lo[1] + (j + sy / c) * cell, z = lo[2] + (k + sz / c) * cell;
    vid[I(i, j, k)] = P.length / 3; P.push(x, y, z);
    const gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1;
    N.push(gx / l, gy / l, gz / l);
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const a = v[I(i, j, k)] < 0;
    if (a !== v[I(i + 1, j, k)] < 0) quad(vid[I(i, j - 1, k - 1)], vid[I(i, j, k - 1)], vid[I(i, j, k)], vid[I(i, j - 1, k)], !a);
    if (a !== v[I(i, j + 1, k)] < 0) quad(vid[I(i - 1, j, k - 1)], vid[I(i - 1, j, k)], vid[I(i, j, k)], vid[I(i, j, k - 1)], !a);
    if (a !== v[I(i, j, k + 1)] < 0) quad(vid[I(i - 1, j - 1, k)], vid[I(i, j - 1, k)], vid[I(i, j, k)], vid[I(i - 1, j, k)], !a);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((P.length / 3) * 2), 2));
  g.setIndex(idx);
  return g;
});
export const v3 = (a: V3 | THREE.Vector3) => (a instanceof THREE.Vector3 ? a.clone() : new THREE.Vector3(a[0], a[1], a[2]));
export const rad = (d: number) => (d * Math.PI) / 180;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
