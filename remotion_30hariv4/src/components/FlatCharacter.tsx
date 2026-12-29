// Pria utama: hoodie zip-up navy MODEL BARU (badan #1F2747, lengan raglan #2C3A66, resleting putih, tali putih, kantong samping, rib abu gelap, tanpa logo) + celana gelap + sneakers putih.
// FlatFemale (pasangan, shot 44-45) memakai mesin rig yang sama dengan badan & rambut sendiri.
import React, {useId} from 'react';
import {C, clamp, rand} from '../theme';
import {ArmG, ArmSkin, J, LegG, P2, Pose, Slots, solve} from './rig';
import {EXPR, ExprName, Head} from './face';
export type ActorProps = {t: number; x?: number; y?: number; s?: number; flip?: boolean; pose: Pose; expr: ExprName; lit?: 1 | -1; slots?: (j: J) => Slots; noLegs?: boolean; seed?: number; legsOver?: boolean; wet?: number; look?: P2; ghost?: number; /** 'body' = tanpa kepala & lengan depan, 'top' = hanya kepala + lengan depan (untuk benda di antaranya, mis. meja) */ part?: 'body' | 'top'; /** frame kedip tetap (menghindari kedip di momen penting) */ blinks?: number[]};
const TORSO = 'M-42,-250C-74,-246 -99,-232 -103,-194C-107,-130 -106,-58 -101,14C-60,26 60,26 101,14C106,-58 107,-130 103,-194C99,-232 74,-246 42,-250Z';
const Torso: React.FC<{j: J; t: number; lit: number; br: number; id: string}> = ({j, t, lit, br, id}) => {
  const sw = Math.sin(t * 0.13) * 3 - j.lean * 0.45, mv = j.turn * 10; // resleting ikut arah badan
  return (
    <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${j.tz * (1 + br * 0.002)})`}>
      <path d="M-29,-292H29V-226H-29Z" fill={C.skinLo} />
      <clipPath id={`${id}t`}><path d={TORSO} /></clipPath><path d={TORSO} fill={C.navy} />
      <g clipPath={`url(#${id}t)`}>
        <path d={`M${-lit * 120},-260H${-lit * 62}C${-lit * 78},-160 ${-lit * 74},-60 ${-lit * 56},40H${-lit * 120}Z`} fill={C.navyLo} />
        <path d={`M${lit * 34},-200C${lit * 60},-120 ${lit * 64},-60 ${lit * 60},30H${lit * 92}V-170Z`} fill={C.navyHi} opacity={0.8} />
        <path d="M-36,-262C-80,-258 -114,-236 -116,-186L-104,-120C-84,-160 -52,-210 -18,-240ZM36,-262C80,-258 114,-236 116,-186L104,-120C84,-160 52,-210 18,-240Z" fill={C.raglan} />
        <path d="M-104,-120C-84,-160 -52,-210 -18,-240M104,-120C84,-160 52,-210 18,-240" stroke={C.navyLo} strokeWidth={4} fill="none" />
        <path d="M-82,-22L-56,-92M82,-22L56,-92" stroke={C.navyLo} strokeWidth={15} strokeLinecap="round" /><path d="M-79,-24L-53,-94M79,-24L53,-94" stroke={C.raglan} strokeWidth={7} strokeLinecap="round" />
        <path d={`M-28,-256L${mv},-190L28,-256Z`} fill={C.tee} /><path d={`M-20,-256Q${mv * 0.4},-236 20,-256Z`} fill={C.skinLo} />
      </g>
      <path d="M-102,2C-60,15 60,15 102,2L99,34C60,46 -60,46 -99,34Z" fill={C.ribLo} /><path d="M-102,2C-60,15 60,15 102,2L100,22C60,34 -60,34 -100,22Z" fill={C.rib} /><path d="M-84,10v24M-64,13v24M-44,15v24M-24,16v25M24,16v25M44,15v24M64,13v24M84,10v24" stroke={C.ribLo} strokeWidth={3.5} />
      <path d={`M${mv},-192Q${mv * 1.3},-90 ${mv * 0.8},40`} stroke="#AEB3C2" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${mv},-192Q${mv * 1.3},-90 ${mv * 0.8},40`} stroke={C.zip} strokeWidth={6} fill="none" strokeDasharray="5 2.6" /><rect x={mv - 5} y={-190} width={10} height={24} rx={4} fill={C.zip} />
      <path d={`M-54,-266C-92,-258 -88,-222 -58,-206C-36,-194 -14,-188 ${mv - 3},-184L${mv - 2},-202C-22,-216 -38,-236 -36,-262ZM54,-266C92,-258 88,-222 58,-206C36,-194 14,-188 ${mv + 3},-184L${mv + 2},-202C22,-216 38,-236 36,-262Z`} fill={C.raglan} />
      <path d={`M-70,-232C-52,-212 -24,-200 ${mv - 3},-192M70,-232C52,-212 24,-200 ${mv + 3},-192`} stroke={C.raglanLo} strokeWidth={5} fill="none" strokeLinecap="round" />
      {[-1, 1].map((q) => <g key={q}><path d={`M${q * 25 + mv * 0.6},-198q${q * 7 + sw * 0.5},32 ${q * 2 + sw},${q < 0 ? 70 : 60}`} stroke={C.zip} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M${q * 27 + mv * 0.6 + sw},${q < 0 ? -136 : -146}l${sw * 0.2},15`} stroke="#C3C8D6" strokeWidth={9} strokeLinecap="round" /></g>)}
    </g>
  );
};
const TorsoBack: React.FC<{j: J; br: number}> = ({j, br}) => (
  <g transform={`rotate(${j.lean}) translate(0,${-br})`}><path d={TORSO} fill={C.navy} /><path d="M-103,-194C-107,-130 -106,-58 -101,14C-84,20 -66,22 -50,23C-66,-60 -70,-140 -62,-240C-84,-238 -99,-226 -103,-194Z" fill={C.navyLo} /><path d="M-40,-250C-80,-246 -104,-230 -104,-180L-100,-120C-80,-170 -50,-216 -14,-240ZM40,-250C80,-246 104,-230 104,-180L100,-120C80,-170 50,-216 14,-240Z" fill={C.raglan} />
    <path d="M-102,2C-60,15 60,15 102,2L99,34C60,46 -60,46 -99,34Z" fill={C.rib} /><path d="M-64,13v24M-32,16v24M0,17v25M32,16v24M64,13v24" stroke={C.ribLo} strokeWidth={3.5} /><path d="M-78,-262C-92,-214 -54,-140 0,-124C54,-140 92,-214 78,-262C50,-280 -50,-280 -78,-262Z" fill={C.raglanLo} /><path d="M-66,-258C-74,-216 -44,-158 0,-144C44,-158 74,-216 66,-258C40,-270 -40,-270 -66,-258Z" fill={C.raglan} /><path d="M-52,-252C-44,-222 -24,-206 0,-200C24,-206 44,-222 52,-252Z" fill={C.hoodIn} /></g>
);
const TorsoHer: React.FC<{j: J; lit: number; br: number; id: string}> = ({j, lit, br, id}) => {
  const T = 'M-34,-246C-60,-242 -78,-230 -82,-196C-84,-140 -76,-90 -78,-30L-84,20H84L78,-30C76,-90 84,-140 82,-196C78,-230 60,-242 34,-246Z';
  return <g transform={`rotate(${j.lean}) translate(0,${-br})`}><path d="M-23,-288H23V-222H-23Z" fill={C.skinLo} /><clipPath id={`${id}h`}><path d={T} /></clipPath><path d={T} fill={C.cream} /><g clipPath={`url(#${id}h)`}><path d={`M${-lit * 100},-260H${-lit * 46}C${-lit * 60},-150 ${-lit * 52},-50 ${-lit * 60},30H${-lit * 100}Z`} fill={C.creamLo} /><path d="M0,-220V24" stroke={C.creamLo} strokeWidth={4} />{[-180, -140, -100, -60, -20].map((y) => <circle key={y} cx={0} cy={y} r={5} fill="#B99A6A" />)}</g><path d="M-36,-256C-58,-246 -58,-222 -34,-210L0,-216L34,-210C58,-222 58,-246 36,-256L0,-222Z" fill={C.creamHi} /></g>;
};
const SLEEVE: ArmSkin = {base: C.raglan, lo: C.raglanLo, hi: C.raglanHi, cuff: C.rib, cuffLo: C.ribLo, w: 56, bead: true}, HERARM: ArmSkin = {base: C.cream, lo: C.creamLo, hi: C.creamHi, cuff: C.creamHi, cuffLo: C.creamLo, w: 45};
/** kedip deterministik (tiap ±2,3 dtk, plus kedip kecil di awal shot panjang) */
const blinkAt = (t: number, seed: number) => { const per = 66, q = Math.floor((t + seed * 23) / per), u = t + seed * 23 - q * per - 12 - Math.floor(rand(q + seed * 5) * 40); return u < 0 || u > 6 ? 0 : clamp(u < 3 ? u / 2.2 : (6 - u) / 2.6); };
const Rig: React.FC<ActorProps & {who: 'man' | 'her'}> = ({t, x = 540, y = 1400, s = 1, flip, pose, expr, lit = 1, slots, noLegs, seed = 1, wet, look = [0, 0], who, legsOver, ghost, part, blinks}) => {
  const id = 'r' + useId().replace(/[^a-zA-Z0-9]/g, ''), br = 2.8 * Math.sin(t * 0.12 + seed), j = solve(pose, br, who), e = EXPR[expr], her = who === 'her', L = flip ? -lit : lit, sl = slots?.(j) ?? {}, sway = Math.sin(t * 0.07 + seed) * 0.9, back = !!pose.back;
  const sac: P2 = [(rand(Math.floor((t + seed * 9) / 31) + seed) - 0.5) * 0.26, (rand(Math.floor((t + seed * 5) / 43) + seed * 3) - 0.5) * 0.18];
  const arm = (z: number) => (['A', 'B'] as const).map((q) => ((pose[q].z ?? 0) === z ? <ArmG key={q} j={j} q={q} lit={L} held={sl[q]} k={her ? HERARM : SLEEVE} /> : null));
  const lg = her ? {c: C.skirt, lo: C.skirtLo, hi: '#A5836A', w: 50, shoe: ['#E9DCC6', '#C4AF8E'] as [string, string]} : {c: C.pants, lo: C.pantsLo, hi: '#53566A'};
  const legs = noLegs ? null : <><LegG h={j.ah} k={j.ak} f={j.af} dir={pose.la.dir ?? -0.5} a={pose.la.a ?? 0} lit={L} {...lg} /><LegG h={j.bh} k={j.bk} f={j.bf} dir={pose.lb.dir ?? 0.5} a={pose.lb.a ?? 0} lit={L} {...lg} /></>;
  const lf = legsOver ?? !!pose.lf;
  return (
    <g transform={`translate(${x},${y - 330 * s}) scale(${flip ? -s : s},${s})`} opacity={ghost}>
      <g transform={`translate(${j.px},${j.py}) rotate(${j.rot}) scale(${2 - j.sq},${j.sq})`}>
        {part === 'top' ? null : <>{sl.behind}{back || her ? null : <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${j.tz})`}><path d="M-88,-222C-112,-262 -84,-306 0,-308C84,-306 112,-262 88,-222Z" fill={C.raglanLo} /><path d="M-66,-226C-82,-262 -62,-290 0,-292C62,-290 82,-262 66,-226Z" fill={C.hoodIn} /></g>}
        {arm(0)}{lf ? null : legs}{her ? <TorsoHer j={j} lit={L} br={br} id={id} /> : back ? <TorsoBack j={j} br={br} /> : <Torso j={j} t={t} lit={L} br={br} id={id} />}{lf ? legs : null}{sl.onBody}{arm(1)}</>}
        {part === 'body' ? null : <><g transform={`translate(${j.head[0]},${j.head[1]}) rotate(${j.ha + sway}) translate(0,-134)`}><Head e={e} t={t} blink={/shut|happy|squint/.test(e.eye) ? 0 : blinks ? Math.max(0, ...blinks.map((b) => { const u = t - b; return u < 0 || u > 6 ? 0 : clamp(u < 3 ? u / 2.2 : (6 - u) / 2.6); })) : blinkAt(t, seed)} turn={j.turn} nod={j.nod} look={[look[0] + sac[0] + (pose.look?.[0] ?? 0), look[1] + sac[1] + (pose.look?.[1] ?? 0)]} lit={L} id={id} her={her} back={back} wet={wet} />{sl.onHead}</g>
        {arm(2)}{sl.front}</>}
      </g>
    </g>
  );
};
export const Man: React.FC<ActorProps> = (p) => <Rig {...p} who="man" />;
export const Her: React.FC<ActorProps> = (p) => <Rig {...p} who="her" />;
