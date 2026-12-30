// Kepala & ekspresi BARU gaya flat (tanpa outline). Koordinat kepala: pusat wajah (0,0), dagu y=+130, puncak rambut ±-205.
import React from 'react';
import {C, clamp} from '../theme';
export type Eye = 'alm' | 'wide' | 'half' | 'shut' | 'happy' | 'squint' | 'glare' | 'tired';
export type Mouth = 'line' | 'smile' | 'grin' | 'open' | 'yawn' | 'grit' | 'frown' | 'wavy' | 'smirk' | 'oh' | 'firm' | 'chew' | 'breathe' | 'talk' | 'gape';
export type Expr = {eye: Eye; o?: number; pp?: number; lx?: number; ly?: number; by?: number; ba?: number; bl?: number; br?: number; m: Mouth; ms?: number; mx?: number; cheek?: number; sweat?: number; bag?: number; flush?: number; pale?: number; /** mata sisi ini (-1 kiri layar, 1 kanan) merem */ wink?: -1 | 1; sparkle?: number};
export const EXPR = {
  pillow_out: {eye: 'shut', m: 'line'}, plop_startle: {eye: 'wide', by: -14, m: 'oh'}, stew_glare: {eye: 'glare', ba: 13, by: 5, m: 'frown', flush: 0.38, cheek: 0.7}, sulky_side: {eye: 'half', lx: 0.8, ba: 9, by: 3, m: 'frown', cheek: 0.5}, mirror_doze: {eye: 'shut', by: 4, m: 'breathe'},
  chart_puzzled: {eye: 'alm', lx: 0.3, bl: -9, br: 3, m: 'line'}, chart_aha: {eye: 'wide', by: -16, m: 'oh', lx: 0.3}, chart_agree: {eye: 'happy', by: -8, m: 'smile', cheek: 0.7}, poster_calm: {eye: 'happy', by: -4, m: 'smile', cheek: 0.6},
  spent_puff: {eye: 'half', o: 0.9, by: -5, ba: -9, m: 'gape', ms: 0.9, sweat: 1, cheek: 0.9}, beside_serene: {eye: 'alm', by: -3, m: 'smile', cheek: 0.6}, lids_ok: {eye: 'alm', o: 0.92, by: -4, m: 'line', ly: -0.1}, lids_heavy: {eye: 'tired', o: 0.8, by: 4, ba: -6, m: 'line', bag: 0.7}, huge_yawn: {eye: 'shut', by: -13, ba: -9, m: 'yawn', ms: 1.12},
  flex_strain: {eye: 'glare', ba: 10, by: 4, m: 'grit', sweat: 0.8, flush: 0.16}, limp_relief: {eye: 'shut', by: -3, ba: -10, m: 'breathe'}, lamp_reach: {eye: 'half', lx: 0.6, m: 'line'}, lamp_pop_awake: {eye: 'wide', by: -15, m: 'smile', cheek: 0.6}, chat_sparkle: {eye: 'wide', by: -11, m: 'talk', ms: 1.15, cheek: 0.9, sparkle: 0.62},
  flag_quit: {eye: 'shut', by: 2, ba: -12, m: 'wavy'}, aha_index: {eye: 'wide', by: -15, m: 'open', cheek: 0.7, sparkle: 0.5}, slope_focus: {eye: 'alm', lx: 0.4, by: -3, m: 'smile'}, slope_glad: {eye: 'happy', by: -9, m: 'grin', cheek: 0.8}, zero_doze: {eye: 'shut', by: 6, m: 'breathe', bag: 0.5}, still_on_glad: {eye: 'happy', by: -10, m: 'grin', cheek: 0.9},
  tube_doze: {eye: 'shut', by: 3, m: 'smile', cheek: 0.6}, tube_doubt: {eye: 'alm', bl: -12, br: 4, m: 'firm'}, ceiling_stare: {eye: 'wide', ly: -0.5, by: -4, m: 'line', bag: 0.5}, ceiling_giveup: {eye: 'tired', ly: -0.5, by: -2, ba: -12, m: 'frown', bag: 0.7}, split_out: {eye: 'shut', by: 3, m: 'breathe', cheek: 0.6}, split_on: {eye: 'wide', by: -9, m: 'firm'},
  oxy_warm: {eye: 'shut', by: -7, ba: -4, m: 'smile', cheek: 1}, reach_tender: {eye: 'alm', by: -8, ba: -6, m: 'smile', cheek: 0.8}, longing_up: {eye: 'alm', by: -8, ba: -10, m: 'smile', ms: 0.8, cheek: 0.7}, longing_sigh: {eye: 'half', by: -4, ba: -15, m: 'breathe', cheek: 0.6}, wish_him: {eye: 'shut', by: -4, m: 'smile', cheek: 0.8}, wish_her: {eye: 'happy', by: -6, m: 'smile', cheek: 1},
  arms_hope: {eye: 'alm', by: -9, ba: -8, m: 'smile', cheek: 0.7}, arms_blink: {eye: 'wide', by: -6, ba: -8, m: 'line'}, arms_sink: {eye: 'half', ly: 0.4, by: -3, ba: -18, m: 'frown'}, still_out: {eye: 'shut', m: 'breathe'}, peek_one: {eye: 'wide', wink: -1, bl: 6, br: -16, lx: 0.5, m: 'oh', ms: 0.85},
  card_notice: {eye: 'wide', lx: 0.6, by: -9, m: 'line'}, scratch_hmm: {eye: 'alm', ly: -0.5, bl: -13, br: 5, m: 'wavy'}, hope_glance: {eye: 'wide', by: -9, ba: -8, m: 'smile', cheek: 0.8, sparkle: 0.42}, hug_give: {eye: 'shut', by: -5, m: 'smile', cheek: 0.9}, hug_surprise: {eye: 'wide', by: -14, m: 'oh', cheek: 0.8}, hug_melt: {eye: 'happy', by: -8, m: 'smile', ms: 1.1, cheek: 1},
  stroked_bliss: {eye: 'shut', by: -8, m: 'smile', ms: 1.15, cheek: 1}, stroke_tender: {eye: 'half', by: -7, m: 'smile', cheek: 0.7}, whisper_love: {eye: 'half', lx: 0.5, by: -8, m: 'talk', ms: 0.75, cheek: 0.9}, drift_lids: {eye: 'tired', o: 0.7, by: -3, m: 'smile', cheek: 0.8}, drift_smile: {eye: 'shut', by: -4, m: 'smile', cheek: 0.9}, nestle_glad: {eye: 'shut', by: -7, m: 'smile', cheek: 1},
  cozy_him: {eye: 'shut', by: -5, m: 'smile', cheek: 0.8}, cozy_her: {eye: 'happy', by: -7, m: 'smile', cheek: 1}, tick_smile: {eye: 'alm', by: -8, m: 'smile', cheek: 0.8}, tick_cheer: {eye: 'happy', by: -11, m: 'open', cheek: 1}, snore_in: {eye: 'shut', by: 2, m: 'gape', ms: 1.05, cheek: 0.7}, snore_out: {eye: 'shut', by: -4, m: 'breathe', cheek: 0.7}, tuck_amused: {eye: 'happy', by: -9, m: 'grin', cheek: 0.9}, lean_peace: {eye: 'shut', by: -7, m: 'smile', ms: 1.1, cheek: 1},
} satisfies Record<string, Expr>;
export type ExprName = keyof typeof EXPR;

