// OTAK BARU video "sejak remaja": MODEL OTAK KACA BERCAHAYA (tampak samping, lobus depan di KIRI). Badan tembus pandang amber dengan sulkus
// neon di dalam + inti cahaya. Status: crack (retak halus), pfc (lobus depan menyala kuning + label), wires (kabel cahaya tumbuh),
// slow (titik sinyal macet), plaster (plester menempel, retak menutup), tint (warna dasar). Pusat (0,0), lebar ±150, tinggi ±120 pada s=1.
import React from 'react';
import {useSid} from './Phone';

const cl = (v: number) => Math.max(0, Math.min(1, v));
const F = 'Poppins';
export const CEREBRUM = 'M -74 10 C -84 -12 -74 -38 -52 -46 C -42 -62 -14 -68 4 -61 C 26 -69 54 -57 62 -38 C 79 -28 84 -4 73 11 C 72 28 54 37 38 32 C 24 41 2 39 -8 30 C -24 38 -46 35 -54 25 C -67 26 -75 19 -74 10 Z';
const PFC = 'M -74 10 C -84 -12 -74 -38 -52 -46 C -46 -56 -34 -62 -22 -63 C -30 -46 -22 -34 -30 -20 C -36 -8 -28 6 -34 31 C -43 32 -50 30 -54 25 C -67 26 -75 19 -74 10 Z';
// sulkus = kurva kubik [x0,y0,x1,y1,x2,y2,x3,y3]; dipakai juga sebagai jalur sinyal
type Cub = [number, number, number, number, number, number, number, number];
const SULCI: Cub[] = [
  [-66, -8, -52, -22, -46, -2, -34, -16], [-56, 14, -44, 2, -36, 20, -20, 8], [-46, -38, -34, -28, -30, -46, -14, -40], [-24, -62, -30, -40, -18, -30, -26, -10],
  [2, -60, -8, -40, 10, -26, 0, -6], [30, -60, 20, -44, 36, -30, 26, -14], [-14, -10, 4, 4, 18, -14, 36, -2], [-6, 22, 12, 10, 28, 28, 50, 18],
  [44, -44, 40, -30, 58, -26, 52, -8], [60, -20, 68, -8, 56, 4, 68, 12], [10, -28, 20, -18, 34, -32, 46, -22],
];
const d3 = (c: Cub) => `M ${c[0]} ${c[1]} C ${c[2]} ${c[3]} ${c[4]} ${c[5]} ${c[6]} ${c[7]}`;
const at = (c: Cub, u: number) => { const v = 1 - u, a = v * v * v, b = 3 * v * v * u, e = 3 * v * u * u, g = u * u * u; return {x: a * c[0] + b * c[2] + e * c[4] + g * c[6], y: a * c[1] + b * c[3] + e * c[5] + g * c[7]}; };
const CRACKS = ['M 6 -62 L -2 -48 L 9 -38 L -3 -24 L 8 -12 L -4 2 L 6 16', 'M 9 -38 L 24 -32 L 30 -18 L 44 -12', 'M -3 -24 L -20 -20 L -28 -6 L -44 -4', 'M 8 -12 L 22 2 L 20 16 L 34 26', 'M 44 -12 L 52 2 L 66 4', 'M -28 -6 L -34 10 L -48 16'];
const WIRES: Array<[string, number, number]> = [['M -62 -30 C -92 -52 -96 -76 -118 -78', -118, -78], ['M -30 -58 C -40 -92 -66 -98 -64 -126', -64, -126], ['M 8 -60 C 4 -96 26 -104 18 -138', 18, -138],
  ['M 46 -50 C 62 -86 86 -84 92 -112', 92, -112], ['M 74 -14 C 104 -26 108 -52 134 -52', 134, -52], ['M -74 4 C -104 6 -110 -18 -134 -24', -134, -24], ['M -64 -126 C -30 -146 -10 -122 18 -138', 18, -138], ['M 18 -138 C 48 -142 66 -118 92 -112', 92, -112],
  ['M 92 -112 C 116 -104 112 -74 134 -52', 134, -52], ['M -118 -78 C -104 -106 -86 -112 -64 -126', -64, -126]];

