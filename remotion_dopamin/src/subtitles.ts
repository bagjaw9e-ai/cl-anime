// Video "seribu adegan". SUBTITLE SAJA (tanpa poin penting / teks fase / baterai): TENGAH BAWAH (pusat y ≈1400), chunk MAKS 3 KATA di layar
// (data/subs.json, dipotong di jeda alami/tanda baca + override manual di scripts/build_timeline.py), TANPA tanda baca apa pun,
// kata yang sedang diucapkan = neon kuning #F5FF3B + glow (word-level Whisper). Default 1 baris; bila lebar > 820 px pada font normal (66 px)
// → 2 baris (isi sama, 2+1 / 1+2 paling seimbang) — diukur saat render (components/Subtitle.tsx), font TIDAK dikecilkan.
import SUBS_JSON from '../data/subs.json';
import {FPS_T} from './timeline';

export type Chunk = {words: number[]; s: number; e: number};
export const CHUNKS = SUBS_JSON as Chunk[];

// bersihkan tanda baca untuk tampilan (tanda hubung "apa-apa"/"orang-orang" -> spasi; tanda kutip, titik, koma, ?, ! dibuang)
export const cleanWord = (w: string) => w.replace(/-/g, ' ').replace(/[^\p{L}\p{N} ]/gu, '').trim();

export const chunkAt = (f: number) => {
  const t = f / FPS_T;
  let cur: Chunk | undefined;
  for (const c of CHUNKS) if (c.s <= t + 0.03) cur = c;
  if (cur && t > cur.e + 0.6) return undefined;
  return cur;
};
