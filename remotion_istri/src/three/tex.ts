// Tekstur canvas prosedural (di-cache per tab). Semua acak lewat rnd(seed) → deterministik.
import * as THREE from 'three';
import {FONT} from '../fonts';
import {rnd} from './geo';
import {plaster, stoneTile, Surf, WallO} from './surface';

const memo = new Map<string, THREE.CanvasTexture>();
export type Ctx = CanvasRenderingContext2D;
export const ctex = (key: string, w: number, h: number, draw: (c: Ctx, w: number, h: number) => void, o: {rep?: [number, number]; data?: boolean; wrap?: boolean} = {}) => {
  const k = key + (o.rep ? o.rep.join('x') : '');
  let t = memo.get(k);
  if (!t) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    draw(cv.getContext('2d')!, w, h);
    t = new THREE.CanvasTexture(cv);
    t.colorSpace = o.data ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    if (o.rep || o.wrap) { t.wrapS = t.wrapT = THREE.RepeatWrapping; if (o.rep) t.repeat.set(...o.rep); }
    memo.set(k, t);
  }
  return t;
};
export const mul = (hex: string, k: number) => { const c = new THREE.Color(hex); const f = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255); const s = c.clone().convertLinearToSRGB(); return `rgb(${f(s.r * k)},${f(s.g * k)},${f(s.b * k)})`; };
export const rgba = (hex: string, a: number) => { const s = new THREE.Color(hex).convertLinearToSRGB(); return `rgba(${Math.round(s.r * 255)},${Math.round(s.g * 255)},${Math.round(s.b * 255)},${a})`; };
export const rr = (c: Ctx, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };

// bercak lembut (noda, awan kabut)
export const blotch = (c: Ctx, x: number, y: number, r: number, col: string, a: number, seed: number, n = 14) => {
  for (let i = 0; i < n; i++) {
    const an = rnd(seed + i * 3) * 6.283, d = rnd(seed + i * 7) * r * 0.75, q = r * (0.3 + rnd(seed + i * 11) * 0.5);
    const X = x + Math.cos(an) * d, Y = y + Math.sin(an) * d;
    const g = c.createRadialGradient(X, Y, 0, X, Y, q); g.addColorStop(0, rgba(col, a)); g.addColorStop(0.7, rgba(col, a * 0.55)); g.addColorStop(1, rgba(col, 0));
    c.fillStyle = g; c.fillRect(X - q, Y - q, q * 2, q * 2);
  }
};
// tembok: plester tua bernormal-map (retak, rontok sampai bata, lelehan air, lumut) per tempat, lihat surface.ts
const WALLS: Record<string, [string, WallO]> = {
  dapur: ['#A9BABA', {peel: 0.42, moss: 0.55, crack: 0.6, stain: 0.55, seed: 4, under: '#C9B98F'}], tamu: ['#CFC8B4', {peel: 0.06, moss: 0.03, crack: 0.35, stain: 0.28, seed: 12, under: '#9FB0A6'}],
  lorong: ['#A3B4B6', {peel: 0.34, moss: 0.4, crack: 0.6, stain: 0.6, seed: 22, under: '#C2B48E'}], kamar: ['#B5BFC4', {peel: 0.05, moss: 0.04, crack: 0.45, stain: 0.3, seed: 31, under: '#CDBFA6'}], luarumah: ['#9FB0BA', {peel: 0.6, moss: 0.85, crack: 0.7, stain: 0.9, seed: 61, under: '#C2B48E'}]};