export const LumenBrain: React.FC<{t: number; s?: number; crack?: number; pfc?: number; label?: boolean; wires?: number; slow?: number; plaster?: number; heal?: number; tint?: 'amber' | 'rose' | 'cyan'; glow?: number}> = ({
  t, s = 1, crack = 0, pfc = 0, label = false, wires = 0, slow = 0, plaster = 0, heal = 0, tint = 'amber', glow = 1,
}) => {
  const id = useSid('lb');
  const T = {amber: ['#FFF1D2', '#FFB765', '#A4502A', '#FFD9A0'], rose: ['#FFE6E0', '#FF9A8A', '#8E2F4A', '#FFC4B8'], cyan: ['#E8FBFF', '#7FD4FF', '#1F5B8E', '#BDEBFF']}[tint];
  const pulse = 0.9 + 0.1 * Math.sin(t * 0.14);
  const cr = cl(crack) * (1 - cl(heal));
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <radialGradient id={`${id}b`} cx="0.45" cy="0.42" r="0.68"><stop offset="0" stopColor={T[0]} stopOpacity={0.96} /><stop offset="0.45" stopColor={T[1]} stopOpacity={0.9} /><stop offset="1" stopColor={T[2]} stopOpacity={0.94} /></radialGradient>
        <radialGradient id={`${id}h`}><stop offset="0" stopColor={T[1]} stopOpacity={0.55} /><stop offset="0.5" stopColor={T[1]} stopOpacity={0.18} /><stop offset="1" stopColor={T[1]} stopOpacity={0} /></radialGradient>
        <radialGradient id={`${id}y`} cx="0.5" cy="0.5" r="0.6"><stop offset="0" stopColor="#FFFBD0" /><stop offset="1" stopColor="#FFC814" /></radialGradient>
        <clipPath id={`${id}c`}><path d={CEREBRUM} /></clipPath>
      </defs>
      <ellipse cx={0} cy={-8} rx={170} ry={150} fill={`url(#${id}h)`} opacity={glow * pulse} />
      {/* kabel cahaya baru (neuroplasticity) */}
      {wires > 0.01 && WIRES.map(([d, x, y], i) => { const k = cl(wires * 1.6 - i * 0.07); return k > 0 ? (
        <g key={i}>
          <path d={d} pathLength={1} strokeDasharray={`${k} 1`} stroke="#FFC25A" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.35} />
          <path d={d} pathLength={1} strokeDasharray={`${k} 1`} stroke="#FFF3C4" strokeWidth={2.8} strokeLinecap="round" fill="none" />
          {k > 0.95 && <circle cx={x} cy={y} r={6 + Math.sin(t * 0.25 + i) * 1.5} fill="#FFFFFF" stroke="#FFC25A" strokeWidth={3} />}
          {k > 0.95 && <path d={d} pathLength={1} strokeDasharray="0.08 1" strokeDashoffset={-(((t * 0.03 + i * 0.2) % 1))} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" fill="none" />}
        </g>) : null; })}
      {/* batang otak + serebelum */}
      <path d="M 8 30 C 14 48 10 58 4 74 L 24 76 C 28 60 32 48 28 32 Z" fill={T[2]} stroke={T[1]} strokeWidth={2} />
      <path d="M 26 32 C 44 28 70 24 70 40 C 68 56 40 62 28 50 C 22 44 20 36 26 32 Z" fill={T[2]} stroke={T[1]} strokeWidth={2.4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${30 + i * 3} ${38 + i * 5} Q ${48 + i * 2} ${33 + i * 6} ${66 - i * 3} ${38 + i * 5}`} stroke={T[3]} strokeWidth={1.8} fill="none" opacity={0.75} />)}
      {/* badan kaca */}
      <path d={CEREBRUM} fill={`url(#${id}b)`} />
      <g clipPath={`url(#${id}c)`}>
        {slow > 0.01 && <path d={CEREBRUM} fill="#0E1C3A" opacity={0.55 * slow} />}
        {pfc > 0.01 && <g opacity={cl(pfc)}><path d={PFC} fill={`url(#${id}y)`} /><path d={PFC} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.85} /></g>}
        {SULCI.map((c, i) => <path key={i} d={d3(c)} stroke="#7A3518" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.42} />)}
        {SULCI.map((c, i) => <path key={i} d={d3(c)} stroke={slow > 0.5 ? '#8FB8E8' : '#FFF6E2'} strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={0.88} />)}
        <ellipse cx={-26} cy={-44} rx={34} ry={9} fill="#FFFFFF" opacity={0.4} transform="rotate(-20 -26 -44)" />
      </g>
      <path d={CEREBRUM} fill="none" stroke={T[3]} strokeWidth={3.6} opacity={0.95} />
      <path d={CEREBRUM} fill="none" stroke={T[1]} strokeWidth={9} opacity={0.28} />
      {/* sinyal lambat: 3 titik per jalur mengantre, maju tersendat */}
      {slow > 0.01 && SULCI.slice(0, 9).map((c, i) => [0, 1, 2].map((j) => {
        const step = t * 0.0035 + i * 0.17, jam = step + Math.sin(step * 40) * 0.012; // tersendat
        const u = ((jam + j * 0.13) % 1), p = at(c, u);
        return <g key={`${i}${j}`} opacity={slow * Math.sin(Math.min(1, u * 6) * Math.PI / 2)}><circle cx={p.x} cy={p.y} r={7} fill="#FF7A3A" opacity={0.35} /><circle cx={p.x} cy={p.y} r={3.6} fill={j === 2 ? '#FFFFFF' : '#FFB37A'} /></g>;
      }))}
      {/* retak: celah gelap + cahaya merah bocor */}
      {cr > 0.005 && CRACKS.map((d, i) => { const k = cl(cr * 2.2 - i * 0.24); return k > 0 ? (
        <g key={i} fill="none" strokeLinejoin="bevel" strokeLinecap="round">
          <path d={d} pathLength={1} strokeDasharray={`${k} 1`} stroke="#FF3A2A" strokeWidth={9} opacity={0.35} />
          <path d={d} pathLength={1} strokeDasharray={`${k} 1`} stroke="#3A0A10" strokeWidth={4.6} />
          <path d={d} pathLength={1} strokeDasharray={`${k} 1`} stroke="#FF6A4A" strokeWidth={1.5} transform="translate(1.6,1)" />
        </g>) : null; })}
      {/* serpihan kecil jatuh saat retak */}
      {cr > 0.35 && [0, 1, 2, 3].map((i) => { const c = ((t * 0.018 + i * 0.27) % 1); return <path key={i} d="M -3 -3 L 4 -1 L 0 4 Z" fill={T[3]} opacity={(1 - c) * cl(cr * 2 - 0.6)} transform={`translate(${-30 + i * 24},${30 + c * 60}) rotate(${c * 300})`} />; })}
      {/* plester silang */}
      {plaster > 0.01 && (
        <g opacity={cl(plaster * 3)} transform={`translate(4,-26) scale(${1.35 - 0.35 * cl(plaster * 2)})`}>
          {[-38, 42].map((r, i) => (cl(plaster * 2 - i) > 0 ? (
            <g key={i} transform={`rotate(${r})`}>
              <rect x={-36} y={-11} width={72} height={22} rx={11} fill="#F0C79A" stroke="#C08E5E" strokeWidth={2} />
              <rect x={-13} y={-11} width={26} height={22} fill="#FBE6CC" />
              {[-27, -20, 20, 27].map((x) => [-4, 4].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={1.5} fill="#B07F52" />))}
            </g>) : null))}
        </g>
      )}
      {label && pfc > 0.3 && (
        <g opacity={cl((pfc - 0.3) * 3)}>
          <path d="M -52 -42 L -48 -92" stroke="#FFE27A" strokeWidth={2.6} />
          <rect x={-84} y={-124} width={70} height={32} rx={8} fill="#14110A" stroke="#FFD23A" strokeWidth={2.4} />
          <text x={-49} y={-100} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} fill="#FFE98A">PFC</text>
        </g>
      )}
    </g>
  );
};