const Eyeball: React.FC<{e: Expr; s: number; bl: number; lx: number; ly: number; id: string; her?: boolean; skin: string}> = ({e, s, bl, lx, ly, id, her, skin}) => {
  const st = {fill: 'none', stroke: C.ink, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const}, lash = her ? <path d={`M${s * 24},-5 l${s * 9},-8 M${s * 20},-11 l${s * 6},-9`} {...st} strokeWidth={4.5} /> : null;
  if (e.eye === 'shut') return <g><path d="M-22,1 Q0,14 22,1" {...st} strokeWidth={7} />{her ? <path d={`M${s * 21},3 l${s * 8},5`} {...st} strokeWidth={4.5} /> : null}</g>;
  if (e.eye === 'happy') return <g><path d="M-21,7 Q0,-17 21,7" {...st} strokeWidth={7.5} />{lash}</g>;
  if (e.eye === 'squint') return <path d={s < 0 ? 'M-18,-12 L17,1 L-18,13' : 'M18,-12 L-17,1 L18,13'} {...st} strokeWidth={7} />;
  const open = (e.o ?? 1) * (1 - bl), wide = e.eye === 'wide'; if (open < 0.2) return <path d="M-21,2 Q0,10 21,2" {...st} strokeWidth={7} />;
  const w = wide ? 25 : 24, h = (wide ? 26 : 17.5) * open, inn = -s; // inn = sisi dalam
  const d = wide ? `M${-w},0 C${-w},${-h * 1.3} ${w},${-h * 1.3} ${w},0 C${w},${h * 1.2} ${-w},${h * 1.2} ${-w},0Z` : `M${inn * w},5 C${inn * w * 0.6},${-h * 1.15} ${-inn * w * 0.5},${-h * 1.45} ${-inn * (w + 3)},-4 C${-inn * w * 0.6},${h * 1.05} ${inn * w * 0.5},${h * 1.1} ${inn * w},5Z`;
  const r = (wide ? 13 : 13.5) * (e.pp ?? 1), cx = lx * 9, cy = ly * 5.5 + (wide ? 0 : -1);
  const lid = e.eye === 'half' || e.eye === 'tired' ? <rect x={-40} y={-50} width={80} height={49} fill={skin} /> : e.eye === 'glare' ? <path d={s < 0 ? 'M-40,-50H40V2L-40,-16Z' : 'M40,-50H-40V2L40,-16Z'} fill={skin} /> : null;
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath><path d={d} fill="#FBFAF6" />
      <g clipPath={`url(#${id})`}><path d={d} fill="#C9CBD6" transform="translate(0,-17)" opacity={0.45} /><circle cx={cx} cy={cy} r={r} fill="#4A2C1C" /><circle cx={cx} cy={cy} r={r * 0.58} fill="#170D0B" /><circle cx={cx + 4.5} cy={cy - 5} r={4.2 * (e.pp ?? 1)} fill="#fff" />{lid}</g>
      {e.eye === 'half' || e.eye === 'tired' ? <path d="M-26,-1 Q0,-4 26,-1" {...st} strokeWidth={6.5} /> : e.eye === 'glare' ? <path d={s < 0 ? 'M-26,-13L25,0' : 'M26,-13L-25,0'} {...st} strokeWidth={7} /> : wide ? <path d={`M${-w},-2 C${-w},${-h * 1.3} ${w},${-h * 1.3} ${w},-2`} {...st} strokeWidth={5} /> : <path d={`M${inn * w},4 C${inn * w * 0.6},${-h * 1.15} ${-inn * w * 0.5},${-h * 1.45} ${-inn * (w + 4)},-5`} {...st} strokeWidth={6.5} />}
      {lash}
    </g>
  );
};
const MOUTH = '#7A2430', TONG = '#E07A74';
const MouthG: React.FC<{m: Mouth; s: number; t: number; her?: boolean}> = ({m, s, t, her}) => {
  const st = {fill: 'none', stroke: her ? '#B4474E' : '#7B3B34', strokeWidth: 6.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const g = () => { switch (m) {
    case 'line': return <path d="M-15,0H15" {...st} />; case 'smile': return <path d="M-22,-4Q0,15 22,-4" {...st} />; case 'frown': return <path d="M-19,7Q0,-9 19,7" {...st} />;
    case 'smirk': return <path d="M-19,4Q6,10 22,-8M22,-8q5,-1 6,-5" {...st} />; case 'firm': return <g><path d="M-18,1Q0,-4 18,1" {...st} /><path d="M-7,13h14" {...st} stroke={C.skinLo} strokeWidth={5} /></g>;
    case 'wavy': return <path d="M-22,2q7,-9 14,0t14,0t14,-1" {...st} />;
    case 'grin': return <g><path d="M-29,-9Q0,1 29,-9Q26,19 0,20Q-26,19 -29,-9Z" fill={MOUTH} /><path d="M-27,-8Q0,2 27,-8Q26,3 22,6Q0,12 -22,6Q-26,3 -27,-8Z" fill="#fff" /></g>;
    case 'grit': return <g><path d="M-27,-9Q0,-14 27,-9Q30,12 0,14Q-30,12 -27,-9Z" fill={MOUTH} /><path d="M-23,-7Q0,-11 23,-7Q25,9 0,10Q-25,9 -23,-7Z" fill="#fff" /><path d="M-24,1H24M-11,-9V10M0,-10V11M11,-9V10" stroke="#C9A9A4" strokeWidth={2.5} /></g>;
    case 'open': return <g><path d="M-25,-8H25C24,18 14,26 0,26C-14,26 -24,18 -25,-8Z" fill={MOUTH} /><path d="M-21,-8H21L19,0H-19Z" fill="#fff" /><path d="M-13,20Q0,8 13,20Q0,28 -13,20Z" fill={TONG} /></g>;
    case 'talk': { const o = 0.55 + 0.45 * Math.abs(Math.sin(t * 0.42) * Math.sin(t * 0.17 + 1)); return <g transform={`scale(1,${o})`}><path d="M-21,-8Q0,-12 21,-8Q22,18 0,20Q-22,18 -21,-8Z" fill={MOUTH} /><path d="M-17,-8Q0,-11 17,-8L15,-1H-15Z" fill="#fff" /><path d="M-11,15Q0,5 11,15Q0,21 -11,15Z" fill={TONG} /></g>; }
    case 'gape': return <g><path d="M-17,-10C-14,-20 14,-20 17,-10C22,14 14,28 0,28C-14,28 -22,14 -17,-10Z" fill={MOUTH} /><path d="M-11,22Q0,10 11,22Q0,30 -11,22Z" fill={TONG} /></g>;
    case 'oh': return <g><ellipse rx={12} ry={14} fill={MOUTH} /><ellipse cy={7} rx={7} ry={5} fill={TONG} /></g>;
    case 'yawn': { const o = 0.8 + 0.2 * Math.sin(t * 0.12); return <g transform={`scale(1,${o})`}><ellipse cy={6} rx={23} ry={31} fill={MOUTH} /><path d="M-15,-15Q0,-27 15,-15Q0,-9 -15,-15Z" fill="#fff" /><ellipse cy={26} rx={14} ry={9} fill={TONG} /></g>; }
    case 'chew': { const o = Math.sin(t * 0.36); return <g transform={`translate(${o * 4},${Math.abs(o) * 3})`}><path d="M-15,0Q0,5 15,0" {...st} /></g>; }
    case 'breathe': { const o = 0.7 + 0.3 * Math.sin(t * 0.1); return <ellipse rx={7 * o} ry={6 * o} fill={MOUTH} />; }
  } };
  return <g transform={`scale(${s})`}>{g()}</g>;
};
export const HAIR_M = 'M-103,18C-117,-8 -139,-66 -127,-118C-118,-158 -84,-186 -50,-186C-36,-204 10,-214 52,-204C62,-212 80,-208 86,-196C122,-180 140,-142 136,-98C133,-54 120,-20 104,18L95,10C97,-14 95,-34 86,-54C62,-46 22,-56 -4,-86C-4,-74 0,-66 8,-58C-22,-66 -42,-88 -47,-114C-54,-86 -72,-62 -90,-50C-94,-32 -96,-12 -95,10Z';
const FACE_M = 'M-97,-44C-104,14 -94,60 -66,94C-46,118 -20,131 0,131C20,131 46,118 66,94C94,60 104,14 97,-44C92,-156 -92,-156 -97,-44Z', FACE_F = 'M-94,-44C-100,14 -90,58 -62,92C-42,114 -18,126 0,126C18,126 42,114 62,92C90,58 100,14 94,-44C90,-150 -90,-150 -94,-44Z';
const HAIR_F_BACK = 'M0,-192C82,-196 134,-142 136,-62C139,14 146,72 140,132C137,158 116,168 88,164C40,158 -40,158 -88,164C-116,168 -137,158 -140,132C-146,72 -139,14 -136,-62C-134,-142 -82,-196 0,-192Z';
const HAIR_F = 'M-96,30C-126,-30 -132,-104 -96,-152C-66,-190 -20,-198 14,-194C72,-190 122,-152 126,-86C128,-40 118,0 98,32C100,-10 92,-52 66,-84C44,-108 28,-120 18,-134C4,-100 -40,-62 -80,-46C-92,-22 -96,4 -96,30Z';
export type HeadProps = {e: Expr; t: number; blink: number; turn: number; nod: number; look: P; lit: number; id: string; her?: boolean; back?: boolean; mess?: number}; type P = [number, number];
export const Head: React.FC<HeadProps> = ({e, t, blink, turn, nod, look, lit, id, her, back, mess = 0}) => {
  const FACE = her ? FACE_F : FACE_M, tx = turn * 25, ny = nod * 13, sk = C.skin;
  if (back) return <g>{[-1, 1].map((q) => <g key={q} transform={`translate(${q * 102},8)`}><ellipse rx={16} ry={25} fill={C.skinLo} /></g>)}<path d="M-96,-20C-98,50 -70,104 -46,118H46C70,104 98,50 96,-20Z" fill={C.skinLo} /><path d="M-104,40C-134,-20 -142,-104 -112,-148C-84,-190 -30,-204 8,-204C70,-206 122,-176 134,-112C140,-60 126,0 104,42C84,76 60,86 44,92C40,82 30,88 22,98C10,88 -8,88 -18,100C-26,88 -38,86 -48,92C-68,84 -90,70 -104,40Z" fill={C.hair} /><path d={lit > 0 ? 'M20,-186C74,-186 112,-150 118,-96C98,-138 62,-160 20,-186Z' : 'M-20,-186C-74,-186 -104,-150 -112,-96C-94,-138 -62,-160 -20,-186Z'} fill={C.hairHi} opacity={0.8} /><path d="M6,-200C-8,-150 -10,-90 4,-40M54,-184C62,-130 56,-80 48,-30M-48,-180C-66,-130 -62,-80 -50,-20" stroke={C.hairMid} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
  const brow = (s: number) => { const y = -38 + (e.by ?? 0) + (s < 0 ? e.bl ?? 0 : e.br ?? 0), a = (e.ba ?? 0) * -s; return <g key={s} transform={`translate(${s * 45},${y}) rotate(${a})`}><path d={her ? `M${-s * 21},3Q${s * 2},-9 ${s * 25},2` : `M${-s * 25},5C${-s * 10},-8 ${s * 12},-10 ${s * 30},3C${s * 14},0 ${-s * 8},4 ${-s * 24},11Z`} fill={her ? 'none' : C.brow} stroke={C.brow} strokeWidth={her ? 7 : 5} strokeLinecap="round" strokeLinejoin="round" /></g>; };
  return (
    <g>
      {her ? <g transform={`translate(${-turn * 6},0)`}><path d={HAIR_F_BACK} fill={C.hair} /><path d="M-120,40C-124,80 -124,112 -118,140M120,40C124,80 124,112 118,140" stroke={C.hairMid} strokeWidth={9} fill="none" strokeLinecap="round" /></g> : null}
      {[-1, 1].map((q) => <g key={q} transform={`translate(${q * 98 - turn * 13},${12 - nod * 6}) scale(${1 - Math.max(0, q * turn) * 0.55},1)`}><ellipse rx={18} ry={26} fill={C.skinLo} /><ellipse cx={q * 1} cy={-1} rx={13} ry={20} fill={sk} /><path d={`M${q * 4},-9q${q * 5},9 ${-q * 2},17`} stroke={C.skinLo} strokeWidth={4.5} fill="none" strokeLinecap="round" /></g>)}
      <clipPath id={`${id}f`}><path d={FACE} /></clipPath>
      <path d={FACE} fill={sk} />
      <g clipPath={`url(#${id}f)`}>
        <path d={`M${-lit * 130},-130H${-lit * 60}C${-lit * 78},-20 ${-lit * 66},60 ${lit * 6},140H${-lit * 130}Z`} fill={C.skinLo} opacity={0.55} />
        <path d="M-110,-120H110V-22C96,-44 90,-40 80,-34C52,-34 24,-40 2,-58C-18,-50 -40,-66 -48,-92C-60,-60 -78,-38 -110,-24Z" fill={C.skinLo} opacity={0.75} transform={`translate(${tx * 0.35},${ny * 0.5})`} />
        {e.flush ? <path d={FACE} fill="#E0392B" opacity={0.42 * e.flush} /> : null}{e.pale ? <path d={FACE} fill="#8E95A3" opacity={0.42 * e.pale} /> : null}
      </g>
      <g transform={`translate(${tx},${ny})`}>
        {[-1, 1].map((q) => <ellipse key={q} cx={q * 62} cy={46} rx={18} ry={11} fill={C.cheek} opacity={0.34 * (e.cheek ?? 0.35) + (e.flush ?? 0) * 0.2} />)}
        {e.bag ? [-1, 1].map((q) => <path key={q} d={`M${q * 43 - 19},21Q${q * 43},32 ${q * 43 + 19},20`} stroke="#B07A62" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75 * e.bag!} />) : null}
        {[-1, 1].map((q) => <g key={q} transform={`translate(${q * 43},4) scale(${1 - Math.max(0, q * turn) * 0.16},1)`}><Eyeball e={e.wink === q ? {...e, eye: 'shut'} : e} s={q} bl={blink} lx={clamp((e.lx ?? 0) + look[0], -1, 1)} ly={clamp((e.ly ?? 0) + look[1], -1, 1)} id={`${id}e${q}`} her={her} skin={sk} /></g>)}
        {brow(-1)}{brow(1)}
        {e.sparkle ? [-1, 1].map((q) => <path key={q} transform={`translate(${q * 43 + 6},-2) scale(${0.3 * e.sparkle!})`} d="M0,-30C3,-8 8,-3 30,0C8,3 3,8 0,30C-3,8 -8,3 -30,0C-8,-3 -3,-8 0,-30Z" fill="#fff" />) : null}
        <path d={`M${lit * 3},30C${lit * 13},40 ${lit * 11},50 ${lit * -1},50`} stroke={C.skinLo} strokeWidth={6.5} fill="none" strokeLinecap="round" />
        <g transform={`translate(${(e.mx ?? 0) + turn * 3},82)`}><MouthG m={e.m} s={(e.ms ?? 1) * (her ? 0.9 : 1)} t={t} her={her} /></g>
      </g>
      {her ? <g transform={`translate(${tx * 0.4},${ny * 0.4})`}><path d={HAIR_F} fill={C.hair} />{mess ? <path d="M-10,-192C-22,-214 -18,-230 -4,-242C0,-224 10,-210 26,-196ZM60,-184C76,-204 92,-208 108,-202C98,-192 94,-180 94,-166ZM-88,-160C-110,-172 -124,-170 -134,-158C-120,-156 -108,-148 -100,-134Z" fill={C.hair} transform={`scale(${0.74 + 0.26 * mess})`} /> : null}<path d={lit > 0 ? 'M30,-172C76,-166 104,-134 108,-92C90,-126 64,-146 30,-172Z' : 'M-24,-178C-66,-174 -96,-142 -102,-100C-84,-134 -58,-154 -24,-178Z'} fill={C.hairHi} /></g> : (
        <g transform={`translate(${tx * 0.4},${ny * 0.45})`}><path d={HAIR_M} fill={C.hair} /><path d="M-32,-168C14,-192 80,-186 110,-136C120,-116 118,-96 112,-80C104,-126 52,-160 -32,-168Z" fill={C.hairHi} opacity={0.9} /><path d="M-114,-104C-110,-138 -88,-162 -62,-168C-84,-150 -98,-128 -104,-94Z" fill={C.hairHi} opacity={0.7} /><path d="M14,-104C40,-88 66,-84 86,-88M-40,-150C-46,-138 -48,-126 -47,-114" stroke={C.hairMid} strokeWidth={7} fill="none" strokeLinecap="round" />{mess ? <path d="M-70,-172C-92,-196 -96,-214 -88,-232C-74,-216 -58,-200 -40,-190ZM-26,-192C-34,-222 -26,-240 -8,-252C-6,-232 4,-212 22,-198ZM46,-200C58,-226 78,-236 98,-234C88,-220 86,-204 90,-186ZM112,-150C134,-158 148,-154 158,-142C142,-138 130,-128 122,-114ZM-118,-120C-140,-128 -152,-122 -160,-108C-146,-108 -134,-100 -124,-88Z" fill={C.hair} transform={`scale(${0.74 + 0.26 * mess})`} /> : null}</g>)}
      {e.sweat ? <g opacity={e.sweat}>{[[84, -50, 0], [-92, -16, 17]].map(([x, y, o], i) => { const u = ((t + o * 1) % 34) / 34; return <path key={i} transform={`translate(${x + tx * 0.5},${y + u * 34}) scale(${0.9 - u * 0.2})`} opacity={u > 0.82 ? (1 - u) * 5.5 : 1} d="M0,-14C8,-2 10,4 10,9A10,10 0 0 1 -10,9C-10,4 -8,-2 0,-14Z" fill="#A8DDF4" />; })}</g> : null}
    </g>
  );
};
