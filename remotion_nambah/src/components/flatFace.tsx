// Wajah flat: mata almond kecil + alis tebal + pipi merah (gaya referensi), ekspresi baru untuk video ini.
// Koordinat kepala: pusat wajah (0,0), dagu y=166, puncak rambut y≈-262.
import React from 'react';
import {C, INK, clamp, lerp} from '../theme';

export type Eye = 'almond' | 'heart' | 'smile' | 'tired' | 'wide' | 'squeeze' | 'closed' | 'half' | 'spiral';
export type Mouth = 'flat' | 'smile' | 'laugh' | 'grin' | 'frown' | 'wavy' | 'o' | 'yawn' | 'clench' | 'smirk' | 'pout' | 'sigh' | 'drool' | 'lipbite';
export type Expr = {
  eye: Eye; o?: number; pupil?: number; lx?: number; ly?: number;           // bukaan mata, skala pupil, arah lirikan
  by?: number; ba?: number; bl?: number; br?: number;                         // alis: naik(-)/turun, sudut dalam(+ = marah, - = sedih), offset kiri/kanan
  mouth: Mouth; ms?: number; cheek?: number; sweat?: number; bag?: number; blue?: number; tear?: number;
};
export const EXPR: Record<string, Expr> = {
  calm_ready: {eye: 'almond', mouth: 'smile', cheek: 0.5},
  tired_but_scrolling: {eye: 'tired', by: 4, ba: -8, mouth: 'sigh', cheek: 0.65, bag: 1, sweat: 1, ly: 0.8},
  gear_thinking: {eye: 'almond', lx: 0.9, ly: -0.7, by: -4, ba: 6, bl: 8, br: -14, mouth: 'smirk', cheek: 0.5},
  giant_yawn: {eye: 'squeeze', by: -6, ba: -12, mouth: 'yawn', cheek: 0.9, tear: 0.7},
  torn_puzzled: {eye: 'almond', o: 1.1, by: -8, ba: -10, bl: -10, br: 6, mouth: 'wavy', cheek: 0.5, sweat: 0.8},
  starstruck_shock: {eye: 'wide', by: -22, ba: -6, mouth: 'o', cheek: 0.9},
  gauge_frustrated: {eye: 'half', by: 8, ba: 18, mouth: 'clench', cheek: 0.8, sweat: 1, ly: 0.8},
  heart_hooked: {eye: 'heart', by: -14, ba: -4, mouth: 'drool', cheek: 1},
  drained_curious: {eye: 'half', lx: 1, by: -2, ba: -8, br: -12, mouth: 'sigh', cheek: 0.6, bag: 1, sweat: 0.6},
  obsessive_focus: {eye: 'wide', pupil: 0.62, lx: 0.6, ly: 0.9, by: 2, ba: 16, mouth: 'lipbite', cheek: 0.6, bag: 0.6},
  heavy_guilt: {eye: 'half', ly: 1, by: 0, ba: -22, mouth: 'frown', cheek: 0.35, blue: 0.7, bag: 0.6},
  awkward_promise: {eye: 'smile', by: -10, ba: -12, mouth: 'grin', cheek: 1, sweat: 1},
  tempted_glance: {eye: 'almond', lx: 0.2, ly: 0.9, by: -6, ba: -6, bl: -10, br: 6, mouth: 'lipbite', cheek: 0.95, sweat: 0.7},
  worn_out: {eye: 'tired', by: 6, ba: -14, mouth: 'flat', cheek: 0.5, bag: 1, sweat: 0.8},
  squashed_overwhelmed: {eye: 'squeeze', by: 4, ba: -18, mouth: 'wavy', ms: 1.25, cheek: 0.9, sweat: 1},
  relieved_sure: {eye: 'smile', by: -8, ba: 0, mouth: 'laugh', cheek: 1},
  hopeful_look: {eye: 'almond', o: 1.12, lx: 0.5, ly: -0.6, by: -10, ba: -4, mouth: 'smile', ms: 1.15, cheek: 0.9},
  listless: {eye: 'tired', ly: 0.9, by: 2, ba: -12, mouth: 'frown', ms: 0.8, cheek: 0.35, bag: 0.8},
  blank_loop: {eye: 'spiral', by: 0, ba: 0, mouth: 'flat', cheek: 0.4},
  dragged_hypnotized: {eye: 'heart', by: -2, ba: -14, mouth: 'wavy', cheek: 0.9, sweat: 1, bag: 0.8},
  smug_in_control: {eye: 'closed', by: -14, ba: 6, bl: -6, mouth: 'smirk', ms: 1.3, cheek: 0.8},
  caught_shocked: {eye: 'wide', pupil: 0.55, lx: 0.9, ly: 0.6, by: -26, ba: -10, mouth: 'o', ms: 1.25, cheek: 0.7, sweat: 1},
  avoiding: {eye: 'half', lx: -1, by: 0, ba: -18, mouth: 'pout', cheek: 0.7, blue: 0.3},
  lonely_pensive: {eye: 'half', lx: 0.8, ly: -0.3, by: -2, ba: -18, mouth: 'frown', ms: 0.7, cheek: 0.4, bag: 0.5},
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
  // almond / wide / half
  const wide = e.eye === 'wide', half = e.eye === 'half';
  const h = (wide ? 30 : 21) * clamp(open, 0.04, 1.3), w = wide ? 30 : 31;
  if (open < 0.16) return <g>{bag}<path d="M-28,3 Q0,12 28,3" {...S} strokeWidth={9} /></g>;
  const top = wide ? `M${-w},0 C${-w},${-h * 1.3} ${w},${-h * 1.3} ${w},0` : side < 0
    ? `M${-w - 4},-4 C${-w * 0.6},${-h * 1.35} ${w * 0.55},${-h * 1.25} ${w - 2},4` : `M${-w + 2},4 C${-w * 0.55},${-h * 1.25} ${w * 0.6},${-h * 1.35} ${w + 4},-4`;
  const bot = wide ? `C${w},${h * 1.3} ${-w},${h * 1.3} ${-w},0Z` : side < 0
    ? `C${w * 0.5},${h * 0.95} ${-w * 0.5},${h * 1.0} ${-w - 4},-4Z` : `C${w * 0.5},${h * 1.0} ${-w * 0.5},${h * 0.95} ${-w + 2},4Z`;
  const pr = (wide ? 14 : 14.5) * (e.pupil ?? 1);
  return (
    <g>
      {bag}
      <clipPath id={id}><path d={top + bot} /></clipPath>
      <path d={top + bot} fill="#fff" stroke={wide ? INK : C.skinLo} strokeWidth={wide ? 7 : 3} />
      <g clipPath={`url(#${id})`}>
        <circle cx={lx * 11} cy={ly * 7 + (wide ? 0 : 1)} r={pr} fill="#2B1A14" /><circle cx={lx * 11} cy={ly * 7 + (wide ? 0 : 1)} r={pr * 0.55} fill="#0B0708" />
        <circle cx={lx * 11 + 5} cy={ly * 7 - 5} r={4.6 * (e.pupil ?? 1)} fill="#fff" />
        {half ? <rect x={-50} y={-50} width={100} height={46} fill={C.skin} /> : null}
      </g>
      {half ? <path d={side < 0 ? 'M-34,-4 Q0,-9 29,0' : 'M-29,0 Q0,-9 34,-4'} {...S} strokeWidth={9} /> : wide ? null : <path d={top} {...S} strokeWidth={8.5} />}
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
      case 'lipbite': return <g><path d="M-26,-3 Q0,13 26,-5" {...st} fill="none" /><path d="M-9,3 h18 v7 q-9,5 -18,0Z" fill="#fff" stroke={INK} strokeWidth={4} /></g>;
    }
  };
  return <g transform={`scale(${s})`}>{body()}</g>;
};

