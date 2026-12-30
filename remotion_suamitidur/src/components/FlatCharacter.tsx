// Suami (Man) & istri (Her): mesin rig sama, badan, rambut, dan kostum sendiri.
import React, {useId} from 'react';
import {C, clamp, lerp, rand} from '../theme';
import {ArmG, ArmSkin, J, LegG, P2, Pose, Slots, solve} from './rig';
import {EXPR, ExprName, Head} from './face';
export type ActorProps = {t: number; x?: number; y?: number; s?: number; flip?: boolean; pose: Pose; expr: ExprName; lit?: 1 | -1; slots?: (j: J) => Slots; noLegs?: boolean; seed?: number; legsOver?: boolean; mess?: number; look?: P2; ghost?: number; /** 'body' = tanpa kepala & lengan depan, 'top' = hanya kepala + lengan depan (untuk benda di antaranya, mis. meja) */ part?: 'body' | 'top' | 'nohands' | 'arms'; /** frame kedip tetap (menghindari kedip di momen penting) */ blinks?: number[]};
// KOSTUM (dipakai di SEMUA shot): suami = piyama navy berkancing lengan panjang + celana panjang; istri = daster kuning lengan pendek sebetis. Kaki telanjang. Tanpa logo/tulisan.
const TORSO = 'M-40,-250C-72,-246 -96,-232 -100,-194C-104,-130 -103,-58 -104,26Q0,44 104,26C103,-58 104,-130 100,-194C96,-232 72,-246 40,-250Z';
const Torso: React.FC<{j: J; t: number; lit: number; br: number; id: string}> = ({j, lit, br, id}) => {
  const mv = j.turn * 10;
  return (
    <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${j.tz * (1 + br * 0.002)})`}>
      <path d="M-29,-292H29V-226H-29Z" fill={C.skinLo} /><clipPath id={`${id}t`}><path d={TORSO} /></clipPath><path d={TORSO} fill={C.pj} />
      <g clipPath={`url(#${id}t)`}>
        <path d={`M${-lit * 120},-260H${-lit * 62}C${-lit * 78},-160 ${-lit * 74},-60 ${-lit * 60},50H${-lit * 120}Z`} fill={C.pjLo} /><path d={`M${lit * 44},-206C${lit * 66},-120 ${lit * 68},-60 ${lit * 64},40H${lit * 92}V-176Z`} fill={C.pjHi} opacity={0.75} />
        <path d={`M-32,-258L${mv},-178L32,-258Z`} fill={C.skin} /><path d={`M-26,-258Q${mv * 0.4},-228 26,-258Z`} fill={C.skinLo} />
        <path d={`M${mv},-180Q${mv * 1.25},-80 ${mv * 0.9},50`} stroke={C.pjLo} strokeWidth={5} fill="none" /><path d="M-104,16Q0,34 104,16" stroke={C.pipe} strokeWidth={4.5} fill="none" opacity={0.85} />
        <g transform={`translate(${46 + mv * 0.6},-140)`}><path d="M-25,0H25V44Q25,54 15,54H-15Q-25,54 -25,44Z" fill={C.pjHi} /><path d="M-25,3H25" stroke={C.pipe} strokeWidth={4.5} /></g>
      </g>
      {[-150, -100, -50, 0].map((y) => <circle key={y} cx={mv * 1.05 + 11} cy={y} r={6.4} fill={C.pipe} />)}
      <path d={`M-36,-262C-58,-256 -66,-240 -64,-222L-40,-196L-50,-184L${mv - 1},-172L-30,-262ZM36,-262C58,-256 66,-240 64,-222L40,-196L50,-184L${mv + 1},-172L30,-262Z`} fill={C.pjHi} stroke={C.pipe} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};
const TorsoBack: React.FC<{j: J; br: number}> = ({j, br}) => (
  <g transform={`rotate(${j.lean}) translate(0,${-br})`}><path d="M-29,-292H29V-226H-29Z" fill={C.skinLo} /><path d={TORSO} fill={C.pj} /><path d="M-100,-194C-104,-130 -103,-58 -104,26C-86,32 -66,35 -50,37C-64,-60 -70,-140 -62,-242C-84,-238 -96,-226 -100,-194Z" fill={C.pjLo} /><path d="M-86,-206Q0,-176 86,-206" stroke={C.pjLo} strokeWidth={5} fill="none" /><path d="M-46,-252C-52,-268 -30,-276 0,-276C30,-276 52,-268 46,-252Q0,-236 -46,-252Z" fill={C.pjHi} stroke={C.pipe} strokeWidth={4} /><path d="M0,-190V30M44,-60q-8,40 0,84M-30,-20q8,26 2,48" stroke={C.pjLo} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-104,16Q0,34 104,16" stroke={C.pipe} strokeWidth={4.5} fill="none" opacity={0.85} /></g>
);
const DOTS: P2[] = [[-58, -196], [-18, -168], [30, -196], [62, -160], [-62, -132], [-14, -112], [36, -124], [66, -84], [-54, -70], [-4, -52], [44, -48], [-76, -14], [-30, 0], [22, 8], [72, -6], [-60, 52], [-8, 58], [46, 56], [-96, 92], [-40, 106], [14, 112], [70, 100], [104, 60], [-84, 156], [-22, 162], [36, 166], [92, 152], [-120, 40], [-116, 190], [-58, 208], [0, 214], [60, 212], [118, 198], [130, 120], [-136, 130]];
const Blooms: React.FC = () => <g fill={C.dyTrim}>{DOTS.map(([x, y], i) => i % 2 ? <circle key={i} cx={x} cy={y} r={4.5} opacity={0.9} /> : <g key={i} transform={`translate(${x},${y}) rotate(${i * 31})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={0} cy={-6.4} r={4.6} transform={`rotate(${a})`} />)}<circle r={3.4} fill={C.dyLo} /></g>)}</g>;
const TorsoHer: React.FC<{j: J; lit: number; br: number; id: string}> = ({j, lit, br, id}) => {
  const T = 'M-36,-246C-62,-242 -80,-230 -84,-196C-88,-140 -86,-90 -88,-30L-94,24Q0,40 94,24L88,-30C86,-90 88,-140 84,-196C80,-230 62,-242 36,-246Z';
  return <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${j.tz})`}><path d="M-22,-288H22V-222H-22Z" fill={C.skinLo} /><clipPath id={`${id}h`}><path d={T} /></clipPath><path d={T} fill={C.dy} /><g clipPath={`url(#${id}h)`}><path d={`M${-lit * 100},-260H${-lit * 50}C${-lit * 66},-150 ${-lit * 60},-50 ${-lit * 66},50H${-lit * 100}Z`} fill={C.dyLo} /><path d={`M${lit * 40},-210C${lit * 58},-120 ${lit * 58},-40 ${lit * 56},40H${lit * 78}V-180Z`} fill={C.dyHi} opacity={0.8} /><Blooms /></g><path d="M-34,-252Q0,-206 34,-252Z" fill={C.skin} /><path d="M-38,-250Q0,-198 38,-250" stroke={C.dyTrim} strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
};
/** rok daster: ikut lutut & betis, sampai betis (juga saat duduk) */
const Skirt: React.FC<{j: J; lit: number; t: number; id: string}> = ({j, lit, t, id}) => {
  const q = 0.6, hl: P2 = [lerp(j.ak[0], j.af[0], q), lerp(j.ak[1], j.af[1], q)], hr: P2 = [lerp(j.bk[0], j.bf[0], q), lerp(j.bk[1], j.bf[1], q)], w = Math.sin(t * 0.11) * 5, L = Math.min(j.ak[0], hl[0]) - 46, R = Math.max(j.bk[0], hr[0]) + 46;
  const d = `M-90,-14C-102,16 ${Math.min(-100, L + 10)},${j.ak[1] - 40} ${L},${j.ak[1] + 10}L${hl[0] - 50 + w},${hl[1]}Q${(hl[0] + hr[0]) / 2},${Math.max(hl[1], hr[1]) + 20} ${hr[0] + 50 + w},${hr[1]}L${R},${j.bk[1] + 10}C${Math.max(100, R - 10)},${j.bk[1] - 40} 102,16 90,-14Q0,10 -90,-14Z`;
  return <g><clipPath id={`${id}k`}><path d={d} /></clipPath><path d={d} fill={C.dy} /><g clipPath={`url(#${id}k)`}><path d={lit > 0 ? `M-200,-20H-74L${hl[0] - 14},${hl[1] + 30}H-240Z` : `M200,-20H74L${hr[0] + 14},${hr[1] + 30}H240Z`} fill={C.dyLo} /><path d={`M${lit * 26},10Q${lit * 40},100 ${lit * 34 + w},260`} stroke={C.dyLo} strokeWidth={7} fill="none" opacity={0.7} /><path d={`M${lit * 72},20L${lit * 104 + w},250`} stroke={C.dyHi} strokeWidth={16} fill="none" opacity={0.75} />{j.p.la.k ? <g><path d={`M-300,${j.ak[1] + 26}Q0,${j.ak[1] + 52} 300,${j.bk[1] + 26}V420H-300Z`} fill={C.dyLo} opacity={0.62} /><path d={`M${j.ak[0] - 26},${j.ak[1] + 6}Q${(j.ak[0] + j.bk[0]) / 2},${j.ak[1] + 34} ${j.bk[0] + 26},${j.bk[1] + 6}`} stroke={C.dyHi} strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.85} /></g> : null}<Blooms /></g><path d={`M${hl[0] - 49 + w},${hl[1] - 3}Q${(hl[0] + hr[0]) / 2},${Math.max(hl[1], hr[1]) + 17} ${hr[0] + 49 + w},${hr[1] - 3}`} stroke={C.dyTrim} strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
};
const SLEEVE: ArmSkin = {base: C.pjArm, lo: C.pjArmLo, hi: C.pjArmHi, cuff: C.pjArm, cuffLo: C.pjArmLo, w: 56, bead: true, pipe: C.pipe}, HERARM: ArmSkin = {base: C.skin, lo: C.skinLo, hi: C.skinHi, cuff: C.skin, cuffLo: C.skinLo, w: 38, short: {base: C.dy, lo: C.dyLo, hi: C.dyHi, trim: C.dyTrim}};
/** kedip deterministik (tiap ±2,3 dtk, plus kedip kecil di awal shot panjang) */
const blinkAt = (t: number, seed: number) => { const per = 66, q = Math.floor((t + seed * 23) / per), u = t + seed * 23 - q * per - 12 - Math.floor(rand(q + seed * 5) * 40); return u < 0 || u > 6 ? 0 : clamp(u < 3 ? u / 2.2 : (6 - u) / 2.6); };
const Rig: React.FC<ActorProps & {who: 'man' | 'her'}> = ({t, x = 540, y = 1400, s = 1, flip, pose, expr, lit = 1, slots, noLegs, seed = 1, mess, look = [0, 0], who, legsOver, ghost, part, blinks}) => {
  const id = 'r' + useId().replace(/[^a-zA-Z0-9]/g, ''), br = 2.8 * Math.sin(t * 0.12 + seed), j = solve(pose, br, who), e = EXPR[expr], her = who === 'her', L = flip ? -lit : lit, sl = slots?.(j) ?? {}, sway = Math.sin(t * 0.07 + seed) * 0.9, back = !!pose.back;
  const sac: P2 = [(rand(Math.floor((t + seed * 9) / 31) + seed) - 0.5) * 0.26, (rand(Math.floor((t + seed * 5) / 43) + seed * 3) - 0.5) * 0.18];
  const arm = (z: number) => (['A', 'B'] as const).map((q) => ((pose[q].z ?? 0) === z ? <ArmG key={q} j={j} q={q} lit={L} held={sl[q]} k={her ? HERARM : SLEEVE} /> : null));
  const lg = her ? {c: C.skin, lo: C.skinLo, hi: C.skinHi, w: 38} : {c: C.pjArm, lo: C.pjArmLo, hi: C.pjArmHi};
  const legs = noLegs ? null : <><LegG h={j.ah} k={j.ak} f={j.af} dir={pose.la.dir ?? -0.5} a={pose.la.a ?? 0} lit={L} {...lg} /><LegG h={j.bh} k={j.bk} f={j.bf} dir={pose.lb.dir ?? 0.5} a={pose.lb.a ?? 0} lit={L} {...lg} />{her ? <Skirt j={j} lit={L} t={t} id={id} /> : null}</>;
  const lf = legsOver ?? !!pose.lf;
  return (
    <g transform={`translate(${x},${y - 330 * s}) scale(${flip ? -s : s},${s})`} opacity={ghost}>
      <g transform={`translate(${j.px},${j.py}) rotate(${j.rot}) scale(${2 - j.sq},${j.sq})`}>
        {part === 'top' || part === 'arms' ? null : <>{sl.behind}
        {arm(0)}{lf ? null : legs}{her ? <TorsoHer j={j} lit={L} br={br} id={id} /> : back ? <TorsoBack j={j} br={br} /> : <Torso j={j} t={t} lit={L} br={br} id={id} />}{lf ? legs : null}{sl.onBody}{arm(1)}</>}
        {part === 'body' ? null : <>{part === 'arms' ? null : <g transform={`translate(${j.head[0]},${j.head[1]}) rotate(${j.ha + sway}) translate(0,-134)`}><Head e={e} t={t} blink={/shut|happy|squint/.test(e.eye) ? 0 : blinks ? Math.max(0, ...blinks.map((b) => { const u = t - b; return u < 0 || u > 6 ? 0 : clamp(u < 3 ? u / 2.2 : (6 - u) / 2.6); })) : blinkAt(t, seed)} turn={j.turn} nod={j.nod} look={[look[0] + sac[0] + (pose.look?.[0] ?? 0), look[1] + sac[1] + (pose.look?.[1] ?? 0)]} lit={L} id={id} her={her} back={back} mess={mess} />{sl.onHead}</g>}
        {part === 'nohands' ? null : <>{arm(2)}{sl.front}</>}</>}
      </g>
    </g>
  );
};
export const Man: React.FC<ActorProps> = (p) => <Rig {...p} who="man" />;
export const Her: React.FC<ActorProps> = (p) => <Rig {...p} who="her" />;
