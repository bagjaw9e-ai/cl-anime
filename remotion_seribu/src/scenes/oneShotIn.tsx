// ONE SHOT SLOW ZOOM IN (beat 1, TANPA cut, TANPA ilustrasi otak): trotoar malam di bawah satu lampu jalan dekat halte, aspal basah.
// Wide sudut rendah + latar depan blur (genangan) → zoom PELAN & KONSTAN 1x → 2,5x (log-linear) ke kepala + tumpukan layar 18+.
// Tone lampu oranye hangat → merah keunguan → merah-ungu pekat + kontras naik (tempat tetap). Frame terakhir = close-up penuh tumpukan layar;
// ONE SHOT ZOOM OUT (oneShotOut.tsx) mulai dari kamera & tone yang SAMA persis (dirangkai jadi satu section di oneShot.tsx).
import React from 'react';
import {ill} from '../characterTrack';
import {linPath} from '../cameraTrack';
import {LedBox} from '../components/Led';
import {B, W, pad, prog, sm} from './common';

export const IN_END = B(2);       // frame pertama zoom out
export const STACK = {x: 560, y: 400, s: 0.8};
export const CLOSE = {x: 560, y: 400, z: 2.5}; // kamera di sambungan IN|OUT
export const IN_CAMS = linPath(0, IN_END - 1, [[0, 540, 860, 1, 0, 1], [0.5, 552, 630, 1.58, 1, 1.12], [1, CLOSE.x, CLOSE.y, CLOSE.z, 2, 1.25]]);

// counter LED merah kecil di sebelah karakter: ngitung cepat sampai 1000 ("seribu adegan")
const CNT = (f: number) => 1000 * sm(prog(f, W(1, 'udah') - 2, W(1, 'adegan') + 8));
export const IN_ELS = [
  ill('in_cnt', W(1, 'lu') - 6, IN_END + 16, 800, 640, 0.5, (_t, _k, f) => <LedBox text={pad(CNT(f), 4)} h={100} />, {enter: 'glow', outDur: 12}),
];
