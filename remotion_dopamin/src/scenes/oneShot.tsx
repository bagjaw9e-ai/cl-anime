// ONE SHOT (beat 1) = SATU section: zoom in (oneShotIn.tsx) + zoom out (oneShotOut.tsx) berbagi tempat & karakter → TANPA transisi;
// frame terakhir zoom in (IN_END-1) dan frame pertama zoom out (IN_END) punya kamera, tone & isi yang sama.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceWarung, TONES} from '../places/Places';
import {man} from '../characterTrack';
import {cl, prog} from './common';
import {IN_CAMS, IN_ELS, IN_END, MAN_S, MAN_X, PHONE_F} from './oneShotIn';
import {OUT_CAMS, OUT_ELS, OUT_END, QM_F} from './oneShotOut';

export const ONE: SectionDef = {
  id: 'one', from: 0, to: OUT_END, tones: TONES.warung,
  place: (tone, f) => <PlaceWarung tone={tone} t={f} bulb={1 - 0.5 * prog(f, IN_END + 6, IN_END + 40) + 0.5 * prog(f, OUT_END - 16, OUT_END)} traffic={1 - prog(f, IN_END, IN_END + 30)} />,
  cams: [...IN_CAMS, ...OUT_CAMS],
  bgBlur: (_f, c) => cl((c.z - 1.45) / 1.05) * 5,
  els: [
    ...IN_ELS,
    man('one_m', 0, OUT_END, MAN_X,
      [[0, 'sipping_coffee_at_stall'], [PHONE_F, 'holding_phone_low_under_table'], [QM_F - 6, 'raising_hands_asking_what']],
      [[0, 'smirk'], [PHONE_F, 'sneaky_peek'], [IN_END + 6, 'heavy_limp'], [QM_F - 6, 'puzzled_what']],
      {s: MAN_S, enter: 'none', exit: 'none', noFurn: true, light: {x: 0.3, y: -0.95}, cold: '#9CC4FF',
        k: (f) => (f >= QM_F - 6 ? 0.001 : 0.001 + prog(f, IN_END + 2, IN_END + 16))}),   // propK: HP pink → layar hitam memantulkan wajah
    ...OUT_ELS,
  ],
};
