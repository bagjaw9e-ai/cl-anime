// KARTU JUDUL ala referensi ("3 tahun kemudian.."): layar gelap, teks putih di tengah (titik muncul satu-satu) + sub-teks kecil abu.
// Untuk video ini DINONAKTIFKAN (timeline.ts: TITLE_CARD = false): jeda napas sebelum "Di dunia medis" hanya 0,25 dtk (< 0,5 dtk),
// jadi pergantian ke bagian 2 memakai transisi fade lewat gelap ('dark') biasa sesuai brief.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../fonts';

export const TitleCard: React.FC<{f: number; from: number; dur: number; text: string; sub?: string}> = ({f, from, dur, text, sub}) => {
  const k = (f - from) / dur;
  if (k < 0 || k > 1) return null;
  const op = Math.min(1, k * 5, (1 - k) * 5);
  const dots = Math.min(2, Math.floor(k * 6));
  return (
    <AbsoluteFill style={{background: '#0E151B', opacity: op, alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 64, color: '#FFFFFF', filter: `blur(${Math.max(0, 1 - k * 4) * 8}px)`}}>{text}{'.'.repeat(dots)}</div>
      {sub && <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 26, letterSpacing: 8, color: '#8A90A0', marginTop: 18}}>{sub}</div>}
    </AbsoluteFill>
  );
};
