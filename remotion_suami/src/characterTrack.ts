// TRACK KARAKTER (suami, istri, anak, dokter): pose & ekspresi keyframe [[frame, nilai], ...] yang disinkronkan ke kata VO
// (word-level Whisper). Dipakai scene; rig menambahkan napas/kedip/lirikan/weight shift otomatis (karakter tidak pernah statis).
import {Expression, PoseName} from './components/Character';
import {FExpression, FPoseName} from './components/FemaleCharacter';
import {CExpression, CPoseName} from './components/ChildCharacter';
import {DoctorPose} from './components/Doctor';
import {bf, wordF} from './scenes/beats';

type K<T> = Array<[number, T]>;
// frame kata kunci (awal kata diucapkan)
export const WF = {
  ngunci: wordF(5, 'ngunci'), nyentuh: wordF(5, 'nyentuh'), sendiri: wordF(5, 'sendiri'),
  ngeles: wordF(6, 'ngeles'), kerja: wordF(6, 'kerja'), malam: wordF(6, 'malam'),
  budak: wordF(7, 'budak'), nangis: wordF(8, 'nangis'), pagi: wordF(8, 'pagi'),
  dibuang: wordF(9, 'dibuang'), kepuasan: wordF(10, 'kepuasan'),
  memicu11: wordF(11, 'memicu'), porn: wordF(11, 'porn-induced'), merusak: wordF(12, 'merusak'),
  visual: wordF(14, 'visual'), striatum: wordF(14, 'striatum'),
  memicu17: wordF(17, 'memicu'), dopamin: wordF(17, 'dopamin'), ketegangan: wordF(17, 'ketegangan'),
  coolidge: wordF(18, 'coolidge'), loyo: wordF(19, 'loyo'), beringas: wordF(20, 'beringas'),
  menyusut: wordF(21, 'menyusut'), wibawa: wordF(22, 'wibawa'), musnah: wordF(22, 'musnah'),
  mati: wordF(23, 'mati'), sosok: wordF(24, 'sosok'), miskin: wordF(26, 'miskin'),
  kebiasaan: wordF(27, 'kebiasaan'), sampah: wordF(27, 'sampah'), neuro: wordF(28, 'neuroplasticity'), pmo: wordF(28, 'pmo'),
  lewat: wordF(28, 'lewat'), nyambung: wordF(29, 'nyambung'),
};

/* ---------------- SUAMI ---------------- */
export const HUSBAND = {
  // one shot: masuk kamar mandi (jalan), putar kunci pas "ngunci", lalu main HP (glow pink) di balik pintu
  oneShotPose: [[0, 'walking'], [WF.ngunci - 4, 'locking_bathroom_door'], [WF.ngunci + 34, 'holding_phone']] as K<PoseName>,
  oneShotExpr: [[0, 'shifty'], [WF.ngunci - 4, 'sneaky'], [WF.ngunci + 34, 'hooked']] as K<Expression>,
  // bagian 1: ngeles di kasur -> budak imajinasi -> tidur pulas pegang HP
  b1BedPose: [[0, 'lying_limp_on_bed'], [WF.ngeles - 2, 'lying_turned_away_fake_yawn'], [WF.kerja, 'pointing_at_work_bag'], [bf(7), 'lying_turned_away_fake_yawn'], [bf(8), 'sleeping_with_phone']] as K<PoseName>,
  b1BedExpr: [[0, 'neutral'], [WF.ngeles - 2, 'fake_tired'], [bf(7), 'hooked'], [bf(8), 'sleepy']] as K<Expression>,
  b1BathPose: [[0, 'flushing_toilet'], [bf(10) - 4, 'grabbing_phone']] as K<PoseName>,
  b1BathExpr: [[0, 'guilty'], [WF.kepuasan, 'blank']] as K<Expression>,
  // bagian 3
  b3Pose: [[0, 'sitting_head_of_table_ignored'], [bf(24), 'frosty_at_dinner'], [bf(25), 'shouting_at_table']] as K<PoseName>,
  b3Expr: [[0, 'numb'], [bf(24), 'cold'], [bf(25), 'angry']] as K<Expression>,
  // CTA: keluar rumah -> buang HP -> lega
  ctaPose: [[0, 'walking'], [bf(27, 52), 'tossing_phone_in_trash'], [bf(28) + 10, 'standing_tall_chest_out']] as K<PoseName>,
  ctaExpr: [[0, 'determined'], [bf(28) + 10, 'relieved']] as K<Expression>,
};

/* ---------------- ISTRI ---------------- */
export const WIFE = {
  oneShotPose: [[0, 'sitting_on_bed_waiting'], [WF.nyentuh - 6, 'reaching_out_hand']] as K<FPoseName>,
  oneShotExpr: [[0, 'waiting'], [WF.nyentuh - 6, 'hopeful'], [WF.sendiri, 'rejected']] as K<FExpression>,
  b1Pose: [[0, 'sitting_on_bed_waiting'], [bf(8), 'hugging_pillow_crying']] as K<FPoseName>,
  b1Expr: [[0, 'hopeful'], [WF.malam, 'disappointed'], [bf(8), 'crying']] as K<FExpression>,
  b3Pose: [[0, 'talking'], [bf(23), 'warm_hug_unreturned'], [bf(24), 'talking'], [bf(25), 'recoiling_hands_up']] as K<FPoseName>,
  b3Expr: [[0, 'happy'], [bf(23), 'warm'], [WF.mati, 'lonely'], [bf(24), 'happy'], [bf(25), 'scared']] as K<FExpression>,
};
/* ---------------- ANAK ---------------- */
export const CHILD = {
  b3Pose: [[0, 'chatting_at_table'], [bf(25) + 2, 'covering_ears']] as K<CPoseName>,
  b3Expr: [[0, 'happy'], [bf(25) + 2, 'scared']] as K<CExpression>,
};
/* ---------------- DOKTER ---------------- */
export const DOCTOR = {
  pose: [[0, 'explaining'], [bf(11, 30), 'writing_board'], [WF.porn - 12, 'pointing_board'], [bf(12), 'explaining']] as K<DoctorPose>,
};
