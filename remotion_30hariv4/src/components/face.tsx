// Kepala & ekspresi BARU gaya flat (tanpa outline). Koordinat kepala: pusat wajah (0,0), dagu y=+130, puncak rambut ±-205.
import React from 'react';
import {C, clamp} from '../theme';
export type Eye = 'alm' | 'wide' | 'half' | 'shut' | 'happy' | 'squint' | 'glare' | 'tired';
export type Mouth = 'line' | 'smile' | 'grin' | 'open' | 'yawn' | 'grit' | 'frown' | 'wavy' | 'smirk' | 'oh' | 'firm' | 'chew' | 'breathe' | 'talk' | 'gape';
export type Expr = {eye: Eye; o?: number; pp?: number; lx?: number; ly?: number; by?: number; ba?: number; bl?: number; br?: number; m: Mouth; ms?: number; mx?: number; cheek?: number; sweat?: number; bag?: number; flush?: number; pale?: number; shades?: boolean};
export const EXPR = {
  drawer_resolved: {eye: 'alm', lx: 0.8, ly: 0.7, by: 6, ba: 15, m: 'firm', cheek: 0.4}, first_step_bright: {eye: 'alm', o: 1.1, lx: 0.7, ly: 0.1, by: -9, ba: -2, m: 'smile', ms: 1.2, cheek: 0.6},
  wary_stop: {eye: 'wide', pp: 0.8, ly: 0.2, by: -14, ba: -8, bl: -4, m: 'oh', ms: 0.8, sweat: 0.6}, stumble_shock: {eye: 'wide', pp: 0.55, ly: 0.7, by: -18, ba: -14, m: 'gape', ms: 1.1, sweat: 1},
  splash_awake: {eye: 'alm', o: 1.1, by: 4, ba: 13, m: 'firm', cheek: 0.5}, jitter_itchy: {eye: 'alm', o: 0.95, lx: -0.9, ly: 0.7, by: -4, ba: -16, bl: 6, m: 'wavy', sweat: 1, cheek: 0.3},
  kettle_scowl: {eye: 'glare', lx: 0.9, ly: 0.3, by: 12, ba: 24, m: 'frown', ms: 1.1, flush: 0.45}, helmet_fury: {eye: 'glare', lx: 0.4, ly: 0.7, by: 14, ba: 28, m: 'grit', ms: 1.2, flush: 0.9},
  bulging_awake: {eye: 'wide', pp: 0.62, by: -16, ba: -4, m: 'line', bag: 1}, noon_yawner: {eye: 'shut', by: -8, ba: -12, m: 'yawn', ms: 1.15, bag: 1},
  lured_resist: {eye: 'wide', pp: 0.75, lx: 0.9, ly: 0.6, by: -6, ba: 14, m: 'grit', ms: 0.95, sweat: 1}, temple_calm: {eye: 'alm', o: 0.92, by: -6, ba: 2, bl: -5, m: 'smirk', cheek: 0.5},
  strong_steady: {eye: 'alm', ly: -0.2, by: 7, ba: 16, m: 'grin', cheek: 0.5}, lace_ready: {eye: 'alm', o: 1.05, ly: -0.3, by: -4, ba: 5, m: 'smile', ms: 1.1, cheek: 0.6},
  page_at_ease: {eye: 'half', lx: 0, ly: 1, by: -6, ba: -4, m: 'smile', ms: 0.85, cheek: 0.5}, glow_startle: {eye: 'wide', pp: 0.45, ly: 0.6, by: -24, ba: -6, m: 'gape', ms: 1.15, sweat: 0.7},
  drop_torn: {eye: 'alm', lx: 0.9, ly: -0.7, by: -7, ba: -20, bl: -9, m: 'wavy', ms: 0.9, sweat: 0.6}, line_numb: {eye: 'wide', pp: 0.7, lx: 0.95, ly: -0.2, by: -10, ba: -10, m: 'line', ms: 0.8, pale: 0.5},
  tasteless_float: {eye: 'half', ly: 0.1, by: 0, ba: -4, m: 'chew', pale: 0.7, bag: 0.6}, hover_doubt: {eye: 'alm', o: 1.05, ly: 0.95, by: -4, ba: -20, m: 'wavy', ms: 0.8, sweat: 1},
  one_tap_glint: {eye: 'half', lx: 0.4, ly: 0.8, by: -2, ba: -10, bl: -8, m: 'oh', ms: 0.6, sweat: 0.6}, pulled_panic: {eye: 'wide', pp: 0.5, lx: 0.4, by: -20, ba: -16, m: 'gape', ms: 1.25, sweat: 1},
  hear_me_out: {eye: 'alm', o: 1.05, by: -10, ba: 4, br: -8, m: 'talk', cheek: 0.4}, rope_strain: {eye: 'squint', by: 12, ba: 24, m: 'grit', ms: 1.2, sweat: 1, flush: 0.55},
  bio_invite: {eye: 'alm', o: 1.08, lx: 0.35, by: -10, ba: -2, m: 'grin', ms: 1.1, cheek: 0.7}, note_nodder: {eye: 'half', lx: 0.5, ly: 0.9, by: -4, ba: 8, m: 'smile', ms: 0.8, cheek: 0.4},
  hold_on_there: {eye: 'wide', pp: 0.85, by: -12, ba: 6, m: 'talk', ms: 1.1}, morning_lift: {eye: 'happy', by: -12, ba: -4, m: 'smile', ms: 1.3, cheek: 0.8},
  mist_cleared: {eye: 'alm', o: 1.18, ly: -0.4, by: -12, ba: -4, m: 'smile', ms: 1.15, cheek: 0.7}, locked_in: {eye: 'alm', o: 0.9, ly: 0.7, by: 8, ba: 18, m: 'smirk', cheek: 0.3},
  sound_asleep: {eye: 'shut', by: -4, ba: -6, m: 'breathe', cheek: 0.7}, path_wonder: {eye: 'alm', o: 1.2, lx: 0.9, ly: -0.4, by: -15, ba: -4, m: 'oh', ms: 0.9, cheek: 0.6},
  shades_cocky: {eye: 'alm', shades: true, by: -12, ba: 6, br: -9, m: 'smirk', ms: 1.35, cheek: 0.5}, dust_off_smug: {eye: 'shut', by: -12, ba: -2, m: 'smirk', ms: 1.1, cheek: 0.5},
  calendar_firm: {eye: 'alm', by: 3, ba: 11, m: 'smile', ms: 1.05, cheek: 0.5}, buzz_side_eye: {eye: 'alm', o: 0.88, lx: 1, ly: 0.75, by: 2, ba: 10, bl: -8, m: 'line', ms: 0.9},
  lock_exhale: {eye: 'shut', by: -8, ba: -6, m: 'breathe', ms: 1.25, cheek: 0.6}, paper_overload: {eye: 'squint', by: 6, ba: -14, m: 'frown', ms: 1.1, sweat: 1, bag: 0.8},
  runner_choice: {eye: 'alm', o: 1.1, lx: 0.7, by: 2, ba: 10, m: 'grin', ms: 1.15, cheek: 0.6}, table_warm_him: {eye: 'happy', by: -9, ba: -4, m: 'smile', ms: 1.2, cheek: 0.8}, listening_soft: {eye: 'alm', o: 1, lx: 0.95, by: -7, ba: -6, m: 'smile', ms: 1, cheek: 0.6},
  tape_then_huh: {eye: 'wide', pp: 0.85, lx: 0.4, ly: -0.5, by: -16, ba: -2, m: 'gape', ms: 0.9, cheek: 0.5}, challenge_you: {eye: 'alm', o: 1, by: 6, ba: 15, bl: -8, m: 'smirk', ms: 1.2, cheek: 0.4},
  mind_drift: {eye: 'half', lx: -0.85, ly: 0.35, by: -8, ba: -8, m: 'line', ms: 0.8, cheek: 0.3},
  // pasangan
  her_table_smile: {eye: 'happy', by: -8, ba: -6, m: 'smile', ms: 1.2, cheek: 1}, her_telling_story: {eye: 'alm', o: 1.1, lx: -0.9, by: -10, ba: -6, m: 'talk', ms: 1, cheek: 0.9},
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
export type HeadProps = {e: Expr; t: number; blink: number; turn: number; nod: number; look: P; lit: number; id: string; her?: boolean; back?: boolean; wet?: number}; type P = [number, number];
export const Head: React.FC<HeadProps> = ({e, t, blink, turn, nod, look, lit, id, her, back, wet = 0}) => {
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
        {[-1, 1].map((q) => <g key={q} transform={`translate(${q * 43},4) scale(${1 - Math.max(0, q * turn) * 0.16},1)`}><Eyeball e={e} s={q} bl={blink} lx={clamp((e.lx ?? 0) + look[0], -1, 1)} ly={clamp((e.ly ?? 0) + look[1], -1, 1)} id={`${id}e${q}`} her={her} skin={sk} /></g>)}
        {brow(-1)}{brow(1)}
        {e.shades ? <g><path d="M-78,-14H-8Q-6,30 -40,32Q-76,32 -78,-14ZM8,-14H78Q76,32 40,32Q6,30 8,-14Z" fill="#101117" /><path d="M-96,-12H96" stroke="#101117" strokeWidth={8} strokeLinecap="round" /><path d={`M${-66 + ((t * 5) % 90)},26l18,-36M${22 + ((t * 5) % 40)},26l18,-36`} stroke="#7E88A8" strokeWidth={6} opacity={0.65} /><path d="M-70,-8H-20M18,-8H68" stroke="#3B4058" strokeWidth={5} strokeLinecap="round" /></g> : null}
        <path d={`M${lit * 3},30C${lit * 13},40 ${lit * 11},50 ${lit * -1},50`} stroke={C.skinLo} strokeWidth={6.5} fill="none" strokeLinecap="round" />
        <g transform={`translate(${(e.mx ?? 0) + turn * 3},82)`}><MouthG m={e.m} s={(e.ms ?? 1) * (her ? 0.9 : 1)} t={t} her={her} /></g>
      </g>
      {her ? <g transform={`translate(${tx * 0.4},${ny * 0.4})`}><path d={HAIR_F} fill={C.hair} /><path d={lit > 0 ? 'M30,-172C76,-166 104,-134 108,-92C90,-126 64,-146 30,-172Z' : 'M-24,-178C-66,-174 -96,-142 -102,-100C-84,-134 -58,-154 -24,-178Z'} fill={C.hairHi} /></g> : (
        <g transform={`translate(${tx * 0.4},${ny * 0.45})`}><path d={HAIR_M} fill={C.hair} /><path d="M-32,-168C14,-192 80,-186 110,-136C120,-116 118,-96 112,-80C104,-126 52,-160 -32,-168Z" fill={C.hairHi} opacity={0.9} /><path d="M-114,-104C-110,-138 -88,-162 -62,-168C-84,-150 -98,-128 -104,-94Z" fill={C.hairHi} opacity={0.7} /><path d="M14,-104C40,-88 66,-84 86,-88M-40,-150C-46,-138 -48,-126 -47,-114" stroke={C.hairMid} strokeWidth={7} fill="none" strokeLinecap="round" />{wet ? <path d="M-24,-70l-6,26M20,-62l2,30M64,-54l8,24" stroke={C.hair} strokeWidth={13} strokeLinecap="round" opacity={wet} /> : null}</g>)}
      {e.sweat ? <g opacity={e.sweat}>{[[84, -50, 0], [-92, -16, 17]].map(([x, y, o], i) => { const u = ((t + o * 1) % 34) / 34; return <path key={i} transform={`translate(${x + tx * 0.5},${y + u * 34}) scale(${0.9 - u * 0.2})`} opacity={u > 0.82 ? (1 - u) * 5.5 : 1} d="M0,-14C8,-2 10,4 10,9A10,10 0 0 1 -10,9C-10,4 -8,-2 0,-14Z" fill="#A8DDF4" />; })}</g> : null}
      {wet ? <g fill="#BFE6F5" opacity={wet}>{[[-58, 30], [52, 58], [-30, 108], [70, 8], [10, -20]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y + ((t * 1.6 + i * 9) % 26)}) scale(.6)`} d="M0,-14C8,-2 10,4 10,9A10,10 0 0 1 -10,9C-10,4 -8,-2 0,-14Z" />)}</g> : null}
    </g>
  );
};
