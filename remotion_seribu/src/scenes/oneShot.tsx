// ONE SHOT (beat 1-2) = SATU section: zoom in (oneShotIn.tsx) + zoom out (oneShotOut.tsx) berbagi tempat, karakter & tumpukan layar → tidak ada
// transisi; frame terakhir zoom in (IN_END-1) dan frame pertama zoom out (IN_END) punya kamera, tone & isi yang sama.
import React from 'react';
import {SectionDef} from './engine';
import {FLOOR, PlaceHalte, TONES} from '../places/Places';
import {LightDust, PasserbyShadow, ScreenStack, SensorCard} from '../illustrations/sbIll';
import {ill, man} from '../characterTrack';
import {useSid} from '../components/Phone';
import {W, cl, prog, sm} from './common';
import {IN_CAMS, IN_ELS, IN_END, STACK} from './oneShotIn';
import {OUT_CAMS, OUT_END} from './oneShotOut';

const PASS = [2, 78];                        // bayangan orang lewat (orangnya di luar frame) kiri → kanan
const STACK_N = (f: number) => (f < W(1, 'lu') - 4 ? 0 : 1 + 15 * Math.pow(prog(f, W(1, 'lu') - 4, W(1, 'sini') + 6), 0.85));
const SHATTER = (f: number) => prog(f, IN_END + 4, IN_END + 66);
const FILM_GLOW = (f: number) => 0.6 + 0.6 * sm(prog(f, W(2, 'film') - 6, W(2, 'film') + 6)) * (1 - sm(prog(f, W(2, 'man'), W(2, 'man') + 10)));

// latar depan blur: tepi genangan & kerb di sudut rendah (hilang saat zoom)
const Fg: React.FC<{op: number}> = ({op}) => {
  const id = useSid('fg');
  if (op < 0.01) return null;
  return (
    <g opacity={op} filter={`url(#${id})`}>
      <defs><filter id={id} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={16} /></filter></defs>
      <path d="M -80 1760 Q 300 1690 620 1740 Q 900 1780 1160 1720 L 1160 2000 L -80 2000 Z" fill="#05060A" />
      <ellipse cx={380} cy={1800} rx={260} ry={26} fill="#FF8A6A" opacity={0.22} />
      <ellipse cx={860} cy={1830} rx={150} ry={18} fill="#7FA8FF" opacity={0.18} />
    </g>
  );
};

export const ONE: SectionDef = {
  id: 'one', from: 0, to: OUT_END, tones: TONES.halte,
  place: (tone, f) => (
    <g>
      <PlaceHalte tone={tone} t={f} sign={sm(prog(f, W(2, 'dunia') - 4, W(2, 'nyata') + 6))}
        poster={<SensorCard w={220} h={320} t={f} seed={5} label="FILM" glow={FILM_GLOW(f)} />} />
      {f < PASS[1] && <g transform={`translate(0,${FLOOR + 110})`}><PasserbyShadow k={prog(f, PASS[0], PASS[1])} t={f} /></g>}
    </g>
  ),
  cams: [...IN_CAMS, ...OUT_CAMS],
  bgBlur: (_f, c) => cl((c.z - 1.45) / 1.05) * 5,   // DOF close-up: background blur, subjek tajam
  fg: (_f, c) => <Fg op={cl((1.55 - c.z) / 0.5)} />,
  els: [
    man('one_m', 0, OUT_END, 560,
      [[0, 'turning_head_following_passerby'], [W(1, 'ada') - 8, 'tapping_temple_imagining'], [IN_END, 'reaching_hand_into_empty_air'], [W(2, 'film'), 'standing_alone_at_bus_stop']],
      [[0, 'curious'], [W(1, 'seribu'), 'hooked'], [IN_END, 'stunned_alone'], [W(2, 'film'), 'ashamed'], [W(2, 'man'), 'stunned_alone']],
      {enter: 'none', exit: 'none', k: (f) => 0.001 + prog(f, PASS[0] + 6, PASS[1] - 4), light: {x: 0.3, y: -0.95},
        cold: '#9CC4FF'}),
    ill('one_stack', W(1, 'lu') - 4, IN_END + 90, STACK.x, STACK.y, STACK.s, (_t, _k, f) => (
      <g>
        <ScreenStack n={STACK_N(f)} t={f} shatter={SHATTER(f)} />
        {f >= IN_END && <LightDust k={prog(f, IN_END + 4, IN_END + 84)} t={f} />}
      </g>
    ), {enter: 'none', exit: 'none', layer: 3}),
    ...IN_ELS,
  ],
};
