// INTI RIG bersama suami & istri: tipe pose, IK 2 tulang, lengan/kaki ber-outline, tangan, sepatu. Origin = pinggul (0,0), lantai y=+206.
import React from 'react';
import {C, Cloth, INK, OUT, clamp, io, lerp} from '../theme';

export type P2 = [number, number];
export type HandShape = 'fist' | 'open' | 'point' | 'thumb' | 'hold' | 'grip' | 'flat' | 'cross' | 'palm' | 'pinch' | 'none';
export type Arm = {x: number; y: number; a?: number; s?: HandShape; z?: 0 | 1 | 2; h?: P2; gw?: number; tip?: number};
export type Leg = {k?: P2; f: P2; dir?: number; a?: number};
export type Pose = {
  px?: number; py?: number; rot?: number; lean?: number; sq?: number;
  hx?: number; hy?: number; ha?: number; turn?: number; nod?: number; look?: P2;
  L: Arm; R: Arm; ll: Leg; rl: Leg; hood?: number; lf?: 0 | 1; shrug?: number; /** 1 = meringkuk (rok menutup lutut yang dilipat) */ sk?: 0 | 1;
};
export const STAND: Pose = {L: {x: -134, y: -14, a: 180, s: 'fist', z: 0}, R: {x: 134, y: -14, a: 180, s: 'fist', z: 0}, ll: {f: [-50, 180], dir: -0.5}, rl: {f: [50, 180], dir: 0.5}};
export const pose = (p: Partial<Omit<Pose, 'L' | 'R'>> & {L?: Partial<Arm>; R?: Partial<Arm>}): Pose =>
  ({...STAND, ...p, L: {...STAND.L, ...(p.L ?? {})}, R: {...STAND.R, ...(p.R ?? {})}});

export const rotP = ([x, y]: P2, deg: number, [cx, cy]: P2 = [0, 0]): P2 => { const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]; };
const ik = (a: P2, b: P2, l1: number, l2: number, hint: P2): P2 => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.hypot(dx, dy));
  const st = Math.max(1, d / ((l1 + l2) * 0.985)); l1 *= st; l2 *= st;
  const t = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - t * t));
  const nx = -dy / d, ny = dx / d, sg = nx * hint[0] + ny * hint[1] >= 0 ? 1 : -1;
  return [a[0] + (dx / d) * t + nx * h * sg, a[1] + (dy / d) * t + ny * h * sg];
};
export type Joints = {
  px: number; py: number; rot: number; lean: number; sq: number; head: P2; ha: number; turn: number; nod: number; lx: number; ly: number; hood: number; lf: number;
  Ls: P2; Le: P2; Lh: P2; La: number; Rs: P2; Re: P2; Rh: P2; Ra: number;
  llh: P2; llk: P2; llf: P2; lld: number; lla: number; rlh: P2; rlk: P2; rlf: P2; rld: number; rla: number;
  sk: string; LS: HandShape; RS: HandShape; Lz: string; Rz: string; Lg: number; Rg: number; Lt: number; Rt: number;
};
export type Dim = {sx: number; sy: number; ny: number; hip: number; ua: number; fa: number; leg: number};
export const DIM_M: Dim = {sx: 84, sy: -204, ny: -250, hip: 46, ua: 112, fa: 108, leg: 92};
export const DIM_F: Dim = {sx: 60, sy: -190, ny: -228, hip: 32, ua: 100, fa: 98, leg: 92};
export const solve = (p: Pose, br = 0, D: Dim = DIM_M): Joints => {
  const lean = p.lean ?? 0, sh = (p.shrug ?? 0) + br;
  const Ls = rotP([-D.sx, D.sy - sh], lean), Rs = rotP([D.sx, D.sy - sh], lean);
  const Lh: P2 = [p.L.x, p.L.y], Rh: P2 = [p.R.x, p.R.y];
  const neck = rotP([p.hx ?? 0, D.ny - sh * 0.8 + (p.hy ?? 0)], lean);
  const llh: P2 = [-D.hip, 0], rlh: P2 = [D.hip, 0];
  const kn = (h: P2, l: Leg, s: number): P2 => l.k ?? ik(h, l.f, D.leg, D.leg, [s * 0.6 + (l.dir ?? 0) * 0.8, 0]);
  return {
    px: p.px ?? 0, py: p.py ?? 0, rot: p.rot ?? 0, lean, sq: p.sq ?? 1, head: neck, ha: (p.ha ?? 0) + lean * 0.5, turn: p.turn ?? 0, nod: p.nod ?? 0, lx: p.look?.[0] ?? 0, ly: p.look?.[1] ?? 0, hood: p.hood ?? 0, lf: p.lf ?? 0,
    Ls, Le: ik(Ls, Lh, D.ua, D.fa, p.L.h ?? [-1, 0.35]), Lh, La: p.L.a ?? 0, Rs, Re: ik(Rs, Rh, D.ua, D.fa, p.R.h ?? [1, 0.35]), Rh, Ra: p.R.a ?? 0,
    llh, llk: kn(llh, p.ll, -1), llf: p.ll.f, lld: p.ll.dir ?? -0.5, lla: p.ll.a ?? 0, rlh, rlk: kn(rlh, p.rl, 1), rlf: p.rl.f, rld: p.rl.dir ?? 0.5, rla: p.rl.a ?? 0,
    sk: String(p.sk ?? 0), LS: p.L.s ?? 'fist', RS: p.R.s ?? 'fist', Lz: String(p.L.z ?? 0), Rz: String(p.R.z ?? 0), Lg: p.L.gw ?? 40, Rg: p.R.gw ?? 40, Lt: p.L.tip ?? 0, Rt: p.R.tip ?? 0,
  };
};
export const mixJ = (a: Joints, b: Joints, k: number): Joints => {
  const o: Record<string, unknown> = {};
  (Object.keys(b) as (keyof Joints)[]).forEach((key) => {
    const x = a[key], y = b[key];
    o[key] = typeof y === 'number' ? lerp(x as number, y, k) : Array.isArray(y) ? [lerp((x as P2)[0], y[0], k), lerp((x as P2)[1], y[1], k)] : k < 0.5 ? x : y;
  });
  return o as Joints;
};

