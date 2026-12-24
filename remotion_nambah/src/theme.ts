// Tema flat ala referensi: outline tinta tebal, warna kalem, 1-2 tone shading.
export const FPS = 30;
export const INK = '#0D0E18';
export const OUT = 8;                       // tebal outline standar (px di kanvas 1080)
export const C = {
  navy: '#1F2747', navyHi: '#2B3763', navyLo: '#151B34', lining: '#10152A',
  skin: '#F4D0AB', skinLo: '#E3B188', cheek: '#F08A84',
  hair: '#171723', hairHi: '#4A5C96', hairMid: '#262A44',
  pants: '#30344A', pantsLo: '#212436', shoe: '#F6F4EF', shoeLo: '#CFCCC4',
  cream: '#F1EBDD', bead: '#A8683A', beadLo: '#7B4722',
};
export const STK = {pink: '#FF8FB1', ungu: '#B79CFF', biru: '#7FC8FF', oranye: '#FFB36B', merah: '#FF6B6B', kuning: '#FFD84D', hijau: '#7CF0A6', putih: '#FFFFFF'};
export const NEON = '#F5FF3B';
export const rand = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const io = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const eo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const ei = (x: number) => Math.pow(clamp(x), 3);
/** pop stiker referensi: 0 → 1.15 → 1 dalam `d` frame */
export const popS = (t: number, d = 8) => t <= 0 ? 0 : t >= d ? 1 : t < d * 0.55 ? 1.15 * eo(t / (d * 0.55)) : lerp(1.15, 1, io((t - d * 0.55) / (d * 0.45)));
