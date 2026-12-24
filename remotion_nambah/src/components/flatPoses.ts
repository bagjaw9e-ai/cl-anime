// 21 pose BARU (nama & gerak dari storyboard). Tiap pose = fungsi (t frame sejak pose mulai, k = progres khusus 0..1 per kalimat) → gerak khas menyatu di pose.
import {clamp, io, lerp} from '../theme';
import {pose, PoseFn} from './FlatCharacter';

const sn = (t: number, p: number, a = 1, ph = 0) => Math.sin((t / p) * Math.PI * 2 + ph) * a;
const SIT = 92; // pinggul turun saat duduk di dudukan setinggi ±92 px
/** denyut tajam: 1 di awal siklus p, turun cepat */
export const beat = (t: number, p: number, d = 9) => { const u = ((t % p) + p) % p; return u < d ? Math.sin((u / d) * Math.PI) : 0; };

export const slumped_on_bench_thumb_swiping: PoseFn = (t) => { const sw = beat(t - 6, 34, 10); return pose({
  py: SIT, lean: -5, shrug: -13 + sn(t, 84, 3), hx: 10, hy: 20, ha: 13 + sn(t, 90, 2), turn: 0.32, nod: 0.75, lf: 1,
  L: {x: -168 + sn(t, 84, 3), y: 34, a: 186, s: 'fist', z: 0}, R: {x: 92, y: -112 - sw * 5, a: 8 + sw * 5, s: 'hold', z: 1, gw: 66, tip: -0.4 + sw * 1.9, h: [1, 0.7]},
  ll: {k: [-104, 28], f: [-126, 88], dir: -1}, rl: {k: [98, 30], f: [150, 86], dir: 1, a: -6}}); };

export const holding_brain_model_up: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  lean: -5 + sn(t, 70, 0.8), turn: 0.55, nod: -0.35, ha: -3 + sn(t, 76, 1.6), hy: -3, hx: -8,
  L: {x: -20, y: -262 + sn(t, 38, 3), a: 24, s: 'point', z: 2, h: [-1, 0.6], tip: sn(t, 38, 0.4)}, R: {x: lerp(160, 262, u), y: lerp(-120, -330, u) + sn(t, 58, 7), a: 4, s: 'flat', z: 2, h: [1, 0.9]},
  ll: {f: [-58, 180], dir: -0.7}, rl: {f: [56, 180], dir: 0.9}}); };

export const sitting_on_car_hood_yawning: PoseFn = (t, k) => { const y = 0.5 + 0.5 * Math.sin(t * 0.075 - 1.2), r = io(clamp(k)), sw = lerp(9, 17, r); return pose({ // k 0 = menguap & merentang, 1 = rileks: dua tangan menumpu kap, kaki berayun
  py: SIT, lean: lerp(-7 - y * 5, -3 + sn(t, 96, 2), r), ha: lerp(-4 - y * 5, 5 + sn(t, 96, 3), r), nod: lerp(-0.55 * y, -0.25, r), turn: lerp(-0.12, 0.22, r), shrug: lerp(8 * y, -9 + sn(t, 84, 4), r), lf: 1,
  L: {x: lerp(-46, -196, r), y: lerp(-252 + sn(t, 22, 5), 0, r), a: lerp(34, 190, r), s: r < 0.4 ? 'open' : 'fist', z: r < 0.6 ? 2 : 0, h: [-1, lerp(0.5, 0.1, r)]}, R: {x: lerp(176 + y * 20, 196, r), y: lerp(-470 - y * 56, 0, r), a: lerp(12 + y * 14, 170, r), s: 'fist', z: 0, h: [1, 0.2]},
  ll: {k: [-64, 44], f: [-70 + sn(t, 48, sw), 132], dir: -0.7, a: sn(t, 48, 7)}, rl: {k: [64, 44], f: [76 + sn(t, 48, sw, 1.7), 128], dir: 0.7, a: sn(t, 48, 7, 1.7)}}); };

