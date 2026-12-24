// KARAKTER per kalimat: pose (nama dari storyboard), ekspresi (kalimat panjang 1-2 perubahan), dan progres khusus k. Semua sinkron ke frame kata.
import {KF, PoseFn} from './components/FlatCharacter';
import {POSES} from './components/flatPoses';
import {clamp, io, lerp} from './theme';
import {B, W} from './timeline';

export const RIM: Record<string, {rim: string; glow: string}> = {A: {rim: '#8FB4FF', glow: '#7FA6FF'}, B: {rim: '#FF9EC4', glow: '#FF8FC0'}, C: {rim: '#FFC27A', glow: '#FFB45E'}, D: {rim: '#FFE08A', glow: '#FFD25E'}, E: {rim: '#8FF0EA', glow: '#6FD8E0'}};
export type Act = {poses: [number, keyof typeof POSES & string][]; expr: KF<string>; k: (f: number, i: number) => number};
export const fnPoses = (a: Act): KF<PoseFn> => a.poses.map(([f, n]) => [f, POSES[n]]);
export const poseIdx = (a: Act, f: number) => { let i = 0; a.poses.forEach(([q], n) => { if (f >= q) i = n; }); return i; };
/** progres linear 0..1 antara frame a dan b */
export const pr = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
/** nilai bertahap: [[frame, nilai], ...] dengan peralihan halus d frame */
export const tk = (f: number, ks: [number, number][], d = 12) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) v = lerp(v, ks[i][1], io(pr(f, ks[i][0], ks[i][0] + d))); return v; };
export const pulse = (f: number, at: number, d = 10) => f < at || f > at + d ? 0 : Math.sin(((f - at) / d) * Math.PI);

