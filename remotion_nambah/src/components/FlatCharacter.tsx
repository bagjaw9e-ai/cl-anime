// RIG BARU: pria (identitas rig repo: rambut hitam belah samping bervolume, alis tebal, mata almond, wajah oval tirus, kepala besar,
// gelang manik kayu tangan kanan) digambar ulang gaya flat referensi: outline tinta tebal, 1-2 tone, HOODIE NAVY #1F2747, celana gelap, sneakers putih.
// Origin = pinggul (0,0); lantai berdiri y=+206; bahu y≈-208; pusat kepala ≈ (0,-402); puncak rambut ≈ -665. Tinggi total ±870 px (skala 1).
import React, {useId} from 'react';
import {C, INK, OUT, clamp, io, lerp, rand} from '../theme';
import {EXPR, Expr, ExprName, Features} from './flatFace';

export type P2 = [number, number];
export type HandShape = 'fist' | 'open' | 'point' | 'thumb' | 'hold' | 'grip' | 'flat' | 'cross' | 'none';
export type Arm = {x: number; y: number; a?: number; s?: HandShape; z?: 0 | 1 | 2; h?: P2; gw?: number; tip?: number};
export type Leg = {k?: P2; f: P2; dir?: number; a?: number};
export type Pose = {
  px?: number; py?: number; rot?: number; lean?: number; sq?: number;
  hx?: number; hy?: number; ha?: number; turn?: number; nod?: number; look?: P2;
  L: Arm; R: Arm; ll: Leg; rl: Leg; hood?: number; lf?: 0 | 1; shrug?: number;
};
export const STAND: Pose = {L: {x: -134, y: -14, a: 180, s: 'fist', z: 0}, R: {x: 134, y: -14, a: 180, s: 'fist', z: 0}, ll: {f: [-50, 180], dir: -0.5}, rl: {f: [50, 180], dir: 0.5}};
export const pose = (p: Partial<Omit<Pose, 'L' | 'R'>> & {L?: Partial<Arm>; R?: Partial<Arm>}): Pose =>
  ({...STAND, ...p, L: {...STAND.L, ...(p.L ?? {})}, R: {...STAND.R, ...(p.R ?? {})}});

