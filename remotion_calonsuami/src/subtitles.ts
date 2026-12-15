// Video "calon suami pecandu PMO". SUBTITLE (TENGAH BAWAH, pusat y ≈1380, area y ±1310-1470): chunk MAKS 3 KATA di layar (data/subs.json, dipotong di jeda alami/tanda baca),
// TANPA tanda baca, kata yang sedang diucapkan = neon kuning #F5FF3B + glow (word-level Whisper). Default 1 baris; bila lebar teks > 820 px pada font normal (66 px) → pecah 2 baris (isi sama,
// pembagian paling seimbang) — diukur saat render (components/Subtitle.tsx), font TIDAK dikecilkan.
// + jadwal TEKS POIN PENTING 💬 = kotak rounded MERAH CORAL #FF6B6B teks hitam #111111 (maks 3 kata, 1 baris, QUICK POP; subtitle DISEMBUNYIKAN).
import SUBS_JSON from '../data/subs.json';
import {BEATS, FPS_T, WORDS} from './timeline';

export type Chunk = {words: number[]; s: number; e: number};
export const CHUNKS = SUBS_JSON as Chunk[];

// bersihkan tanda baca untuk tampilan subtitle (tanda hubung "e-book"/"basa-basi" -> spasi, tanpa tanda baca apa pun)
export const cleanWord = (w: string) => w.replace(/-/g, ' ').replace(/[^\p{L}\p{N}% ]/gu, '').trim(); // '145%' tetap (simbol satuan, bukan tanda baca)

// istilah kunci (dibandingkan dalam huruf kecil, tanpa tanda baca); frasa 2 kata ditandai di kedua katanya
const KEY_SINGLE: string[] = []; // video ini: TANPA kotak istilah kunci (subtitle putih + kata aktif neon kuning saja)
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
  [1, 'JANGAN PILIH DIA', 'calon'],
  [2, 'TERUS MENEMPEL', 'menempel'],
  [4, 'DOPAMIN BESAR', 'dopamin'],
  [5, 'CUMA OBJEK', 'objek'],
  [6, 'TANPA PEDULI ISTRI', 'tanpa'],
  [7, 'URING URINGAN', 'uring-uringan'],
  [9, 'EMPATI MATI', 'mati'],
  [10, 'ABUSIVE', 'abusive'],
  [11, 'PFC RUSAK', 'PFC'],
  [12, 'OTAK TENGAH MENGUAT', 'tengah'],
  [13, 'MAKIN BARBAR', 'barbar'],
  [14, 'PILIH MAIN SENDIRI', 'pilih'],
  [15, 'LINK DI BIO', 'link', undefined, undefined, 1.3], // selesai sebelum lampu meredup + jam muncul ("tapi")
  [17, 'NGGAK DIHIRAUKAN', 'dihiraukan'],
  [18, 'MASUK KELUAR', 'masuk'],
  [19, 'CUMA CARI BACOL', 'cari'],
  [20, 'GELISAH & SAKAU', 'gelisah'],
  [21, 'JANGAN NAIF', 'naif'],
  [22, 'SERIBU ADEGAN', 'seribu'],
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
