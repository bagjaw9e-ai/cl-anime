// TONE = warna & kontras ruangan (cahaya + grading). Setiap zoom-in kamera pindah ke tone lain (tempat tetap sama) → lerpTone.
import * as THREE from 'three';

export type Tone = {
  key: {color: string; intensity: number; pos: [number, number, number]};   // matahari/bulan (bayangan panjang)
  hemi: {sky: string; ground: string; intensity: number};                    // ambient lavender
  amb: {color: string; intensity: number};
  rim: {color: string; intensity: number; pos: [number, number, number]};    // rim light (siluet navy tetap kontras)
  bg: string;                                                                // warna di luar ruangan / langit dasar
  grade: {bright: number; contrast: number; hue: number; sat: number};       // post: BrightnessContrast + HueSaturation
  tint: {color: string; amount: number};                                     // grading warna (multiply lembut)
  bloom: number; practical: number; beam: number;                            // intensitas bloom, lampu praktikal, sorot cahaya
};
const c = new THREE.Color(), d = new THREE.Color();
const lc = (a: string, b: string, k: number) => '#' + c.set(a).lerp(d.set(b), k).getHexString();
const ln = (a: number, b: number, k: number) => a + (b - a) * k;
const lv = (a: [number, number, number], b: [number, number, number], k: number): [number, number, number] => [ln(a[0], b[0], k), ln(a[1], b[1], k), ln(a[2], b[2], k)];
export const lerpTone = (A: Tone, B: Tone, k: number): Tone => k <= 0 ? A : k >= 1 ? B : ({
  key: {color: lc(A.key.color, B.key.color, k), intensity: ln(A.key.intensity, B.key.intensity, k), pos: lv(A.key.pos, B.key.pos, k)},
  hemi: {sky: lc(A.hemi.sky, B.hemi.sky, k), ground: lc(A.hemi.ground, B.hemi.ground, k), intensity: ln(A.hemi.intensity, B.hemi.intensity, k)},
  amb: {color: lc(A.amb.color, B.amb.color, k), intensity: ln(A.amb.intensity, B.amb.intensity, k)},
  rim: {color: lc(A.rim.color, B.rim.color, k), intensity: ln(A.rim.intensity, B.rim.intensity, k), pos: lv(A.rim.pos, B.rim.pos, k)},
  bg: lc(A.bg, B.bg, k),
  grade: {bright: ln(A.grade.bright, B.grade.bright, k), contrast: ln(A.grade.contrast, B.grade.contrast, k), hue: ln(A.grade.hue, B.grade.hue, k), sat: ln(A.grade.sat, B.grade.sat, k)},
  tint: {color: lc(A.tint.color, B.tint.color, k), amount: ln(A.tint.amount, B.tint.amount, k)},
  bloom: ln(A.bloom, B.bloom, k), practical: ln(A.practical, B.practical, k), beam: ln(A.beam, B.beam, k),
});
// bikin varian tone dari tone dasar (zoom-in: warna/kontras berubah, tempat tetap)
export const withTone = (A: Tone, o: Partial<{[K in keyof Tone]: Partial<Tone[K]>}>): Tone => {
  const out = JSON.parse(JSON.stringify(A)) as Tone;
  for (const k of Object.keys(o) as Array<keyof Tone>) {
    const v = o[k] as unknown;
    if (typeof v === 'object' && v !== null && !Array.isArray(v)) Object.assign(out[k] as object, v);
    else (out as unknown as Record<string, unknown>)[k] = v;
  }
  return out;
};