export const looking_between_two_indicators: PoseFn = (t, k) => { const d = k * 2 - 1; return pose({ // k 0 = kiri, 1 = kanan
  lean: d * 5, turn: d, ha: d * 5 + sn(t, 40, 1.2), nod: -0.1, shrug: 10,
  L: {x: -206 - Math.max(0, -d) * 18, y: -176 - Math.max(0, -d) * 44 + sn(t, 44, 4), a: -58, s: 'open', z: 1, h: [-0.4, 1]}, R: {x: 206 + Math.max(0, d) * 18, y: -176 - Math.max(0, d) * 44 + sn(t, 44, 4, 1), a: 58, s: 'open', z: 1, h: [0.4, 1]},
  ll: {f: [-60, 180], dir: -0.8}, rl: {f: [60, 180], dir: 0.8}}); };

export const catching_dopamine_badge: PoseFn = (t, k) => { const c = io(clamp(k)); const j = Math.sin(clamp(k) * Math.PI); return pose({ // k 0 = tangan menjulur, 1 = tertangkap di dada
  py: -j * 66, lean: lerp(5, -7, c), nod: lerp(-0.7, 0.5, c), ha: lerp(-4, 4, c) + sn(t, 20, 1), hy: 0, sq: 1 + j * 0.03, shrug: lerp(16, 6, c),
  L: {x: lerp(-128, -150, c) + sn(t, 9, 2 * c), y: lerp(-430, -92, c), a: lerp(-10, 40, c), s: 'open', z: 2, h: [-1, 0.7]}, R: {x: lerp(128, 150, c) + sn(t, 9, 2 * c), y: lerp(-430, -92, c), a: lerp(10, -40, c), s: 'open', z: 2, h: [1, 0.7]},
  ll: {f: [-64, 180], dir: -0.8, a: -j * 14}, rl: {f: [70 + j * 24, 180 - j * 52], dir: 0.8, a: j * 26}}); };

export const tapping_two_gauges: PoseFn = (t) => { const p = beat(t, 13, 8); return pose({ // berdiri di belakang panel, mengetuk meteran kanan
  lean: 9 + p * 1.6, hy: 8, ha: 5 + p * 2, turn: 0.42, nod: 0.95, shrug: 9,
  L: {x: -210, y: -48, a: 176, s: 'fist', z: 2, h: [-1, 0.3]}, R: {x: 206, y: -36 + p * 24, a: 196, s: 'point', z: 2, h: [1, -0.1]},
  ll: {f: [-60, 180], dir: -0.8}, rl: {f: [64, 180], dir: 0.8}}); };

export const swiping_card_carousel: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({ // k 0→1 = satu usapan kanan ke kiri
  lean: lerp(4, -4, u), turn: lerp(0.3, -0.2, u), ha: lerp(4, -5, u) + sn(t, 30, 1.4), nod: 0.5, shrug: 6,
  L: {x: -104, y: -44, a: -6, s: 'hold', z: 1, gw: 92, h: [-1, 0.6]}, R: {x: lerp(214, 26, u), y: -128 - Math.sin(u * Math.PI) * 34, a: lerp(8, -46, u), s: 'point', z: 2, h: [1, 0.8]},
  ll: {f: [-56, 180], dir: -0.8}, rl: {f: [58, 180], dir: 0.8}}); };

export const leaning_back_head_turned_to_phone: PoseFn = (t) => { const b = 0.5 + 0.5 * Math.sin(t * 0.08); return pose({ // punggung menyandar miring ke kaca mobil
  py: 60, px: -10, lean: -27, shrug: -6 + b * 7, hx: 14, hy: 6, ha: 30 + sn(t, 80, 2), turn: 0.95, nod: 0.1, lf: 1,
  L: {x: -236, y: -6 + b * 3, a: 190, s: 'fist', z: 0, h: [-1, 0.1]}, R: {x: 176, y: -226 + sn(t, 70, 4), a: 14, s: 'hold', z: 1, gw: 66, h: [0.7, 1], tip: 0.2 + sn(t, 50, 0.3)},
  ll: {k: [36, 34], f: [92, 116], dir: 1, a: 4}, rl: {k: [122, 26], f: [186, 116], dir: 1, a: 4}}); };

