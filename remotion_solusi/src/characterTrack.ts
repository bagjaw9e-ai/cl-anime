// KARAKTER per kalimat: pose (nama persis storyboard), ekspresi (kalimat panjang 1-2 perubahan), progres khusus k. Sinkron ke frame kata.
// Kostum: baju pengantin (beskap / gown) HANYA kalimat 1-3; mulai kalimat 4 (WEDDING_END_F) hoodie navy / dress kuning.
import {KF, PoseFn} from './components/rigCore';
import {POSES_F, POSES_M} from './components/poses';
import {clamp, io, lerp} from './theme';
import {B, W, WEDDING_END_F} from './timeline';
export type Act = {poses: [number, string][]; expr: KF<string>; k: (f: number, i: number) => number};
export const fnPoses = (a: Act, fem = false): KF<PoseFn> => a.poses.map(([f, n]) => { const p = (fem ? POSES_F : POSES_M)[n]; if (!p) throw new Error('pose ' + n); return [f, p]; });
export const poseIdx = (a: Act, f: number) => { let i = 0; a.poses.forEach(([q], n) => { if (f >= q) i = n; }); return i; };
/** progres linear 0..1 antara frame a dan b */
export const pr = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
/** nilai bertahap [[frame, nilai], ...] dengan peralihan halus d frame */
export const tk = (f: number, ks: [number, number][], d = 12) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) v = lerp(v, ks[i][1], io(pr(f, ks[i][0], ks[i][0] + d))); return v; };
export const pulse = (f: number, at: number, d = 10) => f < at || f > at + d ? 0 : Math.sin(((f - at) / d) * Math.PI);
export const costume = (f: number) => f < WEDDING_END_F ? {m: 'beskap' as const, f: 'gown' as const} : {m: 'hoodie' as const, f: 'dress' as const};

