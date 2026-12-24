// SUBTITLE: maks 3 kata, pusat y 1420, Poppins ExtraBold 66 px, 2 baris paling seimbang bila lebar > 820 px (font tidak mengecil). Hanya teks, tanpa tanda baca.
import React from 'react';
import {FONT, textW} from '../fonts';
import {chunkAt, cleanWord} from '../subtitles';
import {NEON, eo} from '../theme';
import {FPS_T, WORDS} from '../timeline';

export const SUB_SIZE = 66, SUB_Y = 1420, MAX_W = 820;
export const splitLines = (w: string[]): [number, number][] => {
  const m = (a: number, b: number) => textW(w.slice(a, b).join(' '), SUB_SIZE, 800);
  if (m(0, w.length) <= MAX_W || w.length < 2) return [[0, w.length]];
  let best = 1, bw = 1e9; for (let i = 1; i < w.length; i++) { const q = Math.max(m(0, i), m(i, w.length)); if (q < bw) { bw = q; best = i; } }
  return [[0, best], [best, w.length]];
};
export const Subtitle: React.FC<{f: number}> = ({f}) => {
  const c = chunkAt(f); if (!c) return null;
  const t = f / FPS_T, idx = c.words.filter((i) => cleanWord(WORDS[i].w).length > 0), words = idx.map((i) => cleanWord(WORDS[i].w)), L = splitLines(words), ap = eo((f - Math.round(c.s * FPS_T) + 1) / 5);
  let act = -1; idx.forEach((wi, k) => { if (WORDS[wi].s - 0.02 <= t && t < WORDS[wi].e + 0.25) act = k; });
  return <>{L.map(([a, b], li) => (
    <div key={li} style={{position: 'absolute', left: 80, width: 920, top: SUB_Y + (li - (L.length - 1) / 2) * 82 - 48, height: 96, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, transform: `translateY(${(1 - ap) * 14}px) scale(${0.94 + 0.06 * ap})`, opacity: ap}}>
      {words.slice(a, b).map((w, k) => { const on = act === a + k; return <span key={k} style={{fontFamily: FONT, fontWeight: 800, fontSize: SUB_SIZE, lineHeight: 1, whiteSpace: 'nowrap', color: on ? NEON : '#FFFFFF', WebkitTextStroke: '8px rgba(10,11,22,0.92)', paintOrder: 'stroke fill', textShadow: on ? '0 0 20px rgba(245,255,59,0.8), 0 0 44px rgba(245,255,59,0.42), 0 5px 12px rgba(0,0,0,0.6)' : '0 5px 14px rgba(0,0,0,0.6)', transform: on ? 'scale(1.05)' : 'none', display: 'inline-block'}}>{w}</span>; })}
    </div>))}</>;
};