export const SWIPES7 = [W(7, 'video') - 5, W(7, 'wajah') - 5, W(7, 'adegan') - 5];
export const ROUNDS = [W(13, 'satu'), W(13, 'dua'), W(13, 'tiga')];
export const ACT: Record<string, Act> = {
  A: {poses: [[-40, 'slumped_on_bench_thumb_swiping'], [B(2) + 2, 'holding_brain_model_up']], expr: [[-40, 'tired_but_scrolling'], [B(2) + 6, 'gear_thinking'], [W(2, 'bukan'), 'hopeful_look'], [W(2, 'cara'), 'gear_thinking']],
    k: (f, i) => i ? pr(f, W(2, 'melainkan'), W(2, 'cara') + 2) : 0},
  B3: {poses: [[B(3) - 30, 'sitting_on_car_hood_yawning']], expr: [[0, 'giant_yawn'], [W(3, 'masa'), 'relieved_sure'], [W(3, 'gairah') - 2, 'worn_out']], k: (f) => pr(f, W(3, 'yaitu'), W(3, 'yaitu') + 16)},
  B4: {poses: [[B(4) - 30, 'looking_between_two_indicators'], [B(5) + 2, 'catching_dopamine_badge'], [W(6, 'dopamin') - 2, 'tapping_two_gauges'], [B(7) + 2, 'swiping_card_carousel']],
    expr: [[0, 'torn_puzzled'], [W(5, 'dopamin') - 3, 'starstruck_shock'], [W(6, 'padahal'), 'torn_puzzled'], [W(6, 'dopamin') + 6, 'gauge_frustrated'], [B(7) + 6, 'heart_hooked']],
    k: (f, i) => i === 0 ? tk(f, [[0, 0.5], [B(4) + 12, 0], [W(4, 'otaknya') - 8, 1], [W(4, 'belum') + 8, 0], [W(4, 'berhenti') - 4, 1]], 9)
      : i === 1 ? pr(f, W(5, 'dopamin') - 5, W(5, 'dopamin') + 6) : i === 2 ? 1 : SWIPES7.reduce((v, a) => Math.max(v, f < a ? 0 : f < a + 9 ? (f - a) / 9 : 1 - pr(f, a + 11, a + 20)), 0)},
  B8: {poses: [[B(8) - 30, 'leaning_back_head_turned_to_phone']], expr: [[0, 'worn_out'], [W(8, 'klimaks') + 6, 'drained_curious']], k: () => 1},
  B9: {poses: [[B(9), 'searching_with_magnifier']], expr: [[0, 'obsessive_focus']], k: () => 1},
  C10: {poses: [[B(10) - 20, 'sitting_on_curb_hood_up']], expr: [[0, 'heavy_guilt']], k: (f) => pr(f, W(10, 'rasa') + 6, W(10, 'rasa') + 12)},
  C11: {poses: [[B(11) - 10, 'crossing_fingers_promising'], [B(12) + 2, 'unlocking_phone_again'], [B(13), 'flipping_round_cards'], [B(14) + 2, 'buried_under_stickers']],
    expr: [[0, 'awkward_promise'], [W(11, 'justru'), 'tempted_glance'], [W(12, 'memicu'), 'caught_shocked'], [W(12, 'lalu'), 'tempted_glance'], [B(13) + 4, 'worn_out'], [B(14) + 6, 'torn_puzzled'], [W(14, 'stres'), 'squashed_overwhelmed']],
    k: (f, i) => i === 0 ? 0 : i === 1 ? pr(f, W(12, 'pmo') - 4, W(12, 'pmo') + 3) : i === 2 ? ROUNDS.reduce((v, a) => f >= a ? pr(f, a, a + 10) : v, 0)
      : tk(f, [[0, 0.05], [W(14, 'dipakai'), 0.2], [W(14, 'kabur'), 0.38], [W(14, 'stres'), 0.55], [W(14, 'menambah'), 0.72], [W(14, 'stres', 1), 1]], 7)},
  D: {poses: [[B(15) - 20, 'stepping_onto_glowing_path']], expr: [[0, 'relieved_sure'], [W(15, 'pola'), 'torn_puzzled'], [W(15, 'dilatih'), 'hopeful_look'], [W(15, 'kebiasaan'), 'relieved_sure'], [W(15, 'dapetin'), 'hopeful_look']],
    k: (f) => { const s1 = W(15, 'kemampuan'), s2 = W(15, 'kebiasaan') - 10; return f < s1 + 24 ? pr(f, s1, s1 + 17) : f < s2 ? 1 - pr(f, s1 + 24, s1 + 36) : pr(f, s2, s2 + 22); }},
  E16: {poses: [[B(16) - 30, 'walking_in_circle_footprints']], expr: [[0, 'listless']], k: () => 1},
  E17: {poses: [[B(17), 'repeating_same_gesture']], expr: [[0, 'blank_loop']], k: (f) => (f - B(17)) / 18.7},
  E18: {poses: [[B(18) - 20, 'walking_toward_exit_sign']], expr: [[0, 'listless'], [W(18, 'maka'), 'dragged_hypnotized']], k: () => 1},
  E19: {poses: [[B(19) - 20, 'holding_controller_hand_moves_first'], [B(20) + 2, 'hiding_face_behind_phone']], expr: [[0, 'smug_in_control'], [W(19, 'sebelum') + 4, 'caught_shocked'], [B(20) + 6, 'heart_hooked'], [W(20, 'lama-lama'), 'listless'], [W(20, 'perasaan') - 20, 'avoiding']],
    k: (f, i) => i === 0 ? (f < W(19, 'sebelum') ? 0.5 * pr(f, W(19, 'dorongannya') - 2, W(19, 'dorongannya') + 9) : 0.5 + 0.5 * pr(f, W(19, 'sebelum') - 2, W(19, 'sebelum') + 13)) : pr(f, W(20, 'menghindari') - 8, W(20, 'menghindari') + 8)},
  E21: {poses: [[B(21) - 30, 'sitting_alone_on_sand']], expr: [[0, 'lonely_pensive'], [W(21, 'atau') + 4, 'listless'], [W(21, 'selama'), 'lonely_pensive']], k: () => 1},
};