export const Features: React.FC<{e: Expr; id: string; f: number; turn: number; nod: number; blink: number; look: [number, number]}> = ({e, id, f, turn, nod, blink, look}) => {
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
            <g transform={`translate(${s * 57 * sx(s)},8) scale(${sx(s)},1)`}><EyeShape e={e} side={s} blink={blink} id={`${id}e${s}`} lx={lx} ly={ly} f={f} /></g>
            <g transform={`translate(${s * 58 * sx(s)},${-38 + by + (s < 0 ? e.bl ?? 0 : e.br ?? 0) - blink * -3}) rotate(${s * -ba}) scale(${sx(s)},1)`}>
              <path d={s < 0 ? 'M-32,5 C-22,-9 6,-11 30,-3 C31,4 28,8 24,8 C4,4 -14,4 -28,12Z' : 'M32,5 C22,-9 -6,-11 -30,-3 C-31,4 -28,8 -24,8 C-4,4 14,4 28,12Z'} fill={C.hair} stroke={C.hair} strokeWidth={4} strokeLinejoin="round" />
            </g>
          </g>
        ))}
        <path d={`M${turn * 8 + (turn >= 0 ? 0 : 0)},30 q${turn >= 0 ? 13 : -13},11 ${turn >= 0 ? 1 : -1},17`} fill="none" stroke="#C98A62" strokeWidth={6} strokeLinecap="round" />
        <g transform={`translate(${turn * 6},${92 + (e.mouth === 'yawn' ? -8 : 0)})`}><MouthShape m={e.mouth} s={e.ms ?? 1} f={f} /></g>
        {e.tear ? <g opacity={e.tear}><path d={`M92,26 q10,16 0,24 q-10,-8 0,-24Z`} fill="#A9E4FF" stroke={INK} strokeWidth={4} /><path d={`M-92,26 q10,16 0,24 q-10,-8 0,-24Z`} fill="#A9E4FF" stroke={INK} strokeWidth={4} /></g> : null}
      </g>
      {e.sweat ? <g transform={`translate(${112 - turn * 10},${lerp(-66, -20, drip)})`} opacity={(e.sweat) * (drip > 0.85 ? (1 - drip) / 0.15 : 1)}><path d="M0,-20 C13,0 15,8 9,16 C4,21 -5,21 -10,16 C-15,8 -11,0 0,-20Z" fill="#9FE2FF" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-4,10 q-3,-4 -1,-9" stroke="#fff" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g> : null}
    </g>
  );
};