const rotP = ([x, y]: P2, deg: number, [cx, cy]: P2 = [0, 0]): P2 => { const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]; };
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
  LS: HandShape; RS: HandShape; Lz: string; Rz: string; Lg: number; Rg: number; Lt: number; Rt: number;
};
export const solve = (p: Pose, br = 0): Joints => {
  const lean = p.lean ?? 0, sh = (p.shrug ?? 0) + br;
  const Ls = rotP([-84, -204 - sh], lean), Rs = rotP([84, -204 - sh], lean);
  const Lh: P2 = [p.L.x, p.L.y], Rh: P2 = [p.R.x, p.R.y];
  const neck = rotP([p.hx ?? 0, -250 - sh * 0.8 + (p.hy ?? 0)], lean);
  const llh: P2 = [-46, 0], rlh: P2 = [46, 0];
  const kn = (h: P2, l: Leg, s: number): P2 => l.k ?? ik(h, l.f, 92, 92, [s * 0.6 + (l.dir ?? 0) * 0.8, 0]);
  return {
    px: p.px ?? 0, py: p.py ?? 0, rot: p.rot ?? 0, lean, sq: p.sq ?? 1, head: neck, ha: (p.ha ?? 0) + lean * 0.5, turn: p.turn ?? 0, nod: p.nod ?? 0, lx: p.look?.[0] ?? 0, ly: p.look?.[1] ?? 0, hood: p.hood ?? 0, lf: p.lf ?? 0,
    Ls, Le: ik(Ls, Lh, 112, 108, p.L.h ?? [-1, 0.35]), Lh, La: p.L.a ?? 0, Rs, Re: ik(Rs, Rh, 112, 108, p.R.h ?? [1, 0.35]), Rh, Ra: p.R.a ?? 0,
    llh, llk: kn(llh, p.ll, -1), llf: p.ll.f, lld: p.ll.dir ?? -0.5, lla: p.ll.a ?? 0, rlh, rlk: kn(rlh, p.rl, 1), rlf: p.rl.f, rld: p.rl.dir ?? 0.5, rla: p.rl.a ?? 0,
    LS: p.L.s ?? 'fist', RS: p.R.s ?? 'fist', Lz: String(p.L.z ?? 0), Rz: String(p.R.z ?? 0), Lg: p.L.gw ?? 40, Rg: p.R.gw ?? 40, Lt: p.L.tip ?? 0, Rt: p.R.tip ?? 0,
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
const trim = (a: P2, b: P2, d: number): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const k = Math.max(0.05, 1 - d / l); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
const bent = (s: P2, e: P2, h: P2, r = 30) => { const a = trim(s, e, r), b = trim(h, e, r); return `M${s[0]},${s[1]} L${a[0]},${a[1]} Q${e[0]},${e[1]} ${b[0]},${b[1]} L${h[0]},${h[1]}`; };
const Limb: React.FC<{s: P2; e: P2; h: P2; w: number; hi: string; base: string; lo: string; rim?: string; lit: number; cap?: 'round' | 'butt'}> = ({s, e, h, w, hi, base, lo, rim, lit, cap = 'round'}) => {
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
    case 'cross': return [[[m * 22, 6], [m * 36, -6]], [[-14, -12], [17, -70]], [[14, -12], [-15, -74]]];
    default: return [];
  }
};
const HandBase: React.FC<{s: HandShape; m: number; tip: number}> = ({s, m, tip}) => {
  if (s === 'none') return null;
  const fs = fingersFor(s, m, tip);
  if (s === 'cross') return <g transform="scale(1.18)"><circle r={33} fill={C.skin} stroke={INK} strokeWidth={OUT} />{fs.map((p, i) => <g key={i}><FingerInk p={p} w={18} /><Finger p={p} w={18} /></g>)}<circle r={27} fill={C.skin} /><path d="M-22,9 A24,24 0 0 0 22,9 Q0,20 -22,9Z" fill={C.skinLo} /></g>;
  return (
    <g>
      {fs.map((p, i) => <FingerInk key={i} p={p} />)}
      <circle r={33} fill={C.skin} stroke={INK} strokeWidth={OUT} />
      <path d="M-27,10 A29,29 0 0 0 27,10 Q0,24 -27,10Z" fill={C.skinLo} />
      {fs.map((p, i) => <Finger key={i} p={p} />)}
      {s === 'fist' ? <path d={`M${m * 4},-3 q${m * 13},1 ${m * 15},13 M${-m * 6},-19 q${m * 8},-5 ${m * 17},-1`} fill="none" stroke={C.skinLo} strokeWidth={5} strokeLinecap="round" /> : null}
      {s === 'thumb' ? <path d={`M${m * 4},-4 h${m * 20} M${m * 6},8 h${m * 17}`} fill="none" stroke={C.skinLo} strokeWidth={5} strokeLinecap="round" /> : null}
      {s === 'point' ? <path d={`M${-m * 16},-6 v14 M${-m * 4},-4 v13`} fill="none" stroke={C.skinLo} strokeWidth={5} strokeLinecap="round" /> : null}
    </g>
  );
};
/** jari yang membungkus DEPAN benda yang dipegang. gw = setengah lebar benda. */
const HandOver: React.FC<{s: HandShape; m: number; gw: number; tip: number}> = ({s, m, gw, tip}) => {
  let fs: P2[][] = [];
  if (s === 'grip') fs = [[[-15, -19], [17, -20]], [[-17, -5], [19, -6]], [[-15, 9], [17, 8]], [[-11, 21], [12, 21]]];
  if (s === 'hold') fs = [[[m * (gw + 8), 18], [m * (gw - 8 - tip * 14), -2 - tip * 20]], [[-m * (gw + 5), -18], [-m * (gw - 9), -18]], [[-m * (gw + 5), 1], [-m * (gw - 9), 1]], [[-m * (gw + 5), 20], [-m * (gw - 9), 20]]];
  return <g>{fs.map((p, i) => <FingerInk key={i} p={p} w={15} />)}{fs.map((p, i) => <Finger key={i} p={p} w={15} />)}</g>;
};

const Shoe: React.FC<{p: P2; dir: number; a: number; lit: number; rim?: string}> = ({p, dir, a, lit, rim}) => {
  const t = clamp(dir, -1, 1) * 20; // ujung kaki
  const L = -44 + Math.min(0, t), R = 44 + Math.max(0, t);
  const d = `M${L},24 C${L - 2},${2 - 4} ${-34 + t * 0.2},-26 ${t * 0.3},-27 C${34 + t * 0.2},-26 ${R + 2},-2 ${R},24Z`;
  return (
    <g transform={`translate(${p[0]},${p[1]}) rotate(${a})`}>
      <path d={d} fill={C.shoe} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
      <path d={`M${L + 5},15 H${R - 5} L${R - 1},22 H${L + 1}Z`} fill={C.shoeLo} />
      <path d={`M${L + 2},13 H${R - 2}`} stroke={INK} strokeWidth={4} />
      <path d={`M${-13 + t * 0.7},-12 l17,4 M${-10 + t * 0.7},-2 l17,3`} stroke={C.navyHi} strokeWidth={5} strokeLinecap="round" />
      {rim ? <path d={`M${lit > 0 ? R - 4 : L + 4},6 q${-lit * 5},-13 ${-lit * 16},-19`} stroke={rim} strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
    </g>
  );
};

const HAIR = 'M-139,18 C-160,-38 -170,-112 -146,-170 C-128,-214 -88,-238 -46,-236 C-38,-246 -30,-252 -18,-255 C50,-278 136,-258 162,-196 C186,-144 172,-66 141,18 L127,10 C129,-18 126,-44 115,-68 C100,-58 84,-44 76,-28 C74,-50 68,-66 56,-78 C38,-62 16,-52 -8,-50 C6,-64 14,-78 15,-92 C-20,-92 -50,-108 -62,-134 C-70,-104 -90,-78 -112,-64 C-122,-44 -126,-18 -127,10Z';
const FACE = 'M-128,-70 C-139,-8 -133,48 -105,97 C-79,141 -38,166 0,166 C38,166 79,141 105,97 C133,48 139,-8 128,-70 C118,-150 -118,-150 -128,-70Z';
const HOOD_OUT = 'M0,-292 C96,-296 176,-236 190,-128 C200,-40 184,66 138,128 C104,172 52,192 0,192 C-52,192 -104,172 -138,128 C-184,66 -200,-40 -190,-128 C-176,-236 -96,-296 0,-292Z';
const HOOD_IN = 'M0,-206 C72,-206 126,-166 138,-88 C148,-20 138,58 104,110 C78,148 38,164 0,164 C-38,164 -78,148 -104,110 C-138,58 -148,-20 -138,-88 C-126,-166 -72,-206 0,-206Z';

const Head: React.FC<{j: Joints; e: Expr; f: number; blink: number; look: P2; lit: number; rim?: string; id: string}> = ({j, e, f, blink, look, lit, rim, id}) => {
  const t = j.turn, h = j.hood, up = h > 0.5;
  const hoodY = up ? (1 - h) * 2 * 60 : 0;
  return (
    <g transform={`translate(${j.head[0]},${j.head[1]}) rotate(${j.ha}) translate(0,-152)`}>
      {[-1, 1].map((s) => up && h > 0.7 ? null : (
        <g key={s} transform={`translate(${s * 135 - t * 15},${15 - j.nod * 8}) scale(${1 - Math.max(0, s * t) * 0.4},1)`}><ellipse rx={23} ry={30} fill={C.skin} stroke={INK} strokeWidth={OUT} /><path d={`M${s * 5},-12 q${s * 9},11 ${-s * 1},22`} fill="none" stroke={C.skinLo} strokeWidth={6} strokeLinecap="round" /></g>
      ))}
      <clipPath id={`${id}fc`}><path d={FACE} /></clipPath>
      <path d={FACE} fill={C.skinLo} stroke={INK} strokeWidth={OUT * 1.05} />
      <g clipPath={`url(#${id}fc)`}>
        <path d={FACE} fill={C.skin} transform={`translate(${lit * 9},-10)`} />
        <path d="M-130,-110 H132 V-30 C112,-58 96,-34 76,-10 C74,-34 66,-50 56,-60 C36,-44 10,-34 -14,-32 C0,-48 10,-62 14,-76 C-20,-76 -50,-92 -62,-116 C-70,-86 -92,-60 -114,-46 L-130,-20Z" fill={C.skinLo} transform={`translate(${t * 12},${j.nod * 12})`} opacity={0.9} />
      </g>
      <Features e={e} id={id} f={f} turn={t} nod={j.nod} blink={blink} look={[look[0] + j.lx, look[1] + j.ly]} />
      <g transform={`translate(${t * 11},${j.nod * 9})`}>
        <path d={HAIR} fill={C.hair} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
        <path d="M-62,-132 C-66,-170 -58,-206 -44,-234" stroke={C.hairHi} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-6,-226 C46,-244 106,-230 134,-180" stroke={C.hairHi} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M22,-190 C62,-198 98,-184 114,-150" stroke={C.hairHi} strokeWidth={6.5} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d="M-134,-128 C-128,-168 -110,-194 -84,-208" stroke={C.hairHi} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />
        <path d="M44,-100 C62,-106 82,-98 92,-84" stroke={C.hairMid} strokeWidth={7} fill="none" strokeLinecap="round" />
        {rim ? <path d={lit > 0 ? 'M150,-206 C176,-150 164,-74 140,0' : 'M-134,-182 C-160,-130 -156,-60 -136,0'} stroke={rim} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.95} /> : null}
      </g>
      {up ? (
        <g transform={`translate(${t * 4},${hoodY})`}>
          <path d={HOOD_OUT + HOOD_IN} fillRule="evenodd" fill={C.navyLo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
          <path d={HOOD_OUT + HOOD_IN} fillRule="evenodd" fill={C.navy} transform={`translate(${lit * 4},-5) scale(.985)`} />
          <path d="M-150,-120 C-140,-196 -84,-244 0,-244 C84,-244 140,-196 150,-120" stroke={C.navyHi} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={HOOD_IN} fill="none" stroke={INK} strokeWidth={OUT} />
          {rim ? <path d={lit > 0 ? 'M96,-268 C156,-234 182,-176 184,-90 C186,0 172,64 142,112' : 'M-96,-268 C-156,-234 -182,-176 -184,-90 C-186,0 -172,64 -142,112'} stroke={rim} strokeWidth={7} fill="none" strokeLinecap="round" /> : null}
        </g>
      ) : null}
    </g>
  );
};

const Torso: React.FC<{j: Joints; f: number; lit: number; rim?: string; br: number}> = ({j, f, lit, rim, br}) => {
  const sw = Math.sin(f * 0.11) * 3 - j.lean * 0.4;
  const B = 'M-52,-250 C-84,-246 -104,-228 -108,-196 C-112,-120 -114,-50 -114,2 C-114,14 -106,22 -94,22 H94 C106,22 114,14 114,2 C114,-50 112,-120 108,-196 C104,-228 84,-246 52,-250Z';
  return (
    <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${1 + br * 0.002})`}>
      {j.hood < 0.5 ? <g><path d="M-92,-226 C-104,-262 -72,-292 0,-292 C72,-292 104,-262 92,-226Z" fill={C.navyLo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /></g> : null}
      <path d="M-34,-290 H34 V-226 H-34Z" fill={C.skinLo} stroke={INK} strokeWidth={OUT} />
      <path d={B} fill={C.navyLo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
      <path d="M-50,-242 C-80,-238 -96,-222 -100,-194 C-103,-120 -104,-50 -104,-6 H104 C104,-50 103,-120 100,-194 C96,-222 80,-238 50,-242Z" fill={C.navy} transform={`translate(${lit * 5},-1) scale(.965,1)`} />
      <path d="M-114,-8 H114" stroke={INK} strokeWidth={6} />
      <path d="M-84,2 v11 M-60,2 v13 M-36,2 v13 M-12,2 v13 M12,2 v13 M36,2 v13 M60,2 v13 M84,2 v11" stroke={C.navyHi} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M-50,-98 H50 L78,-34 V-9 H-78 V-34Z" fill={C.navyHi} opacity={0.55} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-44,-91 L-70,-32 M44,-91 L70,-32" stroke={C.navyLo} strokeWidth={4} strokeLinecap="round" strokeDasharray="8 8" />
      <path d="M-94,-120 q10,8 24,8 M94,-150 q-10,8 -22,8 M-92,-60 q6,6 14,6" stroke={C.navyLo} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* kerah tudung depan */}
      <path d="M-86,-232 C-92,-262 -60,-272 -44,-262 C-30,-236 -14,-220 0,-212 C14,-220 30,-236 44,-262 C60,-272 92,-262 86,-232 C74,-204 34,-186 0,-184 C-34,-186 -74,-204 -86,-232Z" fill={C.navyHi} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
      <path d="M-70,-236 C-54,-214 -26,-200 0,-197 C26,-200 54,-214 70,-236" stroke={C.navyLo} strokeWidth={6} fill="none" strokeLinecap="round" />
      {[-1, 1].map((s) => <g key={s}><path d={`M${s * 26},-196 q${s * 4 + sw},34 ${sw * 1.6},${s < 0 ? 66 : 58}`} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M${s * 26},-196 q${s * 4 + sw},34 ${sw * 1.6},${s < 0 ? 66 : 58}`} stroke={C.cream} strokeWidth={6.5} fill="none" strokeLinecap="round" /><circle cx={s * 26} cy={-196} r={6} fill={C.cream} stroke={INK} strokeWidth={4} /></g>)}
      {rim ? <path d={lit > 0 ? 'M103,-186 C107,-120 108,-60 108,0' : 'M-103,-186 C-107,-120 -108,-60 -108,0'} stroke={rim} strokeWidth={7} strokeLinecap="round" fill="none" /> : null}
    </g>
  );
};

