// SUBTITLE ala ref-2 (TENGAH BAWAH, pusat y ≈1380, area y ±1310-1470): chunk MAKS 3 KATA di layar (data/subs.json, dipotong di jeda alami/tanda baca),
// TANPA tanda baca, kata yang sedang diucapkan = neon kuning #F5FF3B + glow (word-level Whisper). Istilah kunci dibungkus kotak
// outline teal + handle (ala ref-2). Default 1 baris; bila lebar teks > 820 px pada font normal (66 px) → pecah 2 baris (isi sama,
// pembagian paling seimbang) — diukur saat render (components/Subtitle.tsx), font TIDAK dikecilkan.
// + jadwal TEKS POIN PENTING 💬 = badge LIME #B8F35C teks navy (maks 3 kata, 1 baris, POP/COUNT; subtitle DISEMBUNYIKAN selama tampil).
import SUBS_JSON from '../data/subs.json';
import {BEATS, FPS_T, WORDS} from './timeline';

export type Chunk = {words: number[]; s: number; e: number};
export const CHUNKS = SUBS_JSON as Chunk[];

// bersihkan tanda baca untuk tampilan subtitle (tanda hubung "e-book"/"basa-basi" -> spasi, tanpa tanda baca apa pun)
export const cleanWord = (w: string) => w.replace(/-/g, ' ').replace(/[^\p{L}\p{N}% ]/gu, '').trim(); // '145%' tetap (simbol satuan, bukan tanda baca)

// istilah kunci (dibandingkan dalam huruf kecil, tanpa tanda baca); frasa 2 kata ditandai di kedua katanya
const KEY_SINGLE = ['kortisol', 'dopamin', 'reseptor', 'magnesium', 'amigdala', 'neuroplasticity'];
const KEY_PAIRS: Array<[string, string]> = [];
const norm = (w: string) => w.replace(/[^\w]/g, '').toLowerCase();
export const KEY_WORDS: Set<number> = (() => {
  const s = new Set<number>();
  WORDS.forEach((w, i) => {
    const n = norm(w.w);
    if (KEY_SINGLE.includes(n)) s.add(i);
    for (const [a, b] of KEY_PAIRS) if (n === a && WORDS[i + 1] && norm(WORDS[i + 1].w) === b) { s.add(i); s.add(i + 1); }
  });
  return s;
})();

// ---------------- TEKS POIN PENTING 💬 ----------------
// count = angka yang dihitung (COUNT): {from, to, at: indeks token angka di `text`}
export type KeyPoint = {beat: number; text: string; s: number; e: number; count?: {from: number; to: number}};
// [beat, teks (maks 3 kata), kata pemicu (muncul saat kata ini diucapkan), beat terakhir boleh tampil, count, durasi maks (dtk)]
const K: Array<[number, string, string, number?, KeyPoint['count']?, number?]> = [
  [1, 'SETIAP HARI', 'setiap'],
  [3, 'NONTON PORNOGRAFI', 'nonton'],
  [4, 'KORTISOL TINGGI', 'kortisol'],
  [5, 'STRES 999', 'tinggi', 6, {from: 120, to: 999}, 1.2],
  [7, 'DOPAMIN PALSU', 'puas', 8, undefined, 1.3],
  [9, 'RESEPTOR RUSAK', 'rusak', 10, undefined, 1.3],
  [10, 'TURUNKAN KORTISOL', 'diturunkan', 11, undefined, 1.1],
  [11, 'MAGNESIUM', 'magnesium'],
  [18, 'KORTISOL TURUN', 'menurunkan'],
  [19, 'NEMPEL DI AMIGDALA', 'menempel'],
  [24, 'BIAR PLONG', 'agar'],
  [25, 'JALAN PINTAS', 'jalan'],
  [26, 'GELISAH SEHARIAN', 'gelisah'],
  [27, 'LINK DI BIO', 'bio', 28],
  [28, 'LEPAS & PULIH', 'lepas', undefined],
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
