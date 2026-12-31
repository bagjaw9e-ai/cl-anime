// Rambut = cangkang di atas bola kepala: garis rambut bergerigi digambar di tekstur (alpha), ketebalan dari fungsi (az, el).
import * as THREE from 'three';
import {ctex, mul} from '../tex';
import {mg, rnd} from '../geo';

type Tab = Array<[number, number]>;
const interp = (t: Tab, a: number) => { if (a <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (a <= t[i][0]) { const [x0, y0] = t[i - 1], [x1, y1] = t[i]; const k = (a - x0) / (x1 - x0 || 1); return y0 + (y1 - y0) * (k * k * (3 - 2 * k)); } return t[t.length - 1][1]; };
const sym = (t: Tab): Tab => [...t.slice().reverse().map(([a, e]) => [-a, e] as [number, number]), ...t];
const g2 = (x: number, s: number) => Math.exp(-(x * x) / (2 * s * s));
const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export type HairStyle = 'arga' | 'bimo' | 'nisa' | 'dedi' | 'jenggot';
type Def = {lo: (az: number) => number; hi?: (az: number) => number; th: (az: number, el: number, d: number) => number; col: string; vary: number; skew: number; jag: number};
const LO: Record<string, Tab> = {
  arga: [[-180, -30], [-132, -28], [-108, -16], [-94, 2], [-84, 4], [-77, 2], [-71, 14], [-62, 27], [-48, 37], [-37, 45], [-31, 44], [-22, 34], [0, 28], [24, 26], [44, 27], [57, 25], [66, 16], [73, 3], [82, 2], [93, 3], [107, -14], [132, -28], [180, -30]],
  bimo: sym([[0, 66], [4, 56], [12, 43], [26, 31], [42, 22], [58, 12], [72, 0], [84, -9], [98, -13], [112, -26], [140, -34], [180, -36]]),
  nisa: [[-180, -50], [-120, -48], [-100, -38], [-88, -26], [-76, -6], [-64, 9], [-46, 21], [-24, 32], [2, 43], [20, 54], [26, 56], [32, 48], [46, 32], [62, 13], [74, -4], [88, -26], [102, -38], [122, -48], [180, -50]],
  dedi: sym([[0, 40], [50, 34], [62, 24], [72, 14], [80, 2], [92, -2], [104, -8], [118, -20], [150, -25], [180, -26]]),
};
const DEF: Record<HairStyle, Def> = {
  arga: {lo: (a) => interp(LO.arga, a), col: '#211C20', vary: 0.5, skew: 0.25, jag: 2.6,
    th: (a, e) => 0.052 + 0.055 * ss(30, 72, e) + 0.1 * g2(a - 14, 38) * g2(e - 44, 17) - 0.05 * g2(a + 33, 5) * ss(44, 54, e) * (1 - ss(74, 86, e))},
  bimo: {lo: (a) => interp(LO.bimo, a), col: '#1B1A24', vary: 0.55, skew: 0, jag: 2.2,
    th: (a, e) => 0.062 + 0.036 * ss(30, 70, e) + 0.085 * g2(Math.abs(a) - 38, 26) * g2(e - 38, 24) + 0.03 * g2(Math.abs(a) - 80, 26) * g2(e - 5, 26) - 0.065 * g2(a, 4.5) * ss(50, 60, e) * (1 - ss(78, 88, e))},
  nisa: {lo: (a) => interp(LO.nisa, a), col: '#3B2822', vary: 0.5, skew: -0.2, jag: 1.8,
    th: (a, e) => 0.056 + 0.03 * ss(20, 70, e) + 0.05 * g2(a + 34, 34) * g2(e - 34, 20) + 0.03 * g2(a - 58, 24) * g2(e - 22, 24) + 0.028 * ss(90, 150, Math.abs(a)) * g2(e + 8, 40) - 0.045 * g2(a - 24, 4) * ss(54, 62, e) * (1 - ss(78, 88, e))},
  dedi: {lo: (a) => interp(LO.dedi, a), col: '#B9B7B2', vary: 0.3, skew: 0, jag: 2.6, th: () => 0.03},
  // jenggot putih pendek: pita dari cambang ke dagu
  jenggot: {lo: (a) => -69 + 45 * Math.pow(Math.min(1, Math.abs(a) / 84), 2.6), hi: (a) => (Math.abs(a) > 84 ? -90 : -37 + 40 * Math.pow(Math.abs(a) / 84, 2.2)), col: '#EFEDE6', vary: 0.16, skew: 0, jag: 2.4,
    th: (a, e, d) => 0.012 + 0.05 * g2(a, 46) * g2(e + 50, 14)},
};
const PX = 2048 / 360;
export const hairTex = (st: HairStyle) => ctex('hair' + st, 2048, 1024, (c) => {
  const D = DEF[st]; c.lineCap = 'round';
  const X = (a: number) => (a + 180) * PX, Y = (e: number) => (90 - e) * PX;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < 1900; i++) {
    const a = -181 + (i / 1900) * 362 + (rnd(i * 3 + pass) - 0.5) * 0.6; const lo = D.lo(Math.max(-180, Math.min(180, a))), hi = D.hi ? D.hi(a) : 91;
    if (hi <= lo) continue;
    const j = (rnd(i * 7 + pass * 91) - 0.35) * D.jag, k = pass ? 1 + (rnd(i * 11 + 5) - 0.42) * D.vary * 1.3 : 0.86;
    c.strokeStyle = mul(D.col, k); c.lineWidth = pass ? 0.9 + rnd(i * 13) * 1.9 : 4.2; c.globalAlpha = pass ? 0.75 : 1;
    const y0 = D.hi ? hi + (rnd(i * 17 + pass) - 0.4) * D.jag : 91, y1 = lo + j;
    if (pass) { // helai pendek bertumpuk → serat rambut terlihat saat close-up
      const L = 14 + rnd(i * 19) * 30; for (let y = y0 - rnd(i * 23) * L; y > y1; y -= L * 1.35) { const e = Math.max(y1, y - L); c.beginPath(); c.moveTo(X(a), Y(y)); c.lineTo(X(a + (y - e) * D.skew * 0.12), Y(e)); c.stroke(); }
    } else { c.beginPath(); c.moveTo(X(a), Y(y0)); c.lineTo(X(a), Y(y1)); c.stroke(); }
  }
  c.globalAlpha = 1;
});
const dir = (a: number, e: number) => { const A = (a * Math.PI) / 180, E = (e * Math.PI) / 180; return new THREE.Vector3(Math.sin(A) * Math.cos(E), Math.sin(E), Math.cos(A) * Math.cos(E)); };
export const hairGeo = (st: HairStyle) => mg('hairg' + st, () => {
  const D = DEF[st], nx = 144, ny = 84;
  const rad = (a: number, e: number) => { const aa = ((a + 540) % 360) - 180; const lo = D.lo(aa); const edge = ss(lo - 2, lo + 10, e); return 1 + 0.012 + D.th(aa, e, e - lo) * (0.72 + 0.28 * edge); };
  const P = (a: number, e: number) => dir(a, e).multiplyScalar(rad(a, e));
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const a = -180 + (360 * i) / nx, e = -80 + (170 * j) / ny; const p = P(a, e);
    const du = P(a + 1, Math.min(e, 88)).sub(P(a - 1, Math.min(e, 88))), dv = P(a, Math.min(e + 1, 90)).sub(P(a, e - 1));
    const n = e > 86 ? new THREE.Vector3(0, 1, 0) : du.cross(dv).normalize();
    pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); uv.push(i / nx, (e + 90) / 180);
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const p = j * (nx + 1) + i, q = p + nx + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
});
// potongan bola untuk wajah (radius 1.004), uv 0..1
export const facePatch = (AZ: number, EL: number) => mg(`facep${AZ}|${EL}`, () => {
  const nx = 48, ny = 36, pos: number[] = [], uv: number[] = [], idx: number[] = [], nor: number[] = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const p = dir(-AZ + (2 * AZ * i) / nx, -EL + (2 * EL * j) / ny); nor.push(p.x, p.y, p.z); pos.push(p.x * 1.004, p.y * 1.004, p.z * 1.004); uv.push(i / nx, j / ny); }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const p = j * (nx + 1) + i, q = p + nx + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
});
// topi lipatan koran (perahu terbalik): pita bawah melingkari kepala, puncak memanjang kiri-kanan
export const paperHat = () => mg('phat', () => {
  const n = 72, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const rows = 9;
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= n; i++) {
    const t = j / rows, a = (i / n) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
    const pk = Math.pow(Math.abs(ca), 1.15); const H = 0.98 - 0.72 * pk; // puncak tengah, turun ke samping
    const bx = 1.0 * ca, bz = 0.98 * sa; const wob = 0.012 * Math.sin(a * 5 + 1) * (1 - t);
    const x = bx * (1 + 0.09 * t) * (1 + wob), z = bz * (1 - Math.pow(t, 1.25)) + 0.018 * Math.sign(sa) * t, y = H * t;
    pos.push(x, y, z); uv.push((i / n) * 2, t * 0.8 + 0.05);
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const p = j * (n + 1) + i, q = p + n + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
});
export const paperBand = () => mg('pband', () => {
  const n = 72, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const prof: Array<[number, number]> = [[1.0, 0], [1.045, 0.0], [1.075, 0.3], [1.05, 0.31]];
  prof.forEach(([r, y], j) => { for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; const w = 1 + 0.01 * Math.sin(a * 4); pos.push(Math.cos(a) * r * w, y + 0.05 * Math.pow(Math.abs(Math.cos(a)), 6) * (y > 0.1 ? 1 : 0), Math.sin(a) * r * 0.98 * w); uv.push((i / n) * 3, 0.1 + (j / 3) * 0.3); } });
  for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const p = j * (n + 1) + i, q = p + n + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
});
