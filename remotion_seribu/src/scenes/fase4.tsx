// FASE 4 · DISFUNGSI EREKSI NYATA (beat 25-27): depan apotek 24 jam malam, papan salib hijau berkedip, trotoar basah.
// Masuk: match cut lampu jalan → papan salib (Main.tsx), pull-out; karakter jalan masuk frame lalu angkat bahu; counter LED "20 TAHUN" diam di kaca;
// ragu di depan pintu kaca sambil megang kertas resep "DISFUNGSI EREKSI" (pantulannya di kaca), pintu otomatis terbuka di "nyata";
// kamera slow push-in ke wajah malu (kontras naik) lalu DITAHAN sampai VO habis.
import React from 'react';
import {SectionDef} from './engine';
import {APOTEK_CROSS, APOTEK_DOOR, PlaceApotek, TONES} from '../places/Places';
import {LedYears, PharmacyCross} from '../illustrations/sbIll';
import {SilMan} from '../components/Night';
import {PoseName, KF, Expression} from '../components/Character';
import {ill, man, setPiece} from '../characterTrack';
import {useSid} from '../components/Phone';
import {B, W, glide, prog, sm} from './common';
import {TOTAL_FRAMES} from '../timeline';

const MX = 420;
const WALK_IN = glide(B(25) + 2, W(25, 'ah') - 4, -360, 0);
const DOOR = (f: number) => sm(prog(f, W(27, 'nyata') - 6, W(27, 'nyata') + 16));
const YRS = {x: 860, y: 700};
const POSE27: KF<PoseName> = [[B(27), 'standing_hesitant_at_pharmacy_door'], [W(27, 'disfungsi') - 4, 'holding_prescription_paper']];
const EXPR27: KF<Expression> = [[B(27), 'ashamed_worried'], [W(27, 'ereksi'), 'ashamed'], [W(27, 'nyata'), 'ashamed_worried']];

// pantulan karakter di kaca pintu apotek (samar, terpotong bingkai kaca)
const GlassGhost: React.FC<{f: number}> = ({f}) => {
  const id = useSid('gg');
  const D = APOTEK_DOOR;
  const op = 0.2 * sm(prog(f, B(27), B(27) + 20));
  return (
    <g opacity={op}>
      <defs><clipPath id={id}><rect x={D.x - D.w / 2 + 6} y={D.y - D.h / 2 + 70} width={D.w - 12} height={D.h - 76} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${D.x + 120},${1196}) scale(-0.94,0.94)`}>
          <SilMan id="ghost" x={0} y={0} pose={POSE27} expression={EXPR27} sil={1} noShadow light={{x: 0.4, y: -0.9}} silRim="#BFFFD8" />
        </g>
      </g>
    </g>
  );
};

export const F4: SectionDef = {
  id: 'f4', from: B(25), to: TOTAL_FRAMES, tones: TONES.apotek,
  place: (tone, f) => <PlaceApotek tone={tone} t={f} door={DOOR(f)} cross={<PharmacyCross s={0.8} t={f} blink={f < B(26) ? 1 : 0.4} />} />,
  cams: [
    // B25 match cut: mulai di papan salib hijau → pull-out; "Ah gua enggak percaya" sedikit masuk ke karakter
    {f: B(25), x: APOTEK_CROSS.x, y: APOTEK_CROSS.y, z: 1.8, tone: 0, c: 1, dur: 1},
    {f: B(25) + 2, x: 560, y: 790, z: 1.0, dur: 24},
    {f: W(25, 'ah') - 4, x: 470, y: 740, z: 1.2, dur: 18},
    // B26 zoom ke counter "20 TAHUN" di kaca
    {f: B(26), x: YRS.x - 40, y: YRS.y + 10, z: 1.7, dur: 16},
    // B27 lebar → slow push-in ke wajah malu (kontras naik), tahan sampai VO habis
    {f: B(27), x: 500, y: 780, z: 1.0, dur: 14},
    {f: B(27) + 16, x: MX + 6, y: 640, z: 1.75, dur: 128, c: 1.2},
  ],
  bgBlur: (f, c) => (f >= B(27) ? 3.5 * sm((c.z - 1.2) / 0.5) : 0),
  els: [
    man('f4_m25', B(25), B(26), MX, [[B(25), 'walking_along_long_road'], [W(25, 'ah') - 2, 'shrugging_whatever']],
      [[B(25), 'smirk_denial'], [W(25, 'ah'), 'smug'], [W(25, 'kerusakan'), 'smirk_denial']],
      {dx: WALK_IN, enter: 'none', light: {x: 0.45, y: -0.89}, rim: '#BFFFD8', cold: '#9CFFD0'}),
    man('f4_m26', B(26), B(27), MX, 'standing_alone_at_bus_stop', [[B(26), 'serious'], [W(26, '20'), 'worried']],
      {light: {x: 0.45, y: -0.89}, rim: '#BFFFD8', cold: '#9CFFD0', inDur: 10}),
    ill('f4_yrs', B(26) - 4, B(27) + 14, YRS.x, YRS.y, 0.62, () => <LedYears v={20} />, {enter: 'glow'}),
    setPiece('f4_ghost', B(27), TOTAL_FRAMES, (_t, _k, f) => <GlassGhost f={f} />, 1),
    man('f4_m27', B(27), TOTAL_FRAMES, MX, POSE27, EXPR27,
      {light: {x: 0.45, y: -0.89}, rim: '#BFFFD8', cold: '#9CFFD0', inDur: 10, exit: 'none'}),
  ],
};
