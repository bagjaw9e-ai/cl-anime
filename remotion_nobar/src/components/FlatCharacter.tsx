// Suami (Man) & istri (Her): mesin rig sama, badan, rambut, dan kostum sendiri. Tampak depan/serong (turn), samping (pose.side), belakang (pose.back).
import React, {useId} from 'react';
import {C, clamp, lerp, rand} from '../theme';
import {ArmG, ArmSkin, FootK, J, LegG, P2, Pose, Slots, solve} from './rig';
import {EXPR, ExprName, Head} from './face';
export type ActorProps = {t: number; x?: number; y?: number; s?: number; flip?: boolean; pose: Pose; expr: ExprName; lit?: 1 | -1; slots?: (j: J) => Slots; noLegs?: boolean; seed?: number; legsOver?: boolean; mess?: number; look?: P2; ghost?: number; /** 'body' = tanpa kepala & lengan depan, 'top' = hanya kepala + lengan depan (untuk benda di antaranya, mis. meja) */ part?: 'body' | 'top' | 'nohands' | 'arms'; /** frame kedip tetap (menghindari kedip di momen penting) */ blinks?: number[]; feet?: FootK; /** urat pelipis (kepala samping) */ vein?: number};
// KOSTUM (dipakai di SEMUA shot): suami = hoodie zip-up navy raglan MODEL BARU (bis putih di jahitan raglan, kantong kanguru) + celana gelap + kaus kaki putih (sneakers putih di luar rumah) + gelang manik;
// istri = gaun kuning sopan: kerah krem bulat, lengan panjang bermanset krem, kancing, sabuk kulit tipis, rok bertingkat sebetis, selop krem. Tanpa logo/tulisan.
const TORSO = 'M-42,-250C-74,-246 -98,-232 -102,-194C-106,-130 -106,-58 -102,14C-60,26 60,26 102,14C106,-58 106,-130 102,-194C98,-232 74,-246 42,-250Z';
const RIB: React.FC = () => <g><path d="M-103,2C-60,15 60,15 103,2L99,34C60,46 -60,46 -99,34Z" fill={C.ribLo} /><path d="M-103,2C-60,15 60,15 103,2L100,22C60,34 -60,34 -100,22Z" fill={C.rib} /><path d="M-84,10v24M-64,13v24M-44,15v24M-24,16v25M0,17v25M24,16v25M44,15v24M64,13v24M84,10v24" stroke={C.ribLo} strokeWidth={3.5} /></g>;
const Torso: React.FC<{j: J; t: number; lit: number; br: number; id: string}> = ({j, t, lit, br, id}) => {
  const sw = Math.sin(t * 0.13) * 3 - j.lean * 0.45, mv = j.turn * 11;
  return (
    <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${j.tz * (1 + br * 0.002)})`}>
      <path d="M-29,-292H29V-226H-29Z" fill={C.skinLo} /><clipPath id={`${id}t`}><path d={TORSO} /></clipPath><path d={TORSO} fill={C.navy} />
      <g clipPath={`url(#${id}t)`}>
        <path d={`M${-lit * 120},-260H${-lit * 62}C${-lit * 78},-160 ${-lit * 74},-60 ${-lit * 56},40H${-lit * 120}Z`} fill={C.navyLo} /><path d={`M${lit * 34},-200C${lit * 60},-120 ${lit * 64},-60 ${lit * 60},30H${lit * 92}V-170Z`} fill={C.navyHi} opacity={0.8} />
        <path d="M-36,-262C-80,-258 -114,-236 -116,-186L-106,-96C-86,-150 -54,-206 -16,-240ZM36,-262C80,-258 114,-236 116,-186L106,-96C86,-150 54,-206 16,-240Z" fill={C.raglan} /><path d="M-106,-96C-86,-150 -54,-206 -16,-240M106,-96C86,-150 54,-206 16,-240" stroke={C.zip} strokeWidth={4.5} fill="none" opacity={0.85} />
        <path d={`M${-70 + mv * 0.5},8L${-62 + mv * 0.5},-66Q${-58 + mv * 0.5},-78 ${-44 + mv * 0.6},-78H${44 + mv * 0.6}Q${58 + mv * 0.5},-78 ${62 + mv * 0.5},-66L${70 + mv * 0.5},8Z`} fill={C.navyHi} opacity={0.75} /><path d={`M${-70 + mv * 0.5},2L${-62 + mv * 0.5},-62M${70 + mv * 0.5},2L${62 + mv * 0.5},-62`} stroke={C.raglanHi} strokeWidth={6} strokeLinecap="round" />
        <path d={`M-28,-256L${mv},-190L28,-256Z`} fill={C.tee} /><path d={`M-20,-256Q${mv * 0.4},-236 20,-256Z`} fill={C.skinLo} />
      </g>
      <RIB />
      <path d={`M${mv},-192Q${mv * 1.3},-90 ${mv * 0.8},40`} stroke="#AEB3C2" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${mv},-192Q${mv * 1.3},-90 ${mv * 0.8},40`} stroke={C.zip} strokeWidth={6} fill="none" strokeDasharray="5 2.6" /><rect x={mv - 5} y={-190} width={10} height={24} rx={4} fill={C.zip} />
      <path d={`M-54,-266C-92,-258 -88,-222 -58,-206C-36,-194 -14,-188 ${mv - 3},-184L${mv - 2},-202C-22,-216 -38,-236 -36,-262ZM54,-266C92,-258 88,-222 58,-206C36,-194 14,-188 ${mv + 3},-184L${mv + 2},-202C22,-216 38,-236 36,-262Z`} fill={C.raglan} /><path d={`M-70,-232C-52,-212 -24,-200 ${mv - 3},-192M70,-232C52,-212 24,-200 ${mv + 3},-192`} stroke={C.raglanLo} strokeWidth={5} fill="none" strokeLinecap="round" />
      {[-1, 1].map((q) => <g key={q}><path d={`M${q * 25 + mv * 0.6},-198q${q * 7 + sw * 0.5},32 ${q * 2 + sw},${q < 0 ? 70 : 60}`} stroke={C.zip} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M${q * 27 + mv * 0.6 + sw},${q < 0 ? -136 : -146}l${sw * 0.2},15`} stroke="#C3C8D6" strokeWidth={9} strokeLinecap="round" /></g>)}
    </g>
  );
};
const TorsoBack: React.FC<{j: J; br: number}> = ({j, br}) => (
  <g transform={`rotate(${j.lean}) translate(0,${-br})`}><path d={TORSO} fill={C.navy} /><path d="M-102,-194C-106,-130 -106,-58 -102,14C-84,20 -66,22 -50,23C-66,-60 -70,-140 -62,-240C-84,-238 -98,-226 -102,-194Z" fill={C.navyLo} /><path d="M-40,-250C-80,-246 -104,-230 -106,-180L-103,-100C-82,-164 -50,-216 -14,-240ZM40,-250C80,-246 104,-230 106,-180L103,-100C82,-164 50,-216 14,-240Z" fill={C.raglan} /><path d="M-103,-100C-82,-164 -50,-216 -14,-240M103,-100C82,-164 50,-216 14,-240" stroke={C.zip} strokeWidth={4.5} fill="none" opacity={0.8} />
    <path d="M0,-120V10M50,-40q-9,30 0,52" stroke={C.navyLo} strokeWidth={5} fill="none" strokeLinecap="round" /><RIB /><path d="M-78,-262C-92,-214 -54,-140 0,-124C54,-140 92,-214 78,-262C50,-280 -50,-280 -78,-262Z" fill={C.raglanLo} /><path d="M-66,-258C-74,-216 -44,-158 0,-144C44,-158 74,-216 66,-258C40,-270 -40,-270 -66,-258Z" fill={C.raglan} /><path d="M-52,-252C-44,-222 -24,-206 0,-200C24,-206 44,-222 52,-252Z" fill={C.hoodIn} /></g>
);
/** badan samping (menghadap kanan) */
const TORSO_S = 'M-30,-250C-66,-242 -80,-200 -76,-140C-72,-80 -72,-30 -66,12C-20,26 34,26 66,12C74,-40 78,-110 68,-164C60,-212 46,-244 24,-250Z';
const TorsoSide: React.FC<{j: J; br: number; t: number; id: string; lit: number}> = ({j, br, t, id, lit}) => { const sw = Math.sin(t * 0.13) * 3, q = j.p.side ?? 1, L = lit * q; return <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(${q},${j.tz * (1 + br * 0.002)})`}><path d="M-20,-296H40V-226H-24Z" fill={C.skinLo} />
  <clipPath id={`${id}t`}><path d={TORSO_S} /></clipPath><path d={TORSO_S} fill={C.navy} /><g clipPath={`url(#${id}t)`}><path d={L > 0 ? 'M-90,-260H-46C-58,-160 -54,-60 -42,40H-90Z' : 'M90,-260H46C58,-160 54,-60 42,40H90Z'} fill={C.navyLo} /><path d="M58,-214C66,-120 62,-40 54,40" stroke={C.zip} strokeWidth={7} fill="none" /><path d="M8,-70H60L56,12H-4Z" fill={C.navyHi} opacity={0.75} /></g>
  <path d="M-67,2C-20,15 34,15 67,2L64,34C34,44 -24,44 -63,34Z" fill={C.ribLo} /><path d="M-67,2C-20,15 34,15 67,2L65,22C34,33 -22,33 -65,22Z" fill={C.rib} /><path d="M-44,12v24M-22,15v24M0,16v25M22,15v25M44,12v24" stroke={C.ribLo} strokeWidth={3.5} />
  <path d="M-18,-272C-70,-276 -110,-250 -112,-212C-112,-176 -84,-158 -52,-164C-30,-170 -14,-196 -12,-226Z" fill={C.raglanLo} /><path d="M-20,-264C-62,-266 -96,-244 -98,-214C-98,-188 -76,-174 -52,-178C-34,-184 -20,-204 -18,-228Z" fill={C.raglan} /><path d="M-34,-262C6,-240 40,-214 60,-196L64,-222C52,-246 40,-258 26,-262Z" fill={C.raglan} /><path d={`M50,-204q${10 + sw},34 ${6 + sw},66`} stroke={C.zip} strokeWidth={6} fill="none" strokeLinecap="round" /></g>; };
const TH = 'M-36,-246C-62,-242 -80,-230 -84,-196C-88,-140 -84,-90 -84,-30L-88,20Q0,36 88,20L84,-30C84,-90 88,-140 84,-196C80,-230 62,-242 36,-246Z';
const TorsoHer: React.FC<{j: J; lit: number; br: number; id: string}> = ({j, lit, br, id}) => { const mv = j.turn * 9; return <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${j.tz})`}><path d="M-22,-288H22V-222H-22Z" fill={C.skinLo} /><clipPath id={`${id}h`}><path d={TH} /></clipPath><path d={TH} fill={C.dr} /><g clipPath={`url(#${id}h)`}><path d={`M${-lit * 100},-260H${-lit * 50}C${-lit * 64},-150 ${-lit * 60},-50 ${-lit * 62},50H${-lit * 100}Z`} fill={C.drLo} /><path d={`M${lit * 42},-210C${lit * 58},-120 ${lit * 58},-40 ${lit * 56},40H${lit * 78}V-180Z`} fill={C.drHi} opacity={0.8} /><path d={`M${mv},-210Q${mv * 1.3},-100 ${mv * 0.9},30`} stroke={C.drLo} strokeWidth={5} fill="none" /></g>{[-176, -136, -96, -56].map((y) => <circle key={y} cx={mv * 1.15} cy={y} r={7} fill={C.drTrim} />)}
  <path d="M-88,-10Q0,8 88,-10L89,14Q0,32 -89,14Z" fill={C.belt} /><rect x={mv * 0.9 - 15} y={-7} width={30} height={26} rx={6} fill="none" stroke="#F0D79A" strokeWidth={6} /><path d={`M-38,-256C-66,-250 -66,-214 -36,-204C-18,-200 -4,-208 ${mv},-222C4,-208 18,-200 36,-204C66,-214 66,-250 38,-256L${mv * 0.5},-230Z`} fill={C.drTrim} /><path d={`M-58,-226C-50,-208 -26,-202 ${mv},-222C26,-202 50,-208 58,-226`} stroke={C.drTrimLo} strokeWidth={4} fill="none" strokeLinecap="round" /></g>; };
const TS = 'M-26,-248C-56,-240 -68,-200 -64,-140C-60,-90 -60,-40 -62,16Q0,32 62,16C66,-40 66,-110 60,-160C54,-212 42,-242 22,-248Z';
const TorsoHerSide: React.FC<{j: J; lit: number; br: number; id: string}> = ({j, lit, br, id}) => { const q = j.p.side ?? 1, L = lit * q; return <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(${q},${j.tz})`}><path d="M-16,-292H32V-222H-20Z" fill={C.skinLo} /><clipPath id={`${id}h`}><path d={TS} /></clipPath><path d={TS} fill={C.dr} /><g clipPath={`url(#${id}h)`}><path d={L > 0 ? 'M-80,-260H-36C-48,-150 -44,-50 -42,50H-80Z' : 'M80,-260H36C48,-150 44,-50 42,50H80Z'} fill={C.drLo} /><path d={L > 0 ? 'M30,-210C42,-120 40,-40 38,40H54V-180Z' : 'M-30,-210C-42,-120 -40,-40 -38,40H-54V-180Z'} fill={C.drHi} opacity={0.8} /></g><path d="M-62,-10Q0,8 62,-10L63,14Q0,32 -63,14Z" fill={C.belt} /><path d="M-34,-262C-52,-250 -46,-224 -18,-216C14,-208 44,-206 58,-214C56,-232 44,-252 30,-262Z" fill={C.drTrim} /><path d="M-36,-230C-16,-212 24,-206 56,-214" stroke={C.drTrimLo} strokeWidth={4} fill="none" strokeLinecap="round" /></g>; };
/** rok bertingkat: ikut lutut & betis, sampai betis (juga saat duduk) */
const Skirt: React.FC<{j: J; lit: number; t: number; id: string}> = ({j, lit, t, id}) => {
  const q = 0.64, hl: P2 = [lerp(j.ak[0], j.af[0], q), lerp(j.ak[1], j.af[1], q)], hr: P2 = [lerp(j.bk[0], j.bf[0], q), lerp(j.bk[1], j.bf[1], q)], w = Math.sin(t * 0.11) * 6, sd = j.p.side ?? 0, W = sd ? 64 : 88, e = sd ? 62 : 50;
  const [lo2, hi2] = hl[0] <= hr[0] ? [hl, hr] : [hr, hl], kl = Math.min(j.ak[0], j.bk[0]), kr = Math.max(j.ak[0], j.bk[0]), ky = Math.max(j.ak[1], j.bk[1]), L = Math.min(kl, lo2[0]) - e, R = Math.max(kr, hi2[0]) + e;
  const yL = lo2[1], yR = hi2[1], mid = (lo2[0] + hi2[0]) / 2, dn = Math.max(yL, yR) + 20;
  const d = `M${-W},-6C${-W - 14},20 ${Math.min(-W - 12, L + 10)},${ky - 40} ${L},${ky + 10}L${lo2[0] - e - 6 + w},${yL}Q${mid},${dn} ${hi2[0] + e + 6 + w},${yR}L${R},${ky + 10}C${Math.max(W + 12, R - 10)},${ky - 40} ${W + 14},20 ${W},-6Q0,14 ${-W},-6Z`;
  const sit = !!j.p.la.k;
  return <g><clipPath id={`${id}k`}><path d={d} /></clipPath><path d={d} fill={C.dr} /><g clipPath={`url(#${id}k)`}><path d={lit > 0 ? `M-400,-20H${-W * 0.8}L${lo2[0] - 20},${yL + 40}H-400Z` : `M400,-20H${W * 0.8}L${hi2[0] + 20},${yR + 40}H400Z`} fill={C.drLo} opacity={0.85} />{sit ? <path d={`M-400,${ky + 30}Q0,${ky + 50} 400,${ky + 30}V500H-400Z`} fill={C.drLo} opacity={0.55} /> : null}<path d={`M${lit * 22},16Q${lit * 34},100 ${lit * 30 + w},260M${lit * 66},24L${lit * 92 + w},250`} stroke={C.drHi} strokeWidth={13} fill="none" opacity={0.6} strokeLinecap="round" />
    <path d={sit ? '' : `M-300,${lerp(0, yL, 0.5)}Q${mid},${lerp(0, dn, 0.5) + 16} 300,${lerp(0, yR, 0.5)}`} stroke={C.drLo} strokeWidth={6} fill="none" /><path d={`M${lo2[0] - e - 20 + w},${yL - 24}Q${mid},${dn - 26} ${hi2[0] + e + 20 + w},${yR - 24}`} stroke={C.drTrim} strokeWidth={7} fill="none" /></g><path d={`M${lo2[0] - e - 4 + w},${yL - 2}Q${mid},${dn - 2} ${hi2[0] + e + 4 + w},${yR - 2}`} stroke={C.drTrim} strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
};
const SLEEVE: ArmSkin = {base: C.raglan, lo: C.raglanLo, hi: C.raglanHi, cuff: C.rib, cuffLo: C.ribLo, w: 56, bead: true}, HERARM: ArmSkin = {base: C.dr, lo: C.drLo, hi: C.drHi, cuff: C.drTrim, cuffLo: C.drTrimLo, w: 46};
/** kedip deterministik (tiap ±2,3 dtk, plus kedip kecil di awal shot panjang) */
const blinkAt = (t: number, seed: number) => { const per = 66, q = Math.floor((t + seed * 23) / per), u = t + seed * 23 - q * per - 12 - Math.floor(rand(q + seed * 5) * 40); return u < 0 || u > 6 ? 0 : clamp(u < 3 ? u / 2.2 : (6 - u) / 2.6); };
const Rig: React.FC<ActorProps & {who: 'man' | 'her'}> = ({t, x = 540, y = 1400, s = 1, flip, pose, expr, lit = 1, slots, noLegs, seed = 1, mess, look = [0, 0], who, legsOver, ghost, part, blinks, feet, vein}) => {
  const id = 'r' + useId().replace(/[^a-zA-Z0-9]/g, ''), br = 2.8 * Math.sin(t * 0.12 + seed), j = solve(pose, br, who), e = EXPR[expr], her = who === 'her', L = flip ? -lit : lit, sl = slots?.(j) ?? {}, sway = Math.sin(t * 0.07 + seed) * 0.9, back = !!pose.back, sd = pose.side ?? 0;
  const sac: P2 = [(rand(Math.floor((t + seed * 9) / 31) + seed) - 0.5) * 0.26, (rand(Math.floor((t + seed * 5) / 43) + seed * 3) - 0.5) * 0.18];
  const arm = (z: number) => (['A', 'B'] as const).map((q) => ((pose[q].z ?? 0) === z ? <ArmG key={q} j={j} q={q} lit={L} held={sl[q]} k={her ? HERARM : SLEEVE} /> : null));
  const lg = her ? {c: C.skin, lo: C.skinLo, hi: C.skinHi, w: 38, shoe: feet ?? ('slip' as FootK)} : {c: C.pants, lo: C.pantsLo, hi: '#53566A', shoe: feet ?? ('sock' as FootK)};
  const legs = noLegs ? null : <><LegG h={j.ah} k={j.ak} f={j.af} dir={pose.la.dir ?? -0.5} a={pose.la.a ?? 0} lit={L} {...lg} /><LegG h={j.bh} k={j.bk} f={j.bf} dir={pose.lb.dir ?? 0.5} a={pose.lb.a ?? 0} lit={L} {...lg} />{her ? <Skirt j={j} lit={L} t={t} id={id} /> : null}</>;
  const lf = legsOver ?? !!pose.lf, hs = pose.hs ?? 1;
  const body = her ? sd ? <TorsoHerSide j={j} lit={L} br={br} id={id} /> : <TorsoHer j={j} lit={L} br={br} id={id} /> : back ? <TorsoBack j={j} br={br} /> : sd ? <TorsoSide j={j} t={t} lit={L} br={br} id={id} /> : <Torso j={j} t={t} lit={L} br={br} id={id} />;
  return (
    <g transform={`translate(${x},${y - 330 * s}) scale(${flip ? -s : s},${s})`} opacity={ghost}>
      <g transform={`translate(${j.px},${j.py}) rotate(${j.rot}) scale(${2 - j.sq},${j.sq})`}>
        {part === 'top' || part === 'arms' ? null : <>{sl.behind}{back || her || sd ? null : <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${j.tz})`}><path d="M-88,-222C-112,-262 -84,-306 0,-308C84,-306 112,-262 88,-222Z" fill={C.raglanLo} /><path d="M-66,-226C-82,-262 -62,-290 0,-292C62,-290 82,-262 66,-226Z" fill={C.hoodIn} /></g>}
        {arm(0)}{lf ? null : legs}{body}{lf ? legs : null}{sl.onBody}{arm(1)}</>}
        {part === 'body' ? null : <>{part === 'arms' ? null : <g transform={`translate(${j.head[0]},${j.head[1]}) rotate(${j.ha + sway}) scale(${hs}) translate(0,-134)`}><Head e={e} t={t} blink={/shut|happy|squint/.test(e.eye) ? 0 : blinks ? Math.max(0, ...blinks.map((b) => { const u = t - b; return u < 0 || u > 6 ? 0 : clamp(u < 3 ? u / 2.2 : (6 - u) / 2.6); })) : blinkAt(t, seed)} turn={j.turn} nod={j.nod} look={[look[0] + sac[0] + (pose.look?.[0] ?? 0), look[1] + sac[1] + (pose.look?.[1] ?? 0)]} lit={L} id={id} her={her} back={back} mess={mess} side={sd} vein={vein} />{sl.onHead}</g>}
        {part === 'nohands' ? null : <>{arm(2)}{sl.front}</>}</>}
      </g>
    </g>
  );
};
export const Man: React.FC<ActorProps> = (p) => <Rig {...p} who="man" />;
export const Her: React.FC<ActorProps> = (p) => <Rig {...p} who="her" />;
