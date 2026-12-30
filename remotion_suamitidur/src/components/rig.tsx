// Mesin rig flat TANPA outline (gambar baru). Origin = pinggul (0,0), telapak kaki y=+330, bahu y=-222, pusat wajah y=-392, puncak rambut ±-590.
// A = lengan/kaki kiri layar (tangan KANAN karakter, bergelang manik kayu), B = kanan layar.
import React from 'react';
import {C, clamp, lerp} from '../theme';
export type P2 = [number, number];
export type Hand = 'fist' | 'open' | 'palm' | 'point' | 'pinch' | 'grip' | 'hold' | 'flat' | 'aim' | 'thumb' | 'none';
export type Arm = {x: number; y: number; a?: number; s?: Hand; z?: 0 | 1 | 2; h?: P2; gw?: number; k?: number};
export type Leg = {k?: P2; f: P2; dir?: number; a?: number};
export type Pose = {px?: number; py?: number; rot?: number; lean?: number; sq?: number; hx?: number; hy?: number; ha?: number; turn?: number; nod?: number; look?: P2; shrug?: number; A: Arm; B: Arm; la: Leg; lb: Leg; lf?: 0 | 1; back?: boolean; /** 0..1 badan membungkuk ke arah kamera (torso memendek) */ bend?: number};
export const FLOOR_Y = 330;
const F = 306;
export const mk = (p: Partial<Omit<Pose, 'A' | 'B'>> & {A?: Partial<Arm>; B?: Partial<Arm>}): Pose => ({la: {f: [-44, F], dir: -0.5}, lb: {f: [44, F], dir: 0.5}, ...p, A: {x: -126, y: -6, a: 176, s: 'fist', z: 0, ...(p.A ?? {})}, B: {x: 126, y: -6, a: 184, s: 'fist', z: 0, ...(p.B ?? {})}});
export const rotP = ([x, y]: P2, deg: number): P2 => { const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [x * c - y * s, x * s + y * c]; };
const ik = (a: P2, b: P2, l1: number, l2: number, hint: P2): P2 => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.hypot(dx, dy)), st = Math.max(1, d / ((l1 + l2) * 0.99)); l1 *= st; l2 *= st;
  const t = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - t * t)), nx = -dy / d, ny = dx / d, sg = nx * hint[0] + ny * hint[1] >= 0 ? 1 : -1;
  return [a[0] + (dx / d) * t + nx * h * sg, a[1] + (dy / d) * t + ny * h * sg];
};
export type J = {tz: number} & Required<Pick<Pose, 'px' | 'py' | 'rot' | 'lean' | 'sq' | 'turn' | 'nod' | 'ha'>> & {p: Pose; head: P2; As: P2; Ae: P2; Ah: P2; Bs: P2; Be: P2; Bh: P2; ah: P2; ak: P2; af: P2; bh: P2; bk: P2; bf: P2};
export const DIM = {man: {sx: 84, ua: 126, fa: 122, hip: 40}, her: {sx: 62, ua: 116, fa: 112, hip: 32}};
export const solve = (p: Pose, br = 0, who: 'man' | 'her' = 'man'): J => {
  const D = DIM[who], lean = p.lean ?? 0, sh = (p.shrug ?? 0) + br, tz = 1 - 0.36 * (p.bend ?? 0), As = rotP([-D.sx, -216 * tz - sh], lean), Bs = rotP([D.sx, -216 * tz - sh], lean), Ah: P2 = [p.A.x, p.A.y], Bh: P2 = [p.B.x, p.B.y], ah: P2 = [-D.hip, 6], bh: P2 = [D.hip, 6];
  const kn = (h: P2, l: Leg, s: number): P2 => l.k ?? ik(h, l.f, 151, 150, [s * 0.5 + (l.dir ?? 0), 0]);
  return {p, px: p.px ?? 0, py: p.py ?? 0, rot: p.rot ?? 0, lean, sq: p.sq ?? 1, turn: p.turn ?? 0, nod: p.nod ?? 0, ha: (p.ha ?? 0) + lean * 0.55, tz, head: rotP([p.hx ?? 0, -258 * tz - sh * 0.7 + (p.hy ?? 0) + 20 * (p.bend ?? 0)], lean),
    As, Ae: ik(As, Ah, D.ua, D.fa, p.A.h ?? [-1, 0.3]), Ah, Bs, Be: ik(Bs, Bh, D.ua, D.fa, p.B.h ?? [1, 0.3]), Bh, ah, ak: kn(ah, p.la, -1), af: p.la.f, bh, bk: kn(bh, p.lb, 1), bf: p.lb.f};
};
/** ubah titik lokal badan → koordinat grup karakter (untuk menempel ilustrasi di luar rig) */
export const toOut = (j: J, [x, y]: P2): P2 => { const [a, b] = rotP([x, y], j.rot); return [a + j.px, b + j.py]; };

