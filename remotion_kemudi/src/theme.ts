// Tema: karakter flat ref-1 (outline tinta tebal, shading 1-2 tone) + kartu UI bersih & glow teal ref-2.
export const FPS = 30;
export const INK = '#0D0E18';
export const OUT = 8;                       // tebal outline standar (px di kanvas 1080)
export const C = {
  navy: '#1F2747', navyHi: '#2B3763', navyLo: '#151B34', lining: '#10152A',
  skin: '#F4D0AB', skinLo: '#E3B188', cheek: '#F08A84',
  hair: '#171723', hairHi: '#4A5C96', hairMid: '#262A44',
  pants: '#30344A', pantsLo: '#212436', shoe: '#F6F4EF', shoeLo: '#CFCCC4',
  cream: '#F1EBDD', bead: '#A8683A', beadLo: '#7B4722',
  gold: '#E8B84B', goldLo: '#B98426', goldHi: '#FFE39A', lip: '#D9636B',
  marun: '#A23B47', marunLo: '#74232F', batik: '#5B2A24', batikLo: '#3E1A17',
};
export type Cloth = {hi: string; base: string; lo: string; cuff: string; trim?: string};
/** 4 kostum: pengantin (kalimat 1-3) dan rumah (kalimat 4-23) */
export const CLOTH: Record<'hoodie' | 'beskapHitam' | 'dress' | 'kebaya', Cloth> = {
  hoodie: {hi: C.navyHi, base: C.navy, lo: C.navyLo, cuff: C.navyHi},
  beskapHitam: {hi: '#4A4356', base: '#2B2734', lo: '#1A1721', cuff: C.gold, trim: C.gold},
  dress: {hi: '#FFD978', base: '#F2C14E', lo: '#CF9730', cuff: '#FFF3D2'},
  kebaya: {hi: '#FFF4D6', base: '#F0DDB0', lo: '#CFAF72', cuff: C.gold, trim: C.gold},
};
export const STK = {pink: '#FF8FB1', ungu: '#B79CFF', biru: '#7FC8FF', oranye: '#FFB36B', merah: '#FF6B6B', kuning: '#FFD84D', hijau: '#7CF0A6', putih: '#FFFFFF', abu: '#AEB4C4'};
/** kotak seleksi teal (poin penting) & kartu UI ref-2 */
export const TEAL = {fill: '#0B2E2C', line: '#34E2C3', text: '#8CFFE6'};
export const UI = {ink: '#1B2230', sub: '#7B8496', line: '#D9DEE8', paper: '#FBFAF6', cream: '#F4EFE2', chrome: '#E9ECF2', dark: '#121826', red: '#F0404E', green: '#2FBF71', blue: '#3B82F6', pink: '#FF6FA8'};
/** warna rim/glow karakter per fase */
export const TONE = {A: {a: '#5A1F2C', b: '#1A080E', rim: '#FFD98A', glow: '#FFC25E'}, B: {a: '#4A2450', b: '#170A1E', rim: '#FFA9CC', glow: '#FF8FC0'}, C: {a: '#4B4722', b: '#17150A', rim: '#FFE08A', glow: '#FFD25E'},
  D: {a: '#124850', b: '#05161B', rim: '#8FE9FF', glow: '#6FD6F4'}, E: {a: '#1D2F66', b: '#070D22', rim: '#A3BFFF', glow: '#86A8FF'}, F: {a: '#4A3A2A', b: '#141110', rim: '#FFD79A', glow: '#FFB95E'}} as const;
export const NEON = '#F5FF3B';
export const rand = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const io = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const eo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const ei = (x: number) => Math.pow(clamp(x), 3);
/** pop ref-1: 0 → 1.15 → 1 dalam `d` frame */
export const popS = (t: number, d = 8) => t <= 0 ? 0 : t >= d ? 1 : t < d * 0.55 ? 1.15 * eo(t / (d * 0.55)) : lerp(1.15, 1, io((t - d * 0.55) / (d * 0.45)));
