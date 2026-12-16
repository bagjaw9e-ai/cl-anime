// ONE SHOT SLOW ZOOM OUT (beat 2, CONTINUOUS dari frame terakhir zoom in, TANPA cut, TANPA ilustrasi otak): mulai PERSIS dari close-up tumpukan
// layar (kamera 2,5x, tone merah-ungu pekat). Zoom out PELAN & KONSTAN 2,5x → 1x; layar pecah pelan jadi debu cahaya → karakter ternyata
// SENDIRIAN di halte kosong, tangan terulur ke udara kosong; poster "FILM" di kaca halte + papan "DUNIA NYATA" di tiang lampu.
// Warna geser merah keunguan → biru dingin realistis. 18 frame terakhir: dorong pelan ke lampu jalan (match cut cahaya → reklame FASE 1).
import {CamKey, linPath} from '../cameraTrack';
import {LAMP_HALTE} from '../places/Places';
import {B} from './common';
import {CLOSE, IN_END} from './oneShotIn';

export const OUT_END = B(3);
const ZO_END = OUT_END - 20;
export const OUT_CAMS: CamKey[] = [
  ...linPath(IN_END, ZO_END, [[0, CLOSE.x, CLOSE.y, CLOSE.z, 2, 1.25], [0.5, 552, 630, 1.58, 3, 1.1], [1, 540, 830, 1.0, 3, 1.0]]),
  {f: ZO_END + 2, x: LAMP_HALTE.x, y: LAMP_HALTE.y + 40, z: 1.5, tone: 3, c: 1.06, dur: 18},
];
