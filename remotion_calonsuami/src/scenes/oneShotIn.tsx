// ONE SHOT ZOOM IN (beat 1): ruang tamu lamaran sore. Wide → zoom PELAN & KONSTAN (segmen linear di ruang log, 1x → ±8x) ke saku celana suami
// (HP getar bocor glow pink). Tone geser peach → ungu → merah gelap + kontras naik (tempat tetap). Frame terakhir = close-up HP yang menyala;
// ONE SHOT ZOOM OUT (oneShotOut.tsx) mulai persis dari kondisi itu (tanpa transisi, flare pink layar dipakai bersama — lihat Main.tsx).
import React from 'react';
import {SectionDef} from './engine';
import {PlaceLamaranCs, SeserahanTableCs, TONES_CS} from '../places/PlacesCs';
import {HZ} from '../places/Places';
import {act, ill, man, setPiece, wife} from '../characterTrack';
import {GuestChairCs} from '../components/CalonProps';
import * as I from '../illustrations/csIll';
import {B, W} from './common';

const MX = 250, MS = 0.8;            // suami (batik navy)
export const POCKET = {x: MX - 45, y: HZ - 122}; // titik saku (dicek still) = target akhir zoom in
const END = B(2);
const SIT = W(1, 'yang') - 4;          // selesai nyerahin seserahan → duduk, tangan ke saku
const segs = [0, 0.25, 0.5, 0.75, 1].map((p) => Math.round(p * (END - 1)));
// rig kecil di wide shot → close-up penuh ke HP saku butuh ±8x; ukuran HP di layar = ukuran HP tangan di awal zoom out (4,5x) → sambungan pas
const zs = [1, 1.68, 2.83, 4.76, 8];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const IN: SectionDef = {
  id: 'in', from: 0, to: END, tones: TONES_CS.lamaran,
  place: (tone, f) => <PlaceLamaranCs tone={tone} t={f} table={false} />,
  // pan & zoom kontinu: titik fokus bergerak linear dari tengah ke saku seiring zoom (kecepatan zoom konstan di ruang log)
  // keyframe kamera = MULAI bergerak di f dan sampai di nilainya f + dur → key i mulai di awal segmen i-1
  cams: segs.map((_f, i) => ({f: i === 0 ? segs[0] : segs[i - 1], x: lerp(540, POCKET.x, (i / 4) ** 1.3), y: lerp(860, POCKET.y, (i / 4) ** 1.3), z: zs[i], tone: i, ease: 'lin' as const,
    dur: i === 0 ? 1 : segs[i] - segs[i - 1]})),
  els: [
    ill('in_gs', 0, END, 560, HZ - 10, 0.7, (t) => <I.GuestSilhouettesCs t={t} />, {enter: 'none', exit: 'none', reflect: false, layer: 0}),
    setPiece('in_tb', 0, END, () => <SeserahanTableCs tone={TONES_CS.lamaran[0]} />, 1, false),
    setPiece('in_ch', 0, END, () => <g transform={`translate(${MX},${HZ}) scale(${MS})`}><GuestChairCs s={1} /></g>, 1, true),
    man('in_m', 0, END, MX, [[0, 'handing_over_seserahan'], [SIT, 'phone_vibrating_in_pocket']], [[0, 'polite_fake'], [W(1, 'PMO'), 'sneaky'], [W(1, 'calon'), 'polite_fake']],
      {outfit: 'batik', s: MS, halo: '#FFE0B0', noFurn: true, enter: 'none', exit: 'none', layer: 2, k: act(0, SIT)}),
    wife('in_w', 0, END, 850, [[0, 'smiling_shy_at_lamaran'], [W(1, 'lelaki'), 'holding_wedding_ring_box']], [[0, 'shy_happy'], [W(1, 'calon'), 'hopeful']],
      {outfit: 'kebaya', s: MS, halo: '#FFE0B0', enter: 'none', exit: 'none', layer: 2}),
  ],
};
