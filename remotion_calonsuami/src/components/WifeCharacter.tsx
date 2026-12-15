import React from 'react';
import {interpolate as fInterp} from 'flubber';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, clamp, lerp, rand} from '../theme';
import {Halo} from './Lit';
import {BedCs, BedSeatCs, GlowCs, GuestChairCs, PillowCs, PlannerCs, RattanChairCs, RingBoxCs, TeaCupCs} from './CalonProps';

/* ---------------------------------------------------------------------------
 * ISTRI video "calon suami pecandu PMO": rig wanita tanpa hijab (wajah, rambut hitam sebahu setengah diikat = rig FemaleCharacterNoHijab)
 * + OUTFIT BARU: 'kebaya' (kebaya krem brokat lengan panjang + kain batik cokelat-krem panjang, jepit bunga melati) untuk lamaran,
 * 'home' (tunik rumahan dusty rose lengan 3/4 + celana kulot krem + sandal rumah). Rig baru bisa JALAN (siklus kaki + ayun lengan),
 * DUDUK (perch), REBAHAN (roll), dan semua pose/ekspresi BARU. (0,0) = tanah, atas = -y. R = kiri layar, L = kanan layar.
 * ------------------------------------------------------------------------- */

export type WExpr = 'neutral' | 'shy_happy' | 'hopeful' | 'uncomfortable' | 'hurt' | 'scared' | 'patient' | 'frustrated' | 'sad' | 'resolute' | 'laughing';
export type WPose = 'standing'
  | 'smiling_shy_at_lamaran' | 'holding_wedding_ring_box' | 'lying_awake_facing_wall' | 'standing_up_taking_pillow_leaving'
  | 'flinching_at_dining_table' | 'setting_down_plate_carefully' | 'sitting_beside_husband_talking' | 'showing_planner_to_husband'
  | 'waving_hand_in_front_of_husband' | 'holding_tea_cup_alone' | 'standing_at_window_thinking' | 'looking_at_empty_frame'
  | 'laughing_with_husband_on_bed' | 'walking_with_tea_tray' | 'crossing_arms_refusing_label' | 'flicking_light_switch' | 'waiting_in_kitchen_smiling';
export const W_POSES: WPose[] = ['smiling_shy_at_lamaran', 'holding_wedding_ring_box', 'lying_awake_facing_wall', 'standing_up_taking_pillow_leaving',
  'flinching_at_dining_table', 'setting_down_plate_carefully', 'sitting_beside_husband_talking', 'showing_planner_to_husband',
  'waving_hand_in_front_of_husband', 'holding_tea_cup_alone', 'standing_at_window_thinking', 'looking_at_empty_frame',
  'laughing_with_husband_on_bed', 'walking_with_tea_tray', 'crossing_arms_refusing_label', 'flicking_light_switch', 'waiting_in_kitchen_smiling'];
export type WOutfit = 'kebaya' | 'home';

type Limb = {a: number; b: number};
type Pose = {pelvisY: number; lean: number; headTilt: number; headDY: number; pitch: number; turn: number; armR: Limb; armL: Limb;
  perch: number; roll: number; liftY: number; walk: number; shrink: number; tremble: number; palmR: number; palmL: number;
  shyRock: number; talkGest: number; wave: number; sip: number; lower: number; flinch: number; chinTap: number; reach: number; laugh: number;
  crossX: number; flick: number; sway: number; stepBack: number};
const P0: Pose = {pelvisY: 205, lean: 0, headTilt: 0, headDY: 0, pitch: 0, turn: 0, armR: {a: 9, b: -8}, armL: {a: 9, b: -8},
  perch: 0, roll: 0, liftY: 0, walk: 0, shrink: 0, tremble: 0, palmR: 0, palmL: 0,
  shyRock: 0, talkGest: 0, wave: 0, sip: 0, lower: 0, flinch: 0, chinTap: 0, reach: 0, laugh: 0, crossX: 0, flick: 0, sway: 0, stepBack: 0};
const mk = (o: Partial<Pose>): Pose => ({...P0, ...o});
const PERCH = {perch: 1, pelvisY: 150};
const PERCH_BED = {perch: 1, pelvisY: 158};

/* IK 2 tulang lengan istri: target tangan di frame torso (pinggul 0,0; bahu +-52,-134; kepala 0,-270; mulut -226) */
const ik = (side: -1 | 1, hx: number, hy: number, out = 1): Limb => {
  const S = {x: side * 52, y: -134};
  const dx = hx - S.x, dy = hy - S.y;
  const d = Math.min(141, Math.max(8, Math.hypot(dx, dy)));
  const deg = (r: number) => (r * 180) / Math.PI;
  const g0 = deg(Math.atan2(dx, dy));
  const al = deg(Math.acos(Math.min(1, Math.max(-1, (74 * 74 + d * d - 68 * 68) / (2 * 74 * d)))));
  const el = (g: number) => ({x: S.x + Math.sin((g * Math.PI) / 180) * 74, y: S.y + Math.cos((g * Math.PI) / 180) * 74});
  const c1 = g0 + al, c2 = g0 - al;
  const pick = (side * el(c1).x > side * el(c2).x) === (out === 1) ? c1 : c2;
  const E = el(pick);
  const T = {x: S.x + Math.sin((g0 * Math.PI) / 180) * d, y: S.y + Math.cos((g0 * Math.PI) / 180) * d};
  const g2 = deg(Math.atan2(T.x - E.x, T.y - E.y));
  return {a: pick * side, b: (g2 - pick) * side};
};

