// ISTRI (pendukung, rig flat gaya ref-1): rambut hitam sebahu berponi belah, wajah lembut membulat, pipi merah.
// 2 kostum: 'kebaya' krem emas + jarik cokelat ber-wiru + selendang songket marun + cunduk mentul (kalimat 1-3) dan 'dress' kuning #F2C14E sopan (lengan pendek, di bawah lutut, kalimat 4-23).
// Origin = pinggul (0,0); lantai y=+206; bahu y≈-190; pusat kepala ≈ (0,-369); puncak rambut ≈ -612. Tinggi ±815 px. Pose sk=1 = meringkuk: rok menutup lutut yang dilipat ke dada.
import React, {useId} from 'react';
import {C, CLOTH, INK, OUT, clamp, rand} from '../theme';
import {EXPR, Expr, ExprName, Features} from './flatFace';
import {ArmG, ArmSkin, DIM_F, HandBase, Joints, KF, Limb, P2, PoseFn, RigSlots, Shoe, ShoeSkin, jointsAt, kfAt} from './rigCore';
export type CostumeF = 'dress' | 'kebaya';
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
/** 3 cunduk mentul emas yang bergoyang per + mawar marun di sisi rambut (hanya kostum pengantin) */
const Mentul: React.FC<{f: number; t: number}> = ({f, t}) => (
  <g transform={`translate(${t * 10},0)`}>
    {[[-70, -236, -104, -312, 0.86], [70, -236, 106, -310, 0.86], [0, -252, 0, -344, 1]].map(([x0, y0, x1, y1, q], i) => { const w = Math.sin(f * 0.16 + i * 1.7) * 9 + Math.sin(f * 0.41 + i) * 2; return (
      <g key={i}><path d={`M${x0},${y0} Q${x0},${(y0 + y1) / 2} ${x1 + w},${y1}`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d={`M${x0},${y0} Q${x0},${(y0 + y1) / 2} ${x1 + w},${y1}`} fill="none" stroke={C.gold} strokeWidth={5.5} strokeLinecap="round" />
        <g transform={`translate(${x1 + w},${y1}) rotate(${w * 2}) scale(${q})`}>{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx={0} cy={-19} rx={11} ry={16} transform={`rotate(${a})`} fill={C.goldHi} stroke={INK} strokeWidth={5.5} />)}<circle r={11} fill="#E0455A" stroke={INK} strokeWidth={5} /></g></g>); })}
    <path d="M-92,-196 C-50,-226 50,-228 96,-198" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M-92,-196 C-50,-226 50,-228 96,-198" fill="none" stroke={C.gold} strokeWidth={9} strokeLinecap="round" /><path d="M-86,-199 C-46,-224 46,-226 90,-201" fill="none" stroke="#FFF6DA" strokeWidth={6} strokeLinecap="round" strokeDasharray="0.1 17" />
    <g transform="translate(-152,-104) rotate(-14)"><path d="M-30,18 Q-56,30 -60,56 Q-30,54 -14,30Z M24,24 Q30,52 52,62 Q58,34 36,14Z" fill={C.goldLo} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle r={37} fill={C.marun} stroke={INK} strokeWidth={7} /><path d="M-22,-8 C-16,-30 18,-30 23,-6 C24,20 -12,26 -17,6 C-18,-12 10,-16 12,0 C12,10 0,12 -3,5" fill="none" stroke={C.marunLo} strokeWidth={6.5} strokeLinecap="round" /><path d="M-24,12 C-14,30 16,30 26,10" fill="none" stroke="#D3606C" strokeWidth={5} strokeLinecap="round" /></g>
  </g>
);
const Head: React.FC<{j: Joints; e: Expr; f: number; blink: number; look: P2; lit: number; rim?: string; id: string; wed: boolean; part: 'back' | 'front'; wind: number}> = ({j, e, f, blink, look, lit, rim, id, wed, part, wind}) => {
  const t = j.turn;
  return (
    <g transform={`translate(${j.head[0]},${j.head[1]}) rotate(${j.ha}) scale(${HS}) translate(0,-150)`}>
      {part === 'back' ? (<>
        <Hair back f={f} lit={lit} rim={rim} t={t} wind={wind} />
      </>) : (<>
        <clipPath id={`${id}fc`}><path d={FACE} /></clipPath>
        <path d={FACE} fill={C.skinLo} stroke={INK} strokeWidth={OUT * 1.05} />
        <g clipPath={`url(#${id}fc)`}><path d={FACE} fill="#F8D8B6" transform={`translate(${lit * 8},-10)`} /><path d="M-130,-190 H132 V0 C124,-34 104,-46 70,-56 C26,-70 -12,-104 -34,-140 C-54,-94 -90,-56 -120,-36 L-130,-10Z" fill={C.skinLo} transform={`translate(${t * 11},${j.nod * 10})`} opacity={0.85} /></g>
        <Features e={e} id={id} f={f} turn={t} nod={j.nod} blink={blink} look={[look[0] + j.lx, look[1] + j.ly]} fem />
        <Hair f={f} lit={lit} rim={rim} t={t} wind={wind} />
        {wed ? <Mentul f={f} t={t} /> : null}
      </>)}
    </g>
  );
};

