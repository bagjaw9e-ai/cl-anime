// KARAKTER per kalimat: pose (nama storyboard), ekspresi (kalimat panjang 1-2 perubahan), progres khusus k. Sinkron ke frame kata.
// Kostum: beskap hitam / kebaya krem emas HANYA kalimat 1-3; mulai kalimat 4 (WEDDING_END_F) hoodie navy / dress kuning.
import {KF, PoseFn} from './components/rigCore';
import {POSES_F, POSES_M} from './components/poses';
import type {ExprName} from './components/flatFace';
import {clamp, io, lerp} from './theme';
import {B, W, WEDDING_END_F} from './timeline';
export type Act = {poses: [number, string][]; expr: KF<ExprName>; k: (f: number, i: number) => number};
export const fnPoses = (a: Act, fem = false): KF<PoseFn> => a.poses.map(([f, n]) => { const p = (fem ? POSES_F : POSES_M)[n]; if (!p) throw new Error('pose ' + n); return [f, p]; });
export const poseIdx = (a: Act, f: number) => { let i = 0; a.poses.forEach(([q], n) => { if (f >= q) i = n; }); return i; };
/** progres linear 0..1 antara frame a dan b */
export const pr = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
/** nilai bertahap [[frame, nilai], ...] dengan peralihan halus d frame */
export const tk = (f: number, ks: [number, number][], d = 12) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) v = lerp(v, ks[i][1], io(pr(f, ks[i][0], ks[i][0] + d))); return v; };
export const pulse = (f: number, at: number, d = 10) => f < at || f > at + d ? 0 : Math.sin(((f - at) / d) * Math.PI);
export const costume = (f: number) => f < WEDDING_END_F ? {m: 'beskapHitam' as const, f: 'kebaya' as const} : {m: 'hoodie' as const, f: 'dress' as const};