const trim = (a: P2, b: P2, d: number): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = Math.max(0.05, 1 - d / l); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
const bent = (s: P2, e: P2, h: P2, r = 34) => { const a = trim(s, e, r), b = trim(h, e, r); return `M${s[0]},${s[1]}L${a[0]},${a[1]}Q${e[0]},${e[1]} ${b[0]},${b[1]}L${h[0]},${h[1]}`; };
/** anggota badan 2 tone: tepi gelap di sisi jauh dari cahaya, badan utama, strip terang tipis */
export const Tube: React.FC<{s: P2; e: P2; h: P2; w: number; base: string; lo: string; hi: string; lit: number; cap?: 'round' | 'butt'}> = ({s, e, h, w, base, lo, hi, lit, cap = 'round'}) => {
  const d = bent(s, e, h), st = {fill: 'none', strokeLinecap: cap, strokeLinejoin: 'round' as const};
  return <g><path d={d} {...st} stroke={lo} strokeWidth={w} /><path d={d} {...st} stroke={base} strokeWidth={w - 13} transform={`translate(${lit * 5},-3)`} /><path d={d} {...st} stroke={hi} strokeWidth={6} strokeLinecap="round" opacity={0.55} transform={`translate(${lit * (w * 0.27)},-${w * 0.1})`} /></g>;
};
const fingers = (s: Hand, m: number, k: number): P2[][] => {
  switch (s) {
    case 'open': return [[[-14, -14], [-27, -44]], [[-5, -18], [-10, -53]], [[6, -18], [9, -52]], [[15, -12], [27, -42]], [[m * 18, 6], [m * 42, -8]]];
    case 'palm': return [[[-18, -12], [-20, -44]], [[-7, -17], [-8, -55]], [[5, -17], [6, -54]], [[16, -12], [19, -43]], [[m * 18, 8], [m * 39, -10]]];
    case 'point': return [[[m * 5, -12], [m * 5, -58 + k * 8]], [[m * 19, 4], [m * 27, -12]]];
    case 'pinch': return [[[m * -5, -14], [m * 5, -44]], [[m * 15, 0], [m * 11, -36]]];
    case 'flat': return [[[-10, -8], [-34, -40]], [[-1, -14], [-14, -54]], [[9, -12], [8, -54]], [[17, -5], [27, -42]]];
    case 'thumb': return [[[m * -2, -10], [m * -4, -48]]];
    default: return [];
  }
};
export const HandG: React.FC<{s: Hand; m: number; k?: number}> = ({s, m, k = 0}) => {
  if (s === 'none') return null;
  if (s === 'aim') return ( // telunjuk mengarah ke kamera (foreshortening)
    // kepalan tampak depan: 3 jari terlipat bertumpuk, jempol di samping atas, ujung telunjuk = lingkaran kecil di pojok atas
    <g transform={`scale(${1.18 * m},1.18)`}><rect x={-46} y={-46} width={90} height={96} rx={30} fill="#A87049" /><rect x={-43} y={-44} width={84} height={90} rx={27} fill={C.skinLo} />
      {[[-2, 0, 68], [0, 19, 64], [2, 37, 54]].map(([x, y, w]) => <g key={y}><rect x={x - w / 2} y={y - 8} width={w} height={18} rx={9} fill="#A87049" /><rect x={x - w / 2} y={y - 9} width={w} height={16} rx={8} fill={C.skin} /><path d={`M${x + w * 0.2},${y - 6}v9`} stroke={C.skinLo} strokeWidth={3} strokeLinecap="round" /></g>)}
      <path d="M34,-14L52,-44" stroke="#A87049" strokeWidth={25} strokeLinecap="round" /><path d="M33,-15L51,-45" stroke={C.skin} strokeWidth={20} strokeLinecap="round" />
      <circle cx={-14} cy={-26} r={25} fill="#8E5B3A" /><circle cx={-14} cy={-28} r={22} fill={C.skin} /><circle cx={-14} cy={-28} r={13} fill="none" stroke={C.skinLo} strokeWidth={3.5} /></g>);
  const fs = fingers(s, m, k);
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {fs.map((p, i) => <path key={i} d={`M${p.map((q) => q.join(',')).join('L')}`} stroke={C.skinLo} strokeWidth={17} />)}
      <circle r={27} fill={C.skinLo} /><circle r={25} cx={m * 1.5} cy={-3} fill={C.skin} />
      {fs.map((p, i) => <path key={i} d={`M${p.map((q) => q.join(',')).join('L')}`} stroke={C.skin} strokeWidth={14} transform="translate(0,-1)" />)}
      {s === 'fist' || s === 'thumb' ? <path d={`M${-m * 13},-9 q${m * 9},-7 ${m * 17},-1 M${-m * 12},3 q${m * 9},-6 ${m * 17},0`} stroke={C.skinLo} strokeWidth={4} /> : s === 'point' ? <path d={`M${-m * 15},-4 q${m * 7},-5 ${m * 13},0 M${-m * 14},8 q${m * 7},-5 ${m * 13},0`} stroke={C.skinLo} strokeWidth={4} /> : null}
    </g>
  );
};
/** jari di DEPAN benda yang dipegang (gw = setengah lebar benda) */
export const Grip: React.FC<{s: Hand; m: number; gw: number}> = ({s, m, gw}) => {
  const L: P2[][] = s === 'grip' ? [[[-15, -16], [14, -17]], [[-17, -3], [16, -4]], [[-16, 10], [14, 9]]] : s === 'hold' ? [[[m * (gw + 7), 16], [m * (gw - 13), -8]], [[-m * (gw + 4), -20], [-m * (gw - 9), -20]], [[-m * (gw + 4), -2], [-m * (gw - 9), -2]], [[-m * (gw + 4), 16], [-m * (gw - 9), 16]]] : [];
  return <g fill="none" strokeLinecap="round">{L.map((p, i) => <g key={i}><path d={`M${p[0]}L${p[1]}`} stroke={C.skinLo} strokeWidth={15} transform="translate(0,2.5)" /><path d={`M${p[0]}L${p[1]}`} stroke={C.skin} strokeWidth={13} /></g>)}</g>;
};
export type ArmSkin = {base: string; lo: string; hi: string; cuff: string; cuffLo: string; w: number; bead?: boolean; /** lengan baju pendek (daster) */ short?: {base: string; lo: string; hi: string; trim: string}; /** garis bis di manset (piyama) */ pipe?: string};
export const ArmG: React.FC<{j: J; q: 'A' | 'B'; lit: number; held?: React.ReactNode; k: ArmSkin}> = ({j, q, lit, held, k}) => {
  const a = j.p[q], s = j[`${q}s`], e = j[`${q}e`], h = j[`${q}h`], m = q === 'A' ? 1 : -1, w0 = trim(e, h, 38), w1 = trim(e, h, 18), dir = (Math.atan2(h[1] - e[1], h[0] - e[0]) * 180) / Math.PI, sh = a.s ?? 'fist';
  return (
    <g>
      {sh === 'aim' ? null : <path d={`M${w1[0]},${w1[1]}L${h[0]},${h[1]}`} stroke={C.skinLo} strokeWidth={32} strokeLinecap="round" />}
      <Tube s={s} e={e} h={k.short ? h : w0} w={k.w} base={k.base} lo={k.lo} hi={k.hi} lit={lit} />
      {k.short ? (() => { const m2: P2 = [lerp(s[0], e[0], 0.66), lerp(s[1], e[1], 0.66)], W = k.w + 24, an = (Math.atan2(e[1] - s[1], e[0] - s[0]) * 180) / Math.PI; return <g strokeLinecap="butt"><circle cx={s[0]} cy={s[1]} r={W / 2} fill={k.short.lo} /><path d={`M${s}L${m2}`} stroke={k.short.lo} strokeWidth={W} /><circle cx={s[0] + lit * 3} cy={s[1] - 3} r={W / 2 - 5} fill={k.short.base} /><path d={`M${s}L${m2}`} stroke={k.short.base} strokeWidth={W - 11} transform={`translate(${lit * 3},-2)`} /><g transform={`translate(${m2[0]},${m2[1]}) rotate(${an})`}><rect x={-9} y={-W / 2 - 1} width={12} height={W + 2} rx={5} fill={k.short.trim} /></g></g>; })() : null}
      {k.short ? null : k.pipe ? <g transform={`translate(${w0[0]},${w0[1]}) rotate(${dir})`}><rect x={-10} y={-k.w * 0.5} width={32} height={k.w} rx={9} fill={k.lo} /><rect x={-10} y={-k.w * 0.5} width={32} height={k.w * 0.84} rx={9} fill={k.base} /><rect x={-9} y={-k.w * 0.5} width={5} height={k.w} rx={2.5} fill={k.pipe} /></g> : <g transform={`translate(${w0[0]},${w0[1]}) rotate(${dir})`}><rect x={-7} y={-k.w * 0.42} width={27} height={k.w * 0.84} rx={9} fill={k.cuffLo} /><rect x={-7} y={-k.w * 0.42} width={27} height={k.w * 0.62} rx={9} fill={k.cuff} /><path d={`M0,${-k.w * 0.3}V${k.w * 0.3} M7,${-k.w * 0.32}V${k.w * 0.32} M14,${-k.w * 0.3}V${k.w * 0.3}`} stroke={k.cuffLo} strokeWidth={2.5} /></g>}
      <g transform={`translate(${h[0]},${h[1]}) rotate(${a.a ?? 0})`}><HandG s={sh} m={m} k={a.k} /></g>
      {k.bead && q === 'A' && sh !== 'none' && sh !== 'aim' ? <g transform={`translate(${w1[0]},${w1[1]}) rotate(${dir})`}>{[-17, -8.5, 0, 8.5, 17].map((y, i) => <g key={y}><circle cx={5 - Math.abs(y) * 0.1} cy={y} r={6.6} fill={i % 2 ? C.beadLo : C.bead} /><circle cx={4} cy={y - 2} r={1.8} fill="#E2B27E" /></g>)}</g> : null}
      <g transform={`translate(${h[0]},${h[1]}) rotate(${a.a ?? 0})`}>{held}<Grip s={sh} m={m} gw={a.gw ?? 40} /></g>
    </g>
  );
};
/** telapak kaki telanjang (semua shot di rumah/kamar) */
export const Shoe: React.FC<{p: P2; dir: number; a: number; c?: string; lo?: string}> = ({p, dir, a, c = C.skin, lo = C.skinLo}) => {
  const t = clamp(dir, -1, 1) * 24, L = -30 + Math.min(0, t), R = 30 + Math.max(0, t), q = dir < 0 ? -1 : 1;
  return <g transform={`translate(${p[0]},${p[1]}) rotate(${a})`}><path d={`M${L},22 C${L - 6},4 ${-22 + t * 0.1},-22 ${t * 0.1},-26 C${22 + t * 0.1},-22 ${R + 6},4 ${R},22Z`} fill={lo} /><path d={`M${L + 2},17 C${L - 3},2 ${-19 + t * 0.1},-22 ${t * 0.1},-26 C${19 + t * 0.1},-22 ${R + 3},2 ${R - 2},17Z`} fill={c} /><path d={`M${q > 0 ? R - 10 : L + 10},17v-8M${q > 0 ? R - 20 : L + 20},18v-9M${q > 0 ? R - 30 : L + 30},18v-8`} stroke={lo} strokeWidth={3.5} strokeLinecap="round" /></g>;
};
export const LegG: React.FC<{h: P2; k: P2; f: P2; dir: number; a: number; lit: number; c: string; lo: string; hi: string; w?: number; shoe?: [string, string]}> = ({h, k, f, dir, a, lit, c, lo, hi, w = 60, shoe}) => {
  const an: P2 = trim(k, f, 16);
  return <g><Tube s={h} e={k} h={an} w={w} base={c} lo={lo} hi={hi} lit={lit} /><Shoe p={f} dir={dir} a={a} c={shoe?.[0]} lo={shoe?.[1]} /></g>;
};
export type Slots = {behind?: React.ReactNode; A?: React.ReactNode; B?: React.ReactNode; onBody?: React.ReactNode; front?: React.ReactNode; onHead?: React.ReactNode};
export const lerpPose = (a: Pose, b: Pose, k: number): Pose => { // campur 2 pose (transisi di dalam satu shot)
  const n = (x: number | undefined, y: number | undefined, d = 0) => lerp(x ?? d, y ?? d, k), p2 = (x?: P2, y?: P2): P2 | undefined => (x && y ? [lerp(x[0], y[0], k), lerp(x[1], y[1], k)] : k < 0.5 ? x : y), arm = (x: Arm, y: Arm): Arm => ({...(k < 0.5 ? x : y), x: n(x.x, y.x), y: n(x.y, y.y), a: n(x.a, y.a), h: p2(x.h, y.h)}), leg = (x: Leg, y: Leg): Leg => ({k: p2(x.k, y.k), f: p2(x.f, y.f)!, dir: n(x.dir, y.dir), a: n(x.a, y.a)});
  return {...(k < 0.5 ? a : b), px: n(a.px, b.px), py: n(a.py, b.py), rot: n(a.rot, b.rot), lean: n(a.lean, b.lean), sq: n(a.sq, b.sq, 1), hx: n(a.hx, b.hx), hy: n(a.hy, b.hy), ha: n(a.ha, b.ha), turn: n(a.turn, b.turn), nod: n(a.nod, b.nod), shrug: n(a.shrug, b.shrug), bend: n(a.bend, b.bend), look: p2(a.look ?? [0, 0], b.look ?? [0, 0]), A: arm(a.A, b.A), B: arm(a.B, b.B), la: leg(a.la, b.la), lb: leg(a.lb, b.lb)};
};