/* ---------- bagian badan ---------- */
export const trim = (a: P2, b: P2, d: number): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const k = Math.max(0.05, 1 - d / l); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
const bent = (s: P2, e: P2, h: P2, r = 30) => { const a = trim(s, e, r), b = trim(h, e, r); return `M${s[0]},${s[1]} L${a[0]},${a[1]} Q${e[0]},${e[1]} ${b[0]},${b[1]} L${h[0]},${h[1]}`; };
export const Limb: React.FC<{s: P2; e: P2; h: P2; w: number; hi: string; base: string; lo: string; rim?: string; lit: number; cap?: 'round' | 'butt'}> = ({s, e, h, w, hi, base, lo, rim, lit, cap = 'round'}) => {
  const d = bent(s, e, h); const st = {fill: 'none', strokeLinecap: cap, strokeLinejoin: 'round' as const};
  return (
    <g>
      <path d={d} {...st} stroke={INK} strokeWidth={w + OUT * 2} />
      <path d={d} {...st} stroke={rim ?? hi} strokeWidth={w} />
      <path d={d} {...st} stroke={lo} strokeWidth={w - 7} transform={`translate(${-lit * 3.5},2)`} />
      <path d={d} {...st} stroke={base} strokeWidth={w - 21} transform={`translate(${lit * 3},-3)`} />
    </g>
  );
};

