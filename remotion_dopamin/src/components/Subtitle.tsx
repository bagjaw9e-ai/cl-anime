// SUBTITLE (komponen teknis lama yang BOLEH dipakai ulang): maks 3 kata, TENGAH BAWAH (pusat y 1400), 2 baris hanya bila lebar > 820 px,
// putih + stroke tipis gelap + shadow lembut, kata aktif neon kuning #F5FF3B + glow, tanpa tanda baca. Tidak ikut kamera (di luar layer dunia).
import React from 'react';
import {FONT} from '../fonts';
import {FPS_T, WORDS} from '../timeline';
import {chunkAt, cleanWord} from '../subtitles';

const cl = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const eout = (x: number) => 1 - Math.pow(1 - cl(x), 3);
/* ---------- maks 3 kata, tengah bawah (pusat y 1400), Poppins Bold 66 px, 2 baris hanya bila lebar > 820 px ---------- */
export const SUB_SIZE = 66, MAX_W = 820;
let ctx: CanvasRenderingContext2D | null = null;
const measure = (s: string) => {
  if (typeof document === 'undefined') return s.length * SUB_SIZE * 0.6;
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  ctx!.font = `700 ${SUB_SIZE}px Poppins`;
  return ctx!.measureText(s).width;
};
export const splitLines = (words: string[]) => {
  const wOf = (a: number, b: number) => measure(words.slice(a, b).join(' '));
  if (wOf(0, words.length) <= MAX_W || words.length < 2) return [[0, words.length]];
  let best = 1, bw = 1e9;
  for (let i = 1; i < words.length; i++) { const m = Math.max(wOf(0, i), wOf(i, words.length)); if (m < bw) { bw = m; best = i; } }
  return [[0, best], [best, words.length]];
};

export const SubtitleView: React.FC<{f: number}> = ({f}) => {
  const c = chunkAt(f);
  if (!c) return null;
  const t = f / FPS_T;
  const words = c.words.map((i) => cleanWord(WORDS[i].w)).filter((w) => w.length > 0);
  const idx = c.words.filter((i) => cleanWord(WORDS[i].w).length > 0);
  const lines = splitLines(words);
  const appear = eout((f - Math.round(c.s * FPS_T)) / 5);
  const cy = 1400, lh = 80;
  // hanya SATU kata aktif: kata terakhir yang sudah mulai diucapkan (dan belum lewat jauh)
  let act = -1;
  idx.forEach((wi, k) => { if (WORDS[wi].s - 0.02 <= t && t < WORDS[wi].e + 0.25) act = k; });
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      {lines.map(([a, b], li) => {
        const y = lines.length === 1 ? cy : cy + (li - 0.5) * lh;
        return (
          <div key={li} style={{position: 'absolute', left: 80, width: 920, top: y - 48, height: 96, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24,
            transform: `translateY(${(1 - appear) * 14}px) scale(${0.94 + 0.06 * appear})`, opacity: appear}}>
            {words.slice(a, b).map((w, k) => {
              const active = act === a + k;
              return (
                <span key={k} style={{position: 'relative', fontFamily: FONT, fontWeight: 700, fontSize: SUB_SIZE, lineHeight: 1, whiteSpace: 'nowrap',
                  color: active ? '#F5FF3B' : '#FFFFFF', WebkitTextStroke: '2px rgba(8,10,18,0.85)', paintOrder: 'stroke fill',
                  textShadow: active ? '0 0 18px rgba(245,255,59,0.85), 0 0 40px rgba(245,255,59,0.45), 0 4px 12px rgba(0,0,0,0.7)' : '0 4px 14px rgba(0,0,0,0.65), 0 0 22px rgba(0,0,0,0.35)',
                  transform: active ? 'scale(1.04)' : 'none', display: 'inline-block'}}>
                  <span style={{position: "relative"}}>{w}</span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