export const WPOSES: Record<WPose, Pose> = {
  standing: P0,
  // duduk di kursi tamu, tangan terlipat di pangkuan, kepala menunduk miring, badan bergoyang malu
  smiling_shy_at_lamaran: mk({...PERCH, armR: ik(-1, 6, -24, 0), armL: ik(1, -6, -30, 0), headTilt: 9, pitch: 0.2, shyRock: 1, turn: -0.15}),
  // duduk, dua tangan memegang kotak cincin terbuka di depan dada, melirik malu
  holding_wedding_ring_box: mk({...PERCH, armR: ik(-1, -14, -116, 0), armL: ik(1, 14, -116, 0), headTilt: 6, pitch: 0.16, shyRock: 0.5, turn: -0.1}),
  // rebahan miring (kepala kiri), terjaga, tangan kanan di bawah pipi, selimut sampai bahu
  lying_awake_facing_wall: mk({roll: -90, liftY: 56, pelvisY: 205, armR: ik(-1, 40, -250, 0), armL: ik(1, 60, -100, 0), headTilt: 0, sway: 0.2}),
  // jalan tegas ke kanan, bantal dikepit lengan kiri, dagu naik
  standing_up_taking_pillow_leaving: mk({walk: 1, turn: 0.3, lean: 3, pitch: -0.08, armL: ik(1, 54, -110, 0), armR: {a: 10, b: -10}}),
  // duduk di kursi makan, mundur kaget: badan condong ke kanan menjauh, dua tangan terangkat di dada, gemetar
  flinching_at_dining_table: mk({...PERCH, lean: 9, turn: -0.3, armR: ik(-1, -14, -170, 0), armL: ik(1, 30, -178, 0), palmR: 1, palmL: 1, shrink: 0.6, flinch: 1, tremble: 0.6}),
  // berdiri membungkuk, menaruh piring pelan dengan dua tangan (propK: piring turun ke meja)
  setting_down_plate_carefully: mk({lean: -9, turn: -0.3, pitch: 0.22, armR: ik(-1, -120, -80, 0), armL: ik(1, -40, -84, 0), lower: 1}),
  // duduk di kursi rotan menghadap suami (kiri), tangan kanan bergestur saat bicara
  sitting_beside_husband_talking: mk({...PERCH, turn: -0.4, lean: -4, armR: ik(-1, -96, -150), armL: ik(1, 16, -40, 0), palmR: 1, talkGest: 1, headTilt: -4}),
  // duduk, menyodorkan buku rencana terbuka ke suami (kiri)
  showing_planner_to_husband: mk({...PERCH, turn: -0.42, lean: -6, armR: ik(-1, -120, -150), armL: ik(1, -40, -150, 0), headTilt: -5, talkGest: 0.4}),
  // berdiri condong ke kiri, melambaikan tangan kanan di depan muka suami
  waving_hand_in_front_of_husband: mk({lean: -10, turn: -0.4, armR: ik(-1, -132, -236), armL: ik(1, 30, -60, 0), palmR: 1, wave: 1, stepBack: -1}),
  // duduk sendirian, cangkir teh di dua tangan di depan dada, sesekali menyeruput
  holding_tea_cup_alone: mk({...PERCH, armR: ik(-1, -8, -128, 0), armL: ik(1, 18, -124, 0), pitch: 0.12, headTilt: 5, sip: 1}),
  // berdiri di jendela (kanan) berpikir: tangan kanan di dagu, lengan kiri melintang di pinggang
  standing_at_window_thinking: mk({turn: 0.35, armR: ik(-1, -8, -212, 0), armL: ik(1, -34, -70, 0), chinTap: 1, headTilt: 5, pitch: -0.05}),
  // berdiri menatap bingkai foto kosong di rak (kanan), tangan kiri menyentuh bingkai
  looking_at_empty_frame: mk({turn: 0.45, lean: 3, armL: ik(1, 136, -168), armR: ik(-1, -20, -84, 0), reach: 1, headTilt: 7, pitch: 0.06, palmL: 1}),
  // duduk di tepi kasur tertawa, tangan kanan menutup mulut, tangan kiri di kasur
  laughing_with_husband_on_bed: mk({...PERCH_BED, turn: -0.25, armR: ik(-1, -10, -214, 0), armL: ik(1, 110, -20), laugh: 1, palmR: 1}),
  // jalan ke kanan membawa nampan teh dua tangan di depan dada
  walking_with_tea_tray: mk({walk: 0.8, turn: 0.3, armR: ik(-1, 30, -108, 0), armL: ik(1, 70, -108, 0), pitch: 0.05}),
  // berdiri menyilangkan dua lengan membentuk X di depan dada (menolak label), dagu naik
  crossing_arms_refusing_label: mk({armR: ik(-1, 64, -158, 0), armL: ik(1, -64, -158, 0), crossX: 1, pitch: -0.1, headTilt: -3, turn: -0.1}),
  // menekan saklar lampu di dinding (kanan atas)
  flicking_light_switch: mk({turn: 0.4, lean: 4, armL: ik(1, 130, -230), armR: ik(-1, -20, -80, 0), flick: 1, palmL: 0}),
  // berdiri menunggu sabar di dapur, tangan bertaut di depan, goyang pelan
  waiting_in_kitchen_smiling: mk({armR: ik(-1, 4, -40, 0), armL: ik(1, -4, -40, 0), sway: 1, headTilt: 4}),
};