/** rok dress mengikuti lutut (berdiri = A-line di bawah lutut, duduk = menutup lutut) */
const Skirt: React.FC<{j: Joints; f: number; lit: number; rim?: string}> = ({j, f, lit, rim}) => {
  const c = CLOTH.dress, sw = Math.sin(f * 0.075) * 4, yb = Math.max(j.llk[1], j.rlk[1]) + 48, lx = Math.min(j.llk[0] - 50, -74), rx = Math.max(j.rlk[0] + 50, 74);
  const mid = (lx + rx) / 2, d = `M-56,-74 C-64,-30 ${lx + 8},${yb * 0.3} ${lx + sw},${yb - 8} Q${mid + sw},${yb + 22} ${rx + sw},${yb - 8} C${rx - 8},${yb * 0.3} 64,-30 56,-74Z`;
  return (
    <g>
      <path d={d} fill={c.lo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d={d} fill={c.base} transform={`translate(${lit * 5},-4) translate(0,${-74}) scale(.93,.965) translate(0,74)`} />
      {[0.25, 0.5, 0.75].map((u) => { const x0 = -40 + 80 * u, x1 = lx + (rx - lx) * u + sw; return <path key={u} d={`M${x0},-30 Q${(x0 + x1) / 2},${yb * 0.35} ${x1},${yb - 14}`} stroke={c.lo} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      <path d={`M${lx + 6 + sw},${yb - 24} Q${mid + sw},${yb + 4} ${rx - 6 + sw},${yb - 24}`} stroke={c.cuff} strokeWidth={6} fill="none" strokeLinecap="round" />
      {rim ? <path d={lit > 0 ? `M58,-60 C66,-20 ${rx - 12},${yb * 0.34} ${rx + sw - 7},${yb - 20}` : `M-58,-60 C-66,-20 ${lx + 12},${yb * 0.34} ${lx + sw + 7},${yb - 20}`} stroke={rim} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
    </g>
  );
};
/** meringkuk: rok tersampir penuh di atas lutut yang dipeluk, hanya ujung kaki yang terlihat */
const CurlSkirt: React.FC<{j: Joints; lit: number; rim?: string}> = ({j, lit, rim}) => {
  const c = CLOTH.dress, a = Math.abs(j.llk[0]), ky = Math.min(j.llk[1], j.rlk[1]) - 44;
  const d = `M-58,-70 C-96,-84 ${-a - 62},${ky + 44} ${-a - 40},${ky + 14} C${-a - 14},${ky - 14} ${-a + 34},${ky - 4} 0,${ky + 40} C${a - 34},${ky - 4} ${a + 14},${ky - 14} ${a + 40},${ky + 14} C${a + 62},${ky + 44} 96,-84 58,-70 C104,-34 118,8 108,40 Q0,74 -108,40 C-118,8 -112,-30 -58,-70Z`;
  return (
    <g><path d={d} fill={c.lo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d={d} fill={c.base} transform={`translate(${lit * 4},-6) translate(0,-20) scale(.93,.93) translate(0,20)`} />
      <path d={`M0,${ky + 42} C-4,${ky + 100} -4,0 0,60 M${-a - 6},${ky + 26} C${-a - 26},${ky + 90} ${-a - 24},0 ${-a - 14},50 M${a + 6},${ky + 26} C${a + 26},${ky + 90} ${a + 24},0 ${a + 14},50`} stroke={c.lo} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-98,34 Q0,64 98,34" stroke={c.cuff} strokeWidth={6} fill="none" strokeLinecap="round" />
      {rim ? <path d={lit > 0 ? `M${a + 30},${ky + 14} C${a + 52},${ky + 44} 92,-90 66,-66` : `M${-a - 30},${ky + 14} C${-a - 52},${ky + 44} -92,-90 -66,-66`} stroke={rim} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}</g>
  );
};
/** jarik cokelat ramping sampai mata kaki: kawung emas + lipatan wiru di tengah */
const Jarik: React.FC<{j: Joints; f: number; lit: number; rim?: string; id: string}> = ({j, f, lit, rim, id}) => {
  const sw = Math.sin(f * 0.075) * 3, lx = Math.min(j.llf[0] - 46, -70), rx = Math.max(j.rlf[0] + 46, 70), m = (lx + rx) / 2;
  const d = `M-58,-70 C-86,-30 -92,20 ${lx - 8},96 L${lx + 4 + sw},178 Q${m + sw},196 ${rx - 4 + sw},178 L${rx + 8},96 C92,20 86,-30 58,-70Z`;
  return (
    <g>
      <clipPath id={`${id}jr`}><path d={d} /></clipPath><path d={d} fill="#6A3A26" stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
      <g clipPath={`url(#${id}jr)`}>{Array.from({length: 6}, (_, r) => Array.from({length: 7}, (_, q) => { const x = -135 + q * 45 + (r % 2) * 22, y = -28 + r * 42; return <g key={`${r}${q}`} transform={`translate(${x},${y}) rotate(45)`} fill={C.gold} opacity={0.82}><ellipse cx={-9} rx={7} ry={4.4} /><ellipse cx={9} rx={7} ry={4.4} /><ellipse cy={-9} rx={4.4} ry={7} /><ellipse cy={9} rx={4.4} ry={7} /></g>; }))}
        <path d={`M${m - 22},-80 L${m - 26 + sw},200 H${m + 30 + sw} L${m + 24},-80Z`} fill="#55291B" />{[-22, -5, 12, 28].map((x) => <path key={x} d={`M${m + x},-60 L${m + x * 1.12 + sw},192`} stroke={INK} strokeWidth={4} opacity={0.65} />)}<path d={`M${m - 13},-60 L${m - 15 + sw},192`} stroke={C.gold} strokeWidth={4} opacity={0.8} />
        <path d={`M${lx - 20},164 Q${m},184 ${rx + 20},164`} stroke={C.goldLo} strokeWidth={9} fill="none" /></g>
      <path d={d} fill="none" stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />{rim ? <path d={lit > 0 ? `M84,-10 C92,40 ${rx + 6},70 ${rx},150` : `M-84,-10 C-92,40 ${lx - 6},70 ${lx},150`} stroke={rim} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
    </g>
  );
};
const TorsoF: React.FC<{j: Joints; f: number; wed: boolean; lit: number; rim?: string; br: number}> = ({j, f, wed, lit, rim, br}) => {
  const c = CLOTH[wed ? 'kebaya' : 'dress'], B = 'M-40,-232 C-66,-230 -82,-214 -84,-184 C-84,-140 -66,-108 -62,-60 H62 C66,-108 84,-140 84,-184 C82,-214 66,-230 40,-232Z', sw = Math.sin(f * 0.075) * 4;
  const P = 'M-60,-78 C-78,-48 -92,-16 -96,14 Q-74,28 -50,16 Q-26,32 0,18 Q26,32 50,16 Q74,28 96,14 C92,-16 78,-48 60,-78Z';
  return (
    <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${1 + br * 0.002})`}>
      <path d="M-28,-266 H28 V-206 H-28Z" fill={C.skinLo} stroke={INK} strokeWidth={OUT} />
      {wed ? (
        <g>
          <path d={P} fill={c.lo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d="M-54,-74 C-70,-46 -83,-18 -87,6 Q-70,16 -50,6 Q-26,20 0,8 Q26,20 50,6 Q70,16 87,6 C83,-18 70,-46 54,-74Z" fill={c.base} /><path d="M-90,8 Q-72,20 -50,9 Q-26,24 0,11 Q26,24 50,9 Q72,20 90,8" fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" strokeDasharray="0.1 10" />
          <path d={B} fill={c.lo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d="M-38,-225 C-60,-222 -74,-208 -76,-182 C-76,-142 -58,-108 -55,-62 H55 C58,-108 76,-142 76,-182 C74,-208 60,-222 38,-225Z" fill={c.base} transform={`translate(${lit * 4},0)`} />
          {/* panel kutubaru marun menutup leher V, tepi renda emas, 3 kerongsang */}
          <path d="M-32,-234 L-17,-172 V-58 H17 V-172 L32,-234 Q0,-220 -32,-234Z" fill={C.marun} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-14,-150 H14 M-14,-108 H14" stroke={C.marunLo} strokeWidth={5} />
          <path d="M-38,-234 L-22,-172 V-50 M38,-234 L22,-172 V-50" stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-38,-234 L-22,-172 V-50 M38,-234 L22,-172 V-50" stroke={C.gold} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {[-184, -138, -92].map((y) => <g key={y} transform={`translate(0,${y})`}>{[0, 45, 90, 135].map((a) => <path key={a} d="M0,-14 V14" transform={`rotate(${a})`} stroke={INK} strokeWidth={9} strokeLinecap="round" />)}{[0, 45, 90, 135].map((a) => <path key={a} d="M0,-13 V13" transform={`rotate(${a})`} stroke={C.goldHi} strokeWidth={4} strokeLinecap="round" />)}<circle r={5} fill="#E0455A" /></g>)}
          {[[50, -186], [54, -140], [44, -92], [-46, -92], [60, -30], [-66, -26], [36, -14]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x},${y})`} fill={C.goldLo} opacity={0.85}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={0} cy={-6.5} r={4} transform={`rotate(${a})`} />)}</g>)}
          {/* selendang songket marun jatuh dari bahu kiri layar */}
          <path d={`M-78,-214 C-66,-232 -48,-234 -36,-228 C-30,-150 -34,-60 -28,28 C${-26 + sw},70 ${-24 + sw},96 ${-26 + sw},116 L${-98 + sw},112 C${-102 + sw},70 -92,20 -88,-40 C-90,-110 -96,-170 -78,-214Z`} fill={C.marun} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d={`M-70,-216 C-80,-150 -76,-60 -76,10 L${-86 + sw},104`} stroke={C.marunLo} strokeWidth={9} fill="none" strokeLinecap="round" />{[-176, -128, -80, -32, 16, 62].map((y, i) => <path key={y} d={`M${-86 + i * -0.4 + (y > 0 ? sw * 0.6 : 0)},${y} l14,-10 l14,10 l14,-10 l13,9`} stroke={C.gold} strokeWidth={5.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
          <path d={`M${-95 + sw},98 L${-29 + sw},102`} stroke={C.gold} strokeWidth={10} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-93 + i * 15.5 + sw},116 l${Math.sin(f * 0.09 + i) * 3},18`} stroke={INK} strokeWidth={9} strokeLinecap="round" />)}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-93 + i * 15.5 + sw},116 l${Math.sin(f * 0.09 + i) * 3},17`} stroke={C.gold} strokeWidth={4.5} strokeLinecap="round" />)}
        </g>
      ) : (
        <g>
          <path d={B} fill={c.lo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d="M-38,-225 C-60,-222 -74,-208 -76,-182 C-76,-142 -58,-108 -55,-66 H55 C58,-108 76,-142 76,-182 C74,-208 60,-222 38,-225Z" fill={c.base} transform={`translate(${lit * 4},0)`} />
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
const SELOP_F: ShoeSkin = {c: C.gold, lo: C.goldLo, mark: '#fff', flat: true};
/** tanpa alas kaki (di kasur / sofa) */
const BARE: ShoeSkin = {c: C.skin, lo: C.skinLo, mark: C.skinLo};

export type FemProps = {f: number; x?: number; y?: number; s?: number; flip?: boolean; poses: KF<PoseFn>; k?: (f: number, i: number) => number; expr: KF<ExprName>; xf?: number; cos?: CostumeF; noLegs?: boolean; bare?: boolean; sil?: string; /** tanpa ayunan akar (badan menempel tembok) */ still?: boolean; /** di kasur: 'under' = badan di bawah selimut, 'over' = kepala + tangan di atas selimut */ layer?: 'under' | 'over';
  rim?: string; glow?: string; lit?: 1 | -1; look?: P2 | ((f: number) => P2); slots?: (j: Joints, f: number) => RigSlots; shadow?: number; seed?: number; wind?: number};
export const FlatFemale: React.FC<FemProps> = ({f, x = 540, y = 1080, s = 1, flip = false, poses, k, expr, xf = 10, cos = 'dress', noLegs, bare, sil, still, layer, rim, glow, lit = 1, look, slots, shadow = 0, seed = 5, wind = 0}) => {
  const wed = cos === 'kebaya', id = 'ff' + useId().replace(/[^a-zA-Z0-9]/g, ''), j = jointsAt(poses, f, k, xf, DIM_F), br = 2.3 * Math.sin(f * 0.098 + 1);
  const skin: ArmSkin = {cloth: CLOTH[cos], w: wed ? 48 : 54, short: !wed, lace: wed, hs: 0.86};
  const ei = kfAt(expr, f), per = 70, q = Math.floor((f + seed * 31) / per), at = q * per + 14 + Math.floor(rand(q + seed * 7) * 44) - seed * 31;
  const bl = (a: number) => { const u = f - a; return u < 0 || u > 6 ? 0 : u < 3 ? u / 2.4 : (6 - u) / 3; };
  const swap = ei > 0 ? bl(expr[ei][0] - 2) : 0, nxt = ei + 1 < expr.length ? bl(expr[ei + 1][0] - 2) : 0, calm = /stunned|ripple|same_/.test(expr[ei][1]) || (ei > 0 && f - expr[ei][0] < 22) ? 0 : 1;
  const blink = clamp(Math.max(calm * bl(at), swap, nxt)), e = EXPR[expr[ei][1]];
  const sac: P2 = [(rand(Math.floor((f + seed * 9) / 41) + seed) - 0.5) * 0.28, (rand(Math.floor((f + seed * 5) / 57) + seed * 3) - 0.5) * 0.18], lk = typeof look === 'function' ? look(f) : look ?? [0, 0];
  const L = flip ? -lit : lit, sl = slots ? slots(j, f) : {}, sway = still ? 0 : Math.sin(f * 0.048 + seed) * 0.8;
  const arm = (z: string) => (<>{j.Lz === z ? <ArmG j={j} side="L" lit={L} rim={rim} held={sl.heldL} k={skin} /> : null}{j.Rz === z ? <ArmG j={j} side="R" lit={L} rim={rim} held={sl.heldR} k={skin} /> : null}</>);
  const leg = (h: P2, kn: P2, ft: P2, dir: number, a: number) => <g><Limb s={h} e={kn} h={[ft[0], ft[1] - 4]} w={44} hi={C.skin} base={C.skin} lo={C.skinLo} rim={rim} lit={L} /><Shoe p={ft} dir={dir} a={a} lit={L} rim={rim} k={wed ? SELOP_F : bare || j.sk === '1' ? BARE : FLAT} s={0.84} /></g>;
  const hd = (part: 'back' | 'front') => <g transform={`rotate(${sway} ${j.head[0]} ${j.head[1]})`}><Head j={j} e={e} f={f} blink={blink} look={[lk[0] + sac[0], lk[1] + sac[1]]} lit={L} rim={rim} id={id} wed={wed} part={part} wind={wind} /></g>;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {shadow ? <ellipse cx={j.px} cy={206} rx={150 * shadow} ry={20 * shadow} fill="#05060C" opacity={0.5} /> : null}
      <g style={sil ? {filter: sil} : glow ? {filter: `drop-shadow(0 0 1.6px ${glow}) drop-shadow(0 0 18px ${glow}4d)`} : undefined}>
        <g transform={`translate(${j.px},${j.py}) rotate(${j.rot + sway * 0.25}) scale(${2 - j.sq},${j.sq})`}>
          {layer === 'over' ? null : (<>{sl.behind?.(j)}{hd('back')}{arm('0')}
          {noLegs || j.sk === '1' ? null : (<>{leg(j.llh, j.llk, j.llf, j.lld, j.lla)}{leg(j.rlh, j.rlk, j.rlf, j.rld, j.rla)}</>)}
          {noLegs || j.sk === '1' ? null : wed ? <Jarik j={j} f={f} lit={L} rim={rim} id={id} /> : <Skirt j={j} f={f} lit={L} rim={rim} />}
          <TorsoF j={j} f={f} wed={wed} lit={L} rim={rim} br={br} />
          {j.sk === '1' && !noLegs ? <><Shoe p={[-46, 52]} dir={-0.3} a={0} lit={L} rim={rim} k={BARE} s={0.84} /><Shoe p={[46, 52]} dir={0.3} a={0} lit={L} rim={rim} k={BARE} s={0.84} /><CurlSkirt j={j} lit={L} rim={rim} /></> : null}{sl.onBody?.(j)}{arm('1')}</>)}
          {layer === 'under' ? null : (<>{hd('front')}{arm('2')}{sl.front?.(j)}
          {sl.handsTop ? (['L', 'R'] as const).map((w) => <g key={w} transform={`translate(${j[`${w}h`][0]},${j[`${w}h`][1]}) rotate(${j[`${w}a`]}) scale(.86)`}><HandBase s={j[`${w}S`]} m={w === 'L' ? 1 : -1} tip={0} /></g>) : null}</>)}
        </g>
      </g>
    </g>
  );
};