/** frame kejadian yang dipakai bersama karakter, adegan, dan SFX */
export const EV = {
  urge: [B(2) + 32, B(2) + 58], flick: W(7, 'nggak') - 2, no: W(8, 'kemauannya') - 4, rage: W(8, 'emosinya'), away: W(8, 'ditolak') + 6, tap: W(9, 'link'), slam: W(13, 'malah') + 2, jolt: W(15, 'makin') - 4,
  crumple: W(17, 'bukannya'), toss: W(17, 'tapi') - 2, go: W(17, 'malah') + 2, inBath: W(17, 'kabur') + 4, shut: W(17, 'lagi') - 2, caught: W(19, 'ketahuan') + 6, kneel: W(19, 'minta') - 8, paper: W(19, 'janji') - 9,
  pin: B(20) + 13, tear: W(22, 'hancur'), rebuild: W(22, 'yang', 1) - 2, look: B(21) + 40, keys: W(11, 'pulang') - 6,
};
/** posisi suami di lorong (kalimat 11): masuk pelan, gantung kunci, lalu melewati istri */
export const hallX = (f: number) => lerp(150, 372, pr(f, B(11), W(11, 'pulang') + 2)) + 648 * io(pr(f, W(11, 'pulang') - 2, W(11, 'pulang') + 44));
export const SUAMI: Record<string, Act> = {
  A1: {poses: [[-40, 'eyes_on_phone_ignoring_helm']], expr: [[-40, 'glued_to_screen']], k: (f) => tk(f, [[0, 0], [W(1, 'ke'), 1]], 16)},
  A2: {poses: [[B(2) - 20, 'pushing_down_overflowing_bubble']], expr: [[0, 'bubble_panic']], k: (f) => tk(f, [[B(2), 0.7], [B(2) + 6, 0], [EV.urge[0], 1.1], [EV.urge[0] + 12, 0.1], [EV.urge[1], 1.15]], 7)},
  A3: {poses: [[B(3) - 20, 'glancing_at_glowing_pocket']], expr: [[0, 'pocket_sly_look']], k: (f) => tk(f, [[0, 0], [W(3, 'istri'), 1]], 24)},
  B4: {poses: [[B(4) - 10, 'pointing_at_rising_chart']], expr: [[0, 'chart_smug']], k: (f) => pr(f, W(4, 'semakin'), W(4, 'hangat') + 10)},
  B5: {poses: [[B(5) - 20, 'lying_sideways_tabs_multiplying']], expr: [[0, 'glued_to_screen'], [W(5, 'terbiasa'), 'tab_hypnosis']], k: () => 1},
  B6: {poses: [[B(6) - 20, 'eyeing_wife_with_phone_glow']], expr: [[0, 'cold_appraise']], k: () => 1},
  B7: {poses: [[B(7) - 20, 'flicking_checklist_away']], expr: [[0, 'flick_indifferent']], k: (f) => pr(f, EV.flick, EV.flick + 6)},
  B8: {poses: [[B(8) - 20, 'red_faced_after_rejection']], expr: [[0, 'cold_appraise'], [EV.rage - 4, 'rejected_rage']], k: (f) => pr(f, EV.rage - 4, EV.rage + 8) + 0.001},
  C9: {poses: [[B(9) - 20, 'tapping_link_card']], expr: [[0, 'link_curious']], k: (f) => 0.35 + 0.65 * pulse(f, EV.tap, 12) + 0.25 * pr(f, EV.tap + 6, EV.tap + 14)},
  C10: {poses: [[B(10) - 20, 'waving_off_card_later']], expr: [[0, 'later_shrug_off']], k: () => 1},
  C11: {poses: [[B(11) - 20, 'walking_past_blank_face']], expr: [[0, 'hollow_home']], k: (f) => 2 + hallX(f) * 0.0155 + pr(f, W(11, 'pulang') + 40, B(12)) * 1.2},
  D12: {poses: [[B(12) - 20, 'hunched_on_bar_stool_phone']], expr: [[0, 'midnight_sunken']], k: () => 1},
  D13: {poses: [[B(13) - 20, 'hunched_on_bar_stool_phone'], [B(13) + 8, 'slamming_phone_face_down_shouting']], expr: [[0, 'midnight_sunken'], [B(13) + 8, 'slam_roar']], k: (f) => pr(f, EV.slam - 4, EV.slam + 1)},
  D14: {poses: [[B(14) - 20, 'shielding_phone_both_hands']], expr: [[0, 'cornered_guard']], k: (f) => pr(f, B(14), B(14) + 14)},
  D15: {poses: [[B(15) - 20, 'jolted_by_sticky_note']], expr: [[0, 'cold_appraise'], [EV.jolt, 'jolt_spiked']], k: (f) => pr(f, EV.jolt, EV.jolt + 5)},
  D16: {poses: [[B(16) - 20, 'clutching_head_overheated']], expr: [[0, 'jolt_spiked'], [W(16, 'rem') - 4, 'brake_meltdown']], k: () => 1},
  D17: {poses: [[B(17) - 20, 'crumpling_apology_sticker']], expr: [[0, 'sorry_refused'], [EV.go, 'escape_hurry']], k: (f) => tk(f, [[0, 0], [EV.crumple, 0.56]], 14) + 0.46 * pr(f, EV.toss, EV.toss + 8) + 0.6 * pr(f, EV.go, EV.go + 8)},
  E18: {poses: [[B(18) - 20, 'walking_past_blank_face']], expr: [[0, 'hollow_home']], k: () => 1},
  E19: {poses: [[B(19) - 20, 'caught_then_pleading_hands']], expr: [[0, 'caught_frozen'], [EV.kneel, 'pleading_puppy']], k: (f) => pr(f, EV.kneel, EV.kneel + 14)},
  E20: {poses: [[B(20) - 20, 'relieved_half_smile']], expr: [[0, 'off_the_hook']], k: () => 1},
  E22: {poses: [[B(22) - 20, 'drooping_guilt_hem_wringing']], expr: [[0, 'guilt_lowered']], k: () => 1},
  F23: {poses: [[B(23) - 20, 'tug_of_war_with_reflection']], expr: [[0, 'self_fight']], k: (f) => Math.sin(f * 0.13) * 0.8 + Math.sin(f * 0.31) * 0.2},
  // pantulan cermin (melawan arah tarikan)
  F23R: {poses: [[B(23) - 20, 'tug_of_war_with_reflection']], expr: [[0, 'mirror_twin_grin']], k: (f) => -(Math.sin(f * 0.13) * 0.8 + Math.sin(f * 0.31) * 0.2)},
};
export const ISTRI: Record<string, Act> = {
  A1: {poses: [[-40, 'offering_helm_in_bridal']], expr: [[-40, 'offer_hopeful'], [W(1, 'pria'), 'offer_hesitant']], k: (f) => pr(f, W(1, 'ke'), W(1, 'yang') + 6)},
  A2: {poses: [[B(2) - 20, 'worried_side_glance_bridal']], expr: [[0, 'bride_side_worry']], k: () => 1},
  A3: {poses: [[B(3) - 20, 'holding_future_frame']], expr: [[0, 'future_glow'], [W(3, 'dia'), 'offer_hesitant']], k: (f) => pr(f, B(3), B(3) + 30)},
  B4: {poses: [[B(4) - 20, 'sitting_on_petal_bed_smiling']], expr: [[0, 'petal_blush']], k: () => 1},
  B5: {poses: [[B(5) - 20, 'watching_husband_back']], expr: [[0, 'back_puzzled']], k: (f) => tk(f, [[0, 0], [W(5, 'rangsangan'), 1], [W(5, 'fantasi'), 0.2]], 16)},
  B6: {poses: [[B(6) - 20, 'hugging_pillow_uneasy']], expr: [[0, 'back_puzzled'], [W(6, 'tapi'), 'pillow_uneasy']], k: (f) => pr(f, B(6) + 10, W(6, 'cuma'))},
  B7: {poses: [[B(7) - 20, 'curled_at_bed_corner_teary']], expr: [[0, 'corner_teary']], k: () => 1},
  B8: {poses: [[B(8) - 20, 'gentle_palm_decline']], expr: [[0, 'polite_no'], [EV.rage - 2, 'pillow_uneasy']], k: (f) => pr(f, EV.no, EV.no + 10) + pr(f, EV.away, EV.away + 24)},
  C10: {poses: [[B(10) - 20, 'peeking_from_hallway']], expr: [[0, 'hallway_anxious']], k: (f) => pr(f, B(10) + 26, B(10) + 48)},
  C11: {poses: [[B(11) - 20, 'welcoming_arms_dropping']], expr: [[0, 'welcome_bright'], [W(11, 'emosinya'), 'welcome_fading']], k: (f) => pr(f, W(11, 'tapi') + 4, W(11, 'pernah'))},
  D12: {poses: [[B(12) - 20, 'asking_with_warm_mug']], expr: [[0, 'tea_caring']], k: (f) => pr(f, B(12), B(12) + 20)},
  D13: {poses: [[B(13) - 20, 'asking_with_warm_mug'], [EV.slam, 'flinching_mug_ripple']], expr: [[0, 'tea_caring'], [EV.slam, 'ripple_shock']], k: (f, i) => i ? pr(f, EV.slam, EV.slam + 8) : 1},
  D14: {poses: [[B(14) - 20, 'left_alone_holding_mug']], expr: [[0, 'left_silent']], k: () => 1},
  D17: {poses: [[B(17) - 20, 'left_alone_holding_mug']], expr: [[0, 'left_silent']], k: () => 1},
  E18: {poses: [[B(18) - 20, 'wrapped_in_blanket_alone']], expr: [[0, 'blanket_lonely']], k: (f) => pr(f, W(18, 'serumah') - 8, W(18, 'serumah') + 8)},
  E19: {poses: [[B(19) - 20, 'holding_phone_history']], expr: [[0, 'history_stunned']], k: (f) => pr(f, B(19), B(19) + 12)},
  E20: {poses: [[B(20) - 20, 'pinning_note_soft_smile']], expr: [[0, 'thin_trust']], k: (f) => pr(f, B(20), EV.pin)},
  E21: {poses: [[B(21) - 20, 'discovering_phone_on_armrest']], expr: [[0, 'thin_trust'], [EV.look + 10, 'same_again']], k: (f) => pr(f, EV.look, EV.look + 16)},
  E22: {poses: [[B(22) - 20, 'holding_torn_note']], expr: [[0, 'same_again'], [EV.tear + 12, 'trust_shattered']], k: (f) => pr(f, EV.tear + 8, EV.tear + 34)},
  F23: {poses: [[B(23) - 20, 'hugging_helm_stepping_back']], expr: [[0, 'keep_the_helm']], k: (f) => pr(f, W(23, 'kenapa'), W(23, 'menyerahkan') + 8)},
};