const Finger: React.FC<{p: P2[]; w?: number}> = ({p, w = 17}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    {p.length > 1 ? <path d={`M${p.map((q) => q.join(',')).join('L')}`} stroke={C.skin} strokeWidth={w} /> : null}
  </g>
);
const FingerInk: React.FC<{p: P2[]; w?: number}> = ({p, w = 17}) => <path d={`M${p.map((q) => q.join(',')).join('L')}`} fill="none" stroke={INK} strokeWidth={w + 13} strokeLinecap="round" strokeLinejoin="round" />;
const fingersFor = (s: HandShape, m: number, tip: number): P2[][] => {
  switch (s) {
    case 'open': return [[[-15 * 1, -16], [-27, -50]], [[-5, -20], [-9, -58]], [[7, -20], [10, -57]], [[17, -14], [27, -47]], [[m * 20, 6], [m * 46, -10]]];
    case 'point': return [[[m * 6, -14], [m * 6 + tip * 10, -60 + Math.abs(tip) * 6]], [[m * 22, 2], [m * 32, -12]]];
    case 'thumb': return [[[m * -4, -10], [m * -4, -52]]];
    case 'flat': return [[[-14, -6], [-58, -12]], [[14, -6], [58, -12]]];
    case 'palm': return [[[-19, -14], [-21, -45]], [[-7, -20], [-8, -55]], [[6, -20], [7, -54]], [[18, -14], [20, -43]], [[m * 20, 8], [m * 42, -8]]];
    case 'pinch': return [[[m * -8, -16], [m * 2, -50]], [[m * 18, 0], [m * 10, -40]]];
    case 'cross': return [[[m * 22, 6], [m * 36, -6]], [[-14, -12], [17, -70]], [[14, -12], [-15, -74]]];
    default: return [];
  }
};
export const HandBase: React.FC<{s: HandShape; m: number; tip: number}> = ({s, m, tip}) => {
  if (s === 'none') return null;
  const fs = fingersFor(s, m, tip);
  if (s === 'cross') return <g transform="scale(1.18)"><circle r={33} fill={C.skin} stroke={INK} strokeWidth={OUT} />{fs.map((p, i) => <g key={i}><FingerInk p={p} w={18} /><Finger p={p} w={18} /></g>)}<circle r={27} fill={C.skin} /><path d="M-22,9 A24,24 0 0 0 22,9 Q0,20 -22,9Z" fill={C.skinLo} /></g>;
  return (
    <g>
      {fs.map((p, i) => <FingerInk key={i} p={p} />)}
      <circle r={33} fill={C.skin} stroke={INK} strokeWidth={OUT} />
      <path d="M-27,10 A29,29 0 0 0 27,10 Q0,24 -27,10Z" fill={C.skinLo} />
      {fs.map((p, i) => <Finger key={i} p={p} />)}
      {s === 'pinch' ? <path d={`M${-m * 18},-2 q${m * 9},-6 ${m * 17},0 M${-m * 14},10 q${m * 9},-5 ${m * 16},1`} fill="none" stroke={C.skinLo} strokeWidth={5} strokeLinecap="round" /> : null}
      {s === 'fist' ? <path d={`M${m * 4},-3 q${m * 13},1 ${m * 15},13 M${-m * 6},-19 q${m * 8},-5 ${m * 17},-1`} fill="none" stroke={C.skinLo} strokeWidth={5} strokeLinecap="round" /> : null}
      {s === 'thumb' ? <path d={`M${m * 4},-4 h${m * 20} M${m * 6},8 h${m * 17}`} fill="none" stroke={C.skinLo} strokeWidth={5} strokeLinecap="round" /> : null}
      {s === 'point' ? <path d={`M${-m * 16},-6 v14 M${-m * 4},-4 v13`} fill="none" stroke={C.skinLo} strokeWidth={5} strokeLinecap="round" /> : null}
    </g>
  );
};
/** jari yang membungkus DEPAN benda yang dipegang. gw = setengah lebar benda. */
export const HandOver: React.FC<{s: HandShape; m: number; gw: number; tip: number}> = ({s, m, gw, tip}) => {
  let fs: P2[][] = [];
  if (s === 'grip') fs = [[[-15, -19], [17, -20]], [[-17, -5], [19, -6]], [[-15, 9], [17, 8]], [[-11, 21], [12, 21]]];
  if (s === 'hold') fs = [[[m * (gw + 8), 18], [m * (gw - 8 - tip * 14), -2 - tip * 20]], [[-m * (gw + 5), -18], [-m * (gw - 9), -18]], [[-m * (gw + 5), 1], [-m * (gw - 9), 1]], [[-m * (gw + 5), 20], [-m * (gw - 9), 20]]];
  return <g>{fs.map((p, i) => <FingerInk key={i} p={p} w={15} />)}{fs.map((p, i) => <Finger key={i} p={p} w={15} />)}</g>;
};

