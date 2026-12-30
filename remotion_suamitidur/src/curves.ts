// Kurva grafik shot 12 (dipakai pose jari DAN gambar). u 0..1 → titik dunia.
export type Pt = [number, number];
export const SLOW = (u: number): Pt => [452 + u * 446, 690 + 196 * Math.pow(u, 1.2)];
export const FAST = (u: number): Pt => [452 + u * 446, 1012 - 322 * Math.exp(-Math.pow(u * 6.4, 1.6))];
export const pathOf = (fn: (u: number) => Pt, a = 0, b = 1, n = 40) => { const k = Math.max(1, Math.round(n * Math.abs(b - a))); return 'M' + Array.from({length: k + 1}, (_, i) => fn(a + ((b - a) * i) / k).map((v) => v.toFixed(1)).join(',')).join('L'); };