export const wallTex = (key: string, _base?: string, _o?: {brush?: number; stain?: boolean; seed?: number; ao?: number; grime?: number}): Surf => { const q = WALLS[key] ?? WALLS.lorong; return plaster(key, q[0], q[1]); };
// ubin batu: permukaan prosedural lengkap (warna + normal map + kekasaran), lihat surface.ts
const TILE: Record<string, {moss: number; chip: number; seed: number}> = {dapur: {moss: 0.42, chip: 0.7, seed: 3}, lorong: {moss: 0.5, chip: 0.7, seed: 8}, tamu: {moss: 0.08, chip: 0.3, seed: 14}, kamar: {moss: 0.06, chip: 0.3, seed: 19}};
export const tileTex = (key: string, base: string, _rep?: [number, number]) => stoneTile(key, base, TILE[key] ?? {moss: 0.2, chip: 0.5, seed: 23});
// ketidakrataan air di lantai (dibaca shader pantulan)
export const waterNoise = () => ctex('wn', 256, 256, (c, w, h) => {
  const im = c.createImageData(w, h);
  const val = (x: number, y: number, p: number, s: number) => { const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y; const g = (i: number, j: number) => rnd((((i % p) + p) % p) * 57 + (((j % p) + p) % p) * 131 + s); const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return (g(X, Y) * (1 - u) + g(X + 1, Y) * u) * (1 - v) + (g(X, Y + 1) * (1 - u) + g(X + 1, Y + 1) * u) * v; };
  const f = (x: number, y: number, s: number) => (val((x / w) * 6, (y / h) * 6, 6, s) * 0.5 + val((x / w) * 14, (y / h) * 14, 14, s + 9) * 0.3 + val((x / w) * 34, (y / h) * 34, 34, s + 17) * 0.2);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; im.data[i] = f(x, y, 1) * 255; im.data[i + 1] = f(x, y, 200) * 255; im.data[i + 2] = f(x, y, 400) * 255; im.data[i + 3] = 255; }
  c.putImageData(im, 0, 0);
}, {data: true, wrap: true});
export const woodTex = (key: string, base: string, rep: [number, number] = [1, 1]) => ctex('wood' + key, 512, 512, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { const y = rnd(i) * h; c.strokeStyle = rnd(i * 3) > 0.5 ? 'rgba(255,240,220,0.05)' : 'rgba(60,34,20,0.055)'; c.lineWidth = 1 + rnd(i * 5) * 4; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + (rnd(i * 7) - 0.5) * 26, w * 0.6, y + (rnd(i * 9) - 0.5) * 26, w, y); c.stroke(); }
}, {rep});
export const fabricTex = (key: string, base: string, rep: [number, number] = [4, 4]) => ctex('fab' + key, 256, 256, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) { c.fillStyle = ((x + y) / 4) % 2 ? 'rgba(255,255,255,0.055)' : 'rgba(10,10,30,0.075)'; c.fillRect(x, y, 4, 2.4); }
}, {rep});
export const radial = (key: string, stops: Array<[number, string]>) => ctex('rad' + key, 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); stops.forEach(([o, s]) => g.addColorStop(o, s)); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export const linear = (key: string, stops: Array<[number, string]>) => ctex('lin' + key, 16, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); stops.forEach(([o, s]) => g.addColorStop(o, s)); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export const textTex = (text: string, o: {w?: number; h?: number; size?: number; color?: string; bg?: string; weight?: number} = {}) => ctex(`txt|${text}|${JSON.stringify(o)}`, o.w ?? 512, o.h ?? 256, (c, w, h) => {
  if (o.bg) { c.fillStyle = o.bg; c.fillRect(0, 0, w, h); }
  c.fillStyle = o.color ?? '#fff'; c.font = `${o.weight ?? 800} ${o.size ?? 90}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const L = text.split('\n'); L.forEach((t, i) => c.fillText(t, w / 2, h / 2 + (i - (L.length - 1) / 2) * (o.size ?? 90) * 1.05));
});
// kertas koran: kolom garis abu + blok judul (tanpa tulisan yang bisa dibaca)
export const newsTex = () => ctex('news', 1024, 512, (c, w, h) => {
  c.fillStyle = '#E9E5DA'; c.fillRect(0, 0, w, h);
  let s = 1;
  for (let col = 0; col < 7; col++) {
    let y = 10; const x = 12 + col * 145;
    while (y < h - 20) {
      s++; const k = rnd(s * 3);
      if (k < 0.16) { c.fillStyle = 'rgba(40,42,52,0.85)'; for (let q = 0; q < 2; q++) c.fillRect(x, y + q * 20, 60 + rnd(s + q) * 66, 13); y += 48; }
      else if (k < 0.27) { c.fillStyle = 'rgba(120,124,132,0.8)'; c.fillRect(x, y, 128, 66); c.fillStyle = 'rgba(70,74,84,0.55)'; c.beginPath(); c.arc(x + 40 + rnd(s) * 50, y + 40, 20, 0, 7); c.fill(); y += 78; }
      else { for (let q = 0; q < 7; q++) { c.fillStyle = 'rgba(70,72,82,0.55)'; c.fillRect(x, y, 128 * (q === 6 ? 0.6 : 0.94 + rnd(s + q) * 0.06), 4.5); y += 10; } y += 10; }
    }
  }
}, {wrap: true});
