// ONE SHOT (beat 4): mulai PERSIS dari frame terakhir hook, kamera dolly-in PELAN & konstan (jarak -60%) ke karakter di kasur, TANPA cut.
// Nakas: susu hangat (uap) disingkirkan, buku digeser jatuh; papan "ALASAN: BIAR NGANTUK" melayang lalu dicap SALAH pas kata "kesalahan".
// Tone kamar geser ungu-biru → merah-ungu, kontras naik. Akhir beat: kamera melesat naik lewat atas dinding (awal fly-through ke Fase 1).
import React from 'react';
import {exitMove, lerpCam, V3} from '../cameraTrack';
import {Cam} from '../three/CameraRig';
import {lerpTone} from '../three/Tone';
import {ToonMan3D} from '../three/character/ToonMan3D';
import {r3} from '../three/TMesh';
import {BEDROOM_NIGHT, BEDROOM_REDPURPLE, Bedroom, NAKAS} from '../three/environments/Bedroom';
import {Book3D, MilkGlass3D, ReasonBoard3D} from '../three/props/propsHookF1';
import {B, Frame3D, lerp, Pop, ramp, SectionDef, seg, W} from './common';
import {BED_CHAR_P, BED_SUBJ, bedPhone, HOOK_END_CAM} from './hook';

const F0 = B(4), F1 = B(5);
export const ONE_EXIT = 8; // frame terakhir one shot = kamera mulai melesat (fly-through)
const END_CAM: Cam = {
  pos: [BED_SUBJ[0] + (HOOK_END_CAM.pos[0] - BED_SUBJ[0]) * 0.45, BED_SUBJ[1] + (HOOK_END_CAM.pos[1] - BED_SUBJ[1]) * 0.45, BED_SUBJ[2] + (HOOK_END_CAM.pos[2] - BED_SUBJ[2]) * 0.45],
  target: [0.42, 1.4, -2.5], fov: 38,
};
// dolly konstan dengan awal halus (kecepatan naik di 10% pertama, lalu linear)
const dollyK = (x: number) => { const k = Math.max(0, Math.min(1, x)); return (k < 0.1 ? 5 * k * k : k - 0.05) / 0.95; };
export const oneCam = (f: number): Cam => lerpCam(HOOK_END_CAM, END_CAM, dollyK((f - F0) / (F1 - F0)));

const KES = W(4, 'kesalahan');
const BOARD_P: V3 = [-0.62, 1.72, -3.15];

export const ONE: SectionDef = {
  id: 'ONE', from: F0, to: F1,
  render: (f) => {
    let cam = oneCam(f);
    if (f >= F1 - ONE_EXIT) cam = exitMove(cam, [-1.2, 0, -3.2], 3.2, seg(f, F1 - ONE_EXIT, F1), 0, 1.6);
    const tone = lerpTone(BEDROOM_NIGHT, BEDROOM_REDPURPLE, ramp(f, F0 + 10, F1 - 6, 'lin'));
    const push = ramp(f, F0 + 13, F0 + 24, 'out');               // gelas digeser
    const bookK = ramp(f, F0 + 15, F0 + 30, 'in');               // buku didorong jatuh dari kasur
    const stamp = seg(f, KES - 9, KES + 11);                     // 0.5 tepat di kata "kesalahan"
    const boardYaw = Math.atan2(cam.pos[0] - BOARD_P[0], cam.pos[2] - BOARD_P[2]);
    return {
      cam, tone, subj: BED_SUBJ, lightTarget: [0, 0, -1], span: 5, focus: {p: BED_SUBJ, range: lerp(2.6, 1.8, seg(f, F0, F1)), bokeh: 2.4},
      content: (
        <Bedroom tone={tone} wallLamp={0}>
          <ToonMan3D frame={f} position={BED_CHAR_P} seed={3} lHand={bedPhone}
            pose={[[F0, 'lying_in_bed_phone_glow'], [F0 + 8, 'pushing_away_warm_milk', 9], [F0 + 34, 'lying_in_bed_phone_glow', 10],
              [F0 + 56, 'scratching_head_lying', 8], [F0 + 76, 'lying_in_bed_phone_glow', 8]]}
            expr={[[F0, 'hooked'], [F0 + 6, 'half'], [F0 + 40, 'yawn'], [F0 + 52, 'half'], [F0 + 64, 'hooked'], [KES - 1, 'shocked'], [KES + 10, 'half']]} />
          {/* nakas: susu hangat + uap, digeser menjauh */}
          <MilkGlass3D p={[NAKAS.x + 0.12 - push * 0.16, NAKAS.top, NAKAS.z + 0.15]} t={f / 30} s={1.1} steam={1} />
          {/* buku di kasur dekat tangan kanan, didorong jatuh ke sisi nakas lalu hilang */}
          <Pop f={f} a={F0 - 20} b={F0 + 26} dout={6}>
            <Book3D p={[-0.05 - bookK * 0.4, 0.86 - bookK * bookK * 0.4, -2.2]} r={r3(bookK * 40, 20, bookK * 60)} s={1.5} />
          </Pop>
          {/* papan alasan melayang di atas kasur (menghadap kamera), dicap SALAH */}
          <Pop f={f} a={W(4, 'biar')} p={[BOARD_P[0], BOARD_P[1] + Math.sin(f / 30 * 1.8) * 0.03, BOARD_P[2]]} r={[-0.1, boardYaw, 0]} s={0.62}>
            <ReasonBoard3D t={f / 30} stamp={stamp} />
          </Pop>
        </Bedroom>
      ),
    };
  },
};
