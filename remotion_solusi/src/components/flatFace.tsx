// Wajah flat gaya referensi untuk suami & istri (fem = alis tipis + bulu mata + bibir): 38 ekspresi BARU, dinamai per kalimat.
// Koordinat kepala: pusat wajah (0,0), dagu y=166, puncak rambut y≈-262.
import React from 'react';
import {C, INK, clamp, lerp} from '../theme';

export type Eye = 'almond' | 'heart' | 'smile' | 'tired' | 'wide' | 'squeeze' | 'closed' | 'half' | 'spiral' | 'screen' | 'smirkeye' | 'glare' | 'sparkle' | 'empty' | 'teary';
export type Mouth = 'flat' | 'smile' | 'laugh' | 'grin' | 'frown' | 'wavy' | 'o' | 'yawn' | 'clench' | 'smirk' | 'pout' | 'sigh' | 'drool' | 'lipbite' | 'beam' | 'firm' | 'ask' | 'cheese' | 'shout' | 'agape' | 'sleep';
export type Expr = {
  eye: Eye; o?: number; pupil?: number; lx?: number; ly?: number;           // bukaan mata, skala pupil, arah lirikan
  by?: number; ba?: number; bl?: number; br?: number;                         // alis: naik(-)/turun, sudut dalam(+ = marah, - = sedih), offset kiri/kanan
  mouth: Mouth; ms?: number; cheek?: number; sweat?: number; bag?: number; blue?: number; tear?: number; vein?: number;
};
export const EXPR: Record<string, Expr> = {
  // suami, urut kalimat
  altar_awkward_smile: {eye: 'almond', o: 1.05, lx: -0.7, ly: 0.5, by: -12, ba: -12, mouth: 'grin', cheek: 1, sweat: 1},
  cake_side_glance: {eye: 'half', lx: 1, ly: 0.8, by: 0, ba: -10, br: -10, mouth: 'lipbite', cheek: 0.8, sweat: 1},
  cocky_sure: {eye: 'smile', by: -14, ba: 8, bl: -8, br: 4, mouth: 'beam', cheek: 1},
  sofa_drained: {eye: 'tired', ly: 0.9, by: 6, ba: -12, mouth: 'sigh', cheek: 0.55, bag: 1},
  dont_care_flat: {eye: 'half', lx: 0.5, by: 2, ba: 4, br: -10, mouth: 'firm', cheek: 0.5},
  pulled_in_glow: {eye: 'screen', lx: 0.6, ly: 0.5, by: -4, ba: -4, mouth: 'ask', cheek: 0.8, bag: 0.5},
  midnight_grin: {eye: 'smirkeye', lx: 0.7, ly: 0.5, by: -4, ba: 12, mouth: 'cheese', cheek: 1},
  crushed_load: {eye: 'squeeze', by: 6, ba: -20, mouth: 'clench', ms: 1.1, cheek: 0.9, sweat: 1},
  guarded_glare: {eye: 'half', lx: -0.9, by: 8, ba: 20, mouth: 'pout', cheek: 0.6, blue: 0.35},
  barking_mad: {eye: 'glare', lx: -0.5, by: 12, ba: 30, mouth: 'shout', cheek: 1, vein: 1},
  hiding_tense: {eye: 'wide', pupil: 0.62, lx: -0.9, by: -14, ba: -14, mouth: 'wavy', cheek: 0.7, sweat: 1},
  bedside_unsure: {eye: 'almond', lx: 0.8, ly: 0.2, by: -4, ba: -16, mouth: 'wavy', ms: 0.8, cheek: 0.6, sweat: 0.6},
  gauge_hopeful: {eye: 'sparkle', lx: 0.6, ly: -0.5, by: -16, ba: -6, mouth: 'beam', cheek: 1},
  gauge_stunned: {eye: 'wide', pupil: 0.5, lx: 0.5, by: -28, ba: -8, mouth: 'agape', cheek: 0.6, blue: 0.5},
  swipe_hooked: {eye: 'screen', ly: 0.8, by: -10, ba: -2, mouth: 'drool', cheek: 1, bag: 0.7},
  ceiling_frustrated: {eye: 'half', ly: -0.8, by: -2, ba: -26, mouth: 'clench', ms: 0.9, cheek: 0.7, sweat: 1, bag: 0.7},
  drifted_empty: {eye: 'empty', lx: 0.9, ly: 0.2, by: 0, ba: -10, mouth: 'flat', ms: 0.8, cheek: 0.35, bag: 0.8},
  brush_off: {eye: 'closed', by: -16, ba: 2, bl: -4, mouth: 'pout', cheek: 0.5},
  waking_up_aware: {eye: 'almond', o: 1.1, ly: -0.8, by: -4, ba: 12, mouth: 'firm', cheek: 0.6},
  dawn_hopeful: {eye: 'sparkle', lx: -0.2, ly: -0.2, by: -12, ba: -8, mouth: 'smile', ms: 1.2, cheek: 1},
  // istri, urut kalimat
  bridal_glow: {eye: 'smile', by: -8, ba: -4, mouth: 'smile', ms: 1.15, cheek: 1},
  cake_joy: {eye: 'smile', by: -12, ba: -4, mouth: 'laugh', ms: 0.92, cheek: 1},
  trusting_bride: {eye: 'sparkle', lx: -0.6, by: -10, ba: -8, mouth: 'smile', cheek: 1},
  asleep_soft: {eye: 'closed', by: -2, ba: -4, mouth: 'sleep', cheek: 0.9},
  door_concern: {eye: 'almond', lx: 0.6, by: -6, ba: -16, mouth: 'ask', cheek: 0.7},
  door_startled: {eye: 'wide', pupil: 0.7, lx: 0.5, by: -24, ba: -12, mouth: 'o', ms: 1.05, cheek: 0.7},
  understanding_soft: {eye: 'almond', lx: 0.5, ly: -0.8, by: -8, ba: -12, mouth: 'smile', ms: 0.9, cheek: 0.8},
  bed_confused: {eye: 'almond', lx: -0.8, by: -4, ba: -12, bl: -10, br: 4, mouth: 'wavy', ms: 0.75, cheek: 0.6},
  bed_sorrow: {eye: 'teary', lx: -0.8, by: 0, ba: -24, mouth: 'frown', ms: 0.9, cheek: 0.6},
  umbrella_sad: {eye: 'half', ly: 1, by: 0, ba: -26, mouth: 'frown', ms: 0.85, cheek: 0.5, blue: 0.35},
  glassy_tears: {eye: 'teary', ly: 0.8, by: -2, ba: -28, mouth: 'wavy', ms: 0.8, cheek: 0.8, tear: 1},
  heart_wounded: {eye: 'squeeze', by: 2, ba: -28, mouth: 'wavy', cheek: 0.8, tear: 1},
  mirror_doubt: {eye: 'teary', lx: 0.8, by: 0, ba: -22, mouth: 'frown', ms: 0.75, cheek: 0.5},
  card_quiet: {eye: 'half', ly: 0.9, by: 0, ba: -20, mouth: 'ask', ms: 0.8, cheek: 0.5},
  self_blame: {eye: 'teary', ly: 0.6, by: -2, ba: -26, mouth: 'pout', cheek: 0.8, tear: 0.6},
  realize_unfair: {eye: 'almond', o: 1.12, lx: 0.7, ly: -0.3, by: -12, ba: -6, bl: -8, br: 6, mouth: 'ask', cheek: 0.6},
  stand_firm: {eye: 'almond', o: 1.05, by: 2, ba: 16, mouth: 'firm', cheek: 0.6},
  sunrise_calm: {eye: 'sparkle', lx: -0.7, ly: -0.5, by: -8, ba: -8, mouth: 'smile', cheek: 1},
};
export type ExprName = keyof typeof EXPR;

