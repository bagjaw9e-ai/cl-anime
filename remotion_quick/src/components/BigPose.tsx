// Pose tangan close-up. Koordinat lokal: pergelangan (0,0), jari ke atas. Bentuk dasar = tangan KANAN tampak punggung (jempol di kiri); m = -1 → tangan kiri. wig = gerak kecil tiap jari (derajat) untuk idle.
import React from 'react';
import {C, lerp, sn} from '../theme';
import type {P2} from './rig';
import {rotP} from './rig';
import {Fing, Forearm, Palm} from './BigHand';
export type HandK = 'aimtap' | 'nip' | 'rest' | 'offer' | 'wrap' | 'click';
type FD = {p: P2[]; w: number; n?: number; z?: 0 | 1};
/** urutan: jempol, telunjuk, tengah, manis, kelingking. z 0 = di bawah telapak */
const SHAPE: Record<HandK, FD[]> = {
  aimtap: [{p: [[-52, -14], [-100, -70], [-72, -130]], w: 48, z: 1}, {p: [[-34, -104], [-42, -190], [-44, -272]], w: 46}, {p: [[6, -106], [14, -178]], w: 47, n: 0}, {p: [[40, -98], [48, -158]], w: 45, n: 0}, {p: [[66, -76], [76, -124]], w: 39, n: 0}],
  nip: [{p: [[-52, -12], [-106, -84], [-76, -196]], w: 48, z: 1}, {p: [[-34, -104], [-26, -186], [-66, -244]], w: 46}, {p: [[6, -106], [24, -180], [-8, -222]], w: 46, n: 0.9}, {p: [[40, -98], [58, -158], [34, -196]], w: 44, n: 0.9}, {p: [[66, -76], [84, -126], [66, -156]], w: 38, n: 0.9}],
  rest: [{p: [[-52, -10], [-108, -58], [-124, -118]], w: 48, z: 1}, {p: [[-38, -106], [-50, -188], [-54, -258]], w: 46}, {p: [[-6, -112], [-8, -204], [-8, -282]], w: 47}, {p: [[28, -108], [36, -194], [40, -264]], w: 45}, {p: [[58, -88], [74, -156], [82, -210]], w: 39}],
  offer: [{p: [[-52, -14], [-118, -66], [-150, -126]], w: 48, z: 1, n: 0.9}, {p: [[-38, -106], [-60, -186], [-66, -246]], w: 46, n: 0}, {p: [[-6, -112], [-12, -202], [-8, -268]], w: 47, n: 0}, {p: [[28, -108], [40, -190], [44, -248]], w: 45, n: 0}, {p: [[58, -88], [84, -150], [90, -198]], w: 39, n: 0}],
  wrap: [{p: [[-52, -10], [-98, -70], [-60, -128]], w: 48, z: 1}, {p: [[-34, -104], [-30, -160], [-44, -196]], w: 46}, {p: [[6, -106], [12, -166], [0, -204]], w: 46}, {p: [[40, -98], [50, -152], [40, -188]], w: 44}, {p: [[66, -76], [80, -118], [72, -150]], w: 38}],
  click: [{p: [[-52, -6], [-104, -50], [-98, -116]], w: 48, z: 1}, {p: [[-38, -104], [-54, -184], [-48, -262]], w: 46}, {p: [[-4, -110], [0, -198], [8, -274]], w: 47}, {p: [[34, -104], [58, -174], [70, -232]], w: 45}, {p: [[60, -82], [96, -128], [106, -182]], w: 39}],
};
export const TIP: Record<HandK, P2> = {aimtap: [-44, -290], nip: [-74, -232], rest: [-8, -300], offer: [0, -130], wrap: [0, -210], click: [-48, -280]};
export const BigHand: React.FC<{k: HandK; /** berubah halus ke bentuk k2 (m2 0..1); jumlah ruas jari harus sama */ k2?: HandK; m2?: number; who: 'm' | 'f'; m?: 1 | -1; /** titik yang disentuh ujung jari (kalau diisi, x/y diabaikan) */ tip?: P2; x?: number; y?: number; a?: number; s?: number; wig?: number[]; bead?: boolean; lit?: 1 | -1; palmUp?: boolean; len?: number; lift?: number; noArm?: boolean; under?: React.ReactNode}> = ({k, k2, m2 = 0, who, m = 1, tip, x = 0, y = 0, a = 0, s = 1, wig = [], bead, lit = 1, palmUp, len = 900, lift = 0, noArm, under}) => {
  const f = who === 'f', F = k2 && m2 > 0 ? SHAPE[k].map((q, i) => ({...q, p: q.p.map((v, j): P2 => [lerp(v[0], SHAPE[k2][i].p[j][0], m2), lerp(v[1], SHAPE[k2][i].p[j][1], m2)])})) : SHAPE[k], sc = s * (f ? 0.86 : 1); if (tip) { const q = rotP([TIP[k][0] * m * sc, TIP[k][1] * sc], a); x = tip[0] - q[0]; y = tip[1] - q[1]; }
  const L = (lit * m) as 1 | -1, fg = (i: number) => { const q = F[i], b = q.p[0], dy = i === 1 ? lift : 0; return <g key={i} transform={`rotate(${wig[i] ?? 0} ${b[0]} ${b[1]}) translate(0,${dy})`}><Fing p={q.p} w={q.w * (f ? 0.94 : 1)} nail={palmUp ? 0 : q.n ?? 1} her={f} lit={L} /></g>; };
  return <g transform={`translate(${x},${y}) rotate(${a}) scale(${sc * m},${sc})`}>{noArm ? null : <Forearm who={who} bead={bead ?? (who === 'm' && m === 1)} len={len} lit={L} />}{[4, 3, 2, 1].filter((i) => F[i].z !== 1).map(fg)}<Palm lit={L} knuck={palmUp ? undefined : [[-36, -104], [2, -112], [36, -104], [62, -82]]} />{palmUp ? <path d="M-48,-96C-20,-76 20,-78 56,-94M-54,-60C-20,-44 20,-46 44,-66M-46,-104C-8,-70 -10,-30 -28,14" stroke={C.skinLo} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}{under}{F.map((q, i) => q.z === 1 ? fg(i) : null)}</g>;
};
/** gerak jari default: jari ngetuk pelan bergantian */
export const idle = (t: number, a = 3, sp = 1): number[] => [0, 1, 2, 3, 4].map((i) => sn(t * sp + i * 5, 34 + i * 5, a * (i ? 1 : 0.8)));
