// Mesin rig flat TANPA outline, ANATOMI ORANG (bukan boneka): ±4,5 kepala, punggung melengkung (bukan satu balok), bahu ikut naik & maju waktu tangan menjangkau, lengan/kaki menebal-menipis seperti otot,
// pergelangan punya batas putar, tulang tidak melar, pinggul pindah tumpuan pelan dengan telapak kaki diam.
// Titik nol = pinggul (0,0). Bahu y -222, dagu y -288, pusat wajah y -366, puncak rambut ±-487, pergelangan kaki y +374, telapak y +400 (FOOT). Jangkauan lengan dari bahu ±270 sampai telapak tangan.
// A = lengan/kaki kiri layar (tangan KANAN karakter, bergelang manik kayu), B = kanan layar.
import React from 'react';
import {C, clamp, lerp} from '../theme';
export type P2 = [number, number];
export type Hand = 'fist' | 'open' | 'palm' | 'point' | 'pinch' | 'grip' | 'hold' | 'flat' | 'aim' | 'thumb' | 'rest' | 'none';
export type Arm = {x: number; y: number; a?: number; s?: Hand; z?: 0 | 1 | 2; h?: P2; gw?: number; k?: number; /** tangan menempel benda diam (meja, mouse): tidak ikut goyangan pinggul */ fix?: boolean; /** lengan menggantung bebas (otomatis kalau pose tidak menyebut lengan ini) */ au?: boolean};
export type Leg = {k?: P2; f: P2; dir?: number; a?: number};
export type Pose = {px?: number; py?: number; rot?: number; lean?: number; sq?: number; hx?: number; hy?: number; ha?: number; turn?: number; nod?: number; look?: P2; shrug?: number; A: Arm; B: Arm; la: Leg; lb: Leg; lf?: 0 | 1; back?: boolean; /** 0..1 badan membungkuk ke arah kamera (torso memendek) */ bend?: number; /** tampak samping: 1 = menghadap kanan layar, -1 = kiri */ side?: 1 | -1 | 0; /** skala kepala (angle dari bawah: kepala lebih kecil) */ hs?: number};
export const FOOT = 400, HEAD_S = 0.58;
const F = 374;
export const mk = (p: Partial<Omit<Pose, 'A' | 'B'>> & {A?: Partial<Arm>; B?: Partial<Arm>}): Pose => ({la: {f: [-46, F], dir: -0.5}, lb: {f: [46, F], dir: 0.5}, ...p, A: {x: -106, y: 44, a: 184, s: 'rest', z: 1, h: [-1, -0.2], au: p.A?.x === undefined, ...(p.A ?? {})}, B: {x: 106, y: 44, a: 176, s: 'rest', z: 1, h: [1, -0.2], au: p.B?.x === undefined, ...(p.B ?? {})}});
export const rotP = ([x, y]: P2, deg: number): P2 => { const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [x * c - y * s, x * s + y * c]; };
const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1]), to = (a: P2, b: P2, d: number): P2 => { const l = dist(a, b) || 1; return [a[0] + ((b[0] - a[0]) / l) * d, a[1] + ((b[1] - a[1]) / l) * d]; };
const ik = (a: P2, b: P2, l1: number, l2: number, hint: P2): P2 => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.hypot(dx, dy)), st = Math.max(1, d / ((l1 + l2) * 0.995)); l1 *= st; l2 *= st; // st > 1 hanya untuk sisa kecil (jangkauan sudah dibatasi di solve)
  const t = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - t * t)), nx = -dy / d, ny = dx / d, sg = nx * hint[0] + ny * hint[1] >= 0 ? 1 : -1;
  return [a[0] + (dx / d) * t + nx * h * sg, a[1] + (dy / d) * t + ny * h * sg];
};
export type J = {tz: number; /** titik baju lokal → ikut lengkung punggung + miring bahu + napas */ W: (p: P2) => P2; Aw: P2; Aa: number; Bw: P2; Ba: number} & Required<Pick<Pose, 'px' | 'py' | 'rot' | 'lean' | 'sq' | 'turn' | 'nod' | 'ha'>> & {p: Pose; head: P2; As: P2; Ae: P2; Ah: P2; Bs: P2; Be: P2; Bh: P2; ah: P2; ak: P2; af: P2; bh: P2; bk: P2; bf: P2};
export const DIM = {man: {sx: 86, sy: -218, ua: 128, fa: 110, hip: 35}, her: {sx: 62, sy: -212, ua: 120, fa: 102, hip: 27}};
const n180 = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;
/** br = napas (px), w = pindah tumpuan pinggul (px) */
export const solve = (p: Pose, br = 0, who: 'man' | 'her' = 'man', w = 0): J => {
  const D = DIM[who], sd = p.side ?? 0, lean = p.lean ?? 0, sh = p.shrug ?? 0, tz = 1 - 0.36 * (p.bend ?? 0), tilt = sd ? 0 : clamp((p.B.y - p.A.y) * 0.02, -5, 5) - w * 0.45;
  const W = ([x, y]: P2): P2 => { if (y >= 0) return [x, y]; const u = Math.min(1, -y / 235), r = rotP([x * (1 + br * 0.004 * u), y * tz - br * u + x * Math.tan((tilt * Math.PI) / 180) * u], lean * u * (0.55 + 0.45 * u)); return [r[0] - lean * 0.3 * Math.sin(Math.PI * u), r[1]]; };
  const limb = (q: 'A' | 'B') => {
    const a = p[q], sg = q === 'A' ? -1 : 1, nr = sd ? -4 * sd : 0, fr = sd ? 12 * sd : 0, L = D.ua + D.fa, H: P2 = a.au ? [sd ? (((sd > 0) === (q === 'A') ? nr : fr) + lean * 0.6 * sd) : sg * (D.sx + 20) + lean * 0.5, D.sy + L * 0.975 + 26] : [a.x - (a.fix ? w : 0), a.y], bare = a.s === 'none', hint: P2 = a.h ?? [sg, 0.3];
    let S = W([sd ? ((sd > 0) === (q === 'A') ? nr : fr) : sg * D.sx, D.sy]); const el = clamp((S[1] - H[1] + 50) / 250); S = [S[0] - (sd ? 0 : sg * 7 * el), S[1] - sh - 20 * el]; // tulang selangka: bahu naik waktu lengan diangkat
    let ang = a.a ?? 0, wr: P2 = H, E = S;
    for (let i = 0; i < 3; i++) { wr = bare ? H : ((z) => [H[0] + z[0], H[1] + z[1]] as P2)(rotP([0, 27], ang)); const over = dist(S, wr) - L * 0.985; if (i === 0 && over > 0) S = to(S, wr, Math.min(28, over)); // bahu maju menjangkau
      const d = dist(S, wr), mx = L * 1.02; if (d > mx) wr = to(S, wr, mx); E = ik(S, wr, D.ua, D.fa, hint); const dir = (Math.atan2(wr[1] - E[1], wr[0] - E[0]) * 180) / Math.PI + 90, rel = n180(ang - dir), lim = a.s === 'grip' || a.s === 'hold' ? 82 : 72; if (Math.abs(rel) > lim) ang = dir + Math.sign(rel) * lim; }
    const back = rotP([0, -27], ang); return {S, E, w: wr, a: ang, h: (bare ? wr : [wr[0] + back[0], wr[1] + back[1]]) as P2};
  };
  const A = limb('A'), B = limb('B'), hp = sd ? 7 : D.hip, ah: P2 = [-hp, 4], bh: P2 = [hp, 4], fa: P2 = [p.la.f[0] - w, p.la.f[1]], fb: P2 = [p.lb.f[0] - w, p.lb.f[1]];
  const kn = (h: P2, f: P2, l: Leg, s: number): P2 => l.k ? [l.k[0] - w * 0.5, l.k[1]] : ik(h, f, 187.5, 184, [s * 0.4 + (l.dir ?? 0), 0]);
  const hd = W([(p.hx ?? 0) + sd * 9, -270]);
  return {p, px: (p.px ?? 0) + w, py: p.py ?? 0, rot: p.rot ?? 0, lean, sq: p.sq ?? 1, turn: p.turn ?? 0, nod: p.nod ?? 0, ha: (p.ha ?? 0) + lean * 0.5 - tilt * 0.4, tz, W, head: [hd[0], hd[1] - (sd ? 12 : 18) - sh * 0.45 + (p.hy ?? 0) + 20 * (p.bend ?? 0)],
    As: A.S, Ae: A.E, Ah: A.h, Aw: A.w, Aa: A.a, Bs: B.S, Be: B.E, Bh: B.h, Bw: B.w, Ba: B.a, ah, ak: kn(ah, fa, p.la, -1), af: fa, bh, bk: kn(bh, fb, p.lb, 1), bf: fb};
};
/** ubah titik lokal badan → koordinat grup karakter (untuk menempel ilustrasi di luar rig) */
export const toOut = (j: J, [x, y]: P2): P2 => { const [a, b] = rotP([x, y], j.rot); return [a + j.px, b + j.py]; };
/** path absolut (semua titik ditulis "x,y", tanpa H/V/relatif) → ikut lengkung badan */
export const wp = (d: string, W: (p: P2) => P2) => d.replace(/(-?\d*\.?\d+),(-?\d*\.?\d+)/g, (_, x, y) => W([+x, +y]).map((v) => v.toFixed(1)).join(','));