export const searching_with_magnifier: PoseFn = (t) => { const w = t * 0.19, a = Math.sin(w), b = Math.sin(w + Math.PI); const up = (q: number) => Math.max(0, Math.cos(q)) * 30; return pose({
  py: 26 + Math.abs(Math.cos(w)) * 7, lean: 19, hx: 8, hy: 6, turn: 0.72, nod: 0.95, ha: -3 + sn(t, 33, 2),
  L: {x: -146 + a * 16, y: -84, a: 200, s: 'open', z: 0, h: [-1, -0.2]}, R: {x: 186 + sn(t, 46, 10), y: -150 + sn(t, 33, 6), a: 0, s: 'grip', z: 2, h: [0.6, 1]},
  ll: {f: [a * 84 - 8, 154 - up(w)], dir: 1, a: a < -0.3 ? 16 : 0}, rl: {f: [b * 84 + 14, 154 - up(w + Math.PI)], dir: 1, a: b < -0.3 ? 16 : 0}}); };

export const sitting_on_curb_hood_up: PoseFn = (t, k) => { const h = clamp(k); return pose({ // k = seberapa berat stiker menekan kepala
  py: 128, lean: 4, shrug: -10 + sn(t, 96, 3), hy: 34 + h * 12, ha: 6 + h * 13 + sn(t, 96, 1), nod: 1.1, turn: -0.1, hood: 1, lf: 1,
  L: {x: -30, y: -6 + sn(t, 96, 2), a: 150, s: 'fist', z: 1, h: [-1, 0.2]}, R: {x: 34, y: 8 + sn(t, 96, 2), a: 210, s: 'fist', z: 1, h: [1, 0.2]},
  ll: {k: [-128, -44], f: [-104, 54], dir: -0.7}, rl: {k: [128, -44], f: [104, 54], dir: 0.7}}); };

export const crossing_fingers_promising: PoseFn = (t) => pose({
  lean: -3 + sn(t, 48, 1), ha: -8 + sn(t, 40, 1.6), turn: -0.25, nod: -0.05, shrug: 9,
  L: {x: -232, y: -300 + sn(t, 40, 4), a: -10 + sn(t, 40, 3), s: 'open', z: 2, h: [-0.6, 1]}, R: {x: 184 + sn(t, 17, 3), y: -72, a: 74 + sn(t, 17, 7), s: 'cross', z: 0, h: [1, 0.5]},
  ll: {f: [-46, 180], dir: -0.5}, rl: {f: [40, 180], dir: -0.4, a: sn(t, 30, 3)}});

export const unlocking_phone_again: PoseFn = (t, k) => { const g = Math.sin(t * 0.1); const p = clamp(k); return pose({ // k = tekan sidik jari
  lean: 6, hx: 4, hy: 18, shrug: 17, ha: 7 + g * 2, turn: g * 0.22, nod: 0.85,
  L: {x: -46, y: -70, a: -4, s: 'hold', z: 1, gw: 74, h: [-1, 0.5]}, R: {x: 78 - p * 22, y: -54 + p * 6 - Math.abs(g) * 3, a: -30, s: 'point', z: 2, h: [1, 0.5]},
  ll: {f: [-40, 180], dir: 0.4, a: 0}, rl: {f: [42, 180], dir: -0.4}}); };

export const flipping_round_cards: PoseFn = (t, k) => { const u = clamp(k), h = Math.sin(u * Math.PI); return pose({ // k 0→1 = satu kartu dibalik
  lean: sn(t, 80, 1.6), hy: 9, ha: -7 + sn(t, 80, 3), nod: 0.3, turn: -0.1, shrug: -4 + h * 14, py: h * -8,
  L: {x: -182, y: -62, a: -30, s: 'fist', z: 2, h: [-1, 0.5]}, R: {x: 182 - h * 46, y: -62 - h * 110, a: 30 + h * 26, s: 'fist', z: 2, h: [1, 0.5]},
  ll: {f: [-62, 180], dir: -0.8}, rl: {f: [62, 180], dir: 0.8}}); };

export const buried_under_stickers: PoseFn = (t, k) => { const q = clamp(k), w = sn(t, 13, 3 * (0.3 + q)); return pose({ // k = beban 0..1 (lutut menekuk, badan gemetar)
  py: q * 74, lean: w * 0.8 + q * 4, hy: 10 + q * 16, ha: q * 9 + w, nod: 0.4, shrug: 10 + q * 12, sq: 1 - q * 0.05,
  L: {x: -176 + w, y: -470 + q * 34, a: 40, s: 'open', z: 0, h: [-1, 0.25]}, R: {x: 180 + w, y: -470 + q * 42, a: -40, s: 'open', z: 0, h: [1, 0.25]},
  ll: {f: [-70 - q * 26, 180 - q * 74], dir: -1}, rl: {f: [70 + q * 26, 180 - q * 74], dir: 1}}); };

