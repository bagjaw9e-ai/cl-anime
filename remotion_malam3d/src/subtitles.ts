// SUBTITLE (TENGAH BAWAH, pusat y ≈1380): chunk MAKS 3 KATA di layar (data/subs.json, dipotong di jeda alami/tanda baca), TANPA tanda baca,
// kata yang sedang diucapkan = neon kuning #F5FF3B + glow (word-level Whisper). Putih tebal 66 px, stroke tipis gelap + shadow lembut.
// Default 1 baris; bila lebar teks > 820 px → pecah 2 baris (isi sama, pembagian paling seimbang), font TIDAK dikecilkan.
// + jadwal TEKS POIN PENTING 💬 = huruf EMAS #FFC23D outline ungu tua #2A1B3D di plat ungu #3B2A5C berbingkai emas (maks 3 kata, 1 baris,
// POP + glitch + sparkle / COUNT; subtitle DISEMBUNYIKAN selama tampil).
import SUBS_JSON from '../data/subs.json';
import {BEATS, FPS_T, WORDS} from './timeline';

export type Chunk = {words: number[]; s: number; e: number};
export const CHUNKS = SUBS_JSON as Chunk[];

// bersihkan tanda baca untuk tampilan subtitle (tanda hubung "e-book"/"basa-basi" -> spasi, tanpa tanda baca apa pun)
export const cleanWord = (w: string) => w.replace(/-/g, ' ').replace(/[^\p{L}\p{N} ]/gu, '').trim();

const norm = (w: string) => w.replace(/[^\w]/g, '').toLowerCase();

// ---------------- TEKS POIN PENTING 💬 ----------------
// count = angka yang dihitung (COUNT): {from, to, at: indeks token angka di `text`}
export type KeyPoint = {beat: number; text: string; s: number; e: number; count?: {from: number; to: number}};
// [beat, teks (maks 3 kata), kata pemicu (muncul saat kata ini diucapkan), beat terakhir boleh tampil, count, durasi maks (dtk)]
const K: Array<[number, string, string, number?, KeyPoint['count']?, number?]> = [
  [1, 'JANGAN PERNAH', 'jangan', undefined, undefined, 0.6],
  [3, 'MALAM HARI', 'malam', 4, undefined, 1.0],
  [4, 'SALAH BESAR', 'kesalahan', 5, undefined, 1.3],
  [5, 'INSOMNIA', 'insomnia', 6, undefined, 1.0],
  [6, 'INI JEBAKANNYA', 'jebakannya', 7, undefined, 1.0],
  [9, 'ISTIRAHAT RUSAK', 'rusak', undefined, undefined, 1.4],
  [11, 'SABOTASE OTAK', 'nyabotase', undefined, undefined, 1.5],
  [14, 'NGEGAS DOPAMIN', 'ngegas'],
  [17, 'MODE SIAGA', 'mode', 18, undefined, 1.0],
  [20, 'BLUE LIGHT', 'blue', 21, undefined, 1.5],
  [23, 'MENDADAK TELER', 'mendadak'],
  [24, 'ILUSI KIMIAWI', 'ilusi', 25, undefined, 1.3],
  [28, 'SIRKADIAN KACAU', 'sirkadiannya', 29, undefined, 1.7],
  [30, 'BADAN RONTOK', 'rontok', 31, undefined, 0.75],
  [31, 'BRAIN FOG', 'brain', 32, undefined, 0.9],
  [33, 'SKOR 23', 'udah', 34, {from: 100, to: 23}, 1.5],
  [36, 'JALAN PINTAS', 'jalan', 37, undefined, 1.8],
  [38, 'SUSAH MEREM', 'susah', undefined, undefined, 1.0],
  [39, 'LINK DI BIO', 'link', 40, undefined, 1.0],
  [42, 'BUKAN KEWAJIBAN', 'wajib', undefined, undefined, 3.4],
];
const MAX_DUR = 2.8;
export const KEYPOINTS: KeyPoint[] = K.map(([beat, text, key, lastBeat, count, maxDur]) => {
  const b = BEATS[beat - 1];
  const kw = WORDS.slice(b.w0, b.w1).find((w) => norm(w.w) === norm(key));
  if (!kw) throw new Error(`kata pemicu "${key}" tidak ada di beat ${beat}`);
  const s = Math.max(b.start + 0.03, kw.s - 0.05);
  const end = BEATS[(lastBeat ?? beat) - 1].end;
  return {beat, text, s, e: Math.min(end - 0.05, s + (maxDur ?? MAX_DUR)), count};
});
KEYPOINTS.forEach((c, i) => { const n = KEYPOINTS[i + 1]; if (n && c.e > n.s - 0.05) c.e = n.s - 0.05; });

export const keyPointAt = (f: number) => KEYPOINTS.find((c) => f >= Math.round(c.s * FPS_T) && f < Math.round(c.e * FPS_T));
export const chunkAt = (f: number) => {
  const t = f / FPS_T;
  let cur: Chunk | undefined;
  for (const c of CHUNKS) if (c.s <= t + 0.03) cur = c;
  if (cur && t > cur.e + 0.6) return undefined;
  if (keyPointAt(f)) return undefined; // subtitle disembunyikan selama poin penting tampil
  // chunk yang (sebagian besar) tertutup poin penting tidak muncul lagi sesudahnya
  if (cur && KEYPOINTS.some((c) => (cur!.s + cur!.e) / 2 >= c.s && (cur!.s + cur!.e) / 2 < c.e)) return undefined;
  return cur;
};
