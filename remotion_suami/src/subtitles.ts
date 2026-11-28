// Subtitle karaoke maks 3 kata (data/subs.json, dipotong di jeda alami) + TEKS POIN PENTING 💬 (subtitle 3 kata disembunyikan
// selama tampil, chunk yang tertutup tidak muncul lagi). Poin penting = teks MEDIUM 80-92 px di dalam KOTAK rounded
// (gelap semi-solid / kuning / merah, teks kontras), layer PALING DEPAN, posisi di tengah frame ilustrasi (KEY_POS per beat).
import SUBS_JSON from '../data/subs.json';
import {BEATS, FPS_T, WORDS} from './timeline';

export type Chunk = {words: number[]; s: number; e: number};
export const CHUNKS = SUBS_JSON as Chunk[];

// box: dark = kotak gelap semi-solid + teks putih (kata aksen kuning); yellow = kotak kuning + teks gelap; red = kotak merah + teks putih
// style: pop = scale 0→1,12→1 ; slam = jatuh dari atas + guncang kecil
export type KeyBox = 'dark' | 'yellow' | 'red';
export type KeyStyle = 'pop' | 'slam';
export type Callout = {beat: number; lines: string[]; accent: string[]; box: KeyBox; style: KeyStyle; s: number; e: number};
// [beat, baris, kata aksen, kotak, gaya masuk, kata pemicu (muncul saat kata ini diucapkan), beat terakhir boleh tampil]
const C: Array<[number, string[], string[], KeyBox, KeyStyle, string, number?]> = [
  [3, ['SUAMI PENGECUT'], ['PENGECUT'], 'dark', 'slam', 'pengecut', 4],
  [4, ['NGGAK PUNYA', 'HARGA DIRI'], [], 'red', 'slam', 'harga'],
  [5, ['PILIH KUNCI PINTU'], ['KUNCI'], 'dark', 'pop', 'ngunci'],
  [6, ['NGELES CAPEK KERJA'], ['NGELES'], 'dark', 'pop', 'ngeles'],
  [7, ['BUDAK IMAJINASI'], [], 'red', 'slam', 'budak'],
  [8, ['NANGIS SAMPAI PAGI'], ['PAGI'], 'dark', 'pop', 'nangis'],
  [9, ['DIBUANG DI KLOSET'], ['KLOSET'], 'dark', 'slam', 'dibuang', 10],
  [11, ['PORN-INDUCED', 'ERECTILE DYSFUNCTION'], [], 'yellow', 'pop', 'porn-induced', 11],
  [12, ['SARAF KEJANTANAN', 'RUSAK'], ['RUSAK'], 'dark', 'slam', 'merusak'],
  [17, ['DOPAMIN NGGAK NAIK'], ['NGGAK', 'NAIK'], 'dark', 'pop', 'dopamin'],
  [18, ['COOLIDGE EFFECT'], [], 'yellow', 'slam', 'Coolidge', 19],
  [20, ['LOYO VS BERINGAS'], ['VS'], 'red', 'slam', 'beringas'],
  [22, ['WIBAWA MUSNAH'], ['MUSNAH'], 'dark', 'slam', 'wibawa'],
  [24, ['SOSOK YANG DINGIN'], ['DINGIN'], 'dark', 'pop', 'sosok', 25],
  [26, ['MISKIN GAIRAH'], [], 'red', 'slam', 'miskin'],
  [28, ['LINK DI BIO'], [], 'yellow', 'pop', 'lewat'],
  [29, ['NYAMBUNG ULANG', 'SARAF'], ['SARAF'], 'dark', 'pop', 'nyambung'],
];
const MAX_DUR = 2.8;
const norm = (w: string) => w.replace(/[^\w-]/g, '').toLowerCase();
export const CALLOUTS: Callout[] = C.map(([beat, lines, accent, box, style, key, lastBeat]) => {
  const b = BEATS[beat - 1];
  const kw = WORDS.slice(b.w0, b.w1).find((w) => norm(w.w) === norm(key));
  if (!kw) throw new Error(`kata pemicu "${key}" tidak ada di beat ${beat}`);
  const s = Math.max(b.start + 0.03, kw.s - 0.05);
  const end = BEATS[(lastBeat ?? beat) - 1].end;
  return {beat, lines, accent, box, style, s, e: Math.min(end - 0.05, s + MAX_DUR)};
});
// jangan tumpang tindih: callout berakhir sebelum callout berikutnya masuk
CALLOUTS.forEach((c, i) => { const n = CALLOUTS[i + 1]; if (n && c.e > n.s - 0.05) c.e = n.s - 0.05; });

export const calloutAt = (f: number) => CALLOUTS.find((c) => f >= Math.round(c.s * FPS_T) && f < Math.round(c.e * FPS_T));
export const chunkAt = (f: number) => {
  const t = f / FPS_T;
  let cur: Chunk | undefined;
  for (const c of CHUNKS) if (c.s <= t + 0.03) cur = c;
  if (cur && t > cur.e + 0.6) return undefined;
  // chunk yang (sebagian besar) tertutup callout tidak muncul lagi sesudahnya
  if (cur && CALLOUTS.some((c) => (cur!.s + cur!.e) / 2 >= c.s && (cur!.s + cur!.e) / 2 < c.e)) return undefined;
  return cur;
};
