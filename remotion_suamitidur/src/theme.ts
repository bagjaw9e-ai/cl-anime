// Tema "Stop PMO 30 hari v4": flat vector tanpa outline (ref_2) + satu sumber cahaya, rim & glow (ref-1).
export const FPS = 30;
export const HOME = '#0B0908';
export const C = {
  navy: '#1F2747', navyLo: '#161C36', navyHi: '#2A3560', raglan: '#2C3A66', raglanLo: '#222D52', raglanHi: '#3A4A80', hoodIn: '#121730',
  rib: '#42454F', ribLo: '#30323B', zip: '#F4F5F8', tee: '#D8DCE6',
  skin: '#EDBE95', skinLo: '#D59E74', skinHi: '#F8D3AF', cheek: '#E88C78',
  hair: '#1B1922', hairHi: '#3B3A52', hairMid: '#292735', brow: '#211C24', ink: '#2A1A1E',
  pants: '#363843', pantsLo: '#272931', shoe: '#F3F2EE', shoeLo: '#BFC1C9', bead: '#A9713F', beadLo: '#7C4E29',
  pj: '#1F2747', pjLo: '#151B35', pjHi: '#2C3862', pjArm: '#263158', pjArmLo: '#1A2242', pjArmHi: '#3A4778', pipe: '#D5DBEE', // piyama navy suami
  dy: '#F2BA36', dyLo: '#CC8E25', dyHi: '#FBD56B', dyTrim: '#FFF2CF', // daster kuning istri
  cream: '#F1E3C6', creamLo: '#D9C49C', creamHi: '#FBF3DF', skirt: '#8A6A52', skirtLo: '#6B5040',
  paper: '#F7F2E7', paperLo: '#DCD3C0', wood: '#A87448', woodLo: '#7D5231', woodHi: '#C99463',
};
/** warna per fase (badge + bendera checkpoint) */
export const PH = {marah: '#FF5A4D', tubuh: '#FF8A3D', segar: '#F7C948', dekat: '#FF7FB0', kecil: '#4FD08A'} as const;
export type PhaseId = keyof typeof PH;
export const PINK = {hot: '#FF4FA0', mid: '#FF8CC4', deep: '#8E2C86', violet: '#6C49D8', glow: '#FF66B0'};
export const HOLO = {line: '#8DF5FF', mid: '#39CFE6', deep: '#0E6F8C', glow: '#4FE3F5'};
export type Tone = 'maroon' | 'wine' | 'brown' | 'plum' | 'green'; // TANPA biru/navy & TANPA kuning/mustard/zaitun (kostum navy + kuning)
export const HUE: Record<Tone, [number, number]> = {maroon: [356, 46], wine: [334, 48], brown: [20, 36], plum: [296, 32], green: [156, 40]};
/** palet satu nada: w0 paling gelap .. w6 paling terang (tetap redup), li = warna cahaya lampu */
export type Pal = {w0: string; w1: string; w2: string; w3: string; w4: string; w5: string; w6: string; li: string; h: number};
const hsl = (h: number, s: number, l: number) => { // ke hex supaya bisa diukur script QA
  s /= 100; l /= 100; const k = (n: number) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n: number) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))).toString(16).padStart(2, '0');
  return `#${f(0)}${f(8)}${f(4)}`;
};
export const PAL = Object.fromEntries((Object.keys(HUE) as Tone[]).map((t) => { const [h, s] = HUE[t]; return [t, {w0: hsl(h, s, 5), w1: hsl(h, s, 8), w2: hsl(h, s, 11.5), w3: hsl(h, s, 15.5), w4: hsl(h, s * 0.95, 20.5), w5: hsl(h, s * 0.88, 27), w6: hsl(h, s * 0.8, 36), li: hsl(t === 'plum' ? 322 : t === 'green' ? 120 : t === 'wine' ? 14 : 32, 82, 78), h}]; })) as Record<Tone, Pal>;
export const rand = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const io = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const eo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const ei = (x: number) => Math.pow(clamp(x), 3);
/** progres 0..1 dari frame a sepanjang n frame (eo) */
export const at = (t: number, a: number, n: number) => eo((t - a) / n);
export const atIo = (t: number, a: number, n: number) => io((t - a) / n);
export const popS = (t: number, d = 8) => t <= 0 ? 0 : t >= d ? 1 : t < d * 0.55 ? 1.14 * eo(t / (d * 0.55)) : lerp(1.14, 1, io((t - d * 0.55) / (d * 0.45)));
/** pegas: lewat target lalu balik */
export const spring = (x: number, w = 9) => x <= 0 ? 0 : 1 - Math.exp(-5 * x) * Math.cos(w * x);
export const sn = (t: number, p: number, a = 1, ph = 0) => Math.sin((t / p) * Math.PI * 2 + ph) * a;
export const beat = (t: number, p: number, d = 9) => { const u = ((t % p) + p) % p; return u < d ? Math.sin((u / d) * Math.PI) : 0; };

export const mix = (a: string, b: string, k: number) => { const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(h(a, i), h(b, i), k)).toString(16).padStart(2, '0')).join(''); };
/** warna mebel di grup subjek: senada tempat, sedikit lebih terang dari latar */
export const fur = (p: Pal) => ({c: mix(p.w6, p.li, 0.1), lo: mix(p.w5, p.w6, 0.35), hi: mix(p.w6, p.li, 0.3), dk: p.w4});
