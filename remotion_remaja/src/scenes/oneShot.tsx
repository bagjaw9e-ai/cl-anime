// ONE SHOT (beat 1-2) = SATU section: zoom in + zoom out berbagi tempat, karakter & props → TANPA transisi, frame terakhir IN = frame pertama OUT.
import React from 'react';
import {SectionDef} from './engine';
import {ConvexMirror, MIRROR_G, PlaceGang, TONES} from '../places/Places';
import {man, setPiece} from '../characterTrack';
import {SilMan} from '../components/Night';
import {LumenBrain} from '../components/BrainModel';
import {camAt} from '../cameraTrack';
import {cl, prog} from './common';
import {IN_CAMS, IN_ELS, LOOK_F, MAN_S, MAN_X, crackIn, fgIn} from './oneShotIn';
import {MIRROR_F, OUT_CAMS, OUT_ELS, OUT_END} from './oneShotOut';

const CAMS = [...IN_CAMS, ...OUT_CAMS];
export const ONE: SectionDef = {
  id: 'one', from: 0, to: OUT_END, tones: TONES.gang,
  place: (tone, f) => <PlaceGang tone={tone} t={f} />,
  cams: CAMS,
  bgBlur: (_f, c) => cl((c.z - 1.4) / 1.1) * 6,
  fg: fgIn,
  els: [
    setPiece('one_mirror', 0, 9999, (_t, _k, f) => (
      <g transform={`translate(${MIRROR_G.x},${MIRROR_G.y})`}><ConvexMirror tone={camAt(f, CAMS, TONES.gang).tone} t={f}>
        <g transform="translate(12,190) scale(-0.35,0.35)"><SilMan id="one_refl" x={0} y={0} scale={1} pose="staring_into_convex_mirror" expression="neutral" noProps sil={0.02} propK={0.05} light={{x: 0.3, y: -0.95}} blinkSeed={3} /></g>
        <g transform="translate(-40,36) scale(0.3)"><LumenBrain t={f} s={1} /></g>
      </ConvexMirror></g>), 1),
    ...IN_ELS, ...OUT_ELS,
    man('one_m', 0, OUT_END, MAN_X,
      [[0, 'holding_old_teen_photo'], [LOOK_F, 'cradling_glowing_brain'], [MIRROR_F, 'staring_into_convex_mirror']],
      [[0, 'small_letdown'], [40, 'torn_anxious'], [MIRROR_F, 'mirror_puzzled'], [OUT_END - 34, 'jaw_drop']],
      {s: MAN_S, enter: 'none', exit: 'none', light: {x: 0.35, y: -0.93}, cold: '#9CC4FF', blink: 9,
        k: (f) => (f < MIRROR_F ? crackIn(f) : 0.001 + 0.999 * prog(f, MIRROR_F + 34, OUT_END))}),
  ],
};
