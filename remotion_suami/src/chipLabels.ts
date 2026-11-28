// CHIP LABEL BAGIAN ala referensi (pill abu gelap di atas tengah, y ±200, teks putih). HOOK & ONE SHOT tanpa chip.
// Chip muncul (fade + slide kecil) di awal bagian dan ganti teks tiap bagian; overlay layar (tidak ikut kamera).
import {TOTAL_FRAMES, beatF} from './timeline';

export type Chip = {text: string; from: number; to: number};
export const CHIPS: Chip[] = [
  {text: 'SETIAP MALAM', from: beatF(6), to: beatF(11)},
  {text: 'DI DUNIA MEDIS', from: beatF(11), to: beatF(21)},
  {text: 'KEPALA KELUARGA', from: beatF(21), to: beatF(27)},
  {text: 'PMO SAVIOR', from: beatF(27), to: TOTAL_FRAMES},
];
export const chipAt = (f: number) => CHIPS.find((c) => f >= c.from && f < c.to);
