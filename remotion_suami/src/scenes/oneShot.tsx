// ONE SHOT (beat 5, 4,56 - 8,24 dtk): rumah pasangan malam tampak POTONGAN (kiri kamar mandi lampu putih dingin, kanan kamar
// tidur lampu kuning hangat). SATU shot TANPA CUT: zoom in pelan & konstan (eksponensial) 0,68 -> 1,9 (= 1x -> 2,8x) dari wide ke
// pintu kamar mandi yang dikunci (label DIKUNCI); tone latar navy -> ungu -> merah gelap selama zoom (tempat sama).
// Shot ini BERLANJUT ke bagian 1 (lihat bagian1.tsx: satu ShotDef 'house').
import {Easing} from 'remotion';
import {Cam} from '../kit';
import {Tone, mixTone} from '../theme';
import {DH, TONES} from '../components/PlacesSuami';
import {bf} from './beats';

export const OS_A = bf(5), OS_B = bf(6);
export const OS_CAM0 = {x: 545, y: 860, s: 0.68}, OS_CAM1 = {x: DH.doorX + 10, y: 1030, s: 1.9};
const EIO = Easing.inOut(Easing.sin);
const U = (f: number) => Math.max(0, Math.min(1, (f - OS_A) / (OS_B - OS_A)));
export const oneShotCam = (f: number): Cam => {
  const u = U(f), e = EIO(u);
  return {x: OS_CAM0.x + (OS_CAM1.x - OS_CAM0.x) * e, y: OS_CAM0.y + (OS_CAM1.y - OS_CAM0.y) * e, s: Math.exp(Math.log(OS_CAM0.s) + Math.log(OS_CAM1.s / OS_CAM0.s) * u)};
};
export const oneShotTone = (f: number): Tone => {
  const u = U(f);
  return u < 0.5 ? mixTone(TONES.dhNavy, TONES.dhPurple, u / 0.5) : mixTone(TONES.dhPurple, TONES.dhRed, (u - 0.5) / 0.5);
};
// suami: jalan masuk kamar mandi lalu berdiri di balik pintu (x dunia)
export const husbandOneShotX = (f: number) => (f < OS_A + 16 ? 80 + (250 - 80) * Math.max(0, (f - OS_A + 6) / 22) : 250);