const S = {fill: 'none', stroke: INK, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

const EyeShape: React.FC<{e: Expr; side: number; blink: number; id: string; lx: number; ly: number; f: number}> = ({e, side, blink, id, lx, ly, f}) => {
  const open = (e.o ?? 1) * (1 - blink);
  if (e.eye === 'heart') {
    const s = (1 + 0.07 * Math.sin(f * 0.35)) * (1 - blink * 0.7);
    return <g transform={`rotate(${side * 6}) scale(${s})`}><path d="M0,30 C-46,2 -34,-34 -12,-28 C-4,-26 0,-19 0,-14 C0,-19 4,-26 12,-28 C34,-34 46,2 0,30Z" fill="#FF5D78" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M-18,-14 q4,-7 10,-6" stroke="#FFD0D8" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
  }
  if (e.eye === 'smile') return <path d="M-27,9 Q0,-24 27,9" {...S} strokeWidth={10} />;
  if (e.eye === 'closed') return <g><path d="M-27,-1 Q0,16 27,-1" {...S} strokeWidth={9.5} /><path d={`M${side * 25},0 l${side * 9},-5`} {...S} strokeWidth={7} /></g>;
  if (e.eye === 'squeeze') return <path d={side < 0 ? 'M-22,-15 L20,1 L-22,17' : 'M22,-15 L-20,1 L22,17'} {...S} strokeWidth={9.5} />;
  if (e.eye === 'spiral') {
    let d = ''; for (let i = 0; i <= 40; i++) { const a = i * 0.36 + f * 0.09 * side, r = 3 + i * 0.58; d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }
    return <g><circle r={29} fill="#fff" stroke={INK} strokeWidth={7} /><path d={d} {...S} strokeWidth={5} /></g>;
  }
  const bag = e.bag ? <path d={`M-20,${26} Q0,${35} 20,${25}`} fill="none" stroke={C.skinLo} strokeWidth={6} strokeLinecap="round" opacity={e.bag} /> : null;
  if (e.eye === 'tired') return <g>{bag}<path d="M-28,-1 L28,-1" {...S} strokeWidth={10} /><path d={`M${-13 + lx * 8},4 a13,10 0 0 0 26,0`} fill={INK} transform={`translate(0,0) scale(1,${1 - blink})`} /><path d={`M${side * 27},-1 l${side * 9},5`} {...S} strokeWidth={7} /></g>;
  if (e.eye === 'smirkeye') return <g>{bag}<path d="M-30,6 Q0,-26 30,6 Q0,-6 -30,6Z" fill={INK} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M-18,18 Q0,10 18,18" {...S} strokeWidth={5} stroke={C.skinLo} /></g>;
  // almond / wide / half + varian (screen = pantulan layar pink, sparkle = berbinar, teary = berkaca, glare = melotot marah, empty = kosong)
  const wide = e.eye === 'wide' || e.eye === 'screen' || e.eye === 'glare', half = e.eye === 'half' || e.eye === 'empty', big = e.eye === 'sparkle' || e.eye === 'teary';
  const h = (wide ? 30 : big ? 27 : 21) * clamp(open, 0.04, 1.3), w = wide ? 30 : 31;
  if (open < 0.16) return <g>{bag}<path d="M-28,3 Q0,12 28,3" {...S} strokeWidth={9} /></g>;
  const top = wide ? `M${-w},0 C${-w},${-h * 1.3} ${w},${-h * 1.3} ${w},0` : side < 0
    ? `M${-w - 4},-4 C${-w * 0.6},${-h * 1.35} ${w * 0.55},${-h * 1.25} ${w - 2},4` : `M${-w + 2},4 C${-w * 0.55},${-h * 1.25} ${w * 0.6},${-h * 1.35} ${w + 4},-4`;
  const bot = wide ? `C${w},${h * 1.3} ${-w},${h * 1.3} ${-w},0Z` : side < 0
    ? `C${w * 0.5},${h * 0.95} ${-w * 0.5},${h * 1.0} ${-w - 4},-4Z` : `C${w * 0.5},${h * 1.0} ${-w * 0.5},${h * 0.95} ${-w + 2},4Z`;
  const pr = (big ? 19 : wide ? 14 : 14.5) * (e.pupil ?? 1);
  return (
    <g>
      {bag}
      <clipPath id={id}><path d={top + bot} /></clipPath>
      <path d={top + bot} fill="#fff" stroke={wide ? INK : C.skinLo} strokeWidth={wide ? 7 : 3} />
      <g clipPath={`url(#${id})`}>
        <circle cx={lx * 11} cy={ly * 7 + (wide ? 0 : 1)} r={pr} fill="#2B1A14" /><circle cx={lx * 11} cy={ly * 7 + (wide ? 0 : 1)} r={pr * 0.55} fill="#0B0708" />
        {e.eye === 'empty' ? null : <circle cx={lx * 11 + (big ? 6 : 5)} cy={ly * 7 - (big ? 8 : 5)} r={(big ? 6.4 : 4.6) * (e.pupil ?? 1)} fill="#fff" />}
        {big ? <circle cx={lx * 11 - 7} cy={ly * 7 + 8} r={3.6} fill="#fff" /> : null}
        {e.eye === 'screen' ? <g transform={`translate(${lx * 11},${ly * 7})`}><rect x={-7} y={-11} width={14} height={20} rx={3} fill="#FF7DB0" /><path d="M-7,-1 h14" stroke={INK} strokeWidth={4} /></g> : null}
        {e.eye === 'teary' ? <path d={`M-40,${12 + Math.sin(f * 0.13) * 1.5} Q-18,6 0,12 T40,12 V40 H-40Z`} fill="#A9E4FF" opacity={0.8} /> : null}
        {half ? <rect x={-50} y={-50} width={100} height={46} fill={C.skin} /> : null}{e.eye === 'glare' ? <path d={side < 0 ? 'M-50,-50 H50 V4 L-50,-26Z' : 'M50,-50 H-50 V4 L50,-26Z'} fill={C.skin} /> : null}
      </g>
      {half ? <path d={side < 0 ? 'M-34,-4 Q0,-9 29,0' : 'M-29,0 Q0,-9 34,-4'} {...S} strokeWidth={9} /> : e.eye === 'glare' ? <path d={side < 0 ? 'M-34,-22 L32,-1' : 'M34,-22 L-32,-1'} {...S} strokeWidth={9} /> : wide ? null : <path d={top} {...S} strokeWidth={8.5} />}
    </g>
  );
};

const MouthShape: React.FC<{m: Mouth; s: number; f: number}> = ({m, s, f}) => {
  const dark = '#5A1524', tongue = '#F0787E';
  const st = {stroke: INK, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const body = () => {
    switch (m) {
      case 'flat': return <path d="M-20,0 H20" {...st} fill="none" />;
      case 'smile': return <path d="M-26,-5 Q0,19 26,-5" {...st} fill="none" />;
      case 'smirk': return <g><path d="M-22,4 Q6,13 28,-10" {...st} fill="none" /><path d="M28,-10 q7,-1 8,-7" {...st} strokeWidth={5.5} fill="none" /></g>;
      case 'laugh': return <g><path d="M-36,-12 H36 C34,26 18,38 0,38 C-18,38 -34,26 -36,-12Z" fill={dark} {...st} /><path d="M-31,-9 H31 L29,3 H-29Z" fill="#fff" /><path d="M-18,29 Q0,14 18,29 Q0,41 -18,29Z" fill={tongue} /></g>;
      case 'grin': return <g><path d="M-38,-10 Q0,2 38,-10 Q36,20 0,22 Q-36,20 -38,-10Z" fill="#fff" {...st} /><path d="M-34,5 Q0,14 34,5 M-14,-4 V19 M14,-4 V19" stroke={INK} strokeWidth={3} fill="none" opacity={0.55} /></g>;
      case 'frown': return <path d="M-24,9 Q0,-14 24,9" {...st} fill="none" />;
      case 'pout': return <g><path d="M-14,5 Q0,-10 14,5" {...st} fill="none" /><path d="M-6,15 h12" stroke={C.skinLo} strokeWidth={5} strokeLinecap="round" /></g>;
      case 'wavy': return <path d="M-34,3 Q-25,-12 -15,2 T4,2 T22,2 T36,-3" {...st} fill="none" />;
      case 'o': return <g><ellipse cy={6} rx={18} ry={23} fill={dark} {...st} /><ellipse cy={18} rx={10} ry={8} fill={tongue} /></g>;
      case 'yawn': return <g><path d="M-40,2 C-42,-34 42,-34 40,2 C40,52 24,64 0,64 C-24,64 -40,52 -40,2Z" fill={dark} {...st} transform={`scale(1,${1 + 0.05 * Math.sin(f * 0.14)})`} /><path d="M-26,-17 Q0,-27 26,-17 L22,-9 Q0,-15 -22,-9Z" fill="#fff" /><path d="M-24,48 Q0,18 24,48 Q12,60 0,60 Q-12,60 -24,48Z" fill={tongue} /></g>;
      case 'clench': return <g><rect x={-35} y={-13} width={70} height={28} rx={11} fill="#fff" {...st} /><path d="M-33,1 H33 M-13,-12 V14 M13,-12 V14" stroke={INK} strokeWidth={3.6} /></g>;
      case 'sigh': return <g><path d="M-13,-2 Q0,-14 13,-2 Q12,13 0,14 Q-12,13 -13,-2Z" fill={dark} {...st} strokeWidth={6} /></g>;
      case 'drool': return <g><path d="M-33,-10 Q0,4 33,-10 C32,20 16,32 0,32 C-16,32 -32,20 -33,-10Z" fill={dark} {...st} /><path d="M-16,24 Q0,9 16,24 Q0,34 -16,24Z" fill={tongue} /></g>;
      case 'beam': return <g><path d="M-32,-9 Q0,2 32,-9 C30,20 14,28 0,28 C-14,28 -30,20 -32,-9Z" fill={dark} {...st} /><path d="M-26,-5 Q0,4 26,-5 L24,4 Q0,10 -24,4Z" fill="#fff" /><path d="M-13,22 Q0,10 13,22 Q0,29 -13,22Z" fill={tongue} /></g>;
      case 'firm': return <path d="M-24,2 Q0,-5 24,2" {...st} fill="none" />;
      case 'ask': return <g><path d="M-16,-6 Q0,-13 16,-6 C16,10 8,16 0,16 C-8,16 -16,10 -16,-6Z" fill={dark} {...st} strokeWidth={6} /><path d="M-8,11 Q0,3 8,11 Q0,16 -8,11Z" fill={tongue} /></g>;
      case 'cheese': return <g><path d="M-46,-16 Q0,6 46,-16 Q44,24 0,26 Q-44,24 -46,-16Z" fill="#fff" {...st} /><path d="M-40,5 Q0,18 40,5 M-20,-6 V22 M0,-2 V25 M20,-6 V22" stroke={INK} strokeWidth={3} fill="none" opacity={0.5} /><path d="M-52,-18 q-6,-4 -4,-10 M52,-18 q6,-4 4,-10" {...st} strokeWidth={5} fill="none" /></g>;
      case 'shout': return <g transform={`scale(1,${1 + 0.07 * Math.sin(f * 0.9)})`}><path d="M-34,-20 L34,-20 C48,14 44,48 28,52 H-28 C-44,48 -48,14 -34,-20Z" fill={dark} {...st} strokeWidth={8} /><path d="M-31,-16 H31 L35,-3 H-35Z" fill="#fff" stroke={INK} strokeWidth={3} /><path d="M-26,48 Q0,18 26,48Z" fill={tongue} /><path d="M-24,48 H24" stroke="#fff" strokeWidth={7} /></g>;
      case 'agape': return <g><path d="M-20,-12 C-22,-28 22,-28 20,-12 C28,30 20,54 0,54 C-20,54 -28,30 -20,-12Z" fill={dark} {...st} /><path d="M-13,44 Q0,22 13,44 Q0,54 -13,44Z" fill={tongue} /></g>;
      case 'sleep': return <ellipse rx={8} ry={6.5 + Math.sin(f * 0.07) * 1.6} cy={3} fill={dark} {...st} strokeWidth={5.5} />;
      case 'lipbite': return <g><path d="M-26,-3 Q0,13 26,-5" {...st} fill="none" /><path d="M-9,3 h18 v7 q-9,5 -18,0Z" fill="#fff" stroke={INK} strokeWidth={4} /></g>;
    }
  };
  return <g transform={`scale(${s})`}>{body()}</g>;
};

export const Features: React.FC<{e: Expr; id: string; f: number; turn: number; nod: number; blink: number; look: [number, number]; fem?: boolean}> = ({e, id, f, turn, nod, blink, look, fem}) => {
  const tx = turn * 34, ty = nod * 20;
  const lx = clamp((e.lx ?? 0) + look[0], -1.15, 1.15), ly = clamp((e.ly ?? 0) + look[1], -1.1, 1.1);
  const sx = (s: number) => 1 - Math.max(0, s * turn) * 0.26;
  const by = (e.by ?? 0), ba = e.ba ?? 0;
  const drip = (f % 54) / 54;
  return (
    <g>
      {e.blue ? <g><linearGradient id={`${id}bl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5566B8" stopOpacity={0.62} /><stop offset="1" stopColor="#5566B8" stopOpacity={0} /></linearGradient><path d="M-112,-150 H112 L130,34 H-130Z" fill={`url(#${id}bl)`} opacity={e.blue} /><path d="M-82,-46 V-14 M-60,-50 V-24 M82,-46 V-14 M60,-50 V-24" stroke="#4A58A0" strokeWidth={4} strokeLinecap="round" opacity={0.45 * e.blue} transform={`translate(${turn * 30},0)`} /></g> : null}
      <g transform={`translate(${tx},${ty})`}>
        {[-1, 1].map((s) => (
          <g key={s}>
            <g transform={`translate(${s * 88 * sx(s) - 0},${46})`} opacity={e.cheek ?? 0.5}><ellipse rx={23 * sx(s)} ry={12.5} fill={C.cheek} opacity={0.72} />
              {(e.cheek ?? 0) > 0.85 ? <path d="M-10,5 l5,-11 M0,5 l5,-11 M10,5 l5,-11" stroke="#D9605F" strokeWidth={3.4} strokeLinecap="round" opacity={0.8} /> : null}</g>
            <g transform={`translate(${s * 57 * sx(s)},8) scale(${sx(s)},1)`}><EyeShape e={e} side={s} blink={blink} id={`${id}e${s}`} lx={lx} ly={ly} f={f} />{fem && !/squeeze|closed|smile/.test(e.eye) ? <path d={s < 0 ? 'M-32,-6 l-11,-8 M-27,-14 l-8,-11' : 'M32,-6 l11,-8 M27,-14 l8,-11'} {...S} strokeWidth={6} transform={blink > 0.6 ? 'translate(0,12)' : undefined} /> : fem ? <path d={s < 0 ? 'M-26,4 l-10,-5' : 'M26,4 l10,-5'} {...S} strokeWidth={6} transform={e.eye === 'smile' ? 'translate(0,2)' : undefined} /> : null}</g>
            <g transform={`translate(${s * 58 * sx(s)},${-38 + by + (s < 0 ? e.bl ?? 0 : e.br ?? 0) - blink * -3}) rotate(${s * -ba}) scale(${sx(s) * (fem ? 0.86 : 1)},${fem ? 0.56 : 1})`}>
              <path d={s < 0 ? 'M-32,5 C-22,-9 6,-11 30,-3 C31,4 28,8 24,8 C4,4 -14,4 -28,12Z' : 'M32,5 C22,-9 -6,-11 -30,-3 C-31,4 -28,8 -24,8 C-4,4 14,4 28,12Z'} fill={C.hair} stroke={C.hair} strokeWidth={4} strokeLinejoin="round" />
            </g>
          </g>
        ))}
        <path d={`M${turn * 8 + (turn >= 0 ? 0 : 0)},30 q${turn >= 0 ? 13 : -13},11 ${turn >= 0 ? 1 : -1},17`} fill="none" stroke="#C98A62" strokeWidth={6} strokeLinecap="round" />
        <g transform={`translate(${turn * 6},${92 + (e.mouth === 'yawn' ? -8 : 0)})`}><MouthShape m={e.mouth} s={(e.ms ?? 1) * (fem ? 0.88 : 1)} f={f} />{fem && /smile|flat|frown|pout|firm|wavy|sleep/.test(e.mouth) ? <path d="M-9,15 Q0,20 9,15" stroke={C.lip} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} /> : null}</g>
        {e.vein ? <g transform="translate(-92,-96) scale(1.1)" stroke="#E23B4A" strokeWidth={9} fill="none" strokeLinecap="round"><path d="M-16,-6 q10,2 10,-12 M16,-6 q-10,2 -10,-12 M-16,8 q10,-2 10,12 M16,8 q-10,-2 -10,12" /></g> : null}
        {e.tear ? <g opacity={e.tear}>{[-1, 1].map((s) => { const u = ((f + (s > 0 ? 23 : 0)) % 46) / 46; return <path key={s} transform={`translate(${s * 62},${26 + u * 62}) scale(${u < 0.15 ? u / 0.15 : 1})`} opacity={u > 0.8 ? (1 - u) / 0.2 : 1} d="M0,-13 C9,0 10,6 6,11 C3,14 -3,14 -6,11 C-10,6 -9,0 0,-13Z" fill="#A9E4FF" stroke={INK} strokeWidth={4} />; })}</g> : null}
      </g>
      {e.sweat ? <g transform={`translate(${112 - turn * 10},${lerp(-66, -20, drip)})`} opacity={(e.sweat) * (drip > 0.85 ? (1 - drip) / 0.15 : 1)}><path d="M0,-20 C13,0 15,8 9,16 C4,21 -5,21 -10,16 C-15,8 -11,0 0,-20Z" fill="#9FE2FF" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-4,10 q-3,-4 -1,-9" stroke="#fff" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g> : null}
    </g>
  );
};