const LegG: React.FC<{h: P2; k: P2; ft: P2; dir: number; a: number; lit: number; rim?: string}> = ({h, k, ft, dir, a, lit, rim}) => (
  <g>
    <Limb s={h} e={k} h={[ft[0], ft[1] - 4]} w={66} hi={C.pants} base={C.pants} lo={C.pantsLo} rim={rim ? rim : undefined} lit={lit} cap="round" />
    <Shoe p={ft} dir={dir} a={a} lit={lit} rim={rim} />
  </g>
);

export type HeldFn = (j: Joints) => React.ReactNode;
export type RigSlots = {behind?: HeldFn; heldL?: React.ReactNode; heldR?: React.ReactNode; front?: HeldFn; onBody?: HeldFn; handsTop?: boolean};

const ArmG: React.FC<{j: Joints; side: 'L' | 'R'; lit: number; rim?: string; held?: React.ReactNode}> = ({j, side, lit, rim, held}) => {
  const s = j[`${side}s`], e = j[`${side}e`], h = j[`${side}h`], a = j[`${side}a`], sh = j[`${side}S`], m = side === 'L' ? 1 : -1;
  const wr = trim(e, h, 30), cf0 = trim(e, h, 46), cf = trim(e, h, 22);
  const dir = (Math.atan2(h[1] - e[1], h[0] - e[0]) * 180) / Math.PI;
  return (
    <g>
      <Limb s={s} e={e} h={cf0} w={62} hi={C.navyHi} base={C.navy} lo={C.navyLo} rim={rim} lit={lit} />
      <path d={`M${cf0[0]},${cf0[1]} L${cf[0]},${cf[1]}`} stroke={INK} strokeWidth={66} strokeLinecap="butt" /><path d={`M${cf0[0]},${cf0[1]} L${wr[0]},${wr[1]}`} stroke={C.navyHi} strokeWidth={51} strokeLinecap="butt" />
      <g transform={`translate(${h[0]},${h[1]})`}><g transform={`rotate(${a})`}><HandBase s={sh} m={m} tip={j[`${side}t`]} /></g></g>
      {side === 'L' && sh !== 'none' ? <g transform={`translate(${cf[0]},${cf[1]}) rotate(${dir})`}>{[-24, -12, 0, 12, 24].map((y, i) => <circle key={y} cx={5 - Math.abs(y) * 0.12} cy={y} r={8.4} fill={i % 2 ? C.beadLo : C.bead} stroke={INK} strokeWidth={4} />)}</g> : null}
      <g transform={`translate(${h[0]},${h[1]}) rotate(${a})`}>{held}<HandOver s={sh} m={m} gw={j[`${side}g`]} tip={j[`${side}t`]} /></g>
    </g>
  );
};

