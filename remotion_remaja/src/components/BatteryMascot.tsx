// MASKOT BATERAI BERTANGAN (overlay, TIDAK ikut kamera): baterai horizontal casing gelap + outline putih tipis + rim oranye, dua lengan ramping
// bersarung tangan putih kartun, tanpa kaki, dua mata titik kecil di atas angka. Isi bar gradasi merah → kuning → hijau, angka persen LED putih.
// Persen = frame / (total - 1), 100 tepat di frame terakhir. Gestur: idle (ketuk casing), wave (ganti fase), cover (tutup mata), palm (tepok jidat), thumb.
import React from 'react';
import {useSid} from './Phone';

export type BatGesture = 'idle' | 'wave' | 'cover' | 'palm' | 'thumb';
export type BatCue = [number, number, BatGesture]; // [mulai, selesai, gestur]
type Hand = {x: number; y: number; r: number; shape: 'rest' | 'open' | 'thumb'};
const cl = (v: number) => Math.max(0, Math.min(1, v));
const ss = (v: number) => { const c = cl(v); return c * c * (3 - 2 * c); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const W = 216, H = 92;

// target tangan (sisi: -1 kiri, 1 kanan) per gestur; koordinat pusat casing
const target = (g: BatGesture, side: -1 | 1, f: number, u: number): Hand => {
  switch (g) {
    case 'wave': return side === 1 ? {x: 146 + Math.sin(f * 0.42) * 15, y: -58, r: Math.sin(f * 0.42) * 24, shape: 'open'} : {x: -120, y: 54, r: 12, shape: 'rest'};
    case 'cover': return {x: side * 32, y: -20 + Math.sin(f * 0.9) * 1.2, r: side * -66, shape: 'open'};
    case 'palm': return side === 1 ? {x: 24, y: -30 + (u < 9 ? -Math.sin(cl(u / 9) * Math.PI) * 26 : 0), r: -58, shape: 'open'} : {x: -128, y: 46, r: 16, shape: 'rest'};
    case 'thumb': return side === 1 ? {x: 144, y: -34 - Math.abs(Math.sin(f * 0.24)) * 5, r: 0, shape: 'thumb'} : {x: -144, y: -34 - Math.abs(Math.sin(f * 0.24 + 0.6)) * 5, r: 0, shape: 'thumb'};
    default: { // idle: ketuk-ketuk casing bergantian
      const c = ((f + (side === 1 ? 0 : 26)) % 52) / 52, tap = c < 0.34 ? Math.abs(Math.sin((c / 0.34) * Math.PI * 2)) : 0;
      return {x: side * (94 + tap * 5), y: 40 + tap * 11, r: side * (-26 + tap * 12), shape: 'rest'};
    }
  }
};

const Glove: React.FC<{shape: Hand['shape']; side: -1 | 1}> = ({shape, side}) => {
  const st = {fill: '#F7F5F0', stroke: '#12131A', strokeWidth: 2.6, strokeLinejoin: 'round' as const};
  if (shape === 'open') return (
    <g>{/* telapak terbuka: 3 jari + jempol, jari ke atas */}
      {[-1, 0, 1].map((i) => <rect key={i} x={-6.5 + i * 10} y={-32 + Math.abs(i) * 4} width={13} height={28} rx={6.5} transform={`rotate(${i * 13} ${i * 10} 0)`} {...st} />)}
      <rect x={-6} y={-14} width={12} height={24} rx={6} transform={`translate(${-side * 14},2) rotate(${-side * 58})`} {...st} />
      <path d="M -16 -8 Q -18 14 0 16 Q 18 14 16 -8 Q 0 -14 -16 -8 Z" fill="#F7F5F0" stroke="#12131A" strokeWidth={2.6} />
      <path d="M -7 6 Q 0 10 7 6" stroke="#B9B4AA" strokeWidth={2} fill="none" strokeLinecap="round" />
      <rect x={-13} y={13} width={26} height={9} rx={4.5} {...st} />
    </g>
  );
  if (shape === 'thumb') return (
    <g>
      <rect x={-7} y={-34} width={14} height={30} rx={7} transform={`rotate(${side * -8})`} {...st} />
      <rect x={-17} y={-11} width={34} height={29} rx={11} {...st} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${side * -4} ${-4 + i * 8} L ${side * -15} ${-4 + i * 8}`} stroke="#12131A" strokeWidth={2} strokeLinecap="round" />)}
      <rect x={-13} y={17} width={26} height={9} rx={4.5} {...st} />
    </g>
  );
  return (
    <g>{/* tangan rileks: jari menunjuk ke bawah siap mengetuk */}
      {[-1, 0, 1].map((i) => <rect key={i} x={-5.5 + i * 9} y={2} width={11} height={17} rx={5.5} {...st} />)}
      <rect x={-16} y={-14} width={32} height={25} rx={11} {...st} />
      <rect x={-12} y={-20} width={24} height={9} rx={4.5} {...st} />
    </g>
  );
};

export const BatteryMascot: React.FC<{f: number; total: number; cues?: BatCue[]; x?: number; y?: number; s?: number; force?: BatGesture; pct?: number}> = ({f, total, cues = [], x = 540, y = 270, s = 1, force, pct}) => {
  const id = useSid('bm');
  const p = pct ?? cl(f / (total - 1));
  const shown = pct !== undefined ? Math.round(pct * 100) : f >= total - 1 ? 100 : Math.min(99, Math.floor(p * 100));
  // gestur aktif + sebelumnya → posisi tangan dicampur 9 frame
  const all: BatCue[] = [[-9999, 99999, 'idle'], ...cues.slice().sort((a, b) => a[0] - b[0])];
  const gAt = (ff: number): [BatGesture, number] => { let g: BatGesture = 'idle', st = -9999; for (const c of all) if (ff >= c[0] && ff < c[1]) { g = c[2]; st = c[0]; } if (g === 'idle') for (const c of cues) if (c[1] <= ff) st = Math.max(st, c[1]); return [g, st]; };
  const [g, g0] = force ? [force, f - 40] as [BatGesture, number] : gAt(f);
  const prev = force ?? gAt(g0 - 1)[0];
  const k = ss((f - g0) / 9);
  const hand = (side: -1 | 1): Hand => { const a = target(prev, side, f, 99), b = target(g, side, f, f - g0); return {x: mx(a.x, b.x, k), y: mx(a.y, b.y, k) - Math.sin(k * Math.PI) * 14, r: mx(a.r, b.r, k), shape: k > 0.45 ? b.shape : a.shape}; };
  const inFront = g === 'cover' || g === 'palm' || prev === 'cover' || prev === 'palm';
  const bob = Math.sin(f * 0.07) * 2.2, tilt = Math.sin(f * 0.045) * 0.9 + (g === 'wave' ? Math.sin(f * 0.21) * 2 * k : 0) + (g === 'palm' ? 3 * k : 0);
  const blink = f % 97 < 5 ? 0.15 : 1, shut = g === 'cover' || g === 'palm' ? 1 - k : 1;
  const happy = g === 'thumb' || g === 'wave';
  const limb = (side: -1 | 1, h: Hand) => { // lengan 2 ruas lentur (kurva) dari sisi casing ke pergelangan
    const sx = side * (W / 2 - 3), sy = 8, ra = (h.r * Math.PI) / 180, q = h.shape === 'rest' ? -18 : 20, wx = h.x - Math.sin(ra) * q, wy = h.y + Math.cos(ra) * q;
    const over = Math.abs(h.x) < 90; const mxx = over ? sx + side * 30 : (sx + wx) / 2 + side * (h.shape === 'rest' ? 34 : 30), myy = over ? -34 : (sy + wy) / 2 + (h.shape === 'rest' ? -6 : 16);
    const d = `M ${sx} ${sy} Q ${mxx} ${myy} ${wx} ${wy}`;
    return <g fill="none" strokeLinecap="round"><path d={d} stroke="#F7F5F0" strokeWidth={13} /><path d={d} stroke="#171922" strokeWidth={8.5} /><path d={d} stroke="#FF9A4A" strokeWidth={1.8} opacity={0.8} transform="translate(-1.6,-2)" /></g>;
  };
  const hands = ([-1, 1] as const).map((sd) => ({sd, h: hand(sd)}));
  const limbs = hands.map(({sd, h}) => <g key={sd}>{limb(sd, h)}</g>);
  const gloves = hands.map(({sd, h}) => <g key={sd} transform={`translate(${h.x},${h.y}) rotate(${h.r})`}><Glove shape={h.shape} side={sd} /></g>);
  const iw = W - 20, fw = iw * p;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s}) rotate(${tilt})`}>
      <defs>
        <linearGradient id={`${id}f`} x1={-iw / 2} y1="0" x2={iw / 2} y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FF2D2D" /><stop offset="0.5" stopColor="#FFC61A" /><stop offset="1" stopColor="#2FE06A" /></linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23252F" /><stop offset="1" stopColor="#0B0C12" /></linearGradient>
        <clipPath id={`${id}k`}><rect x={-iw / 2} y={-H / 2 + 10} width={iw} height={H - 20} rx={14} /></clipPath>
      </defs>
      {!inFront && limbs}
      <rect x={W / 2 - 1} y={-17} width={15} height={34} rx={6} fill="#171922" stroke="#F7F5F0" strokeWidth={3} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={24} fill={`url(#${id}c)`} stroke="#F7F5F0" strokeWidth={3.4} />
      <path d={`M ${-W / 2 + 5} 8 L ${-W / 2 + 5} ${-H / 2 + 24} Q ${-W / 2 + 6} ${-H / 2 + 5} ${-W / 2 + 26} ${-H / 2 + 5} L ${W / 2 - 40} ${-H / 2 + 5}`} stroke="#FF9A4A" strokeWidth={3} fill="none" strokeLinecap="round" />
      <g clipPath={`url(#${id}k)`}>
        <rect x={-iw / 2} y={-H / 2} width={iw} height={H} fill="#07080C" />
        <rect x={-iw / 2} y={-H / 2} width={Math.max(0.01, fw)} height={H} fill={`url(#${id}f)`} opacity={0.92} />
        {fw > 6 && <rect x={-iw / 2 + fw - 4} y={-H / 2} width={4} height={H} fill="#FFFFFF" opacity={0.75} />}
        <rect x={-iw / 2} y={-H / 2 + 12} width={iw} height={11} fill="#FFFFFF" opacity={0.13} />
      </g>
      {/* mata titik kecil */}
      {[-1, 1].map((sd) => happy && k > 0.5
        ? <path key={sd} d={`M ${sd * 26 - 8} -19 Q ${sd * 26} -30 ${sd * 26 + 8} -19`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" style={{paintOrder: 'stroke'}} />
        : <g key={sd}><ellipse cx={sd * 26} cy={-22} rx={7.5} ry={8.5 * Math.max(0.12, blink * shut)} fill="#FFFFFF" stroke="#0A0B10" strokeWidth={2.2} /><circle cx={sd * 26 + Math.sin(f * 0.03) * 2.5} cy={-21} r={3.6 * Math.max(0, blink * shut)} fill="#0A0B10" /></g>)}
      {/* angka persen LED */}
      <text x={0} y={30} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={42} letterSpacing={-1} fill="#FFFFFF" stroke="#0A0B10" strokeWidth={8} strokeLinejoin="round"
        style={{paintOrder: 'stroke', filter: 'drop-shadow(0 0 5px rgba(255,42,31,0.95))'}}>{shown}%</text>
      {inFront && limbs}
      {gloves}
    </g>
  );
};