/* ---------------- ekspresi ---------------- */
type Brow = {y: number; rot: number};
type Eye = {lid: number; lidB: number; iris: number; dx: number; dy: number};
type ExprDef = {mouth: string; browR: Brow; browL: Brow; eye: Eye; tears: number; blush: number; sweat: number; pale: number};
const E = (o: Partial<Eye>): Eye => ({lid: 0.1, lidB: 0, iris: 1, dx: 0, dy: 0, ...o});
const D = (o: Partial<ExprDef> & {mouth: string}): ExprDef => ({browR: {y: 0, rot: 0}, browL: {y: 0, rot: 0}, eye: E({}), tears: 0, blush: 0, sweat: 0, pale: 0, ...o});
export const WEXPR: Record<WExpr, ExprDef> = {
  neutral: D({mouth: 'M -14 0 Q 0 4 14 0 Q 0 7 -14 0 Z'}),
  // malu bahagia: senyum lebar tertutup, mata melengkung setengah, pipi merah, lirik ke bawah
  shy_happy: D({mouth: 'M -18 -1 Q 0 12 18 -1 Q 0 15 -18 -1 Z', browR: {y: -6, rot: -8}, browL: {y: -6, rot: 8}, eye: E({lid: 0.5, lidB: 0.25, dx: -0.3, dy: 0.5}), blush: 1.1}),
  hopeful: D({mouth: 'M -16 0 Q 0 8 16 0 Q 0 12 -16 0 Z', browR: {y: -9, rot: -10}, browL: {y: -9, rot: 10}, eye: E({lid: 0.02, iris: 1.08, dx: -0.3, dy: -0.25}), blush: 0.5}),
  uncomfortable: D({mouth: 'M -12 4 L 12 4 L 12 7 L -12 7 Z', browR: {y: -3, rot: -12}, browL: {y: -3, rot: 12}, eye: E({lid: 0.3, dx: 0.7, dy: 0.4}), sweat: 0.5}),
  hurt: D({mouth: 'M -16 5 Q -8 0 0 4 Q 8 0 16 5 Q 8 9 0 7 Q -8 9 -16 5 Z', browR: {y: -6, rot: -20}, browL: {y: -6, rot: 20}, eye: E({lid: 0.22, dy: 0.3}), tears: 0.45}),
  scared: D({mouth: 'M -10 0 C -10 -12 10 -12 10 0 C 10 16 -10 16 -10 0 Z', browR: {y: -12, rot: -16}, browL: {y: -12, rot: 16}, eye: E({lid: 0, iris: 0.6}), sweat: 0.8, pale: 0.5}),
  // sabar: senyum tipis menahan, alis naik sedikit di tengah, mata lembut
  patient: D({mouth: 'M -14 2 Q 0 8 14 2 Q 0 9 -14 2 Z', browR: {y: -5, rot: -10}, browL: {y: -5, rot: 10}, eye: E({lid: 0.32, lidB: 0.1, dx: -0.2})}),
  // kesal: bibir mengerucut miring, alis menukik, hembus napas
  frustrated: D({mouth: 'M -14 6 Q -4 0 4 4 Q 10 2 15 6 Q 4 10 -14 8 Z', browR: {y: 4, rot: 16}, browL: {y: 2, rot: -12}, eye: E({lid: 0.36, dx: -0.5})}),
  sad: D({mouth: 'M -16 8 Q 0 -4 16 8 Q 0 1 -16 8 Z', browR: {y: -4, rot: -16}, browL: {y: -4, rot: 16}, eye: E({lid: 0.42, dy: 0.45}), tears: 0.15}),
  // tegas: bibir rapat lurus, alis mantap turun sedikit, tatapan lurus
  resolute: D({mouth: 'M -14 3 L 14 3 L 13 7 L -13 7 Z', browR: {y: 3, rot: 10}, browL: {y: 3, rot: -10}, eye: E({lid: 0.18, iris: 0.92, dx: 0.15})}),
  laughing: D({mouth: 'M -20 -2 Q 0 0 20 -2 Q 16 20 0 22 Q -16 20 -20 -2 Z', browR: {y: -8, rot: -8}, browL: {y: -8, rot: 8}, eye: E({lid: 0.7, lidB: 0.45}), blush: 0.9}),
};

const cache = new Map<string, (t: number) => string>();
const morph = (a: string, b: string, t: number) => {
  if (a === b || t >= 1) return b;
  if (t <= 0) return a;
  const k = a + '|' + b;
  if (!cache.has(k)) cache.set(k, fInterp(a, b, {maxSegmentLength: 3}));
  return cache.get(k)!(t);
};
type KF<T> = T | Array<[number, T]>;
const activeKF = <T,>(v: KF<T>, f: number) => {
  const l = Array.isArray(v) ? (v as Array<[number, T]>) : [[-1000, v as T] as [number, T]];
  let i = 0;
  for (let k = 0; k < l.length; k++) if (f >= l[k][0]) i = k;
  return {cur: l[i][1], prev: l[Math.max(0, i - 1)][1], at: l[i][0], first: i === 0};
};
const lerpPose = (a: Pose, b: Pose, t: number): Pose => {
  const o = {} as Record<string, unknown>;
  for (const k of Object.keys(a) as (keyof Pose)[]) {
    const va = a[k], vb = b[k];
    o[k] = typeof va === 'number' ? lerp(va, vb as number, t) : {a: lerp((va as Limb).a, (vb as Limb).a, t), b: lerp((va as Limb).b, (vb as Limb).b, t)};
  }
  return o as Pose;
};
const rad = (d: number) => (d * Math.PI) / 180;
const dir = (deg: number) => [Math.sin(rad(deg)), Math.cos(rad(deg))];

// warna outfit
const OUTF = {
  kebaya: {top: '#EFE2C4', topD: '#D6C29A', topL: '#FBF3E0', lace: '#C9B07A', skirt: '#7A4A2A', skirtD: '#5A341C', skirtL: '#C99A5A', shoe: '#C9A35A', sole: '#8E6A3A'},
  home: {top: '#C98A9A', topD: '#A86A7C', topL: '#E6AEBA', lace: '#B47486', skirt: '#E8DAC0', skirtD: '#C9B694', skirtL: '#F6EDDC', shoe: '#8A6A72', sole: '#5E444C'},
};
const HAIR = {hair: '#1C1416', hairL: '#3C2C30', scr: '#E9A8B8'};

export type WifeProps = {
  x?: number; y?: number; scale?: number; expression?: KF<WExpr>; pose?: KF<WPose>; lookAt?: {x: number; y: number}; blinkSeed?: number;
  rim?: boolean; rimColor?: string; rimColor2?: string; id?: string; noProps?: boolean; noFurn?: boolean; propK?: number; outfit?: WOutfit;
  walkSpeed?: number;
};

