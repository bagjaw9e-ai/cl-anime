// ISTRI (pendukung, rig BARU gaya flat referensi): rambut hitam sebahu berponi belah, wajah lembut membulat, pipi merah.
// 2 kostum: 'gown' (kebaya gaun pengantin putih + selendang + kerudung tipis, kalimat 1-3) dan 'dress' kuning #F2C14E sopan (lengan pendek, di bawah lutut, kalimat 4-26).
// Origin = pinggul (0,0); lantai y=+206; bahu y≈-190; pusat kepala ≈ (0,-369); puncak rambut ≈ -612. Tinggi ±815 px.
import React, {useId} from 'react';
import {C, CLOTH, INK, OUT, clamp, rand} from '../theme';
import {EXPR, Expr, ExprName, Features} from './flatFace';
import {ArmG, ArmSkin, DIM_F, HandBase, Joints, KF, Limb, P2, PoseFn, RigSlots, Shoe, ShoeSkin, jointsAt, kfAt} from './rigCore';
export type CostumeF = 'dress' | 'gown';
const HS = 0.94; // skala kepala
const FACE = 'M-124,-64 C-135,0 -128,58 -99,103 C-72,140 -34,157 0,157 C34,157 72,140 99,103 C128,58 135,0 124,-64 C114,-146 -114,-146 -124,-64Z';
const BACK = 'M0,-256 C110,-260 176,-198 180,-96 C184,-20 194,50 194,112 C196,156 160,178 118,166 C100,160 92,148 92,132 V30 H-92 V132 C-92,148 -100,160 -118,166 C-160,178 -196,156 -194,112 C-194,50 -184,-20 -180,-96 C-176,-198 -110,-260 0,-256Z';
const FRONT = 'M-26,-258 C100,-272 172,-204 174,-98 C176,-46 178,14 168,54 C164,82 138,84 134,58 C134,32 132,-10 118,-44 C70,-60 6,-104 -34,-168 C-52,-116 -86,-72 -120,-50 C-134,-12 -134,26 -134,58 C-138,84 -164,82 -168,54 C-178,14 -176,-46 -174,-98 C-172,-196 -112,-254 -26,-258Z';

