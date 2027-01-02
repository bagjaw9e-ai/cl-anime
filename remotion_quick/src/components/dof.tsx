// DEPTH OF FIELD: 3 lapis kedalaman. Tempat (jauh) blur, subjek tajam, benda dekat kamera (Fore) blur tebal; fokus "nyari" subjek di awal shot & makin tipis waktu ⚡.
import React from 'react';
import {Pal, clamp, eo, mix, rand, sn} from '../theme';
import {SHOTS} from '../shots';
import {tiltAt} from '../cameraTrack';
/** blur tempat (px) per jarak shot: makin dekat kamera ke subjek, makin tipis ruang tajamnya */
export const DOF = {close: 8.5, medium: 6.5, wide: 4.5} as const, NEAR = 15;
export type Focus = {bg: number; sub: number; fg: number};
/** k = pengali blur tempat dari adegan (`blur`), mis. 0.5 kalau tempatnya harus kebaca */
export const focusAt = (n: number, t: number, k = 1): Focus => {
  const S = SHOTS[n - 1], b = DOF[S.dist] * k, e = clamp(t / 10), z = tiltAt(n, t)[1];
  return S.ent === 'in' ? {bg: b * (0.3 + 0.7 * eo(e)) + 2.4 * z, sub: 4.5 * Math.pow(1 - clamp(t / 6), 2), fg: NEAR} // zoom in: fokus pindah dari tempat ke subjek
    : {bg: b * (1.55 - 0.55 * eo(e)) + 2.4 * z, sub: 0, fg: NEAR * (1.3 - 0.3 * eo(e))}; // zoom out: subjek tajam dari frame 1, tempat pelan-pelan kebaca
};
export const blur = (b: number): React.CSSProperties | undefined => b > 0.25 ? {filter: `blur(${b.toFixed(2)}px)`} : undefined;
/** pisahkan benda di dalam adegan menurut kedalaman: <Depth b={3}>tokoh di belakang</Depth>; b boleh berubah per frame untuk geser fokus (rack focus) */
export const Depth: React.FC<{b: number; children: React.ReactNode}> = ({b, children}) => <g style={blur(b)}>{children}</g>;
/** bokeh: titik cahaya jauh yang melebar jadi cakram lembut, di pinggir & atas (bukan di depan muka) */
export const Bokeh: React.FC<{p: Pal; t: number; seed: number; n?: number}> = ({p, t, seed, n = 9}) => <g style={{mixBlendMode: 'screen'}}>{Array.from({length: n}, (_, i) => { const a = rand(seed * 13 + i * 5.7), b = rand(seed * 7 + i * 9.1), side = i % 2 ? 1 : -1, x = 540 + side * (250 + a * 330) + sn(t + i * 31, 190, 12), y = 430 + b * 640 + sn(t + i * 17, 150, 10), r = 26 + rand(seed + i * 3.3) * 52, o = (0.06 + 0.08 * rand(i + seed)) * (0.8 + 0.2 * sn(t + i * 11, 61)); return <g key={i}><circle cx={x} cy={y} r={r} fill={p.li} opacity={o} /><circle cx={x} cy={y} r={r - 2.5} fill="none" stroke={p.li} strokeWidth={5} opacity={o * 0.45} /></g>; })}</g>;
export type ForeK = 'leaf' | 'frame' | 'cup' | 'books' | 'lamp' | 'cloth';
/** benda dekat kamera yang keluar fokus, di satu pojok bawah (x < 190 atau > 890), tidak pernah menutup subjek */
export const Fore: React.FC<{k: ForeK; side: 1 | -1; p: Pal; t: number}> = ({k, side, p, t}) => {
  const c = mix(p.w1, '#050304', 0.25), m = mix(p.w3, p.li, 0.12), h = mix(p.w5, p.li, 0.45), d = sn(t, 97, 7), g = (() => { switch (k) {
    case 'leaf': return <g>{[[-26, 420, 62], [4, 560, 74], [34, 470, 66], [62, 320, 54]].map(([a, l, w], i) => <g key={i} transform={`translate(${-20 + i * 26},1980) rotate(${a + sn(t + i * 13, 74, 2.4)})`}><path d={`M0,0C${-w},${-l * 0.35} ${-w * 0.8},${-l * 0.8} 0,${-l * 1.25}C${w * 0.8},${-l * 0.8} ${w},${-l * 0.35} 0,0Z`} fill={i % 2 ? c : m} /><path d={`M6,-40C${w * 0.9},${-l * 0.45} ${w * 0.6},${-l * 0.85} 4,${-l * 1.2}`} stroke={h} strokeWidth={9} fill="none" opacity={0.5} /></g>)}</g>;
    case 'frame': return <g><path d="M-400,-400H112V2400H-400Z" fill={c} /><path d="M112,-400H150V2400H112Z" fill={m} /><path d="M146,-400V2400" stroke={h} strokeWidth={8} opacity={0.4} /></g>;
    case 'cup': return <g transform="translate(54,1716)"><path d="M-120,-210H120L100,140H-102Z" fill={m} /><path d="M-120,-210H120L117,-166H-117Z" fill={h} opacity={0.6} /><path d="M84,-140L72,110" stroke={h} strokeWidth={14} opacity={0.35} /></g>;
    case 'books': return <g transform="translate(34,1740) rotate(-3)"><rect x={-160} y={-70} width={330} height={92} rx={12} fill={h} opacity={0.75} /><rect x={-150} y={-154} width={290} height={82} rx={12} fill={m} /><rect x={-170} y={-232} width={300} height={76} rx={12} fill={mix(p.w4, p.li, 0.2)} /><path d="M132,-146V-82M124,-224V-164M164,-60V12" stroke={h} strokeWidth={10} opacity={0.5} /></g>;
    case 'lamp': return <g transform="translate(20,1640)"><circle r={250} fill={p.li} opacity={0.1} /><path d="M-110,-10Q-96,-120 -50,-170Q8,-186 66,-170Q112,-120 126,-10Z" fill={mix(p.li, p.w5, 0.5)} /><path d="M0,-20V260" stroke={c} strokeWidth={22} /><path d="M-104,-12H120" stroke={p.li} strokeWidth={16} opacity={0.55} /></g>;
    default: return <g><path d={`M-400,-400H136C${104 + d},300 ${170 + d},760 120,1240C${94 + d},1600 ${162 + d},1900 126,2400H-400Z`} fill={c} /><path d={`M132,-400C${100 + d},300 ${164 + d},760 116,1240C${90 + d},1600 ${158 + d},1900 122,2400`} stroke={h} strokeWidth={11} fill="none" opacity={0.35} /></g>;
  } })();
  return <g transform={side < 0 ? `translate(${d},0)` : `translate(${1080 + d},0) scale(-1,1)`}>{g}</g>;
};
/** pilihan otomatis: hanya benda pojok bawah. 'frame' & 'cloth' setinggi layar, dipasang manual lewat Scene.fg kalau pinggirnya kosong */
export const FORE: ForeK[] = ['leaf', 'books', 'lamp', 'cup'];