export const SUAMI: Record<string, Act> = {
  A1: {poses: [[-40, 'standing_at_altar_phone_in_pocket']], expr: [[-40, 'altar_awkward_smile']], k: (f) => tk(f, [[0, 0], [54, 1]], 12)},
  A2: {poses: [[B(2) - 20, 'glancing_at_buzzing_phone_by_cake']], expr: [[0, 'cake_side_glance'], [W(2, 'menjadi'), 'hiding_tense']], k: (f) => tk(f, [[0, 0], [W(2, 'kecanduan'), 1], [W(2, 'bakal'), 0.35]], 16)},
  A3: {poses: [[B(3) - 20, 'thumbs_up_confident_promise']], expr: [[0, 'cocky_sure']], k: (f) => pr(f, B(3), B(3) + 12)},
  B4: {poses: [[B(4) - 10, 'sinking_into_new_sofa_phone']], expr: [[0, 'sofa_drained']], k: (f) => pr(f, B(4), B(4) + 22)},
  B5: {poses: [[B(5) - 20, 'showing_status_card']], expr: [[0, 'dont_care_flat']], k: (f) => tk(f, [[0, 0], [W(5, 'tapi') - 2, 1]], 14)},
  B6: {poses: [[B(6), 'carrying_phone_through_doorway']], expr: [[0, 'pulled_in_glow']], k: () => 1},
  C7: {poses: [[B(7) - 20, 'grinning_scrolling_at_desk']], expr: [[0, 'midnight_grin']], k: () => 1},
  C8: {poses: [[B(8) - 20, 'hunched_under_heavy_sticker']], expr: [[0, 'guarded_glare'], [B(8) + 9, 'crushed_load']], k: (f) => pr(f, B(8) + 2, B(8) + 22)},
  C9: {poses: [[B(9) - 20, 'turning_laptop_away_hood_up']], expr: [[0, 'hiding_tense'], [W(9, 'tersinggung') - 4, 'guarded_glare']], k: (f) => pr(f, W(9, 'tertutup') - 8, W(9, 'menjauh') + 12)},
  C10: {poses: [[B(10) - 20, 'snapping_back_at_door']], expr: [[0, 'guarded_glare'], [W(10, 'malah') - 3, 'barking_mad']], k: (f) => pr(f, W(10, 'malah') - 4, W(10, 'malah') + 5)},
  C11: {poses: [[B(11) - 20, 'hiding_folder_behind_back']], expr: [[0, 'hiding_tense']], k: () => 1},
  D12: {poses: [[B(12) - 20, 'sitting_edge_of_bed_unsure']], expr: [[0, 'bedside_unsure']], k: (f) => tk(f, [[0, 0], [W(12, 'bagaimana'), 1]], 14)},
  D13: {poses: [[B(13) - 20, 'watching_gauge_expectantly'], [W(14, 'malah') - 2, 'staring_at_flipped_gauge']], expr: [[0, 'gauge_hopeful'], [W(14, 'malah') - 2, 'gauge_stunned']], k: (f, i) => i ? pr(f, W(14, 'malah'), W(14, 'malah') + 12) : 1},
  D15: {poses: [[B(15) - 20, 'swiping_fast_new_videos']], expr: [[0, 'swipe_hooked'], [W(15, 'menurun') + 8, 'drifted_empty']], k: () => 1},
  D16: {poses: [[B(16) - 20, 'lying_back_hand_on_forehead'], [B(17) + 4, 'lying_beside_wife_mind_drifting']], expr: [[0, 'ceiling_frustrated'], [B(17) + 6, 'drifted_empty']], k: () => 1},
  E18: {poses: [[B(18) - 20, 'shrugging_just_watching']], expr: [[0, 'dont_care_flat']], k: () => 0},
  E20: {poses: [[B(20) - 20, 'shrugging_just_watching']], expr: [[0, 'dont_care_flat'], [W(20, 'menganggap') - 2, 'brush_off']], k: (f) => pr(f, W(20, 'menganggap') - 2, W(20, 'menganggap') + 10)},
  F24: {poses: [[B(24) - 20, 'crossing_out_belief_sticker']], expr: [[0, 'gauge_hopeful'], [W(24, 'percaya'), 'waking_up_aware']], k: (f) => pr(f, W(24, 'adiksi') - 12, W(24, 'adiksi')) - 1 + pr(f, W(24, 'adiksi'), W(24, 'begitu') + 4)},
  F26: {poses: [[B(26) - 20, 'holding_clean_phone_at_dawn']], expr: [[0, 'waking_up_aware'], [B(26) + 6, 'dawn_hopeful']], k: (f) => pr(f, B(26) + 2, B(26) + 22)},
};
export const ISTRI: Record<string, Act> = {
  A1: {poses: [[-40, 'smiling_in_bridal_veil']], expr: [[-40, 'bridal_glow']], k: () => 1},
  A2: {poses: [[B(2) - 20, 'cutting_cake_happy']], expr: [[0, 'cake_joy']], k: (f) => 0.5 + 0.5 * Math.sin(f * 0.16)},
  A3: {poses: [[B(3) - 20, 'clasped_hands_trusting']], expr: [[0, 'trusting_bride']], k: () => 1},
  C7: {poses: [[B(7) - 40, 'asleep_seen_through_door']], expr: [[0, 'asleep_soft']], k: () => 1},
  C10: {poses: [[B(10) - 20, 'asking_at_doorway']], expr: [[0, 'door_concern'], [W(10, 'malah'), 'door_startled']], k: (f) => pr(f, W(10, 'malah'), W(10, 'malah') + 9)},
  C11: {poses: [[B(11) - 20, 'thinking_he_is_tired']], expr: [[0, 'understanding_soft']], k: () => 1},
  D12: {poses: [[B(12) - 40, 'reaching_hand_on_bed']], expr: [[0, 'bed_confused']], k: () => 0},
  D16: {poses: [[B(16) - 40, 'reaching_hand_on_bed']], expr: [[0, 'bed_confused'], [B(17) + 8, 'bed_sorrow']], k: (f) => tk(f, [[0, 0], [B(17) + 8, 1]], 26)},
  E18: {poses: [[B(18) - 30, 'standing_with_closed_umbrella']], expr: [[0, 'umbrella_sad'], [B(19) + 8, 'glassy_tears']], k: (f) => tk(f, [[0, 0], [B(19) + 6, 1]], 24)},
  E20: {poses: [[B(20) - 30, 'hand_on_glowing_cracked_heart']], expr: [[0, 'glassy_tears'], [W(20, 'merasakannya'), 'heart_wounded']], k: (f) => pr(f, W(20, 'merasakannya') - 4, W(20, 'merasakannya') + 16)},
  E21: {poses: [[B(21) - 30, 'looking_at_rain_glass_reflection']], expr: [[0, 'mirror_doubt'], [W(21, 'kehilangan'), 'glassy_tears']], k: () => 1},
  E22: {poses: [[B(22) - 6, 'holding_definition_card']], expr: [[0, 'card_quiet']], k: (f) => pr(f, B(22), B(22) + 16)},
  E23: {poses: [[B(23) - 20, 'pointing_at_herself_self_blame']], expr: [[0, 'self_blame'], [W(23, 'padahal') + 6, 'realize_unfair']], k: (f) => pr(f, W(23, 'padahal'), W(23, 'padahal') + 16)},
  F25: {poses: [[B(25) - 20, 'standing_firm_holding_phone']], expr: [[0, 'stand_firm']], k: (f) => pr(f, B(25), B(25) + 14)},
  F26: {poses: [[B(26) - 20, 'watching_sunrise_beside_husband']], expr: [[0, 'sunrise_calm']], k: () => 1},
};