export const stepping_onto_glowing_path: PoseFn = (t, k) => { const u = io(clamp(k)); const up = Math.sin(clamp(k) * Math.PI); return pose({ // k 0→1 = kaki kanan melangkah ke jalur
  px: u * 30, py: -4 + up * -12, lean: 2 + up * 5, turn: 0.45, nod: -0.4, ha: 3 + sn(t, 70, 1.4), shrug: 3,
  L: {x: -186 + u * 14, y: -62 - up * 24, a: 196, s: 'open', z: 0, h: [-1, 0.2]}, R: {x: 196, y: -232 - up * 26 + sn(t, 60, 4), a: 52, s: 'open', z: 1, h: [0.7, 1]},
  ll: {f: [-74 - u * 20, 180], dir: 0.6, a: u * 10}, rl: {f: [lerp(48, 128, u), 180 - up * 66 - u * 14], dir: 1, a: -up * 16}}); };

export const walking_in_circle_footprints: PoseFn = (t) => { const w = t * 0.135, a = Math.sin(w), b = -a, up = (q: number) => Math.max(0, Math.cos(q)) * 24; return pose({
  py: 8 + Math.abs(Math.cos(w)) * 6, lean: 7, hx: 6, hy: 22, turn: 0.55, nod: 1.05, ha: 7 + a * 1.5, shrug: -10,
  L: {x: -62, y: -36, a: 160, s: 'none', z: 1, h: [-1, 0.1]}, R: {x: 62, y: -36, a: 200, s: 'none', z: 1, h: [1, 0.1]},
  ll: {f: [a * 66 - 6, 172 - up(w)], dir: 1, a: a < -0.4 ? 14 : 0}, rl: {f: [b * 66 + 10, 172 - up(w + Math.PI)], dir: 1, a: b < -0.4 ? 14 : 0}}); };

/** ambil HP (0-.3) → swipe (.3-.7) → taruh (.7-1). k = fase siklus */
export const repeating_same_gesture: PoseFn = (t, k) => { const c = ((k % 1) + 1) % 1; const inn = c < 0.3 ? io(c / 0.3) : c < 0.7 ? 1 : 1 - io((c - 0.7) / 0.3); const sw = c > 0.3 && c < 0.7 ? Math.sin(((c - 0.3) / 0.4) * Math.PI) : 0; return pose({
  py: 122, lean: 2 + (1 - inn) * 9, turn: (1 - inn) * 0.5, nod: 0.3 + (1 - inn) * 0.4, ha: (1 - inn) * 5, lf: 1,
  L: {x: lerp(-132, -6, sw > 0 ? 1 : inn * 0.7), y: lerp(18, -132, inn) - sw * 18, a: lerp(160, 38 - sw * 30, inn), s: inn > 0.6 ? 'point' : 'fist', z: 2, h: [-1, 0.3]},
  R: {x: lerp(214, 74, inn), y: lerp(24, -108, inn), a: lerp(46, 2, inn), s: 'hold', z: 1, gw: 66, h: [1, 0.2]},
  ll: {k: [-146, 34], f: [22, 60], dir: 1, a: 4}, rl: {k: [146, 34], f: [-26, 66], dir: -1, a: -4}}); };

export const walking_toward_exit_sign: PoseFn = (t) => { const w = t * 0.16, a = Math.sin(w), jerk = beat(t, 40, 14); return pose({ // lengan ditarik maju, badan ketinggalan, tumit menyeret
  px: jerk * 10, py: 14 + Math.abs(a) * 5, lean: 18 + jerk * 5, hx: -20, hy: 10, ha: -22 - jerk * 6, turn: 0.75, nod: 0.05,
  L: {x: -178 + a * 12, y: -96, a: 215, s: 'open', z: 0, h: [-1, -0.3]}, R: {x: 286 + jerk * 18, y: -196, a: 84, s: 'open', z: 2, h: [0.2, 1]},
  ll: {f: [-104 + a * 30, 166 - Math.max(0, Math.cos(w)) * 16], dir: 1, a: -13}, rl: {f: [34 - a * 34, 166 - Math.max(0, -Math.cos(w)) * 16], dir: 1, a: -13}}); };

