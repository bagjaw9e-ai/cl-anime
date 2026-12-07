// SUBTITLE ala ref-2 (atas tengah, area y ±280-430): chunk MAKS 3 KATA di layar (data/subs.json, dipotong di jeda alami/tanda baca),
// TANPA tanda baca, kata yang sedang diucapkan = neon kuning #F5FF3B + glow (word-level Whisper). Istilah kunci dibungkus kotak
// outline teal + handle (ala ref-2). Default 1 baris; bila lebar teks > 820 px pada font normal (66 px) → pecah 2 baris (isi sama,
// pembagian paling seimbang) — diukur saat render (components/Subtitle.tsx), font TIDAK dikecilkan.
// + jadwal TEKS POIN PENTING 💬 gaya LABEL MAKER (maks 3 kata, 1 baris; subtitle DISEMBUNYIKAN selama tampil).
import SUBS_JSON from '../data/subs.json';
import {BEATS, FPS_T, WORDS} from './timeline';

export type Chunk = {words: number[]; s: number; e: number};
export const CHUNKS = SUBS_JSON as Chunk[];

// bersihkan tanda baca untuk tampilan subtitle (tanda hubung "e-book"/"basa-basi" -> spasi, tanpa tanda baca apa pun)
export const cleanWord = (w: string) => w.replace(/-/g, ' ').replace(/[^\p{L}\p{N}% ]/gu, '').trim(); // '145%' tetap (simbol satuan, bukan tanda baca)

// istilah kunci (dibandingkan dalam huruf kecil, tanpa tanda baca); frasa 2 kata ditandai di kedua katanya
const KEY_SINGLE = ['withdrawal', 'sakau', 'testosteron', 'flatline', 'amigdala', 'dopamin', 'neuroplasticity', 'pfc'];
const KEY_PAIRS: Array<[string, string]> = [['pmo', 'savior']];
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
// [beat, teks (maks 3 kata), kata pemicu (muncul saat kata ini diucapkan), beat terakhir boleh tampil, count]
const K: Array<[number, string, string, number?, KeyPoint['count']?]> = [
  [1, 'APA YANG TERJADI?', 'terjadi'],
  [4, '30 HARI?', '30', undefined, {from: 0, to: 30}],
  [5, 'PALING BERAT', 'paling'],
  [7, 'HAFAL POLANYA', 'hafal'],
  [12, 'WITHDRAWAL', 'withdrawal'],
  [14, 'STUDI ZHEJIANG', 'zhejiang'],
  [16, 'NAIK 145%', '145', undefined, {from: 100, to: 145}],
  [22, 'FLATLINE', 'flatline'],
  [24, 'RESET DOPAMIN', 'dopamin'],
  [27, 'OTAK DIDETOKS', 'didetoks'],
  [28, 'LINK DI BIO', 'link', 29],
  [32, 'LATIH OTAK MEMILIH', 'melatih'],
  [34, 'FOKUS LEBIH PANJANG', 'lebih'],
  [35, 'BUKAN BUDAK NAFSU', 'dikendalikan'],
  [37, 'PFC DOMINAN', 'pfc'],
  [38, '66 HARI', '66', undefined, {from: 0, to: 66}],
  [41, 'HAL NORMAL', 'normal'],
];
const MAX_DUR = 2.8;
export const KEYPOINTS: KeyPoint[] = K.map(([beat, text, key, lastBeat, count]) => {
  const b = BEATS[beat - 1];
  const kw = WORDS.slice(b.w0, b.w1).find((w) => norm(w.w) === norm(key));
  if (!kw) throw new Error(`kata pemicu "${key}" tidak ada di beat ${beat}`);
  const s = Math.max(b.start + 0.03, kw.s - 0.05);
  const end = BEATS[(lastBeat ?? beat) - 1].end;
  return {beat, text, s, e: Math.min(end - 0.05, s + MAX_DUR), count};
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
