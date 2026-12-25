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
  gold: '#E8B84B', goldLo: '#B98426', goldHi: '#FFE39A', lip: '#D9636B', melati: '#FFFDF4', leaf: '#6FA36B',
};
export type Cloth = {hi: string; base: string; lo: string; cuff: string; trim?: string};
/** 4 kostum: pengantin (kalimat 1-3) dan rumah (kalimat 4-26) */
export const CLOTH: Record<'hoodie' | 'beskap' | 'dress' | 'gown', Cloth> = {
  hoodie: {hi: C.navyHi, base: C.navy, lo: C.navyLo, cuff: C.navyHi},
  beskap: {hi: '#FFFAEC', base: '#F3E9D2', lo: '#D6C6A2', cuff: C.gold, trim: C.gold},
  dress: {hi: '#FFD978', base: '#F2C14E', lo: '#CF9730', cuff: '#FFF3D2'},
  gown: {hi: '#FFFFFF', base: '#FAF5EA', lo: '#DCD0BA', cuff: C.gold, trim: C.gold},
};
export const STK = {pink: '#FF8FB1', ungu: '#B79CFF', biru: '#7FC8FF', oranye: '#FFB36B', merah: '#FF6B6B', kuning: '#FFD84D', hijau: '#7CF0A6', putih: '#FFFFFF'};
export const TONE = {A: {a: '#2A3C78', b: '#0B1130', rim: '#FFD98A', glow: '#FFC96B'}, B: {a: '#6A4526', b: '#1B100A', rim: '#FFC27A', glow: '#FFB45E'}, C: {a: '#14525A', b: '#06161B', rim: '#7FEFE4', glow: '#5FD8D0'}, D: {a: '#5A2450', b: '#1A0A20', rim: '#FF9EC4', glow: '#FF8FC0'}, E: {a: '#1E3E78', b: '#081127', rim: '#9CC4FF', glow: '#7FAEFF'}, F: {a: '#B07A2A', b: '#1B2450', rim: '#FFE08A', glow: '#FFD25E'}} as const;
export const NEON = '#F5FF3B';
export const rand = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const io = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const eo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const ei = (x: number) => Math.pow(clamp(x), 3);
/** pop stiker referensi: 0 → 1.15 → 1 dalam `d` frame */
export const popS = (t: number, d = 8) => t <= 0 ? 0 : t >= d ? 1 : t < d * 0.55 ? 1.15 * eo(t / (d * 0.55)) : lerp(1.15, 1, io((t - d * 0.55) / (d * 0.45)));