export const holding_controller_hand_moves_first: PoseFn = (t, k) => { const u = clamp(k), q = io(u), me = io((t - 56) / 11) * (1 - io(u / 0.12)), rx = lerp(140, 44, me), ry = lerp(-20, -132, me), g = 1 - io(u / 0.3), tip = beat(t - 60, 30, 12) * g; return pose({ // k 0 = bangga (tangan kanan menunjuk dada sendiri); 0.5 = tangan kanan sudah buka HP; 1 = kepala noleh kaget
  lean: lerp(-5 - me * 3, 3, io((u - 0.55) / 0.45)), turn: lerp(-0.45 + me * 0.3, 0.85, io((u - 0.6) / 0.25)), nod: lerp(-0.45, 0.45, io((u - 0.6) / 0.25)), ha: lerp(-7 + me * 3, 8, io((u - 0.6) / 0.25)) + sn(t, 44, 1 + g * 1.6), shrug: 5 + me * 5 + io((u - 0.6) / 0.2) * 12,
  L: {x: -222, y: -150 + sn(t, 46, 5) - tip * 16, a: -6 - tip * 9, s: 'grip', z: 2, h: [-0.6, 1]}, R: {x: lerp(rx, 178, eoo(u / 0.4)), y: lerp(ry, -176, eoo(u / 0.4)) + (u > 0.35 ? sn(t, 9, 2.4) : sn(t, 26, 3 * me)), a: lerp(lerp(180, -62, me), 10, eoo(u / 0.4)), s: u > 0.1 ? 'hold' : me > 0.5 ? 'thumb' : 'fist', z: u > 0.1 ? 1 : 2, gw: 66, h: [1, 0.8], tip: u > 0.35 ? sn(t, 12, 1) : 0},
  ll: {f: [-64, 180], dir: -0.9}, rl: {f: [62, 180], dir: 0.9}}); };
const eoo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);

export const hiding_face_behind_phone: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({ // k 0→1 = HP naik menutupi muka + tudung ditarik
  lean: -3 + (1 - u) * 1.5, shrug: 6 + u * 12, hy: 10 * u, ha: lerp(1, -5, u) + sn(t, 60, 1 + (1 - u) * 2), turn: lerp(0.42, -0.2, u), nod: lerp(0.6, 0.25, u), hood: u,
  L: {x: lerp(-138, -166, u), y: lerp(-22, -470, u) + sn(t, 60, 2), a: lerp(180, 40, u), s: 'fist', z: 2, h: [-1, 0.35]}, R: {x: lerp(116, 24, u), y: lerp(-104, -296, u) + sn(t, 60, 3), a: -5, s: 'hold', z: 2, gw: 112, h: [1, 0.7]},
  ll: {f: [-36, 180], dir: 0.5}, rl: {f: [36, 180], dir: -0.5}}); };

export const sitting_alone_on_sand: PoseFn = (t) => { const b = sn(t, 110, 3); return pose({ // satu lutut dipeluk, satu tangan menumpu pasir
  py: 128, lean: -8, shrug: -6 + b, hy: 6, ha: 9 + sn(t, 130, 2), turn: 0.6, nod: -0.05, lf: 1,
  L: {x: -190, y: 36, a: 200, s: 'fist', z: 0, h: [-1, 0]}, R: {x: 96, y: -58 + b, a: 250, s: 'fist', z: 2, h: [1, -0.3]},
  ll: {k: [70, -46], f: [66, 56], dir: 0.7}, rl: {k: [128, 30], f: [212, 58], dir: 1, a: -8}}); };

export const POSES: Record<string, PoseFn> = {slumped_on_bench_thumb_swiping, holding_brain_model_up, sitting_on_car_hood_yawning, looking_between_two_indicators, catching_dopamine_badge, tapping_two_gauges, swiping_card_carousel, leaning_back_head_turned_to_phone, searching_with_magnifier, sitting_on_curb_hood_up, crossing_fingers_promising, unlocking_phone_again, flipping_round_cards, buried_under_stickers, stepping_onto_glowing_path, walking_in_circle_footprints, repeating_same_gesture, walking_toward_exit_sign, holding_controller_hand_moves_first, hiding_face_behind_phone, sitting_alone_on_sand};