const Hair: React.FC<{back?: boolean; f: number; lit: number; rim?: string; t: number; wind: number}> = ({back, f, lit, rim, t, wind}) => {
  const sw = Math.sin(f * 0.07) * 2.2 + wind * (3 + Math.sin(f * 0.16) * 3);
  if (back) return <g transform={`translate(${t * -6},0) skewX(${-sw * 0.5})`}><path d={BACK} fill={C.hair} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d="M-156,50 C-162,90 -160,120 -146,146 M156,50 C162,90 160,120 146,146 M-124,84 V142 M124,84 V142" stroke={C.hairMid} strokeWidth={8} fill="none" strokeLinecap="round" />{rim ? <path d={lit > 0 ? 'M173,-60 C178,10 188,60 187,112 C186,140 168,158 144,160' : 'M-173,-60 C-178,10 -188,60 -187,112 C-186,140 -168,158 -144,160'} stroke={rim} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}</g>;
  return (
    <g transform={`translate(${t * 10},0)`}>
      <path d={FRONT} fill={C.hair} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
      <path d="M-34,-168 C-34,-200 -30,-230 -22,-250" stroke={C.hairHi} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M18,-232 C70,-240 122,-212 142,-154" stroke={C.hairHi} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M34,-190 C74,-192 106,-168 120,-128" stroke={C.hairHi} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
      <path d="M-142,-136 C-134,-180 -110,-212 -76,-228" stroke={C.hairHi} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M154,-20 C156,14 156,30 152,50 M-154,-20 C-156,14 -156,30 -152,50" stroke={C.hairMid} strokeWidth={7} fill="none" strokeLinecap="round" />
      {rim ? <path d={lit > 0 ? 'M158,-176 C172,-136 170,-60 168,-10' : 'M-158,-176 C-172,-136 -170,-60 -168,-10'} stroke={rim} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
    </g>
  );
};
/** ronce melati + tusuk emas (hanya kostum pengantin) */
const Crown: React.FC<{f: number; t: number}> = ({f, t}) => (
  <g transform={`translate(${t * 10},0)`}>
    <path d="M-104,-176 C-60,-222 60,-226 108,-180" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M-104,-176 C-60,-222 60,-226 108,-180" fill="none" stroke={C.gold} strokeWidth={13} strokeLinecap="round" />
    {[-78, -40, 0, 42, 80].map((x, i) => { const y = -208 + (x / 100) ** 2 * 22; return <g key={x} transform={`translate(${x + 2},${y}) rotate(${x * 0.3 + Math.sin(f * 0.1 + i) * 3})`}><path d="M0,0 L-13,-20 L0,-46 L13,-20Z" fill={C.goldHi} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle cy={-20} r={5} fill="#FF8FB1" /></g>; })}
    <g transform={`translate(150,-60) rotate(${Math.sin(f * 0.08) * 3})`}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={Math.sin(i * 1.9) * 6 + 6} cy={i * 25} r={14 - i * 0.7} fill={C.melati} stroke={INK} strokeWidth={5} />)}<circle cx={6} cy={-22} r={18} fill={C.melati} stroke={INK} strokeWidth={6} /><circle cx={6} cy={-22} r={6} fill={C.gold} /></g>
  </g>
);
const Head: React.FC<{j: Joints; e: Expr; f: number; blink: number; look: P2; lit: number; rim?: string; id: string; wed: boolean; part: 'back' | 'front'; wind: number}> = ({j, e, f, blink, look, lit, rim, id, wed, part, wind}) => {
  const t = j.turn;
  return (
    <g transform={`translate(${j.head[0]},${j.head[1]}) rotate(${j.ha}) scale(${HS}) translate(0,-150)`}>
      {part === 'back' ? (<>
        {wed ? <g><path d={`M0,-262 C130,-262 206,-180 216,-60 C228,120 ${250 + Math.sin(f * 0.06) * 8},300 ${268 + Math.sin(f * 0.06) * 14},470 C120,520 -120,520 ${-268 + Math.sin(f * 0.06 + 1) * 14},470 C${-250 + Math.sin(f * 0.06 + 1) * 8},300 -228,120 -216,-60 C-206,-180 -130,-262 0,-262Z`} fill="#F4F1FF" opacity={0.42} /><path d={`M0,-262 C130,-262 206,-180 216,-60 C228,120 ${250 + Math.sin(f * 0.06) * 8},300 ${268 + Math.sin(f * 0.06) * 14},470 C120,520 -120,520 ${-268 + Math.sin(f * 0.06 + 1) * 14},470 C${-250 + Math.sin(f * 0.06 + 1) * 8},300 -228,120 -216,-60 C-206,-180 -130,-262 0,-262Z`} fill="none" stroke="#FFFFFF" strokeWidth={7} opacity={0.9} /><path d="M206,60 C216,200 232,330 246,452 M-206,60 C-216,200 -232,330 -246,452" stroke="#fff" strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" fill="none" /></g> : null}
        <Hair back f={f} lit={lit} rim={rim} t={t} wind={wind} />
      </>) : (<>
        <clipPath id={`${id}fc`}><path d={FACE} /></clipPath>
        <path d={FACE} fill={C.skinLo} stroke={INK} strokeWidth={OUT * 1.05} />
        <g clipPath={`url(#${id}fc)`}><path d={FACE} fill="#F8D8B6" transform={`translate(${lit * 8},-10)`} /><path d="M-130,-190 H132 V0 C124,-34 104,-46 70,-56 C26,-70 -12,-104 -34,-140 C-54,-94 -90,-56 -120,-36 L-130,-10Z" fill={C.skinLo} transform={`translate(${t * 11},${j.nod * 10})`} opacity={0.85} /></g>
        <Features e={e} id={id} f={f} turn={t} nod={j.nod} blink={blink} look={[look[0] + j.lx, look[1] + j.ly]} fem />
        <Hair f={f} lit={lit} rim={rim} t={t} wind={wind} />
        {wed ? <Crown f={f} t={t} /> : null}
      </>)}
    </g>
  );
};

/** rok mengikuti lutut: berdiri = A-line di bawah lutut, duduk = menutup lutut; gown = sampai lantai */
const Skirt: React.FC<{j: Joints; f: number; wed: boolean; lit: number; rim?: string}> = ({j, f, wed, lit, rim}) => {
  const c = CLOTH[wed ? 'gown' : 'dress'], sw = Math.sin(f * 0.075) * 4;
  const yb = wed ? 200 : Math.max(j.llk[1], j.rlk[1]) + 48, lx = wed ? -150 : Math.min(j.llk[0] - 50, -74), rx = wed ? 156 : Math.max(j.rlk[0] + 50, 74);
  const mid = (lx + rx) / 2, d = `M-56,-74 C-64,-30 ${lx + 8},${yb * 0.3} ${lx + sw},${yb - 8} Q${mid + sw},${yb + 22} ${rx + sw},${yb - 8} C${rx - 8},${yb * 0.3} 64,-30 56,-74Z`;
  const n = wed ? 4 : 3;
  return (
    <g>
      <path d={d} fill={c.lo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d={d} fill={c.base} transform={`translate(${lit * 5},-4) translate(0,${-74}) scale(.93,.965) translate(0,74)`} />
      {Array.from({length: n}, (_, i) => { const u = (i + 1) / (n + 1), x0 = -40 + 80 * u, x1 = lx + (rx - lx) * u + sw; return <path key={i} d={`M${x0},-30 Q${(x0 + x1) / 2},${yb * 0.35} ${x1},${yb - 14}`} stroke={c.lo} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      {wed ? <g>{Array.from({length: 9}, (_, i) => { const u = (i + 0.5) / 9, x = lx + (rx - lx) * u + sw, y = yb - 22 + Math.sin(u * Math.PI) * 16; return <g key={i} transform={`translate(${x},${y})`}><path d="M0,-14 q9,8 0,18 q-9,-10 0,-18Z" fill={C.gold} stroke={INK} strokeWidth={3} /></g>; })}{[[-60, 60], [40, 40], [90, 110], [-104, 120], [-8, 118]].map(([x, y]) => <path key={x} d={`M${x},${y} l5,8 l-5,8 l-5,-8Z`} fill={C.gold} opacity={0.75} />)}</g> : <path d={`M${lx + 6 + sw},${yb - 24} Q${mid + sw},${yb + 4} ${rx - 6 + sw},${yb - 24}`} stroke={c.cuff} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {rim ? <path d={lit > 0 ? `M58,-60 C66,-20 ${rx - 12},${yb * 0.34} ${rx + sw - 7},${yb - 20}` : `M-58,-60 C-66,-20 ${lx + 12},${yb * 0.34} ${lx + sw + 7},${yb - 20}`} stroke={rim} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
    </g>
  );
};
const TorsoF: React.FC<{j: Joints; f: number; wed: boolean; lit: number; rim?: string; br: number}> = ({j, wed, lit, rim, br}) => {
  const c = CLOTH[wed ? 'gown' : 'dress'], B = 'M-40,-232 C-66,-230 -82,-214 -84,-184 C-84,-140 -66,-108 -62,-60 H62 C66,-108 84,-140 84,-184 C82,-214 66,-230 40,-232Z';
  return (
    <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${1 + br * 0.002})`}>
      <path d="M-28,-266 H28 V-206 H-28Z" fill={C.skinLo} stroke={INK} strokeWidth={OUT} />
      <path d={B} fill={c.lo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d="M-38,-225 C-60,-222 -74,-208 -76,-182 C-76,-142 -58,-108 -55,-66 H55 C58,-108 76,-142 76,-182 C74,-208 60,-222 38,-225Z" fill={c.base} transform={`translate(${lit * 4},0)`} />
      {wed ? (
        <g>
          <path d="M-42,-232 Q0,-190 42,-232" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d="M-42,-232 Q0,-190 42,-232" fill="none" stroke={C.gold} strokeWidth={9} strokeLinecap="round" />
          <path d="M0,-206 V-78" stroke={c.lo} strokeWidth={6} strokeLinecap="round" />{[-184, -152, -120].map((y) => <g key={y} transform={`translate(0,${y})`}><path d="M0,-11 L10,0 L0,11 L-10,0Z" fill={C.gold} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" /></g>)}
          <path d="M-52,-168 q12,-12 22,0 q-4,14 -16,8 M-46,-118 q12,-10 20,0 M36,-120 q10,-8 18,2" stroke={c.lo} strokeWidth={5} fill="none" strokeLinecap="round" />
          {/* selendang emas pucat menyilang dari bahu kanan layar */}
          <path d="M66,-226 C40,-190 -20,-130 -66,-84 L-62,-46 C-10,-90 58,-150 88,-196Z" fill="#F0D79A" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M74,-206 C44,-168 -10,-116 -60,-70" stroke="#C99A3C" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="14 12" />
          <path d="M-66,-84 C-82,-40 -78,0 -88,52 L-60,58 L-50,46 C-48,4 -56,-24 -52,-58Z" fill="#F0D79A" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M-88,52 v18 M-76,55 v18 M-63,57 v18" stroke="#C99A3C" strokeWidth={5} strokeLinecap="round" />
          <rect x={-62} y={-86} width={124} height={24} rx={9} fill={C.gold} stroke={INK} strokeWidth={6} /><circle cy={-74} r={12} fill={C.goldHi} stroke={INK} strokeWidth={5} />
        </g>
      ) : (
        <g>
          <path d="M0,-214 V-84" stroke={c.lo} strokeWidth={5} strokeLinecap="round" />{[-184, -152, -120].map((y) => <circle key={y} cx={0} cy={y} r={7} fill={c.cuff} stroke={INK} strokeWidth={4} />)}
          {[-1, 1].map((s) => <path key={s} d={`M${s * 2},-212 C${s * 14},-184 ${s * 44},-176 ${s * 62},-196 C${s * 66},-218 ${s * 50},-240 ${s * 32},-240 C${s * 24},-224 ${s * 12},-216 ${s * 2},-212Z`} fill={c.cuff} stroke={INK} strokeWidth={6} strokeLinejoin="round" />)}
          <path d="M-60,-74 H60" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M-58,-74 H58" stroke={c.lo} strokeWidth={13} strokeLinecap="round" /><rect x={-13} y={-86} width={26} height={24} rx={6} fill={c.cuff} stroke={INK} strokeWidth={5} />
        </g>
      )}
      {rim ? <path d={lit > 0 ? 'M80,-180 C80,-144 64,-110 60,-86' : 'M-80,-180 C-80,-144 -64,-110 -60,-86'} stroke={rim} strokeWidth={6} strokeLinecap="round" fill="none" /> : null}
    </g>
  );
};
const FLAT: ShoeSkin = {c: '#F6EFE2', lo: '#D3C6AE', mark: '#fff', flat: true};

export type FemProps = {f: number; x?: number; y?: number; s?: number; flip?: boolean; poses: KF<PoseFn>; k?: (f: number, i: number) => number; expr: KF<ExprName>; xf?: number; cos?: CostumeF; noLegs?: boolean; /** di kasur: 'under' = badan di bawah selimut, 'over' = kepala + tangan di atas selimut */ layer?: 'under' | 'over';
  rim?: string; glow?: string; lit?: 1 | -1; look?: P2 | ((f: number) => P2); slots?: (j: Joints, f: number) => RigSlots; shadow?: number; seed?: number; wind?: number};
export const FlatFemale: React.FC<FemProps> = ({f, x = 540, y = 1080, s = 1, flip = false, poses, k, expr, xf = 10, cos = 'dress', noLegs, layer, rim, glow, lit = 1, look, slots, shadow = 0, seed = 5, wind = 0}) => {
  const wed = cos === 'gown', id = 'ff' + useId().replace(/[^a-zA-Z0-9]/g, ''), j = jointsAt(poses, f, k, xf, DIM_F), br = 2.3 * Math.sin(f * 0.098 + 1);
  const skin: ArmSkin = {cloth: CLOTH[cos], w: wed ? 48 : 54, short: !wed, lace: wed, hs: 0.86};
  const ei = kfAt(expr, f), per = 70, q = Math.floor((f + seed * 31) / per), at = q * per + 14 + Math.floor(rand(q + seed * 7) * 44) - seed * 31;
  const bl = (a: number) => { const u = f - a; return u < 0 || u > 6 ? 0 : u < 3 ? u / 2.4 : (6 - u) / 3; };
  const swap = ei > 0 ? bl(expr[ei][0] - 2) : 0, nxt = ei + 1 < expr.length ? bl(expr[ei + 1][0] - 2) : 0, calm = /startled/.test(expr[ei][1]) || (ei > 0 && f - expr[ei][0] < 22) ? 0 : 1;
  const blink = clamp(Math.max(calm * bl(at), swap, nxt)), e = EXPR[expr[ei][1]];
  const sac: P2 = [(rand(Math.floor((f + seed * 9) / 41) + seed) - 0.5) * 0.28, (rand(Math.floor((f + seed * 5) / 57) + seed * 3) - 0.5) * 0.18], lk = typeof look === 'function' ? look(f) : look ?? [0, 0];
  const L = flip ? -lit : lit, sl = slots ? slots(j, f) : {}, sway = Math.sin(f * 0.048 + seed) * 0.8;
  const arm = (z: string) => (<>{j.Lz === z ? <ArmG j={j} side="L" lit={L} rim={rim} held={sl.heldL} k={skin} /> : null}{j.Rz === z ? <ArmG j={j} side="R" lit={L} rim={rim} held={sl.heldR} k={skin} /> : null}</>);
  const leg = (h: P2, kn: P2, ft: P2, dir: number, a: number) => <g><Limb s={h} e={kn} h={[ft[0], ft[1] - 4]} w={44} hi={C.skin} base={C.skin} lo={C.skinLo} rim={rim} lit={L} /><Shoe p={ft} dir={dir} a={a} lit={L} rim={rim} k={FLAT} s={0.84} /></g>;
  const hd = (part: 'back' | 'front') => <g transform={`rotate(${sway} ${j.head[0]} ${j.head[1]})`}><Head j={j} e={e} f={f} blink={blink} look={[lk[0] + sac[0], lk[1] + sac[1]]} lit={L} rim={rim} id={id} wed={wed} part={part} wind={wind} /></g>;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {shadow ? <ellipse cx={j.px} cy={206} rx={150 * shadow} ry={20 * shadow} fill="#05060C" opacity={0.5} /> : null}
      <g style={glow ? {filter: `drop-shadow(0 0 1.6px ${glow}) drop-shadow(0 0 18px ${glow}4d)`} : undefined}>
        <g transform={`translate(${j.px},${j.py}) rotate(${j.rot + sway * 0.25}) scale(${2 - j.sq},${j.sq})`}>
          {layer === 'over' ? null : (<>{sl.behind?.(j)}{hd('back')}{arm('0')}
          {noLegs || wed ? null : (<>{leg(j.llh, j.llk, j.llf, j.lld, j.lla)}{leg(j.rlh, j.rlk, j.rlf, j.rld, j.rla)}</>)}
          {noLegs ? null : <Skirt j={j} f={f} wed={wed} lit={L} rim={rim} />}
          <TorsoF j={j} f={f} wed={wed} lit={L} rim={rim} br={br} />
          {sl.onBody?.(j)}{arm('1')}</>)}
          {layer === 'under' ? null : (<>{hd('front')}{arm('2')}{sl.front?.(j)}
          {sl.handsTop ? (['L', 'R'] as const).map((w) => <g key={w} transform={`translate(${j[`${w}h`][0]},${j[`${w}h`][1]}) rotate(${j[`${w}a`]}) scale(.86)`}><HandBase s={j[`${w}S`]} m={w === 'L' ? 1 : -1} tip={0} /></g>) : null}</>)}
        </g>
      </g>
    </g>
  );
};