export type PoseFn = (t: number, k: number) => Pose;
export type KF<T> = [number, T][];
const kfAt = <T,>(kf: KF<T>, f: number) => { let i = 0; while (i + 1 < kf.length && kf[i + 1][0] <= f) i++; return i; };

export type CharProps = {
  f: number; x?: number; y?: number; s?: number; flip?: boolean;
  poses: KF<PoseFn>; k?: (f: number, i: number) => number; expr: KF<ExprName>; xf?: number;
  rim?: string; glow?: string; lit?: 1 | -1; look?: P2 | ((f: number) => P2); slots?: (j: Joints, f: number) => RigSlots; shadow?: number; seed?: number;
};

/** sendi pada frame f (juga dipakai scene untuk menempel ilustrasi ke tangan/kepala) */
export const jointsAt = (poses: KF<PoseFn>, f: number, k?: (f: number, i: number) => number, xf = 10): Joints => {
  const i = kfAt(poses, f), t0 = poses[i][0], br = 2.6 * Math.sin(f * 0.105);
  const cur = solve(poses[i][1](f - t0, k ? k(f, i) : 1), br);
  if (i === 0 || f - t0 >= xf) return cur;
  const q = clamp((f - t0) / xf); const kk = q < 1 ? io(q) + Math.sin(q * Math.PI) * 0.05 : 1;
  return mixJ(solve(poses[i - 1][1](f - poses[i - 1][0], k ? k(f, i - 1) : 1), br), cur, kk);
};

