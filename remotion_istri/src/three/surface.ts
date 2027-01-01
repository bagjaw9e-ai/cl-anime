// Permukaan prosedural dari noise (tanpa foto): setiap bahan dihitung sebagai peta TINGGI, lalu diturunkan jadi warna + normal map + kekasaran.
// Lumut, noda, retak, cat mengelupas ikut dihitung di sini. Semua deterministik (tabel acak berbenih) dan menyambung mulus (tileable).
import * as THREE from 'three';

const LUT = new Float32Array(65536); { let s = 0x2f6bd8; for (let i = 0; i < 65536; i++) { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; LUT[i] = ((t ^ (t >>> 14)) >>> 0) / 4294967296; } }
export const h2 = (i: number, j: number, s: number) => LUT[((i + s * 37) & 255) | (((j + s * 91) & 255) << 8)];
const md = (a: number, n: number) => { const r = a % n; return r < 0 ? r + n : r; };
// value noise berulang tiap px × py sel
export const vn = (x: number, y: number, px: number, py: number, s: number) => {
  const X = Math.floor(x), Y = Math.floor(y); let fx = x - X, fy = y - Y; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  const x0 = md(X, px), x1 = (x0 + 1) % px, y0 = md(Y, py), y1 = (y0 + 1) % py;
  const a = h2(x0, y0, s), b = h2(x1, y0, s), c = h2(x0, y1, s), d = h2(x1, y1, s);
  return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
};
export const fbm = (u: number, v: number, fx: number, fy: number, oct: number, s: number) => { let r = 0, a = 0.5, t = 0; for (let i = 0; i < oct; i++) { r += vn(u * fx, v * fy, fx, fy, s + i * 7) * a; t += a; a *= 0.5; fx *= 2; fy *= 2; } return r / t; };
// sel acak: W1/W2 = jarak terdekat 1 & 2, WI = nomor sel
export let W1 = 0, W2 = 0, WI = 0;
export const cell = (u: number, v: number, fx: number, fy: number, s: number) => {
  const x = u * fx, y = v * fy, X = Math.floor(x), Y = Math.floor(y); W1 = W2 = 9;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const cx = md(X + i, fx), cy = md(Y + j, fy); const dx = X + i + h2(cx, cy, s) - x, dy = Y + j + h2(cx, cy, s + 3) - y; const d = Math.sqrt(dx * dx + dy * dy); if (d < W1) { W2 = W1; W1 = d; WI = h2(cx, cy, s + 5); } else if (d < W2) W2 = d; }
};
export const sst = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const cl = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const hex = (c: string): [number, number, number] => { const n = parseInt(c.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
export type Px = {h: number; r: number; g: number; b: number; ro: number};
const mixc = (q: Px, c: [number, number, number], k: number) => { q.r += (c[0] - q.r) * k; q.g += (c[1] - q.g) * k; q.b += (c[2] - q.b) * k; };
const mulc = (q: Px, k: number) => { q.r *= k; q.g *= k; q.b *= k; };
export type Surf = {map: THREE.DataTexture; nrm: THREE.DataTexture; rgh: THREE.DataTexture};
const memo = new Map<string, Surf>();
// size = ukuran nyata satu ulangan (m), depth = tinggi relief (m), k = pelebih-lebihan relief
export const surf = (key: string, W: number, H: number, size: [number, number], depth: number, f: (u: number, v: number, q: Px) => void, o: {k?: number; clampV?: boolean; cav?: number} = {}): Surf => {
  let m = memo.get(key); if (m) return m;
  const n = W * H, hh = new Float32Array(n), col = new Uint8Array(new ArrayBuffer(n * 4)), nr = new Uint8Array(new ArrayBuffer(n * 4)), rg = new Uint8Array(new ArrayBuffer(n * 4)); const q: Px = {h: 0, r: 0, g: 0, b: 0, ro: 0.8};
  for (let j = 0, i = 0; j < H; j++) for (let x = 0; x < W; x++, i++) { q.h = 0.5; q.ro = 0.85; f((x + 0.5) / W, (j + 0.5) / H, q); hh[i] = q.h; const a = i * 4; col[a] = cl(q.r) * 255; col[a + 1] = cl(q.g) * 255; col[a + 2] = cl(q.b) * 255; col[a + 3] = 255; rg[a] = 255; rg[a + 1] = cl(q.ro) * 255; rg[a + 2] = 0; rg[a + 3] = 255; }
  const ex = o.k ?? 1, kx = (depth * ex * W) / size[0] / 2, ky = (depth * ex * H) / size[1] / 2, cv = o.cav ?? 2.2; const R = 3;
  const at = (x: number, y: number) => hh[md(x, W) + (o.clampV ? cl(y, 0, H - 1) : md(y, H)) * W];
  for (let j = 0, i = 0; j < H; j++) for (let x = 0; x < W; x++, i++) {
    const c = hh[i], l = at(x - 1, j), r = at(x + 1, j), d = at(x, j - 1), t = at(x, j + 1); const nx = -(r - l) * kx, ny = -(t - d) * ky, L = 1 / Math.sqrt(nx * nx + ny * ny + 1); const a = i * 4;
    nr[a] = (nx * L * 0.5 + 0.5) * 255; nr[a + 1] = (ny * L * 0.5 + 0.5) * 255; nr[a + 2] = (L * 0.5 + 0.5) * 255; nr[a + 3] = 255;
    // rongga digelapkan (pengganti AO kecil): dibanding rata-rata tetangga
    const av = (at(x - R, j) + at(x + R, j) + at(x, j - R) + at(x, j + R)) * 0.25; const k = cl(1 - (av - c) * cv, 0.5, 1.12); col[a] = cl((col[a] / 255) * k) * 255; col[a + 1] = cl((col[a + 1] / 255) * k) * 255; col[a + 2] = cl((col[a + 2] / 255) * k) * 255;
  }
  const mk = (d: Uint8Array<ArrayBuffer>, srgb: boolean) => { const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = THREE.RepeatWrapping; t.wrapT = o.clampV ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
  m = {map: mk(col, true), nrm: mk(nr, false), rgh: mk(rg, false)}; memo.set(key, m); return m;
};

// ---- lumut: bantalan hijau berbutir; m 0..1 = ketebalan
const MOSS: Array<[number, number, number]> = [hex('#5D7339'), hex('#7C9149'), hex('#425A33')];
const moss = (q: Px, u: number, v: number, m: number, s: number, hgt = 0.16, fq = 1) => { if (m <= 0.01) return; const a = vn(u * 150 * fq, v * 150 * fq, 150 * fq, 150 * fq, s), b = vn(u * 46, v * 46, 46, 46, s + 2); const c = MOSS[b > 0.62 ? 1 : b < 0.36 ? 2 : 0]; const k = sst(0.18, 0.62, m + (a - 0.5) * 0.5); mixc(q, c, k * 0.9); mulc(q, 1 + (a - 0.5) * 0.5 * k); q.h += k * (hgt + (a - 0.5) * hgt * 0.9); q.ro += (0.97 - q.ro) * k; };
// ---- bata: bw/bh jumlah per ulangan; mengembalikan 0 = mortar, 1 = muka bata
const BR = ['#A9583F', '#9A4C37', '#B5694C', '#8C4633', '#A4604C', '#BC7A58'].map(hex);
const MORT = hex('#A8A195');
const brick = (q: Px, u: number, v: number, cols: number, rows: number, s: number, gapU = 0.045, gapV = 0.13) => {
  const wob = (vn(u * 40, v * 40, 40, 40, s + 1) - 0.5) * 0.05; const y = v * rows, r = Math.floor(y), x = u * cols + (r % 2 ? 0.5 : 0); const c = md(Math.floor(x), cols), fx = x - Math.floor(x), fy = y - r; const id = h2(c, r, s);
  const ex = Math.min(fx, 1 - fx) / gapU + wob * 8, ey = Math.min(fy, 1 - fy) / gapV + wob * 5; const e = sst(0.55, 1.25, Math.min(ex, ey)); const g = fbm(u, v, 70, 70, 2, s + 4), pit = vn(u * 120, v * 120, 120, 120, s + 8);
  const b = BR[Math.floor(id * 6)]; q.r = MORT[0]; q.g = MORT[1]; q.b = MORT[2]; mulc(q, 0.84 + g * 0.3); mixc(q, b, e); mulc(q, 1 + e * ((g - 0.5) * 0.45 + (h2(c, r, s + 9) - 0.5) * 0.28)); if (pit > 0.8) mulc(q, 1 - (pit - 0.8) * 1.6 * e);
  q.h = 0.12 + e * (0.62 + (id - 0.5) * 0.18) + (g - 0.5) * 0.14 - (pit > 0.78 ? (pit - 0.78) * 0.7 : 0); q.ro = 0.92; return e;
};
// ---- TEMBOK: 2,4 m × 2,35 m (v = ketinggian nyata). peel = cat+plester rontok memperlihatkan bata, moss = lumut dari kaki tembok, stain = lelehan air, crack = retak rambut
export type WallO = {peel?: number; moss?: number; crack?: number; stain?: number; seed?: number; ao?: number; under?: string};
export const plaster = (key: string, base: string, o: WallO = {}) => { const B = hex(base), U = hex(o.under ?? '#8FA39A'), s = o.seed ?? 1, peel = o.peel ?? 0.4, mo = o.moss ?? 0.4, ck = o.crack ?? 0.5, st = o.stain ?? 0.5, ao = o.ao ?? 0.3; const DIRT = hex('#6F6A55'), EFF = hex('#E4E3DA');
  return surf('pl' + key, 1024, 1024, [2.4, 2.35], 0.011, (u, v, q) => {
    const y = v * 2.35; const big = fbm(u, v, 3, 3, 3, s), med = fbm(u, v, 11, 11, 3, s + 20), fin = vn(u * 190, v * 190, 190, 190, s + 31), trw = vn(u * 9 + med * 2.2, v * 46 + big * 7, 9, 46, s + 33);
    q.r = B[0]; q.g = B[1]; q.b = B[2]; mulc(q, 1 + (big - 0.5) * 0.20 + (med - 0.5) * 0.14 + (trw - 0.5) * 0.045); const w = (vn(u * 5, v * 5, 5, 5, s + 41) - 0.5) * 0.05; q.r += w; q.b -= w; q.h = 0.72 + (med - 0.5) * 0.10 + (trw - 0.5) * 0.055 + (fin - 0.5) * 0.035; q.ro = 0.84 + (med - 0.5) * 0.2;
    // lapisan rontok: cat lama → plester → bata
    const low = sst(1.15, 0.12, y), pn = fbm(u, v, 4, 4, 5, s + 50), pe = pn - (0.745 - peel * 0.17 - low * (0.05 + peel * 0.13)); let open = 0;
    if (pe > -0.03) { const e1 = sst(-0.03, -0.022, pe); mixc(q, U, e1 * 0.85); q.h -= e1 * 0.05; if (pe > -0.004) { const e2 = sst(-0.004, 0.004, pe); mixc(q, [0.86, 0.84, 0.78], e2); mulc(q, 1 + (fin - 0.5) * 0.3 * e2); q.h -= e2 * 0.10; const e3 = sst(0.014, 0.024, pe); if (e3 > 0) { const t: Px = {h: 0, r: 0, g: 0, b: 0, ro: 0.9}; brick(t, u, v, 10, 32, s + 60); mixc(q, [t.r, t.g, t.b], e3); q.h += (t.h * 0.42 - q.h) * e3; q.ro = 0.93; open = e3; } } }
    // retak rambut
    if (ck > 0) { const wx = (vn(u * 14, v * 14, 14, 14, s + 70) - 0.5) * 0.06, wy = (vn(u * 14, v * 14, 14, 14, s + 71) - 0.5) * 0.06; cell(u + wx, v + wy, 4, 4, s + 72); const ln = sst(0.022, 0.004, W2 - W1) * sst(0.60 - ck * 0.16, 0.72 - ck * 0.16, vn(u * 6, v * 6, 6, 6, s + 73)) * (1 - open); mulc(q, 1 - ln * 0.5); q.h -= ln * 0.16; }
    // lelehan air hujan dari atas + garis lembap di kaki tembok
    const dr = vn(u * 64, v * 2.2 + big, 64, 3, s + 80) * vn(u * 23, v * 1.4, 23, 2, s + 81); const dm = sst(0.40, 0.72, dr + st * 0.14) * st * (0.45 + 0.55 * sst(0.7, 2.3, y)); mixc(q, DIRT, dm * 0.42); q.ro -= dm * 0.16;
    const tide = 0.36 + (fbm(u, v, 7, 3, 3, s + 90) - 0.5) * 0.75; const wet = sst(tide + 0.05, tide - 0.12, y) * (0.35 + 0.65 * mo); mulc(q, 1 - wet * 0.24); q.ro -= wet * 0.22; const ef = sst(0.075, 0, Math.abs(y - tide - 0.04)) * sst(0.45, 0.75, med) * (1 - open) * (0.3 + 0.7 * mo); mixc(q, EFF, ef * 0.55);
    const gr = sst(0.5, 0, y + (med - 0.5) * 0.5); mixc(q, DIRT, gr * 0.26);
    // lumut: dari kaki tembok, lebih suka sela bata & retakan
    const mn = fbm(u, v, 13, 13, 4, s + 100); const mm = (mn - 0.64) * 2.6 + sst(0.62, 0.0, y) * (0.28 + 0.75 * mo) + (1 - q.h) * 0.34 * sst(1.0, 0.1, y) - (1 - mo) * 0.42; moss(q, u, v, mm, s + 110);
    const a = sst(0.42, 0, y) * ao + sst(2.1, 2.35, y) * ao * 0.5; q.r *= 1 - a * 0.95; q.g *= 1 - a * 0.85; q.b *= 1 - a * 0.68;
  }, {k: 2.1, clampV: true, cav: 2.4}); };
// ---- LANTAI ubin batu .45 m (4×4 per 1,8 m): tepi tumpul, ubin retak, bintik mineral, nat berlumut. Kanal A tidak dipakai; kekasaran = basah/kering
export const stoneTile = (key: string, base: string, o: {seed?: number; moss?: number; chip?: number; n?: number; size?: number; gap?: number} = {}) => { const B = hex(base), s = o.seed ?? 3, mo = o.moss ?? 0.3, chip = o.chip ?? 0.5, n = o.n ?? 4, sz = o.size ?? 1.8, gap = o.gap ?? 0.011; const G0 = hex('#4A4E58');
  return surf('til' + key, 1024, 1024, [sz, sz], 0.006, (u, v, q) => {
    const x = u * n, y = v * n, i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, id = h2(i, j, s), id2 = h2(i, j, s + 1); const T = sz / n; const big = fbm(u, v, 5, 5, 4, s + 2), fin = vn(u * 230, v * 230, 230, 230, s + 4), med = fbm(u, v, 22, 22, 3, s + 5);
    const wob = (med - 0.5) * 0.010 * chip; const d = Math.min(fx, 1 - fx, fy, 1 - fy) * T + wob; const e = sst(gap * 0.45, gap, d);
    q.r = B[0]; q.g = B[1]; q.b = B[2]; mulc(q, 0.86 + id * 0.26 + (big - 0.5) * 0.26 + (med - 0.5) * 0.14); const w = (id2 - 0.5) * 0.055; q.r += w; q.b -= w * 0.9; q.g += w * 0.2;
    cell(u, v, 88, 88, s + 6); if (WI > 0.82) mulc(q, 1 + (WI - 0.82) * 1.9 * sst(0.5, 0.2, W1)); else if (WI < 0.16) mulc(q, 1 - (0.16 - WI) * 2.6 * sst(0.5, 0.2, W1)); mulc(q, 1 + (fin - 0.5) * 0.10);
    q.h = 0.80 + (id - 0.5) * 0.08 + (fx - 0.5) * (id2 - 0.5) * 0.10 + (fy - 0.5) * (id - 0.5) * 0.10 + (med - 0.5) * 0.10 + (fin - 0.5) * 0.05 + sst(0.0, 0.02, d - gap) * 0.05; q.ro = 0.42 + (med - 0.5) * 0.34 + id * 0.08;
    if (id2 > 0.72) { const a = (id * 7) % 3.14, px = fx - 0.5, py = fy - 0.5, t = px * Math.cos(a) + py * Math.sin(a), nn = -px * Math.sin(a) + py * Math.cos(a) + (vn(t * 9 + i * 7, j * 3, 64, 64, s + 8) - 0.5) * 0.16 + (id2 - 0.85) * 1.2; const ck = sst(0.010, 0.002, Math.abs(nn)); mulc(q, 1 - ck * 0.5); q.h -= ck * 0.28; }
    const g = 1 - e; if (g > 0) { mixc(q, G0, g); mulc(q, 1 + (fin - 0.5) * 0.35 * g); q.h += (0.28 + (fin - 0.5) * 0.10 - q.h) * g; q.ro += (0.8 - q.ro) * g; }
    const mk = (fbm(u, v, 6, 6, 4, s + 12) - 0.60) * 3.2 * mo * 2 + g * 0.95 * mo - e * 0.55; moss(q, u, v, mk, s + 13, 0.22);
    const dt = sst(0.56, 0.78, fbm(u, v, 4, 4, 4, s + 15)); mulc(q, 1 - dt * 0.20);
  }, {k: 1.6, cav: 1.5}); };
// ---- KAYU: serat memanjang sumbu u. planks = jumlah papan per ulangan v (0 = utuh)
export const wood = (key: string, base: string, o: {seed?: number; planks?: number; size?: [number, number]; worn?: number; moss?: number; grain?: number} = {}) => { const B = hex(base), s = o.seed ?? 5, pl = o.planks ?? 0, sz = o.size ?? [1, 1], wn = o.worn ?? 0.4, gr = o.grain ?? 1; const D: [number, number, number] = [B[0] * 0.42, B[1] * 0.38, B[2] * 0.36], L: [number, number, number] = [Math.min(1, B[0] * 1.22 + 0.05), Math.min(1, B[1] * 1.2 + 0.05), Math.min(1, B[2] * 1.14 + 0.05)];
  return surf('wd' + key, 512, 512, sz, 0.0042, (u, v, q) => {
    const y = v * Math.max(1, pl), k = Math.floor(y), fy = y - k, id = pl ? h2(k, 3, s) : 0.5; const U = u + id * 3.7; const wp = fbm(U, v, 2, 7, 3, s + 2 + (pl ? k * 5 : 0)); const ring = Math.sin((v * 26 + wp * 9 + id * 11) * 6.283 * 0.5) * 0.5 + 0.5; const fib = vn(u * 12, v * 210, 12, 210, s + 4), fib2 = vn(u * 34, v * 120, 34, 120, s + 6);
    q.r = B[0]; q.g = B[1]; q.b = B[2]; mixc(q, D, (Math.pow(ring, 2.4) * 0.30 + (fib > 0.66 ? (fib - 0.66) * 1.5 : 0)) * gr); mixc(q, L, (fib2 - 0.45) * 0.34 * gr); mulc(q, 0.9 + id * 0.2 + (wp - 0.5) * 0.2); q.h = 0.7 - (Math.pow(ring, 2.4) * 0.16 + (fib > 0.66 ? (fib - 0.66) * 0.8 : 0) - (fib2 - 0.5) * 0.12) * gr; q.ro = 0.62 + ring * 0.12 - (fib2 - 0.5) * 0.1;
    // mata kayu
    cell(u, v, 2, 3, s + 9); if (WI > 0.55) { const r = W1 * 2.2; const kn = sst(0.34, 0.1, r); mixc(q, D, kn * 0.75 * gr); q.h -= kn * 0.14 * gr; const rr = sst(0.55, 0.36, r) * (1 - kn); mixc(q, D, rr * (Math.sin(r * 60) * 0.5 + 0.5) * 0.35 * gr); }
    if (pl) { const e = Math.min(fy, 1 - fy) / pl * sz[1]; const g = sst(0.0045, 0.0012, e); mixc(q, [0.13, 0.10, 0.09], g * 0.92); q.h -= g * 0.62; q.h += (id - 0.5) * 0.14; }
    const scr = vn(u * 7 + v * 3, v * 300, 7, 300, s + 15); if (scr > 0.88) { mixc(q, L, (scr - 0.88) * 3.5 * wn); q.h -= (scr - 0.88) * 0.9 * wn; } const wr = sst(0.58, 0.8, fbm(u, v, 5, 5, 4, s + 17)) * wn; mixc(q, L, wr * 0.35); q.ro += wr * 0.16;
    if (o.moss) moss(q, u, v, (fbm(u, v, 9, 9, 4, s + 21) - 0.62) * 3 + o.moss * 0.5, s + 22);
  }, {k: 1.6, cav: 1.8}); };
// ---- BATU alam / beton / tanah / genteng / kulit pohon / kain / logam / cat licin
export const stone = (key: string, base: string, o: {seed?: number; moss?: number; size?: number} = {}) => { const B = hex(base), s = o.seed ?? 7; return surf('st' + key, 512, 512, [o.size ?? 0.8, o.size ?? 0.8], 0.012, (u, v, q) => { const a = fbm(u, v, 4, 4, 5, s), b = fbm(u, v, 18, 18, 3, s + 3), p = vn(u * 90, v * 90, 90, 90, s + 5); const rg = 1 - Math.abs(a * 2 - 1); q.r = B[0]; q.g = B[1]; q.b = B[2]; mulc(q, 0.66 + a * 0.42 + b * 0.26 + (p - 0.5) * 0.14); const w = (b - 0.5) * 0.06; q.r += w; q.b -= w; cell(u, v, 60, 60, s + 8); if (WI > 0.8) mulc(q, 1.16); else if (WI < 0.2) mulc(q, 0.84); q.h = 0.4 + (a - 0.5) * 0.7 + (b - 0.5) * 0.32 + (p - 0.5) * 0.10 - sst(0.94, 1, rg) * 0.16; q.ro = 0.86; moss(q, u, v, (fbm(u, v, 7, 7, 4, s + 11) - 0.58) * 3.4 + (o.moss ?? 0.3) * 0.8 - 0.28, s + 12); }, {k: 1.3}); };
export const soil = () => surf('soil', 512, 512, [1.6, 1.6], 0.03, (u, v, q) => { const a = fbm(u, v, 5, 5, 5, 61), p = vn(u * 120, v * 120, 120, 120, 63); const B = hex('#5B5142'); q.r = B[0]; q.g = B[1]; q.b = B[2]; mulc(q, 0.7 + a * 0.6 + (p - 0.5) * 0.3); q.h = a + (p - 0.5) * 0.2; q.ro = 0.95; moss(q, u, v, (fbm(u, v, 6, 6, 4, 66) - 0.42) * 3, 68, 0.2); }, {k: 1});
export const clay = () => surf('clay', 256, 256, [0.4, 0.4], 0.004, (u, v, q) => { const a = fbm(u, v, 5, 5, 4, 71), p = vn(u * 70, v * 70, 70, 70, 73); const B = hex('#A8593E'); q.r = B[0]; q.g = B[1]; q.b = B[2]; mulc(q, 0.72 + a * 0.5 + (p - 0.5) * 0.2); q.h = a * 0.7 + (p - 0.5) * 0.3; q.ro = 0.9; moss(q, u, v, (fbm(u, v, 7, 7, 4, 75) - 0.52) * 3.4, 76); }, {k: 1.6});
export const bark = () => surf('bark', 256, 256, [0.5, 0.5], 0.02, (u, v, q) => { const w = fbm(u, v, 4, 4, 3, 81); const r = Math.abs(vn(u * 18 + w * 5, v * 4, 18, 4, 82) * 2 - 1); const B = hex('#6B5B4B'); q.r = B[0]; q.g = B[1]; q.b = B[2]; mulc(q, 0.5 + r * 0.7); q.h = r; q.ro = 0.95; moss(q, u, v, (w - 0.5) * 3, 84); }, {k: 1});
export const weave = (key: string, base: string, o: {n?: number; size?: number; seed?: number; cable?: boolean} = {}) => { const B = hex(base), n = o.n ?? 48, s = o.seed ?? 9; return surf('wv' + key, 512, 512, [o.size ?? 0.4, o.size ?? 0.4], 0.0022, (u, v, q) => { const x = u * n, y = v * n, i = Math.floor(x), j = Math.floor(y), fx = x - i - 0.5, fy = y - j - 0.5; const over = (i + j) % 2 === 0; const a = over ? 1 - fx * fx * 3.2 : 1 - fy * fy * 3.2, b = over ? 1 - fy * fy * 1.2 : 1 - fx * fx * 1.2; const z = a * b; const big = fbm(u, v, 5, 5, 4, s), f = vn(u * 240, v * 240, 240, 240, s + 3); q.r = B[0]; q.g = B[1]; q.b = B[2]; mulc(q, 0.78 + z * 0.22 + (h2(i, j, s) - 0.5) * 0.08 + (big - 0.5) * 0.22 + (f - 0.5) * 0.08); q.h = z * 0.62 + (big - 0.5) * 0.5 + (f - 0.5) * 0.1; q.ro = 0.9; }, {k: 1.3, cav: 0.9}); };
export const worn = (key: string, base: string, o: {seed?: number; rust?: number; scr?: number; ro?: number} = {}) => { const B = hex(base), s = o.seed ?? 11, ru = o.rust ?? 0; const RU = hex('#8A4A2A'); return surf('wo' + key, 512, 512, [0.6, 0.6], 0.0016, (u, v, q) => { const a = fbm(u, v, 5, 5, 4, s), f = vn(u * 130, v * 130, 130, 130, s + 2), sc = vn(u * 4 + v * 2, v * 220, 4, 220, s + 4); q.r = B[0]; q.g = B[1]; q.b = B[2]; mulc(q, 0.9 + (a - 0.5) * 0.28 + (f - 0.5) * 0.05); q.h = 0.6 + (a - 0.5) * 0.3 + (f - 0.5) * 0.22; q.ro = (o.ro ?? 0.45) + (a - 0.5) * 0.3; if (sc > 0.9) { mulc(q, 1 + (sc - 0.9) * 2.4 * (o.scr ?? 0.6)); q.h -= (sc - 0.9) * 1.5; } const r = sst(0.66 - ru * 0.16, 0.72 - ru * 0.14, fbm(u, v, 8, 8, 5, s + 8)) * (ru > 0 ? 1 : 0); mixc(q, RU, r * 0.9); mulc(q, 1 + (f - 0.5) * 0.4 * r); q.h += r * (f - 0.3) * 0.6; q.ro += (0.95 - q.ro) * r; }, {k: 1.4}); };
// bulir halus untuk plastik/vinil/keramik: hanya normal map
export const grain = (key = 'a', n = 90, k = 1) => surf('gr' + key, 256, 256, [0.12, 0.12], 0.0009, (u, v, q) => { const f = vn(u * n, v * n, n, n, 91), a = fbm(u, v, 9, 9, 3, 93); q.r = q.g = q.b = 1; q.h = f * 0.55 + a * 0.5; q.ro = 0.9; }, {k});