export const WifeCharacter: React.FC<WifeProps> = ({
  x = 540, y = 1250, scale = 1, expression = 'neutral', pose = 'standing', lookAt = {x: 0, y: 0}, blinkSeed = 5,
  rim = false, rimColor = '#FFF4E0', rimColor2 = '#FFB23F', id = 'wf', noProps = false, noFurn = false, propK = 0, outfit = 'home', walkSpeed = 1,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const O = OUTF[outfit];

  const pk = activeKF(pose, frame);
  const k0 = frame - pk.at;
  const antic = pk.first ? 0 : k0 >= 0 && k0 < 6 ? Math.sin((k0 / 6) * Math.PI) * 0.1 : 0;
  const sp = (d: number, st: number, dm: number) => (pk.first ? 1 : spring({frame: frame - pk.at - d, fps, config: {damping: dm, stiffness: st, mass: 0.7}}) - antic);
  const A = WPOSES[pk.prev], B = WPOSES[pk.cur];
  const Pb = lerpPose(A, B, sp(0, 170, 15)), Pa = lerpPose(A, B, sp(2, 120, 11)), Ph = lerpPose(A, B, sp(3, 105, 10));
  const P: Pose = {...Pb, armR: Pa.armR, armL: Pa.armL, headTilt: Ph.headTilt, headDY: Ph.headDY, pitch: Ph.pitch, turn: Ph.turn};
  const perch = P.perch;

  const ek = activeKF(expression, frame);
  const et0 = ek.first ? 1 : clamp((frame - ek.at) / 7);
  const et = et0 * et0 * (3 - 2 * et0);
  const Xa = WEXPR[ek.prev], Xb = WEXPR[ek.cur];
  const L = (a: number, b: number) => lerp(a, b, et);
  const X = {
    mouth: morph(Xa.mouth, Xb.mouth, et), browR: {y: L(Xa.browR.y, Xb.browR.y), rot: L(Xa.browR.rot, Xb.browR.rot)},
    browL: {y: L(Xa.browL.y, Xb.browL.y), rot: L(Xa.browL.rot, Xb.browL.rot)},
    eye: {lid: L(Xa.eye.lid, Xb.eye.lid), lidB: L(Xa.eye.lidB, Xb.eye.lidB), iris: L(Xa.eye.iris, Xb.eye.iris), dx: L(Xa.eye.dx, Xb.eye.dx), dy: L(Xa.eye.dy, Xb.eye.dy)},
    tears: L(Xa.tears, Xb.tears), blush: L(Xa.blush, Xb.blush), sweat: L(Xa.sweat, Xb.sweat), pale: L(Xa.pale, Xb.pale),
  };

  // ---- idle hidup + gerak sekunder pose ----
  const breathe = Math.sin(t * 2 * Math.PI * 0.3 + blinkSeed);
  const still = 1 - Math.min(1, P.walk);
  const wsh = Math.sin(t * 2 * Math.PI * 0.21 + blinkSeed) * (1 - perch) * still;
  const micro = (k: number) => Math.sin(t * (1.2 + k * 0.33) + k * 2.3) + 0.4 * Math.sin(t * (2.1 + k * 0.4) + k);
  const trem = P.tremble * Math.sin(t * 34) * 1.2;
  let armR = {a: P.armR.a + micro(1) * 2 + trem, b: P.armR.b + micro(2) * 3};
  let armL = {a: P.armL.a + micro(3) * 2 + trem, b: P.armL.b + micro(4) * 3};
  let lean = P.lean + wsh * 1.2 + trem * 0.6;
  let headTilt = P.headTilt, pitch = P.pitch, headDY = P.headDY, shrink = P.shrink;
  if (P.shyRock > 0.01) { const w = Math.sin(t * 2 * Math.PI * 0.5); lean += w * 3 * P.shyRock; headTilt += w * 3 * P.shyRock; }
  if (P.talkGest > 0.01) { const w = Math.sin(t * 2 * Math.PI * 0.9), w2 = Math.sin(t * 2 * Math.PI * 1.7); armR = {a: armR.a + w * 9 * P.talkGest, b: armR.b + w2 * 12 * P.talkGest}; headTilt += w * 2 * P.talkGest; }
  if (P.wave > 0.01) { const w = Math.sin(t * 2 * Math.PI * 2.4); armR = {a: armR.a + w * 10 * P.wave, b: armR.b + w * 18 * P.wave}; }
  if (P.sip > 0.01) { const c = (t / 3.4) % 1, k = c < 0.18 ? c / 0.18 : c < 0.42 ? 1 : c < 0.6 ? 1 - (c - 0.42) / 0.18 : 0, e = k * k * (3 - 2 * k);
    const SIPR = ik(-1, -4, -214, 0), SIPL = ik(1, 14, -210, 0);
    armR = {a: lerp(armR.a, SIPR.a, e * P.sip), b: lerp(armR.b, SIPR.b, e * P.sip)}; armL = {a: lerp(armL.a, SIPL.a, e * P.sip), b: lerp(armL.b, SIPL.b, e * P.sip)}; pitch -= e * 0.1 * P.sip; }
  if (P.lower > 0.01) { const kk = clamp(propK <= 0 ? 0.5 + 0.5 * Math.sin(t * 1.2) : propK); armR = {a: armR.a, b: armR.b + (1 - kk) * -20 * P.lower}; armL = {a: armL.a, b: armL.b + (1 - kk) * -20 * P.lower}; lean -= kk * 3 * P.lower; }
  if (P.flinch > 0.01) { const c = (t / 2.2) % 1, k = c < 0.06 ? c / 0.06 : c < 0.5 ? 1 : c < 0.8 ? 1 - (c - 0.5) / 0.3 : 0; lean += k * 5 * P.flinch; headDY -= k * 6 * P.flinch; shrink += k * 0.3 * P.flinch; }
  if (P.chinTap > 0.01) { const c = (t / 1.6) % 1, k = c < 0.2 ? Math.sin((c / 0.2) * Math.PI) : 0; armR = {a: armR.a, b: armR.b - k * 6 * P.chinTap}; headTilt += Math.sin(t * 0.6) * 2 * P.chinTap; }
  if (P.reach > 0.01) { const w = Math.sin(t * 2 * Math.PI * 0.25); armL = {a: armL.a + w * 4 * P.reach, b: armL.b + w * 5 * P.reach}; }
  if (P.laugh > 0.01) { const w = Math.abs(Math.sin(t * 2 * Math.PI * 2.8)); lean -= w * 2 * P.laugh; headDY += w * 3 * P.laugh; shrink += w * 0.15 * P.laugh; }
  if (P.flick > 0.01) { const c = (t / 2) % 1, k = c < 0.12 ? Math.sin((c / 0.12) * Math.PI) : 0; armL = {a: armL.a + k * 5 * P.flick, b: armL.b - k * 10 * P.flick}; }
  if (P.sway > 0.01) { lean += Math.sin(t * 2 * Math.PI * 0.22) * 2.5 * P.sway; headTilt += Math.sin(t * 2 * Math.PI * 0.22 + 1) * 2 * P.sway; }
  // jalan: ayun lengan (kecuali lengan yang memegang barang)
  const cyc = t * 2 * Math.PI * 1.5 * walkSpeed;
  const sw = Math.sin(cyc) * P.walk;
  const holdsR = pk.cur === 'walking_with_tea_tray';
  if (!holdsR) armR = {a: armR.a - sw * 16, b: armR.b};
  const stepBob = -Math.abs(Math.cos(cyc)) * 6 * P.walk;

  let blink = 0;
  { const per = 2.2 + rand(blinkSeed) * 1.8, kk = Math.floor(t / per), tb = t - kk * per - rand(blinkSeed + kk * 7.1) * 0.6; if (tb >= 0 && tb < 0.17) blink = Math.sin((tb / 0.17) * Math.PI); }
  let glance = 0;
  { const gp = 1.9 + rand(blinkSeed * 3.3) * 0.6, gk = Math.floor(t / gp), gt = t - gk * gp; if (rand(gk * 4.1 + blinkSeed) > 0.45 && gt > 0.3 && gt < 1.0) glance = (rand(gk * 7.7 + blinkSeed) > 0.5 ? 1 : -1) * 0.4; }

  const pelvisY = P.pelvisY - stepBob;
  const torsoH = 160 * (1 + breathe * 0.008) * (1 - 0.05 * clamp(shrink));
  const armPts = (side: -1 | 1, l: Limb) => {
    const sh = {x: side * 52, y: -torsoH + 26 + clamp(shrink) * 8};
    const a1 = side * l.a, d1 = dir(a1);
    const el = {x: sh.x + d1[0] * 74, y: sh.y + d1[1] * 74};
    const a2 = a1 + side * l.b, d2 = dir(a2);
    return {sh, el, hand: {x: el.x + d2[0] * 68, y: el.y + d2[1] * 68}, a2};
  };
  const AR = armPts(-1, armR), AL = armPts(1, armL);
  const skin = C.skin, skinS = C.skinShade;

  const arm = (pts: ReturnType<typeof armPts>, side: -1 | 1, palm: number) => {
    const d = dir(pts.a2);
    // kebaya: lengan panjang sampai pergelangan (renda di ujung); home: lengan 3/4 (sampai bawah siku)
    const kSleeve = outfit === 'kebaya' ? 0.9 : 0.25;
    const end = {x: pts.el.x + (pts.hand.x - pts.el.x) * kSleeve, y: pts.el.y + (pts.hand.y - pts.el.y) * kSleeve};
    return (
      <g>
        <path d={`M ${pts.sh.x} ${pts.sh.y} L ${pts.el.x} ${pts.el.y} L ${pts.hand.x - d[0] * 10} ${pts.hand.y - d[1] * 10}`} stroke={skin} strokeWidth={26}
          strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M ${pts.sh.x} ${pts.sh.y} L ${pts.el.x} ${pts.el.y} L ${end.x} ${end.y}`} stroke={O.top} strokeWidth={outfit === 'kebaya' ? 32 : 36} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M ${pts.sh.x} ${pts.sh.y} L ${pts.el.x} ${pts.el.y}`} stroke={O.topL} strokeWidth={6} strokeLinecap="round" opacity={0.45} transform={`translate(${-side * 8},-3)`} />
        {outfit === 'kebaya' ? (
          <circle cx={end.x} cy={end.y} r={17} fill="none" stroke={O.lace} strokeWidth={3} strokeDasharray="4 4" />
        ) : (
          <circle cx={end.x} cy={end.y} r={18} fill={O.topD} opacity={0.6} />
        )}
        <g transform={`translate(${pts.hand.x},${pts.hand.y}) rotate(${-pts.a2})`}>
          {palm > 0.5 ? (
            <g>
              <ellipse cx={0} cy={4} rx={15} ry={17} fill={skin} />
              {[-8, -2.5, 3, 8.5].map((fx, i) => <rect key={i} x={fx - 3} y={10} width={6} height={13 - Math.abs(i - 1.5) * 1.5} rx={3} fill={skin} />)}
              <ellipse cx={-side * 14} cy={0} rx={5} ry={9} fill={skin} transform={`rotate(${side * 40})`} />
            </g>
          ) : (
            <g>
              <ellipse cx={0} cy={2} rx={14} ry={16} fill={skin} />
              <ellipse cx={-side * 11} cy={-3} rx={6} ry={9} fill={skin} transform={`rotate(${side * 30})`} />
              <path d="M -9 10 Q 0 18 9 10" stroke={skinS} strokeWidth={2.2} fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>
    );
  };

  // ---------- kepala (rig wajah + rambut sebahu setengah diikat) ----------
  const turn = P.turn;
  const tx = turn * 12, pDY = pitch * 22;
  const eye = (cx: number, side: -1 | 1) => {
    const lid = clamp(Math.max(X.eye.lid, blink));
    const ix = (X.eye.dx + glance + lookAt.x * 0.8) * 6, iy = (X.eye.dy + lookAt.y * 0.8) * 3.6;
    const W2 = 19;
    const almond = `M ${-W2} 0 Q 0 -16 ${W2} 0 Q 0 12 ${-W2} 0 Z`;
    const lidY = lerp(-12, 7, lid), botY = lerp(9, -2, X.eye.lidB);
    const cid = `${id}-we${side}`;
    return (
      <g transform={`translate(${cx + tx},${pDY})`}>
        <clipPath id={cid}><path d={almond} /></clipPath>
        <path d={almond} fill="#FFFFFF" />
        <g clipPath={`url(#${cid})`}>
          <circle cx={ix} cy={iy + 1} r={10 * X.eye.iris} fill="#4A2B1C" />
          <circle cx={ix} cy={iy + 1} r={5.4 * X.eye.iris} fill="#120A0A" />
          <circle cx={ix + 3.5} cy={iy - 3} r={2.8} fill="#FFFFFF" opacity={0.9} />
          <rect x={-30} y={-30} width={60} height={lidY + 30} fill={skin} />
          <rect x={-30} y={botY} width={60} height={30} fill={skin} />
        </g>
        <path d={`M ${-W2 - 2} ${Math.min(lidY, 0) + 1} Q 0 ${lidY - 4} ${W2 + 2} ${Math.min(lidY, 0) + 1}`} stroke="#241418" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d={`M ${side * (W2 - 1)} ${Math.min(lidY, 0)} l ${side * 7} -5 M ${side * (W2 - 6)} ${Math.min(lidY, 0) - 3} l ${side * 6} -6`} stroke="#241418" strokeWidth={3} strokeLinecap="round" />
      </g>
    );
  };
  const brow = (cx: number, b: Brow) => (
    <rect x={-17} y={-3.5} width={34} height={7} rx={3.5} fill="#2A1A1C" transform={`translate(${cx + tx * 1.1},${-30 + b.y + pDY}) rotate(${b.rot})`} />
  );
  const headY = -torsoH - 18 - 92 + headDY + Math.sin(t * Math.PI) * 0.8;
  const FACE = 'M 0 -84 C 48 -84 72 -52 72 -8 C 72 40 44 78 0 86 C -44 78 -72 40 -72 -8 C -72 -52 -48 -84 0 -84 Z';
  const hs = Math.sin(t * 1.4 + blinkSeed) * 3 + sw * 3;
  const HAIR_BACK = `M 0 -112 C 70 -112 104 -70 100 -8 C 98 40 104 82 ${112 + hs} 116 Q 80 128 54 112 L 40 60 L -40 60 L -54 112 Q -80 128 ${-112 + hs} 116 C -104 82 -98 40 -100 -8 C -104 -70 -70 -112 0 -112 Z`;
  const HAIR_TOP = `M -82 -6 C -96 -70 -54 -116 0 -114 C 60 -114 98 -74 86 -4 C 80 -30 66 -54 42 -64 C 10 -56 -18 -60 -34 -76 C -44 -50 -62 -30 -82 -6 Z`;
  const scr = (
    <g transform="translate(6,-112)">
      <path d="M -16 6 Q -22 -14 0 -20 Q 22 -14 16 6 Z" fill={HAIR.hair} />
      <path d={`M 10 -6 Q ${30 + hs} 6 ${26 + hs} 30`} stroke={HAIR.hair} strokeWidth={9} fill="none" strokeLinecap="round" />
      <rect x={-14} y={2} width={28} height={6} rx={3} fill={outfit === 'kebaya' ? '#F4EEDC' : HAIR.scr} />
    </g>
  );
  const head = (
    <g transform={`translate(0,${-torsoH}) rotate(${headTilt + Math.sin(t * 1.6) * 0.8}) translate(0,${headY + torsoH})`}>
      <path d={HAIR_BACK} fill={HAIR.hair} />
      <g transform={`translate(${tx * 0.3},${pDY * 0.3})`}>
        <rect x={-20} y={64} width={40} height={50} fill={skinS} />
        <path d={FACE} fill={`url(#${id}-wskin)`} />
      </g>
      <ellipse cx={-40 + tx} cy={30 + pDY} rx={14} ry={7} fill="#FF7A8A" opacity={X.blush * 0.35} />
      <ellipse cx={40 + tx} cy={30 + pDY} rx={14} ry={7} fill="#FF7A8A" opacity={X.blush * 0.35} />
      <path d={FACE} fill="#B9C4E0" opacity={X.pale * 0.25} transform={`translate(${tx * 0.3},${pDY * 0.3})`} />
      {eye(-30, -1)}
      {eye(30, 1)}
      {brow(-30, X.browR)}
      {brow(30, X.browL)}
      <path d={`M ${3 + tx * 1.2} ${8 + pDY} Q ${9 + tx * 1.2} ${22 + pDY} ${tx * 1.2} ${26 + pDY}`} stroke={skinS} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <g transform={`translate(${tx * 1.1},${50 + pDY * 0.9})`}><path d={X.mouth} fill="#A8445A" /></g>
      {[-1, 1].map((sd) => <circle key={sd} cx={sd * 74 + tx * 0.3} cy={22 + pDY * 0.5} r={4} fill="#E8D08A" />)}
      <g transform={`translate(${tx * 0.35},${pDY * 0.25})`}>
        <path d={HAIR_TOP} fill={HAIR.hair} />
        <path d="M -30 -100 C 0 -110 40 -104 66 -80" stroke={HAIR.hairL} strokeWidth={7} fill="none" opacity={0.65} strokeLinecap="round" />
        <path d="M -34 -76 C -24 -92 -6 -104 10 -110" stroke={HAIR.hairL} strokeWidth={4} fill="none" opacity={0.5} strokeLinecap="round" />
        <path d={`M -80 -10 Q -86 40 ${-80 + hs * 0.5} 92`} stroke={HAIR.hair} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={`M 82 -8 Q 88 40 ${80 + hs * 0.5} 90`} stroke={HAIR.hair} strokeWidth={14} fill="none" strokeLinecap="round" />
        {/* kebaya: jepit bunga melati di sisi rambut */}
        {outfit === 'kebaya' && (
          <g transform="translate(-70,-74)">
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-8} rx={5} ry={9} fill="#FFFFFF" transform={`rotate(${a})`} />)}
            <circle r={4.5} fill="#F2D06A" />
          </g>
        )}
      </g>
      {scr}
      <path d="M 60 -34 q 7 12 0 17 q -7 -5 0 -17 Z" fill={C.mint} opacity={X.sweat * 0.9} />
      {X.tears > 0.05 && [-1, 1].map((sd) => {
        const ph = (t * 1.3 + (sd > 0 ? 0.5 : 0)) % 1;
        return (
          <g key={sd} opacity={X.tears}>
            <path d={`M ${sd * 30 + tx - 6} ${10 + pDY} Q ${sd * 35 + tx} ${36 + pDY} ${sd * 32 + tx} ${62 + pDY}`} stroke={C.mint} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />
            <circle cx={sd * 33 + tx} cy={18 + pDY + ph * 60} r={5} fill={C.mint} opacity={1 - ph} />
          </g>
        );
      })}
    </g>
  );

  // ---------- bawahan ----------
  const legs = (() => {
    const hips = [-24, 24];
    if (perch > 0.5) {
      if (outfit === 'kebaya') {
        // kain panjang duduk: paha ke kamera, kain jatuh lurus sampai mata kaki
        return (
          <g>
            <path d={`M -64 ${-pelvisY + 6} L 64 ${-pelvisY + 6} L 70 -12 L -70 -12 Z`} fill={O.skirt} />
            {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${-56 + i * 22} ${-pelvisY + 14} L ${-60 + i * 24} -14`} stroke={O.skirtL} strokeWidth={4} strokeDasharray="8 6" opacity={0.7} />)}
            <ellipse cx={0} cy={-pelvisY + 8} rx={70} ry={26} fill={O.skirtD} />
            {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 34} cy={-6} rx={26} ry={10} fill={O.shoe} />)}
          </g>
        );
      }
      return (
        <g>
          {hips.map((hx, i) => (
            <g key={i}>
              <path d={`M ${hx * 1.5} ${-pelvisY + 22} L ${hx * 1.7} -16`} stroke={O.skirt} strokeWidth={46} strokeLinecap="round" />
              <path d={`M ${hx * 1.5 + (i ? -14 : 14)} ${-pelvisY + 30} L ${hx * 1.7 + (i ? -14 : 14)} -20`} stroke={O.skirtD} strokeWidth={4} opacity={0.5} />
              <ellipse cx={hx * 1.5} cy={-pelvisY + 10} rx={34} ry={26} fill={O.skirtL} />
              <ellipse cx={hx * 1.75} cy={-4} rx={30} ry={11} fill={O.shoe} />
            </g>
          ))}
        </g>
      );
    }
    if (outfit === 'kebaya') {
      const sk = sw * 10;
      return (
        <g>
          <path d={`M -56 ${-pelvisY + 4} L 56 ${-pelvisY + 4} L ${64 + sk} -14 Q 0 -6 ${-64 + sk} -14 Z`} fill={O.skirt} />
          {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${-46 + i * 18} ${-pelvisY + 12} L ${-54 + i * 22 + sk} -16`} stroke={O.skirtL} strokeWidth={4} strokeDasharray="8 6" opacity={0.7} />)}
          <path d={`M 40 ${-pelvisY + 4} L ${50 + sk} -14`} stroke={O.skirtD} strokeWidth={5} />
          {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 26 + sd * sw * 12} cy={-5} rx={24} ry={9} fill={O.shoe} />)}
        </g>
      );
    }
    return (
      <g>
        {hips.map((hx, i) => {
          const ph = i === 0 ? 1 : -1;
          const fx = hx * 1.25 + (i === 0 ? -P.stepBack * 30 : 0) + ph * Math.sin(cyc) * 34 * P.walk;
          const lift = Math.max(0, ph * Math.cos(cyc)) * 22 * P.walk;
          return (
            <g key={i}>
              <path d={`M ${hx} ${-pelvisY + 10} L ${fx} ${-14 - lift}`} stroke={O.skirt} strokeWidth={50} strokeLinecap="round" />
              <path d={`M ${hx + (i ? -16 : 16)} ${-pelvisY + 20} L ${fx + (i ? -16 : 16)} ${-18 - lift}`} stroke={O.skirtD} strokeWidth={4} opacity={0.5} />
              <ellipse cx={fx} cy={-4 - lift} rx={32} ry={12} fill={O.shoe} />
              <rect x={fx - 22} y={-16 - lift} width={44} height={8} rx={4} fill={O.sole} />
            </g>
          );
        })}
      </g>
    );
  })();

  // ---------- barang di tangan ----------
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  const kk = clamp(propK <= 0 ? 0.5 + 0.5 * Math.sin(t * 1.2) : propK);
  const handProps = (() => {
    if (noProps) return null;
    switch (pk.cur) {
      case 'holding_wedding_ring_box': return <g transform={`translate(${mid.x},${mid.y - 24})`}><RingBoxCs t={frame} s={1.05} /></g>;
      case 'standing_up_taking_pillow_leaving': return <g transform={`translate(${AL.hand.x - 30},${AL.hand.y - 30}) rotate(-12)`}><PillowCs s={0.9} /></g>;
      case 'setting_down_plate_carefully': return (
        <g transform={`translate(${mid.x - 10},${mid.y - 6})`}>
          <ellipse cx={0} cy={0} rx={62} ry={13} fill="#F4F1EA" stroke="#C9C4BA" strokeWidth={3} />
          <ellipse cx={0} cy={-3} rx={38} ry={7} fill="#E8B46A" />
        </g>
      );
      case 'showing_planner_to_husband': return <g transform={`translate(${mid.x - 20},${mid.y - 40}) rotate(-6)`}><PlannerCs t={frame} s={0.85} /></g>;
      case 'holding_tea_cup_alone': return <g transform={`translate(${mid.x + 4},${mid.y - 24})`}><TeaCupCs t={frame} s={0.95} saucer={false} /></g>;
      case 'walking_with_tea_tray': return (
        <g transform={`translate(${mid.x},${mid.y - 14})`}>
          <rect x={-80} y={-6} width={160} height={14} rx={6} fill="#B98A4E" stroke="#7A5428" strokeWidth={3} />
          <g transform="translate(-24,-30)"><TeaCupCs t={frame} s={0.7} /></g>
          <g transform="translate(40,-26)"><ellipse rx={20} ry={8} fill="#E8B46A" /><ellipse cy={-6} rx={14} ry={6} fill="#C98A4A" /></g>
        </g>
      );
      default: return null;
    }
  })();
  const furn = (() => {
    if (noProps || noFurn) return null;
    switch (pk.cur) {
      case 'smiling_shy_at_lamaran': case 'holding_wedding_ring_box': return <GuestChairCs s={0.92} />;
      case 'sitting_beside_husband_talking': case 'showing_planner_to_husband': case 'holding_tea_cup_alone': return <RattanChairCs s={0.92} />;
      case 'flinching_at_dining_table': return <g><rect x={-56} y={-150} width={112} height={20} rx={6} fill="#6E4226" /><rect x={36} y={-340} width={20} height={340} rx={6} fill="#5A361E" /></g>;
      case 'laughing_with_husband_on_bed': return <BedSeatCs />;
      case 'setting_down_plate_carefully': return (
        <g transform="translate(-170,0)">
          <rect x={-110} y={-236} width={220} height={20} rx={6} fill="#7A4A2A" />
          <rect x={-96} y={-216} width={14} height={216} fill="#5A361E" /><rect x={82} y={-216} width={14} height={216} fill="#5A361E" />
        </g>
      );
      case 'lying_awake_facing_wall': return <g transform="translate(60,0)"><BedCs w={640} top={-150} t={frame} blanket={0} /></g>;
      case 'flicking_light_switch': return (
        <g transform="translate(190,-430)">
          <rect x={-26} y={-38} width={52} height={76} rx={8} fill="#F4F1EA" stroke="#C9C4BA" strokeWidth={3} />
          <rect x={-10} y={-20} width={20} height={40} rx={5} fill="#DAD4C8" transform={`rotate(${kk > 0.5 ? 0 : 180})`} />
          <GlowCs r={60} op={0.5 * (kk > 0.5 ? 1 : 0)} />
        </g>
      );
      default: return null;
    }
  })();
  const furnFront = (() => {
    if (noProps || noFurn) return null;
    switch (pk.cur) {
      case 'sitting_beside_husband_talking': case 'showing_planner_to_husband': case 'holding_tea_cup_alone': return <RattanChairCs s={0.92} front />;
      case 'lying_awake_facing_wall': return <path d={`M -110 -186 Q 120 ${-206 + Math.sin(frame * 0.05) * 3} 380 -180 L 390 -100 L -130 -100 Z`} fill="#8E7AB8" stroke="#5E4C88" strokeWidth={4} />;
      default: return null;
    }
  })();

  const isLying = Math.abs(P.roll) > 10;
  const torsoG = (
    <g transform={`translate(${wsh * 4},${-pelvisY}) rotate(${lean})`}>
      {/* atasan: kebaya (brokat krem + kutubaru + bros) / tunik dusty rose panjang */}
      {outfit === 'kebaya' ? (
        <g>
          <path d={`M -56 ${-torsoH + 18} Q -66 ${-torsoH + 6} -40 ${-torsoH + 2} L 40 ${-torsoH + 2} Q 66 ${-torsoH + 6} 56 ${-torsoH + 18}
            L 48 ${-torsoH * 0.4} Q 42 ${-torsoH * 0.2} 58 26 Q 0 40 -58 26 Q -42 ${-torsoH * 0.2} -48 ${-torsoH * 0.4} Z`} fill={`url(#${id}-wtop)`} />
          {Array.from({length: 14}).map((_, i) => <circle key={i} cx={-40 + (i % 5) * 20 + (Math.floor(i / 5) % 2) * 10} cy={-torsoH + 50 + Math.floor(i / 5) * 40} r={6} fill="none" stroke={O.lace} strokeWidth={2} opacity={0.8} />)}
          <path d={`M -22 ${-torsoH + 2} L 0 ${-torsoH + 60} L 22 ${-torsoH + 2} Z`} fill={skinS} />
          <path d={`M -26 ${-torsoH + 2} L 0 ${-torsoH + 66} L 26 ${-torsoH + 2}`} stroke={O.topD} strokeWidth={6} fill="none" />
          <rect x={-14} y={-torsoH + 60} width={28} height={torsoH - 40} fill="#E4D2AA" stroke={O.lace} strokeWidth={2} />
          {[0, 1, 2].map((k) => <circle key={k} cx={0} cy={-torsoH + 74 + k * 26} r={5} fill="#E8C46A" stroke="#B8944A" strokeWidth={1.5} />)}
          <path d="M -54 24 Q 0 36 54 24" stroke={O.lace} strokeWidth={3} strokeDasharray="5 4" fill="none" />
        </g>
      ) : (
        <g>
          <path d={`M -56 ${-torsoH + 18} Q -66 ${-torsoH + 6} -40 ${-torsoH + 2} L 40 ${-torsoH + 2} Q 66 ${-torsoH + 6} 56 ${-torsoH + 18}
            L 52 ${-torsoH * 0.45} Q 50 ${-torsoH * 0.1} 62 46 Q 0 60 -62 46 Q -50 ${-torsoH * 0.1} -52 ${-torsoH * 0.45} Z`} fill={`url(#${id}-wtop)`} />
          <path d={`M -22 ${-torsoH + 2} Q 0 ${-torsoH + 26} 22 ${-torsoH + 2}`} fill={skinS} />
          <path d={`M -26 ${-torsoH + 2} Q 0 ${-torsoH + 30} 26 ${-torsoH + 2}`} stroke={O.topD} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M 0 ${-torsoH + 28} L 0 ${-torsoH + 70}`} stroke={O.topD} strokeWidth={3} />
          {[0, 1].map((k) => <circle key={k} cx={0} cy={-torsoH + 40 + k * 18} r={3} fill="#F6E6EA" />)}
          <path d="M -60 42 Q 0 54 60 42" stroke={O.topD} strokeWidth={4} fill="none" opacity={0.7} />
          <path d={`M -40 ${-torsoH * 0.5} Q -20 ${-torsoH * 0.44} -10 ${-torsoH * 0.48}`} stroke={O.topD} strokeWidth={3} fill="none" opacity={0.5} />
        </g>
      )}
      {head}
      {P.crossX > 0.5 ? (<>{arm(AL, 1, P.palmL)}{arm(AR, -1, P.palmR)}</>) : (<>{arm(AR, -1, P.palmR)}{arm(AL, 1, P.palmL)}</>)}
      {handProps}
    </g>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${id}-wskin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={skin} /><stop offset="0.65" stopColor={skin} /><stop offset="1" stopColor={skinS} />
        </linearGradient>
        <linearGradient id={`${id}-wtop`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={O.topL} /><stop offset="0.45" stopColor={O.top} /><stop offset="1" stopColor={O.topD} />
        </linearGradient>
        <filter id={`${id}-wrim`} x="-35%" y="-25%" width="170%" height="150%" colorInterpolationFilters="sRGB">
          <feOffset in="SourceAlpha" dx={5} dy={4} result="o1" />
          <feComposite in="SourceAlpha" in2="o1" operator="out" result="e1" />
          <feGaussianBlur in="e1" stdDeviation={1.5} result="e1b" />
          <feFlood floodColor={rimColor} />
          <feComposite in2="e1b" operator="in" result="r1" />
          <feOffset in="SourceAlpha" dx={-5} dy={2} result="o2" />
          <feComposite in="SourceAlpha" in2="o2" operator="out" result="e2" />
          <feGaussianBlur in="e2" stdDeviation={1.5} result="e2b" />
          <feFlood floodColor={rimColor2} />
          <feComposite in2="e2b" operator="in" result="r2" />
          <feMerge result="rims"><feMergeNode in="r1" /><feMergeNode in="r2" /></feMerge>
          <feGaussianBlur in="rims" stdDeviation={6} result="rimGlow" />
          <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="dil" />
          <feGaussianBlur in="dil" stdDeviation={16} result="dilB" />
          <feFlood floodColor={rimColor2} floodOpacity={0.35} />
          <feComposite in2="dilB" operator="in" result="back" />
          <feMerge><feMergeNode in="back" /><feMergeNode in="rimGlow" /><feMergeNode in="SourceGraphic" /><feMergeNode in="rims" /></feMerge>
        </filter>
      </defs>
      {furn}
      {!isLying && <ellipse cx={0} cy={6} rx={perch > 0.5 ? 120 : 96} ry={14} fill="#000" opacity={0.28} />}
      <g filter={rim ? `url(#${id}-wrim)` : undefined}>
        <g transform={`translate(0,${P.liftY}) rotate(${P.roll},0,${-pelvisY})`}>
          {legs}
          {torsoG}
        </g>
      </g>
      {furnFront}
    </g>
  );
};

// istri "terang": halo backlight + rim light 2 sisi (wajib bila latar gelap/senada)
export const LitWifeCs: React.FC<WifeProps & {halo?: number; haloColor?: string}> = ({halo = 1, haloColor = '#FFB648', ...props}) => {
  const x = props.x ?? 540, y = props.y ?? 1250, s = props.scale ?? 1;
  return (
    <g>
      {halo > 0 && <Halo x={x} y={y - 330 * s} rx={250 * s} ry={330 * s} color={haloColor} op={0.32 * halo} />}
      <WifeCharacter rim {...props} />
    </g>
  );
};
