import {ShotDef} from './types';
import {setKeyPos} from '../components/UI';
import {HOOK_SHOTS} from './hook';
import {shotHouse} from './bagian1';
import {shotClinic} from './bagian2';
import {shotFamily} from './bagian3';
import {shotCta} from './cta';
// HOOK (4 quick cut, tempat beda) -> ONE SHOT + BAGIAN 1 potongan rumah (satu shot) -> [fade gelap] BAGIAN 2 klinik
// -> [whip] BAGIAN 3 ruang makan + ruang keluarga -> [fade gelap] CTA rumah subuh (tahan sampai BGM habis).
// Kartu judul "Kata dokter.." TIDAK dipakai (jeda 0,25 dtk < 0,5 dtk) -> fade gelap biasa (scenes/titleCard.tsx).
export const SHOTS: ShotDef[] = [...HOOK_SHOTS, shotHouse, shotClinic, shotFamily, shotCta];

// pusat layar teks poin penting 💬 per beat: di tengah frame ilustrasi, digeser bila menutup wajah / objek yang dibahas
setKeyPos({
  3: [540, 1150], 4: [540, 470], 5: [540, 1240], 6: [540, 1230], 7: [540, 1180], 8: [540, 1210], 9: [540, 650],
  11: [540, 1230], 12: [540, 650], 17: [540, 470], 18: [540, 1235], 20: [540, 1240], 22: [540, 1240], 24: [540, 1240],
  26: [540, 650], 28: [540, 1180], 29: [540, 560],
});