export type ShoeSkin = {c: string; lo: string; mark: string; flat?: boolean};
export const SNEAKER: ShoeSkin = {c: C.shoe, lo: C.shoeLo, mark: C.navyHi};
export const Shoe: React.FC<{p: P2; dir: number; a: number; lit: number; rim?: string; k?: ShoeSkin; s?: number}> = ({p, dir, a, lit, rim, k = SNEAKER, s = 1}) => {
  const t = clamp(dir, -1, 1) * 20; // ujung kaki
  const L = -44 + Math.min(0, t), R = 44 + Math.max(0, t);
  const d = `M${L},24 C${L - 2},${2 - 4} ${-34 + t * 0.2},-26 ${t * 0.3},-27 C${34 + t * 0.2},-26 ${R + 2},-2 ${R},24Z`;
  return (
    <g transform={`translate(${p[0]},${p[1]}) rotate(${a}) translate(0,${(1 - s) * 24}) scale(${s})`}>
      <path d={d} fill={k.c} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
      <path d={`M${L + 5},15 H${R - 5} L${R - 1},22 H${L + 1}Z`} fill={k.lo} />
      <path d={`M${L + 2},13 H${R - 2}`} stroke={INK} strokeWidth={4} />
      {k.flat ? <path d={`M${-24 + t * 0.4},-14 Q${t * 0.5},8 ${24 + t * 0.4},-14 Q${t * 0.4},-32 ${-24 + t * 0.4},-14Z`} fill={C.skinLo} stroke={INK} strokeWidth={5} /> : <path d={`M${-13 + t * 0.7},-12 l17,4 M${-10 + t * 0.7},-2 l17,3`} stroke={k.mark} strokeWidth={5} strokeLinecap="round" />}
      {rim ? <path d={`M${lit > 0 ? R - 4 : L + 4},6 q${-lit * 5},-13 ${-lit * 16},-19`} stroke={rim} strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
    </g>
  );
};

export type HeldFn = (j: Joints) => React.ReactNode;
export type RigSlots = {behind?: HeldFn; heldL?: React.ReactNode; heldR?: React.ReactNode; front?: HeldFn; onBody?: HeldFn; handsTop?: boolean};

/** gaya lengan: panjang (manset) atau pendek (kulit terlihat), warna kain ikut kostum */
export type ArmSkin = {cloth: Cloth; w: number; short?: boolean; bead?: boolean; lace?: boolean; hs?: number};
export const ArmG: React.FC<{j: Joints; side: 'L' | 'R'; lit: number; rim?: string; held?: React.ReactNode; k: ArmSkin}> = ({j, side, lit, rim, held, k}) => {
  const s = j[`${side}s`], e = j[`${side}e`], h = j[`${side}h`], a = j[`${side}a`], sh = j[`${side}S`], m = side === 'L' ? 1 : -1, hs = k.hs ?? 1, c = k.cloth;
  const wr = trim(e, h, 30 * hs), cf0 = trim(e, h, 46 * hs), cf = trim(e, h, 22 * hs), dir = (Math.atan2(h[1] - e[1], h[0] - e[0]) * 180) / Math.PI;
  const sl: P2 = [lerp(s[0], e[0], 0.62), lerp(s[1], e[1], 0.62)], sd = (Math.atan2(e[1] - s[1], e[0] - s[0]) * 180) / Math.PI;
  return (
    <g>
      {k.short ? (
        <g>
          <Limb s={s} e={e} h={cf} w={k.w * 0.7} hi={C.skin} base={C.skin} lo={C.skinLo} rim={rim} lit={lit} cap="round" />
          <path d={`M${s[0]},${s[1]} L${sl[0]},${sl[1]}`} stroke={INK} strokeWidth={k.w + OUT * 2} strokeLinecap="round" /><path d={`M${s[0]},${s[1]} L${sl[0]},${sl[1]}`} stroke={c.lo} strokeWidth={k.w} strokeLinecap="round" /><path d={`M${s[0]},${s[1]} L${sl[0]},${sl[1]}`} stroke={c.base} strokeWidth={k.w - 12} strokeLinecap="round" transform={`translate(${lit * 3},-2)`} />
          <g transform={`translate(${sl[0]},${sl[1]}) rotate(${sd})`}><rect x={2} y={-k.w / 2 - 6} width={26} height={k.w + 12} rx={9} fill={c.cuff} stroke={INK} strokeWidth={OUT - 1} /></g>
        </g>
      ) : (
        <g>
          <Limb s={s} e={e} h={cf0} w={k.w} hi={c.hi} base={c.base} lo={c.lo} rim={rim} lit={lit} />
          <path d={`M${cf0[0]},${cf0[1]} L${cf[0]},${cf[1]}`} stroke={INK} strokeWidth={k.w + 4} strokeLinecap="butt" /><path d={`M${cf0[0]},${cf0[1]} L${wr[0]},${wr[1]}`} stroke={c.cuff} strokeWidth={k.w - 11} strokeLinecap="butt" />
          {k.lace ? <g fill="none" stroke={c.lo} strokeWidth={4} strokeLinecap="round" opacity={0.9}>{[0.3, 0.6, 0.88].map((q) => { const p: P2 = [lerp(e[0], cf0[0], q), lerp(e[1], cf0[1], q)]; return <g key={q} transform={`translate(${p[0]},${p[1]}) rotate(${dir})`}><path d={`M0,${-k.w * 0.32} q9,${k.w * 0.16} 0,${k.w * 0.32} q9,${k.w * 0.16} 0,${k.w * 0.32}`} /></g>; })}</g> : null}
        </g>
      )}
      <g transform={`translate(${h[0]},${h[1]}) scale(${hs})`}><g transform={`rotate(${a})`}><HandBase s={sh} m={m} tip={j[`${side}t`]} /></g></g>
      {k.bead && side === 'L' && sh !== 'none' ? <g transform={`translate(${cf[0]},${cf[1]}) rotate(${dir})`}>{[-24, -12, 0, 12, 24].map((y, i) => <circle key={y} cx={5 - Math.abs(y) * 0.12} cy={y} r={8.4} fill={i % 2 ? C.beadLo : C.bead} stroke={INK} strokeWidth={4} />)}</g> : null}
      <g transform={`translate(${h[0]},${h[1]}) rotate(${a})`}>{held}<g transform={`scale(${sh === 'hold' ? 1 : hs})`}><HandOver s={sh} m={m} gw={j[`${side}g`]} tip={j[`${side}t`]} /></g></g>
    </g>
  );
};

export type PoseFn = (t: number, k: number) => Pose;
export type KF<T> = [number, T][];
export const kfAt = <T,>(kf: KF<T>, f: number) => { let i = 0; while (i + 1 < kf.length && kf[i + 1][0] <= f) i++; return i; };

/** sendi pada frame f (juga dipakai scene untuk menempel ilustrasi ke tangan/kepala) */
export const jointsAt = (poses: KF<PoseFn>, f: number, k?: (f: number, i: number) => number, xf = 10, D: Dim = DIM_M): Joints => {
  const i = kfAt(poses, f), t0 = poses[i][0], br = 2.6 * Math.sin(f * 0.105);
  const cur = solve(poses[i][1](f - t0, k ? k(f, i) : 1), br, D);
  if (i === 0 || f - t0 >= xf) return cur;
  const q = clamp((f - t0) / xf); const kk = q < 1 ? io(q) + Math.sin(q * Math.PI) * 0.05 : 1;
  return mixJ(solve(poses[i - 1][1](f - poses[i - 1][0], k ? k(f, i - 1) : 1), br, D), cur, kk);
};

