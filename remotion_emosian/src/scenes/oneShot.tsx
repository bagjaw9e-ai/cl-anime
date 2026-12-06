// ONE SHOT (beat 4, frame 134-239): ruang makan malam, lampu gantung kuning redup. TANPA CUT, TANPA otak.
// Kamera zoom-in PELAN & KONSTAN (1x -> 2,8x, interpolasi log linear) ke album nikah + hitung mundur; tone kuning -> oranye -> merah,
// kontras naik pelan (tone dining[0..2]). Karakter tetap hidup: suami ngetuk-ngetuk meja (drum), istri melirik suami lalu menunduk.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceDining, TONES_EM} from '../places/PlacesEm';
import {PendantLamp, AlbumCountdown} from '../illustrations/emIll';
import {man, wife, setPiece} from '../characterTrack';
import {Table, rp} from './setDressing';

const A = 134, Z = 239;
export const ALBUM_ONESHOT = {x: 540, y: 1010};
export const ONESHOT: SectionDef = {
  id: 'oneshot', from: A, to: Z, tones: TONES_EM.dining, spot: '#FFD27A',
  place: (tone, f) => (
    <g>
      <PlaceDining tone={tone} t={f} />
      <g transform="translate(540,470) scale(0.9)"><PendantLamp t={f} len={300} /></g>
    </g>
  ),
  cams: [
    {f: A, x: 540, y: 900, z: 1.0, tone: 0},
    {f: A + 1, x: 540, y: 955, z: 1.67, dur: 52, ease: 'lin', tone: 1},
    {f: A + 53, x: 540, y: 1010, z: 2.8, dur: Z - A - 53, ease: 'lin', tone: 2},
  ],
  focus: (f) => [540, 900, 520 - 160 * rp(f, A, Z), 640 - 260 * rp(f, A, Z)],
  dim: 0.5,
  els: [
    man('o_m', A, Z, 290, 'sitting_across_silent', 'bored', {s: 0.9, halo: '#FFD27A', enter: 'none', exit: 'none',
      look: (f) => ({x: f > 200 ? 0.4 : 0, y: 0.3})}),
    wife('o_w', A, Z, 800, 'opening_bills_notebook', [[A, 'worried'], [196, 'hurt']], {s: 0.9, noProps: true, enter: 'none', exit: 'none',
      // melirik suami (kiri) lalu menunduk lagi
      look: (f) => ({x: f > 150 && f < 182 ? -1 : 0, y: f > 182 ? 0.6 : 0})}),
    setPiece('o_tbl', A, Z, () => <Table x={540} w={560} top={1060} />),
    setPiece('o_alb', A, Z, (_t, _k, f) => (
      <g transform={`translate(${ALBUM_ONESHOT.x},${ALBUM_ONESHOT.y}) scale(0.34)`}><AlbumCountdown t={f} secs={600 - (f - A) / 3} hot={rp(f, A, Z)} /></g>
    ), 4),
  ],
};