export const FlatCharacter: React.FC<CharProps> = ({f, x = 540, y = 1080, s = 1, flip = false, poses, k, expr, xf = 10, rim, glow, lit = 1, look, slots, shadow = 0, seed = 1}) => {
  const id = 'fc' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const j = jointsAt(poses, f, k, xf);
  const br = 2.6 * Math.sin(f * 0.105);
  // kedip deterministik + kedip penutup saat ganti ekspresi
  const ei = kfAt(expr, f); const per = 78, q = Math.floor((f + seed * 31) / per), at = q * per + 14 + Math.floor(rand(q + seed * 7) * 50) - seed * 31;
  const bl = (a: number) => { const u = f - a; return u < 0 || u > 6 ? 0 : u < 3 ? u / 2.4 : (6 - u) / 3; };
  const swap = ei > 0 ? bl(expr[ei][0] - 2) : ei + 1 < expr.length ? bl(expr[ei + 1][0] - 2) : 0;
  const nxt = ei + 1 < expr.length ? bl(expr[ei + 1][0] - 2) : 0;
  const calm = /shock/.test(expr[ei][1]) || (ei > 0 && f - expr[ei][0] < 22) ? 0 : 1; // tidak berkedip tepat setelah ganti ekspresi / saat kaget
  const blink = clamp(Math.max(calm * bl(at), rand(q * 3 + seed) > 0.72 ? calm * bl(at + 8) : 0, swap, nxt));
  const e = EXPR[expr[ei][1]];
  const sac: P2 = [(rand(Math.floor((f + seed * 9) / 37) + seed) - 0.5) * 0.3, (rand(Math.floor((f + seed * 5) / 53) + seed * 3) - 0.5) * 0.2];
  const lk = typeof look === 'function' ? look(f) : look ?? [0, 0];
  const L = flip ? -lit : lit;
  const sl = slots ? slots(j, f) : {};
  const sway = Math.sin(f * 0.052 + seed) * 0.7;
  const arm = (z: string) => (<>{j.Lz === z ? <ArmG j={j} side="L" lit={L} rim={rim} held={sl.heldL} /> : null}{j.Rz === z ? <ArmG j={j} side="R" lit={L} rim={rim} held={sl.heldR} /> : null}</>);
  const legs = (<><LegG h={j.llh} k={j.llk} ft={j.llf} dir={j.lld} a={j.lla} lit={L} rim={rim} /><LegG h={j.rlh} k={j.rlk} ft={j.rlf} dir={j.rld} a={j.rla} lit={L} rim={rim} /></>);
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {shadow ? <ellipse cx={j.px} cy={206} rx={170 * shadow} ry={22 * shadow} fill="#05060C" opacity={0.5} /> : null}
      <g style={glow ? {filter: `drop-shadow(0 0 1.6px ${glow}) drop-shadow(0 0 18px ${glow}4d)`} : undefined}>
        <g transform={`translate(${j.px},${j.py}) rotate(${j.rot + sway * 0.25}) scale(${2 - j.sq},${j.sq})`}>
          {sl.behind?.(j)}
          {arm('0')}
          {j.lf < 0.5 ? legs : null}
          <Torso j={j} f={f} lit={L} rim={rim} br={br} />
          {j.lf >= 0.5 ? legs : null}
          {sl.onBody?.(j)}
          {arm('1')}
          <g transform={`rotate(${sway} ${j.head[0]} ${j.head[1]})`}><Head j={j} e={e} f={f} blink={blink} look={[lk[0] + sac[0], lk[1] + sac[1]]} lit={L} rim={rim} id={id} /></g>
          {arm('2')}
          {sl.front?.(j)}
          {sl.handsTop ? (['L', 'R'] as const).map((q) => <g key={q} transform={`translate(${j[`${q}h`][0]},${j[`${q}h`][1]}) rotate(${j[`${q}a`]})`}><HandBase s={j[`${q}S`]} m={q === 'L' ? 1 : -1} tip={0} /></g>) : null}
        </g>
      </g>
    </g>
  );
};
