// CAPTION ala referensi: atas tengah (blok ±y 270-440), maks 3 kata per tampilan, Plus Jakarta Sans.
// Kata muncul per kata sinkron vokal (ruang sudah dicadangkan -> baris tidak bergeser), kata KUNCI dibungkus kotak outline teal
// + fill teal gelap + 2 handle bulat (pojok kiri-atas & kanan-bawah) yang "digambar" saat kata muncul.
// Kata yang sedang dinyanyikan lebih terang + scale 1.05. Chunk berganti tanpa jeda kosong (data CHUNKS).
import React from 'react';
import {CHUNKS, WORDS} from '../lyrics';
import {FONT} from '../fonts';
import {K, Z} from '../klipTheme';
import {cl, eout, lin} from '../anim';

const Handle: React.FC<{style: React.CSSProperties; k: number}> = ({style, k}) => (
  <div style={{position: 'absolute', width: 14, height: 14, borderRadius: 7, background: K.bg0, border: `3px solid ${K.teal}`,
    transform: `scale(${k})`, ...style}} />
);

export const Caption: React.FC<{T: number; size?: number; shadow?: string}> = ({T, size = 68, shadow = '0 4px 18px rgba(0,0,0,0.75)'}) => {
  const ci = CHUNKS.findIndex((c) => T >= c.s && T < c.e);
  if (ci < 0) return null;
  const ch = CHUNKS[ci];
  const words = ch.w.map((i) => ({...WORDS[i], i}));
  // ukuran adaptif bila chunk panjang (mis. "porn-induced erectile dysfunction")
  const chars = words.reduce((a, w) => a + w.t.length, 0);
  const fs = chars > 24 ? size * 0.86 : size;
  return (
    <div style={{position: 'absolute', left: Z.SAFE_X, width: 1080 - Z.SAFE_X * 2, top: Z.captionY - fs * 0.85, display: 'flex', flexWrap: 'wrap',
      justifyContent: 'center', alignItems: 'center', rowGap: 10, columnGap: 18, fontFamily: FONT, fontSize: fs, lineHeight: 1.18, textShadow: shadow}}>
      {words.map((w) => {
        const appear = cl((T - (w.s - 0.06)) / 0.1);
        const singing = T >= w.s - 0.02 && T < w.e + 0.04;
        const past = T >= w.e + 0.04;
        const pop = singing ? 1.05 : 1;
        const color = singing ? '#FFFFFF' : past ? '#E4E9F0' : '#FFFFFF';
        const op = appear * (singing ? 1 : 0.88);
        const blur = (1 - appear) * 6;
        const style: React.CSSProperties = {position: 'relative', display: 'inline-block', opacity: op, color, fontWeight: w.key ? 800 : 600,
          transform: `translateY(${(1 - eout(appear)) * 14}px) scale(${pop})`, filter: blur > 0.1 ? `blur(${blur}px)` : undefined,
          transition: 'none', whiteSpace: 'nowrap'};
        if (!w.key) return <span key={w.i} style={style}>{w.t}</span>;
        const bk = eout(lin(T, w.s - 0.06, w.s + 0.16));
        return (
          <span key={w.i} style={{...style, padding: '0 14px', margin: '0 -4px'}}>
            <span style={{position: 'absolute', inset: '2px 0 0 0', border: `3.5px solid ${K.teal}`, background: K.tealDark, borderRadius: 4,
              transform: `scaleX(${0.6 + 0.4 * bk})`, opacity: bk, boxShadow: singing ? `0 0 18px ${K.tealGlow}` : 'none'}} />
            <Handle style={{left: -8, top: -6}} k={bk} />
            <Handle style={{right: -8, bottom: -8}} k={bk} />
            <span style={{position: 'relative'}}>{w.t}</span>
          </span>
        );
      })}
    </div>
  );
};