const trim = (a: P2, b: P2, d: number): P2 => { const l = dist(a, b) || 1, k = Math.max(0.04, 1 - d / l); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
const smooth = (L: P2[], open = false) => { const f = (q: P2) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`, m = (a: P2, b: P2): P2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let d = open ? `M${f(L[0])}` : `M${f(L[0])}`; for (let i = 1; i < L.length - 1; i++) d += `Q${f(L[i])} ${f(m(L[i], L[i + 1]))}`; return d + `L${f(L[L.length - 1])}`; };
/** lebar otot sepanjang lengan/kaki: daftar [u 0..1, lebar] */
export type Prof = [number, number][];
const prof = (P: Prof, u: number) => { let i = 1; while (i < P.length - 1 && u > P[i][0]) i++; const [a, x] = P[i - 1], [b, y] = P[i], k = clamp((u - a) / (b - a)); return lerp(x, y, k * k * (3 - 2 * k)); };
/** satu anggota badan: garis tengah menekuk halus di sendi, lebar mengikuti otot, bayangan di sisi jauh cahaya, lipatan kain di dalam siku/lutut. calf = tonjolan betis di belakang (arah lutut menekuk) */
export const Limb: React.FC<{s: P2; e: P2; h: P2; P: Prof; base: string; lo: string; hi: string; lit: number; fold?: number; calf?: number; cap?: boolean}> = ({s, e, h, P, base, lo, hi, lit, fold = 1, calf = 0, cap = true}) => {
  const r = Math.min(54, dist(s, e) * 0.44, dist(e, h) * 0.44), a = trim(s, e, r), b = trim(h, e, r), N: {p: P2; u: number}[] = [];
  for (let i = 0; i < 8; i++) N.push({p: [lerp(s[0], a[0], i / 8), lerp(s[1], a[1], i / 8)], u: 0.4 * (i / 8)});
  for (let i = 0; i <= 8; i++) { const k = i / 8, q = 1 - k; N.push({p: [q * q * a[0] + 2 * q * k * e[0] + k * k * b[0], q * q * a[1] + 2 * q * k * e[1] + k * k * b[1]], u: 0.4 + 0.2 * k}); }
  for (let i = 1; i <= 8; i++) N.push({p: [lerp(b[0], h[0], i / 8), lerp(b[1], h[1], i / 8)], u: 0.6 + 0.4 * (i / 8)});
  const cr = (e[0] - s[0]) * (h[1] - e[1]) - (e[1] - s[1]) * (h[0] - e[0]), sin = cr / Math.max(1, dist(s, e) * dist(e, h)), cv = cr >= 0 ? -1 : 1; // sisi cembung = luar siku / depan lutut (arah normal kiri = -cr)
  const Q = N.map(({p, u}, i) => { const q = N[Math.min(N.length - 1, i + 1)].p, o = N[Math.max(0, i - 1)].p, l = dist(o, q) || 1, n: P2 = [-(q[1] - o[1]) / l, (q[0] - o[0]) / l], w = prof(P, u), bu = calf * Math.sin(Math.PI * clamp((u - 0.52) / 0.4)) ** 1.5; return {p, n, u, l: w / 2 + (cv < 0 ? bu : -bu * 0.15), r: w / 2 + (cv > 0 ? bu : -bu * 0.15)}; });
  const off = (q: (typeof Q)[number], k: number): P2 => { const d = k >= 0 ? q.l * k : q.r * k; return [q.p[0] + q.n[0] * d, q.p[1] + q.n[1] * d]; };
  const dk = Q.reduce((z, q) => z + q.n[0] * -lit * 0.6 + q.n[1] * 0.8, 0) >= 0 ? 1 : -1, L = Q.map((q) => off(q, 1)), R = Q.map((q) => off(q, -1)).reverse(), body = smooth(L) + 'L' + smooth(R).slice(1) + 'Z';
  const shade = smooth(Q.map((q) => off(q, dk))) + 'L' + smooth(Q.map((q) => off(q, dk * (0.3 + 0.16 * Math.sin(q.u * 7)))).reverse()).slice(1) + 'Z', mid = Q[12], inn = -cv, bd = Math.abs(sin), f0 = off(Q[10], inn * 0.98), f1 = off(Q[11], inn * 0.1), f2 = off(Q[14], inn * 0.98), f3 = off(Q[13], inn * 0.24);
  return <g>{cap ? <circle cx={s[0]} cy={s[1]} r={P[0][1] / 2} fill={base} /> : null}<path d={body} fill={base} /><path d={shade} fill={lo} /><path d={smooth(Q.slice(2, -2).map((q) => off(q, -dk * 0.55)), true)} stroke={hi} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5} />
    {fold && bd > 0.3 ? <path d={`M${f0}Q${off(Q[11], inn * 0.55)} ${f1}M${f2}Q${off(Q[13], inn * 0.6)} ${f3}`} stroke={lo} strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={clamp((bd - 0.3) * 2.2) * fold} /> : null}{void mid}</g>;
};
type FG = {p: P2[]; w?: number; nail?: boolean};
const fd = (p: P2[]) => p.length > 2 ? `M${p[0]}Q${p[1]} ${p[2]}` : `M${p[0]}L${p[1]}`;
const Fgr: React.FC<FG> = ({p, w = 14, nail}) => { const e = p[p.length - 1], o = p[p.length - 2], l = dist(o, e) || 1, n: P2 = [(e[0] - o[0]) / l, (e[1] - o[1]) / l]; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={fd(p)} stroke={C.skinLo} strokeWidth={w} /><path d={fd(p)} stroke={C.skin} strokeWidth={w - 3.4} transform="translate(-0.6,-0.9)" />{nail ? <path d={`M${e[0] - n[0] * 1},${e[1] - n[1] * 1}l${n[0] * 3.4},${n[1] * 3.4}`} stroke={C.skinHi} strokeWidth={w * 0.48} /> : null}</g>; };
/** tangan: jari ke atas = a 0, pergelangan di (0,27). m = 1 tangan kanan karakter (jempol di +x), -1 kiri */
const KNUCK: P2[] = [[-17, -10], [-6, -16], [6, -17], [17, -11]];
const HAND: Record<string, {base: string; f: FG[]; t?: FG; ln?: string; tf?: boolean}> = (() => {
  const PALM = 'M-15,30C-25,16 -28,0 -25,-12C-20,-24 16,-26 24,-14C28,-2 25,16 15,30Z', FIST = 'M-15,30C-27,18 -30,-2 -25,-15C-18,-28 16,-30 25,-18C31,-4 27,18 15,30Z', f = (...q: P2[][]): FG[] => q.map((t, i) => ({p: [KNUCK[i], ...t], w: [12.5, 14, 14.5, 14][i], nail: true})), curl = 'M-13,-21L-12,-3M-1,-24L-1,-4M11,-22L11,-4';
  return {
    open: {base: PALM, f: f([[-26, -28], [-35, -46]], [[-11, -40], [-15, -63]], [[7, -42], [10, -67]], [[24, -34], [33, -54]]), t: {p: [[14, 14], [34, 8], [47, -12]], w: 16, nail: true}},
    palm: {base: PALM, f: f([[-20, -30], [-21, -47]], [[-8, -42], [-8, -63]], [[6, -44], [6, -68]], [[18, -36], [20, -58]]), t: {p: [[14, 15], [32, 10], [40, -12]], w: 16, nail: true}},
    flat: {base: PALM, f: f([[-22, -28], [-27, -41]], [[-10, -38], [-15, -57]], [[4, -40], [0, -63]], [[17, -33], [14, -54]]), t: {p: [[15, 12], [27, -2], [24, -24]], w: 15}},
    rest: {base: PALM, f: f([[-22, -28], [-16, -42]], [[-10, -38], [-5, -54]], [[4, -40], [7, -55]], [[18, -32], [17, -46]]), t: {p: [[15, 14], [29, 4], [25, -18]], w: 15}}, // tangan santai: jari sedikit menekuk
    fist: {base: FIST, f: [], ln: curl, t: {p: [[20, 12], [9, 15], [-7, 6]], w: 14.5, nail: true}, tf: true},
    point: {base: FIST, f: [{p: [[15, -14], [17, -42], [17, -70]], w: 15, nail: true}], ln: 'M-13,-21L-12,-3M-1,-24L-1,-4', t: {p: [[20, 12], [12, 12], [0, 2]], w: 14.5}, tf: true},
    pinch: {base: FIST, f: [{p: [[15, -13], [27, -38], [12, -53]], w: 14, nail: true}], ln: 'M-13,-21L-12,-3M-1,-24L-1,-4', t: {p: [[16, 13], [33, -8], [14, -45]], w: 15, nail: true}},
    thumb: {base: FIST, f: [], ln: 'M-24,-8L2,-8M-25,4L2,4M-22,15L0,15', t: {p: [[12, -14], [16, -36], [11, -58]], w: 17, nail: true}},
    grip: {base: PALM, f: []}, hold: {base: PALM, f: []},
  };
})();
export const HandG: React.FC<{s: Hand; m: number; k?: number}> = ({s, m, k = 0}) => {
  if (s === 'none') return null;
  if (s === 'aim') return ( // telunjuk mengarah ke kamera (foreshortening)
    <g transform={`scale(${1.12 * m},1.12)`}><rect x={-46} y={-46} width={90} height={96} rx={30} fill="#A87049" /><rect x={-43} y={-44} width={84} height={90} rx={27} fill={C.skinLo} />
      {[[-2, 0, 68], [0, 19, 64], [2, 37, 54]].map(([x, y, w]) => <g key={y}><rect x={x - w / 2} y={y - 8} width={w} height={18} rx={9} fill="#A87049" /><rect x={x - w / 2} y={y - 9} width={w} height={16} rx={8} fill={C.skin} /><path d={`M${x + w * 0.2},${y - 6}v9`} stroke={C.skinLo} strokeWidth={3} strokeLinecap="round" /></g>)}
      <path d="M34,-14L52,-44" stroke="#A87049" strokeWidth={25} strokeLinecap="round" /><path d="M33,-15L51,-45" stroke={C.skin} strokeWidth={20} strokeLinecap="round" />
      <circle cx={-14} cy={-26} r={25} fill="#8E5B3A" /><circle cx={-14} cy={-28} r={22} fill={C.skin} /><circle cx={-14} cy={-28} r={13} fill="none" stroke={C.skinLo} strokeWidth={3.5} /></g>);
  const H = HAND[s]; return (
    <g transform={`scale(${m},1)`}>{H.t && !H.tf ? <Fgr {...H.t} /> : null}{H.f.map((q, i) => <Fgr key={i} {...q} p={s === 'point' || s === 'open' ? q.p.map((v, n) => n === 2 ? [v[0], v[1] + k * 8] as P2 : v) : q.p} />)}
      <path d={H.base} fill={C.skinLo} /><path d={H.base} fill={C.skin} transform="translate(-1,-1.6) scale(.93)" />{H.ln ? <path d={H.ln} stroke={C.skinLo} strokeWidth={3.6} fill="none" strokeLinecap="round" /> : H.f.length ? <path d="M9,24C4,12 8,2 18,-3" stroke={C.skinLo} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} /> : null}{H.t && H.tf ? <Fgr {...H.t} /> : null}</g>
  );
};
/** jari di DEPAN benda yang dipegang (gw = setengah lebar benda) */
export const Grip: React.FC<{s: Hand; m: number; gw: number}> = ({s, m, gw}) => {
  const L: FG[] = s === 'grip' ? [{p: [[-21, -19], [-4, -26], [14, -21]], w: 14}, {p: [[-23, -7], [-4, -13], [16, -8]], w: 14}, {p: [[-22, 6], [-4, 0], [15, 4]], w: 13.5}, {p: [[-19, 18], [-4, 13], [12, 16]], w: 12.5}] : s === 'hold' ? [{p: [[gw + 6, 20], [gw + 2, -2], [gw - 16, -14]], w: 16, nail: true}, ...[-24, -9, 6, 20].map((y, i) => ({p: [[-gw - 6, y], [-gw + 12, y - 1]] as P2[], w: [14, 14.5, 14, 12.5][i]}))] : [];
  return <g transform={`scale(${m},1)`}>{L.map((p, i) => <Fgr key={i} {...p} />)}</g>;
};
export type ArmSkin = {base: string; lo: string; hi: string; cuff: string; cuffLo: string; P: Prof; cw: number; wr: number; hs: number; bead?: boolean};
export const ArmG: React.FC<{j: J; q: 'A' | 'B'; lit: number; held?: React.ReactNode; k: ArmSkin}> = ({j, q, lit, held, k}) => {
  const a = j.p[q], s = j[`${q}s`], e = j[`${q}e`], h = j[`${q}h`], w = j[`${q}w`], ang = j[`${q}a`], m = q === 'A' ? 1 : -1, sh = a.s ?? 'fist', c0 = trim(e, w, 20), dir = (Math.atan2(w[1] - e[1], w[0] - e[0]) * 180) / Math.PI, pm = to(w, h, 12), hand = `translate(${h[0]},${h[1]}) rotate(${ang}) scale(${k.hs})`;
  return (
    <g>
      {sh === 'aim' || sh === 'none' ? null : <g strokeLinecap="round" fill="none"><path d={`M${trim(e, w, 26)}Q${w} ${pm}`} stroke={C.skinLo} strokeWidth={k.wr} /><path d={`M${trim(e, w, 26)}Q${w} ${pm}`} stroke={C.skin} strokeWidth={k.wr - 5} transform={`translate(${lit * 1.4},-1)`} /></g>}
      <Limb s={s} e={e} h={c0} P={k.P} base={k.base} lo={k.lo} hi={k.hi} lit={lit} />
      <g transform={`translate(${c0[0]},${c0[1]}) rotate(${dir})`}><path d={`M-7,${-k.cw / 2}Q8,${-k.cw / 2 - 2} 17,${-k.cw * 0.44}V${k.cw * 0.44}Q8,${k.cw / 2 + 2} -7,${k.cw / 2}Z`} fill={k.cuffLo} /><path d={`M-7,${-k.cw / 2}Q8,${-k.cw / 2 - 2} 17,${-k.cw * 0.44}V${k.cw * 0.2}H-7Z`} fill={k.cuff} /><path d={`M-1,${-k.cw * 0.36}V${k.cw * 0.36}M5,${-k.cw * 0.38}V${k.cw * 0.38}M11,${-k.cw * 0.36}V${k.cw * 0.36}`} stroke={k.cuffLo} strokeWidth={2.2} /></g>
      {k.bead && q === 'A' && sh !== 'none' && sh !== 'aim' ? <g transform={`translate(${trim(e, w, 0)[0]},${trim(e, w, 0)[1]}) rotate(${dir})`}>{[-13, -6.5, 0, 6.5, 13].map((y, i) => <g key={y}><circle cx={2 - Math.abs(y) * 0.1} cy={y} r={5} fill={i % 2 ? C.beadLo : C.bead} /><circle cx={1} cy={y - 1.5} r={1.4} fill="#E2B27E" /></g>)}</g> : null}
      <g transform={hand}><HandG s={sh} m={m} k={a.k} /></g><g transform={`translate(${h[0]},${h[1]}) rotate(${ang})`}>{held}</g><g transform={hand}><Grip s={sh} m={m} gw={(a.gw ?? 40) / k.hs} /></g>
    </g>
  );
};
export type FootK = 'sock' | 'slip' | 'sneak';
/** kaki: kaus kaki putih (di rumah), selop krem (istri), sneakers putih (luar). dir 0 = ujung ke kamera, ±1 = tampak samping penuh */
export const Shoe: React.FC<{p: P2; dir: number; a: number; k: FootK}> = ({p, dir, a, k}) => {
  const q = dir < 0 ? -1 : 1, v = clamp(Math.abs(dir)), c = k === 'slip' ? C.slip : k === 'sock' ? C.sock : C.shoe, lo = k === 'slip' ? C.slipLo : k === 'sock' ? C.sockLo : C.shoeLo, H = -28 - v * 2, T = 34 + v * 34; // tumit .. ujung
  const up = `M${H},20C${H - 4},2 ${H + 4},-16 -19,-24L19,-24C23,-10 ${T * 0.62},-7 ${T - 8},3C${T + 2},9 ${T + 1},18 ${T - 2},20Z`;
  return <g transform={`translate(${p[0]},${p[1]}) rotate(${a}) scale(${q},1)`}>
    {k === 'slip' ? <g><path d={`M${H + 6},17C${H + 2},0 -14,-18 -13,-30H13C14,-12 ${T * 0.6},-6 ${T - 8},6L${T - 6},17Z`} fill={C.skin} /><path d={`M${H + 6},17C${H + 2},0 -14,-18 -13,-30H-3C-6,-12 -12,4 -6,17Z`} fill={C.skinLo} opacity={0.7} /><path d={`M${H},15H${T}V21Q${T},26 ${T - 6},26H${H + 6}Q${H},26 ${H},21Z`} fill={lo} /><path d={`M${T * 0.28},17C${T * 0.3},-2 ${T * 0.46},-8 ${T * 0.66},-3C${T * 0.9},3 ${T},10 ${T},17Z`} fill={c} /></g>
      : <g><path d={up} fill={lo} /><path d={up} fill={c} transform="translate(1.5,-1.5) scale(.95,.93)" />{k === 'sneak' ? <g><path d={`M${H - 2},14H${T}Q${T + 1},26 ${T - 8},26H${H + 4}Q${H - 3},26 ${H - 2},14Z`} fill="#fff" /><path d={`M${H - 1},18H${T}`} stroke={lo} strokeWidth={3} /><path d={`M${T * 0.3},-8l8,9M${T * 0.47},-5l8,8`} stroke={lo} strokeWidth={4} strokeLinecap="round" /><path d={`M${H + 3},-4Q${H + 12},4 ${H + 8},13`} stroke={lo} strokeWidth={3.5} fill="none" /></g> : <path d={`M${T - 24},1Q${T - 12},9 ${T - 16},17M${H + 6},2Q${H + 15},9 ${H + 11},17`} stroke={lo} strokeWidth={3.5} fill="none" strokeLinecap="round" />}</g>}</g>;
};
export const LegG: React.FC<{h: P2; k: P2; f: P2; dir: number; a: number; lit: number; c: string; lo: string; hi: string; P: Prof; calf: number; hem: number; shoe: FootK}> = ({h, k, f, dir, a, lit, c, lo, hi, P, calf, hem, shoe}) => {
  const an = trim(k, f, hem); return <g><path d={`M${trim(k, f, 34)}L${trim(k, f, 6)}`} stroke={shoe === 'slip' ? C.skin : C.sockLo} strokeWidth={shoe === 'slip' ? 24 : 30} /><Shoe p={f} dir={dir} a={a} k={shoe} /><Limb s={h} e={k} h={an} P={P} base={c} lo={lo} hi={hi} lit={lit} calf={calf} fold={shoe === 'slip' ? 0 : 1} /></g>;
};
export type Slots = {behind?: React.ReactNode; A?: React.ReactNode; B?: React.ReactNode; onBody?: React.ReactNode; front?: React.ReactNode; onHead?: React.ReactNode};
export const lerpPose = (a: Pose, b: Pose, k: number): Pose => { // campur 2 pose (transisi di dalam satu shot)
  const n = (x: number | undefined, y: number | undefined, d = 0) => lerp(x ?? d, y ?? d, k), p2 = (x?: P2, y?: P2): P2 | undefined => (x && y ? [lerp(x[0], y[0], k), lerp(x[1], y[1], k)] : k < 0.5 ? x : y), arm = (x: Arm, y: Arm): Arm => ({...(k < 0.5 ? x : y), x: n(x.x, y.x), y: n(x.y, y.y), a: n(x.a, y.a), h: p2(x.h, y.h)}), leg = (x: Leg, y: Leg): Leg => ({k: p2(x.k, y.k), f: p2(x.f, y.f)!, dir: n(x.dir, y.dir), a: n(x.a, y.a)});
  return {...(k < 0.5 ? a : b), px: n(a.px, b.px), py: n(a.py, b.py), rot: n(a.rot, b.rot), lean: n(a.lean, b.lean), sq: n(a.sq, b.sq, 1), hx: n(a.hx, b.hx), hs: n(a.hs, b.hs, 1), hy: n(a.hy, b.hy), ha: n(a.ha, b.ha), turn: n(a.turn, b.turn), nod: n(a.nod, b.nod), shrug: n(a.shrug, b.shrug), bend: n(a.bend, b.bend), look: p2(a.look ?? [0, 0], b.look ?? [0, 0]), A: arm(a.A, b.A), B: arm(a.B, b.B), la: leg(a.la, b.la), lb: leg(a.lb, b.lb)};
};
