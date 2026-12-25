// POSE BARU (nama & gerak dari storyboard). Pose = fungsi (t frame sejak pose mulai, k = progres khusus 0..1 per kalimat) → gerak khas menyatu di pose.
// Bagian 1: 20 pose suami. Bagian 2: 14 pose istri. SIT = pinggul turun saat duduk di dudukan setinggi ±92 px.
import {clamp, io, lerp} from '../theme';
import {pose, PoseFn} from './rigCore';
const sn = (t: number, p: number, a = 1, ph = 0) => Math.sin((t / p) * Math.PI * 2 + ph) * a;
/** denyut tajam: 1 di awal siklus p, turun cepat */
export const beat = (t: number, p: number, d = 9) => { const u = ((t % p) + p) % p; return u < d ? Math.sin((u / d) * Math.PI) : 0; };
const eo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const SIT = 92, F = 180;

/* ================= SUAMI ================= */
/** k = seberapa panik menutup saku (0 santai, 1 telapak menekan saku) */
export const standing_at_altar_phone_in_pocket: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  lean: sn(t, 90, 0.9) - u * 2, shrug: 6 + u * 12, ha: lerp(3, -7, u) + sn(t, 70, 1.2), turn: lerp(0.15, -0.3, u), nod: 0.1 + u * 0.25,
  L: {x: lerp(-142, -74, u) + sn(t, 8, 1.6 * u), y: lerp(-10, -36, u), a: lerp(180, 24, u), s: u > 0.5 ? 'open' : 'fist', z: 2, h: [-1, 0.2]}, R: {x: 158, y: -86 + sn(t, 90, 2), a: 60, s: 'fist', z: 0, h: [1, 0.5]},
  ll: {f: [-40, F], dir: -0.5}, rl: {f: [40, F], dir: 0.5}}); };

/** badan kaku menghadap depan, mata melirik; k 0→1 = tangan merayap ke HP di meja (kanan layar), satunya menarik kerah */
export const glancing_at_buzzing_phone_by_cake: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  lean: 4 + u * 4, shrug: 12, hy: 6, ha: 7 + u * 3 + sn(t, 46, 1.2), turn: lerp(0.3, 0.7, u), nod: 0.55,
  L: {x: -34 + sn(t, 22, 3), y: -212 + sn(t, 22, 3, 1), a: 44, s: 'fist', z: 2, h: [-1, 0.25]}, R: {x: lerp(150, 200, u) + sn(t, 7, 1.4 * u), y: lerp(-96, -58, u), a: lerp(160, 146, u), s: 'open', z: 2, h: [1, 0.1]},
  ll: {f: [-44, F], dir: 0.4}, rl: {f: [48, F], dir: 0.7}}); };

/** jempol disodorkan ke depan, tangan satunya menyelipkan HP di balik punggung */
export const thumbs_up_confident_promise: PoseFn = (t, k) => { const p = 1 + beat(t, 38, 12) * 0.5, u = eo(clamp(k)); return pose({
  lean: 5 - sn(t, 76, 1), hy: -4, ha: 7 + sn(t, 38, 1.6), turn: 0.2, nod: -0.4, shrug: -2 + p * 4,
  L: {x: -128 + sn(t, 30, 3), y: -52, a: -22, s: 'fist', z: 0, h: [-1, -0.1]}, R: {x: lerp(140, 206, u), y: lerp(-60, -196, u) - p * 10, a: 8 + p * 4, s: 'thumb', z: 2, h: [1, 0.9]},
  ll: {f: [-62, F], dir: -0.8}, rl: {f: [62, F], dir: 0.9}}); };

/** tenggelam di sofa empuk: pinggul lebih rendah dari lutut, HP bersandar di perut */
export const sinking_into_new_sofa_phone: PoseFn = (t, k) => { const u = io(clamp(k)), sw = beat(t, 44, 10); return pose({
  py: lerp(70, 112, u) + sn(t, 96, 2), lean: 3, shrug: -8 + u * 18 + sn(t, 96, 3), hy: 24 * u, ha: 11 + sn(t, 110, 2), turn: 0.2, nod: 0.95, lf: 1,
  L: {x: -72, y: -92, a: -4, s: 'hold', z: 1, gw: 74, h: [-1, 0.4]}, R: {x: 60 - sw * 8, y: -76 - sw * 16, a: -34, s: 'point', z: 2, h: [1, 0.5], tip: sw},
  ll: {k: [-112, -34], f: [-104, F - 112], dir: -0.7}, rl: {k: [112, -30], f: [134, F - 110], dir: 0.9}}); };

/** k 0 = kartu disodorkan ke depan, 1 = giliran HP yang diangkat */
export const showing_status_card: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  lean: lerp(-4, 4, u) + sn(t, 88, 0.8), ha: lerp(-6, 7, u) + sn(t, 60, 1.4), turn: lerp(-0.35, 0.4, u), nod: 0.05, shrug: 2,
  L: {x: lerp(-176, -196, u), y: lerp(-30, -2, u) + sn(t, 58, 4), a: lerp(-6, -10, u), s: 'grip', z: 2, h: [-1, 0.6]}, R: {x: lerp(172, 262, u), y: lerp(-50, -176, u) + sn(t, 58, 4, 1.4), a: lerp(18, 4, u), s: 'hold', z: 2, gw: lerp(72, 94, u), h: [0.8, 1]},
  ll: {f: [-34, F], dir: -0.6}, rl: {f: [66, F], dir: 0.9, a: beat(t, 40, 12) * -9}}); };

/** melangkah masuk rumah, muka tersedot layar */
export const carrying_phone_through_doorway: PoseFn = (t) => { const w = t * 0.17, a = Math.sin(w), b = -a, up = (q: number) => Math.max(0, Math.cos(q)) * 34; return pose({
  py: 6 + Math.abs(Math.cos(w)) * 7, lean: 8, hx: 10, hy: 10, ha: 6 + a * 1.4, turn: 0.75, nod: 0.75, shrug: 4,
  L: {x: -128 + a * 46, y: -44 - Math.abs(a) * 12, a: 200 - a * 20, s: 'fist', z: 0, h: [-1, 0]}, R: {x: 158, y: -158 + Math.abs(a) * 6, a: 10, s: 'hold', z: 1, gw: 66, h: [0.5, 1]},
  ll: {f: [a * 88 - 4, 174 - up(w)], dir: 1, a: a < -0.4 ? 18 : 0}, rl: {f: [b * 88 + 8, 174 - up(w + Math.PI)], dir: 1, a: b < -0.4 ? 18 : 0}}); };

/** membungkuk di atas meja: lengan bawah rebah di meja, telunjuk scroll di laptop */
export const grinning_scrolling_at_desk: PoseFn = (t) => { const sc = beat(t, 26, 13), g = beat(t, 90, 20); return pose({
  py: SIT, lean: 7, hx: 6, hy: 20, ha: 6 + sn(t, 52, 1.5) + g * 3, turn: 0.55, nod: 0.6, shrug: 12 + g * 8 * Math.abs(Math.sin(t * 0.8)), lf: 0,
  L: {x: 26, y: -44, a: 96, s: 'fist', z: 2, h: [-1, 0.6]}, R: {x: 196, y: -58 - sc * 10, a: 34 - sc * 16, s: 'point', z: 2, h: [0.8, 1], tip: sc},
  ll: {k: [-60, 40], f: [-62, 88], dir: -0.6}, rl: {k: [60, 40], f: [62, 88], dir: 0.6}}); };

/** k = beban (0 tegak, 1 punggung rebah nyaris datar ditindih stiker, tangan menahan lutut) */
export const hunched_under_heavy_sticker: PoseFn = (t, k) => { const u = eo(clamp(k)), w = sn(t, 11, 2.2 * u); return pose({
  px: lerp(0, -112, u), py: lerp(4, 30, u) + w * 0.6, lean: lerp(2, 57, u) + w * 0.4, hx: 0, hy: 14 * u, ha: lerp(0, -26, u) + w, turn: lerp(0.1, 0.45, u), nod: lerp(0, 0.5, u), shrug: 6 * u,
  L: {x: lerp(-134, 46, u), y: lerp(-14, 36, u), a: 172, s: 'fist', z: 2, h: [-0.6, 0.5]}, R: {x: lerp(134, 132, u), y: lerp(-14, 40, u), a: 190, s: 'fist', z: 0, h: [1, 0.1]},
  ll: {k: [lerp(-62, 26, u), lerp(88, 72, u)], f: [lerp(-62, -30, u), F - 30 * u], dir: 0.8}, rl: {k: [lerp(62, 122, u), lerp(88, 70, u)], f: [lerp(62, 96, u), F - 30 * u], dir: 1}}); };

/** k 0→1 = tudung ditarik turun, laptop didorong berpaling dari pintu */
export const turning_laptop_away_hood_up: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  py: SIT, lean: lerp(2, -5, u) + sn(t, 84, 0.8), shrug: 8 + u * 12, hy: 12 * u, ha: lerp(3, -6, u) + sn(t, 70, 1), turn: lerp(0.4, -0.35, u), nod: 0.35, hood: clamp(u * 1.3),
  L: {x: lerp(-150, -176, u), y: lerp(-120, -398, Math.sin(Math.min(1, u * 1.1) * 1.57)) + sn(t, 66, 3), a: lerp(120, 60, u), s: 'fist', z: 2, h: [-1, 0.4]}, R: {x: lerp(178, 236, u) + sn(t, 40, 3), y: -72, a: lerp(30, 74, u), s: 'open', z: 2, h: [0.6, 1]},
  ll: {k: [-60, 40], f: [-62, 88], dir: -0.6}, rl: {k: [60, 40], f: [62, 88], dir: 0.6}}); };

/** k 0 = mendengus menoleh, 1 = membentak: tangan mengibas ke pintu */
export const snapping_back_at_door: PoseFn = (t, k) => { const u = eo(clamp(k)), j = u * sn(t, 5, 1.6); return pose({
  px: -14 * u, py: 2, lean: lerp(3, -12, u) + j * 0.4, hx: -10 * u, hy: 4, ha: lerp(2, -9, u) + j, turn: lerp(-0.2, -0.75, u), nod: 0.15 - u * 0.2, shrug: 6 + u * 12,
  L: {x: lerp(-140, -262, u), y: lerp(-40, -214, u) + j * 2, a: lerp(190, -66, u), s: u > 0.4 ? 'open' : 'fist', z: 2, h: [-0.4, 1]}, R: {x: lerp(140, 172, u), y: lerp(-24, -70, u), a: 210, s: 'fist', z: 0, h: [1, -0.2]},
  ll: {f: [-76, F], dir: -1}, rl: {f: [74, F], dir: 0.6}}); };

/** dua tangan di balik punggung menahan folder, jinjit gelisah */
export const hiding_folder_behind_back: PoseFn = (t) => { const j = beat(t, 58, 14); return pose({
  py: -8 - j * 6, lean: 4 + sn(t, 64, 1.6), hy: 2, ha: 5 + sn(t, 32, 1.4), turn: -0.55, nod: 0, shrug: 20 + j * 6,
  L: {x: -58, y: -62, a: 100, s: 'none', z: 0, h: [-1, 0.3]}, R: {x: 66, y: -70 - j * 8, a: 260, s: 'none', z: 0, h: [1, 0.3]},
  ll: {f: [-34, F + 6], dir: 0.5, a: 6 + j * 8}, rl: {f: [34, F + 6], dir: -0.5, a: -6 - j * 8}}); };

/** duduk di tepi kasur, tangan mencengkeram tepi, kaki mengatup canggung */
export const sitting_edge_of_bed_unsure: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  py: SIT, lean: lerp(-2, 5, u), hy: 14, shrug: 14 + sn(t, 90, 3), ha: lerp(-6, 8, u) + sn(t, 74, 1.4), turn: lerp(-0.3, 0.75, u), nod: lerp(0.7, 0.05, u), lf: 1,
  L: {x: -148, y: 6, a: 184, s: 'fist', z: 2, h: [-1, -0.1]}, R: {x: 148, y: 6, a: 176, s: 'fist', z: 2, h: [1, -0.1]},
  ll: {k: [-34, 34], f: [-64, 88], dir: 0.8, a: beat(t, 26, 9) * 10}, rl: {k: [36, 34], f: [66, 88], dir: -0.8}}); };

/** dua kepalan di bawah dagu, menanti jarum naik sambil memantul di ujung kaki */
export const watching_gauge_expectantly: PoseFn = (t) => { const b = Math.abs(Math.sin(t * 0.16)); return pose({
  py: 10 - b * 12, lean: 6, hx: 6, hy: 10, ha: 5 + sn(t, 40, 1.8), turn: 0.6, nod: -0.35, shrug: 18 + b * 5,
  L: {x: -28, y: -190 - b * 5, a: 24, s: 'fist', z: 2, h: [-1, -0.3]}, R: {x: 44, y: -192 - b * 5, a: -24, s: 'fist', z: 2, h: [1, -0.3]},
  ll: {f: [-40, F - 6 + b * 6], dir: -0.4, a: 0}, rl: {f: [44, F - 6 + b * 6], dir: 0.6}}); };

/** kepala ikut miring membaca jarum terbalik, satu tangan menjambak rambut */
export const staring_at_flipped_gauge: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  lean: lerp(0, -8, u), hy: 2, ha: lerp(4, 24, u) + sn(t, 80, 1.6), turn: 0.5, nod: 0.05, shrug: 4 + u * 6,
  L: {x: lerp(-60, -138, u), y: lerp(-190, -468, u) + sn(t, 24, 2), a: lerp(20, 40, u), s: 'open', z: 0, h: [-1, 0.3]}, R: {x: 166, y: -2 + sn(t, 60, 4), a: 172, s: 'open', z: 0, h: [1, 0.1]},
  ll: {f: [-56, F], dir: -0.7}, rl: {f: [52, F], dir: 0.6}}); };

/** duduk di kasur, lutut jadi sandaran HP besar, telunjuk mengibas cepat. k = fase usap */
export const swiping_fast_new_videos: PoseFn = (t) => { const s = beat(t, 11, 9); return pose({
  py: SIT, lean: 4, hx: -4, hy: 18, ha: 7 + sn(t, 40, 1.5) + s * 1.2, turn: 0.15, nod: 0.95, shrug: 8, lf: 0,
  L: {x: -96, y: -96, a: -7, s: 'hold', z: 1, gw: 90, h: [-1, 0.7]}, R: {x: 88 - s * 22, y: -66 - s * 92, a: 16 - s * 40, s: 'point', z: 2, h: [1, 0.6]},
  ll: {k: [-128, 26], f: [-54, 84], dir: -0.8}, rl: {k: [132, 30], f: [66, 86], dir: 0.8}}); };

/** rebahan telentang, punggung tangan di jidat, napas berat */
export const lying_back_hand_on_forehead: PoseFn = (t, k) => { const h = sn(t, 76, 1), u = io(clamp(k)); return pose({
  lean: 3, hy: 22, hx: 16, shrug: h * 6, ha: 11 + sn(t, 150, 1.6), turn: 0.2, nod: -0.5,
  L: {x: lerp(-176, -84, u), y: lerp(-70, -432, u) - h * 3, a: lerp(150, 52, u), s: 'fist', z: 2, h: [-1, 0.1]}, R: {x: 116, y: -62 - h * 5, a: 220, s: 'fist', z: 2, h: [1, -0.1]},
  ll: {f: [-40, F], dir: -0.4}, rl: {f: [40, F], dir: 0.4}}); };

/** badan di samping istri, kepala & tangan lemas terkulai ke arah nakas */
export const lying_beside_wife_mind_drifting: PoseFn = (t) => pose({
  lean: 4, hy: 18, hx: 6, shrug: -6 + sn(t, 104, 4), ha: 14 + sn(t, 130, 1.4), turn: 0.95, nod: 0.12,
  L: {x: -34, y: -84 + sn(t, 104, 3), a: 120, s: 'fist', z: 2, h: [-1, 0.2]}, R: {x: 214, y: -96 + sn(t, 90, 4), a: 98, s: 'open', z: 2, h: [0.6, 1]},
  ll: {f: [-40, F], dir: -0.4}, rl: {f: [40, F], dir: 0.4}});

/** angkat bahu: siku merapat, dua telapak terbuka ke atas, HP tergeletak di telapak kanan layar */
export const shrugging_just_watching: PoseFn = (t, k) => { const u = eo(clamp(k)) * (0.75 + 0.25 * Math.max(0, Math.cos(t * 0.09))); return pose({
  lean: -2, hy: 20 * u, ha: -10 * u + sn(t, 70, 1.4), turn: -0.15, nod: -0.2, shrug: 30 * u,
  L: {x: lerp(-130, -192, u), y: lerp(-20, -146, u), a: -84, s: 'open', z: 2, h: [-0.3, 1]}, R: {x: lerp(130, 192, u), y: lerp(-20, -146, u), a: 82, s: 'open', z: 2, h: [0.3, 1]},
  ll: {f: [-44, F], dir: -0.6}, rl: {f: [44, F], dir: 0.6}}); };

/** k 0→1 = spidol mencoret stiker di atas dahi (kiri → kanan) */
export const crossing_out_belief_sticker: PoseFn = (t, k) => { const u = clamp(k), q = io(clamp(k + 1)), z = Math.sin(u * Math.PI * 5) * (u > 0 && u < 1 ? 1 : 0); return pose({ // k -1..0 = spidol masih di samping lalu diangkat; 0..1 = mencoret
  lean: lerp(3, -3, u), ha: lerp(4, -4, u) + sn(t, 60, 1), turn: 0.05, nod: -0.6, shrug: 16,
  L: {x: -122, y: -26, a: 210, s: 'fist', z: 0, h: [-1, -0.3]}, R: {x: lerp(196, lerp(24, 206, u), q), y: lerp(-196 + sn(t, 50, 5), -452 - z * 10 + (1 - u) * 8, q), a: lerp(14, lerp(-22, 12, u), q), s: 'grip', z: 2, h: [1, 0.35]},
  ll: {f: [-60, F], dir: -0.8}, rl: {f: [60, F], dir: 0.8}}); };

/** HP bersih diangkat setinggi dada menghadap depan, tangan satunya mempersilakan */
export const holding_clean_phone_at_dawn: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  px: 26 * u,   lean: -3 + sn(t, 100, 0.8), ha: -4 + sn(t, 84, 1.4), turn: -0.2, nod: -0.25, shrug: 4 + sn(t, 100, 2), hy: -3,
  L: {x: lerp(-90, -212, u), y: lerp(-20, -112, u) + sn(t, 64, 4), a: -5, s: 'hold', z: 2, gw: 126, h: [-0.6, 1]}, R: {x: lerp(110, 58, u), y: lerp(-20, -128, u) + sn(t, 64, 3, 1), a: -66, s: 'open', z: 2, h: [1, 0.4]},
  ll: {f: [-54, F], dir: -0.7}, rl: {f: [54, F], dir: 0.8}}); };

/* ================= ISTRI ================= */
/** menggandeng lengan suami (di kiri layar), tangan satunya menahan rok */
export const smiling_in_bridal_veil: PoseFn = (t) => pose({
  lean: -2 + sn(t, 84, 0.9), ha: -9 + sn(t, 66, 2), turn: -0.2, nod: -0.05, shrug: 4 + sn(t, 84, 2),
  L: {x: -132, y: -84, a: 60, s: 'fist', z: 2, h: [-0.6, 1]}, R: {x: 92, y: -24 + sn(t, 84, 2), a: 176, s: 'fist', z: 2, h: [1, 0]}, ll: {f: [-34, F]}, rl: {f: [34, F]}});
/** k = gerakan memotong (0 atas, 1 bawah): dua tangan di gagang pisau */
export const cutting_cake_happy: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  lean: -5 - u * 2, hy: 4, ha: -8 + sn(t, 44, 2.4), turn: -0.45, nod: 0.6, shrug: 8 + sn(t, 22, 2),
  L: {x: -92, y: lerp(-146, -112, u), a: 64, s: 'grip', z: 2, h: [-1, 0.5]}, R: {x: -40, y: lerp(-160, -130, u), a: -30, s: 'fist', z: 2, h: [1, 0.6]}, ll: {f: [-34, F]}, rl: {f: [34, F]}}); };
/** senyum polos: dua tangan ditangkup di samping pipi */
export const clasped_hands_trusting: PoseFn = (t) => { const b = Math.abs(Math.sin(t * 0.09)); return pose({
  py: -b * 4, lean: -4 + sn(t, 70, 1), ha: -14 + sn(t, 70, 2.4), turn: -0.45, nod: -0.1, shrug: 12 + b * 4,
  L: {x: 16, y: -158, a: 14, s: 'fist', z: 2, h: [-1, 0.2]}, R: {x: 58, y: -162, a: -18, s: 'fist', z: 2, h: [1, 0.2]}, ll: {f: [-34, F]}, rl: {f: [34, F]}}); };
/** tidur di kasur kamar sebelah: kepala terkulai di bantal, dua tangan di samping pipi, dada naik turun */
export const asleep_seen_through_door: PoseFn = (t) => pose({
  lean: 3, ha: 17 + sn(t, 110, 0.8), hy: 12, turn: 0.35, nod: 0.3, shrug: sn(t, 110, 6),
  L: {x: 74, y: -196 + sn(t, 110, 3), a: 40, s: 'fist', z: 2, h: [-1, 0.6]}, R: {x: 116, y: -206 + sn(t, 110, 3), a: -10, s: 'fist', z: 2, h: [1, 0.4]}, ll: {f: [-30, F]}, rl: {f: [30, F]}});
/** k 0 = bertanya sambil pegang kusen, 1 = kaget mundur selangkah */
export const asking_at_doorway: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  px: -34 * u, lean: lerp(5, -11, u), ha: lerp(9, -5, u) + sn(t, 60, 1.4), turn: lerp(0.5, 0.4, u), nod: lerp(0.05, -0.1, u), shrug: 2 + u * 18,
  L: {x: lerp(-158, -92, u), y: lerp(-220, -206, u), a: lerp(-10, 34, u), s: 'open', z: 2, h: [-1, 0.4]}, R: {x: lerp(168, 96, u), y: lerp(-116 + sn(t, 34, 6), -212, u), a: lerp(66, -34, u), s: 'open', z: 2, h: [0.6, 1]},
  ll: {f: [lerp(-30, -74, u), F - Math.sin(u * Math.PI) * 30], dir: -0.3}, rl: {f: [lerp(34, 26, u), F], dir: 0.7}}); };
/** telunjuk di pipi, siku ditopang lengan lain, mata ke bubble */
export const thinking_he_is_tired: PoseFn = (t) => pose({
  lean: 3 + sn(t, 92, 1), ha: 8 + sn(t, 72, 1.8), turn: 0.25, nod: -0.35, shrug: 3,
  L: {x: 28, y: -104, a: 84, s: 'fist', z: 1, h: [-1, 0.6]}, R: {x: 92 + sn(t, 30, 2), y: -222 + sn(t, 30, 3), a: -16, s: 'point', z: 2, h: [0.9, 1], tip: sn(t, 30, 0.4)}, ll: {f: [-26, F], dir: 0.3}, rl: {f: [40, F], dir: 0.8}});
/** di kasur: lengan menjulur ke suami (kanan layar), k = seberapa jauh */
export const reaching_hand_on_bed: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  lean: 5 * u, hy: 12, ha: lerp(2, 9, u) + sn(t, 88, 1.6), turn: lerp(0.35, 0.7, u), nod: 0.15, shrug: 3 + sn(t, 96, 3),
  L: {x: -40, y: -78 + sn(t, 96, 3), a: 130, s: 'fist', z: 2, h: [-1, 0.2]}, R: {x: lerp(96, 208, u) + sn(t, 48, 4), y: lerp(-70, -132, u), a: lerp(120, 82, u), s: 'open', z: 2, h: [0.4, 1]}, ll: {f: [-30, F]}, rl: {f: [30, F]}}); };
/** payung tertutup tegak di depan, dua tangan di gagang. k = kepala menunduk */
export const standing_with_closed_umbrella: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  lean: sn(t, 100, 0.8), hy: 4 + u * 12, ha: lerp(3, -6, u) + sn(t, 104, 1.2), turn: lerp(0.15, -0.1, u), nod: lerp(0.25, 0.95, u), shrug: 10 + sn(t, 100, 3),
  L: {x: -18, y: -104, a: 40, s: 'grip', z: 2, h: [-1, 0.5]}, R: {x: 22, y: -74, a: -30, s: 'fist', z: 2, h: [1, 0.5]}, ll: {f: [-22, F], dir: 0.4}, rl: {f: [24, F], dir: -0.4}}); };
/** telapak menahan hati retak yang menyala di dada */
export const hand_on_glowing_cracked_heart: PoseFn = (t, k) => { const u = eo(clamp(k)), b = beat(t, 34, 12); return pose({
  px: 6 * u, lean: lerp(0, 6, u) + b * 0.8, hy: 10 * u, ha: lerp(0, 9, u) + sn(t, 70, 1), turn: lerp(-0.4, 0.05, u), nod: lerp(0, 0.7, u), shrug: 8 + b * 6,
  L: {x: lerp(-100, -66, u), y: lerp(-20, -62, u) - b * 2, a: lerp(180, 40, u), s: 'open', z: 2, h: [-1, 0.6]}, R: {x: lerp(104, 70, u), y: lerp(-10, -52, u) - b * 2, a: lerp(180, -44, u), s: 'open', z: 2, h: [1, 0.6]}, ll: {f: [-28, F], dir: 0.3}, rl: {f: [36, F], dir: 0.6}}); };
/** menghadap kaca basah: ujung jari menyentuh kaca, HP suami dipeluk di dada */
export const looking_at_rain_glass_reflection: PoseFn = (t) => pose({
  lean: 3 + sn(t, 96, 0.8), ha: 6 + sn(t, 90, 1.5), turn: 0.8, nod: 0.25, shrug: 6 + sn(t, 96, 2),
  L: {x: -34, y: -86, a: -12, s: 'hold', z: 2, gw: 58, h: [-1, 0.4]}, R: {x: 176 + sn(t, 70, 3), y: -238 + sn(t, 70, 4), a: 16, s: 'open', z: 2, h: [0.5, 1]}, ll: {f: [-24, F], dir: 0.6}, rl: {f: [36, F], dir: 0.9}});
/** memegang kartu definisi besar di depan dada (dua sisi) */
export const holding_definition_card: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  lean: sn(t, 100, 0.9), hy: 4, ha: -5 + sn(t, 92, 1.5), turn: -0.1, nod: 0.6, shrug: 8 * u + sn(t, 100, 2),
  L: {x: -164, y: lerp(40, -56, u) + sn(t, 80, 3), a: 14, s: 'fist', z: 2, h: [-1, 0.3]}, R: {x: 164, y: lerp(40, -56, u) + sn(t, 80, 3), a: -14, s: 'fist', z: 2, h: [1, 0.3]}, ll: {f: [-30, F]}, rl: {f: [30, F]}}); };
/** k 0 = menunjuk dada sendiri, 1 = tangan membuka, baru sadar */
export const pointing_at_herself_self_blame: PoseFn = (t, k) => { const u = io(clamp(k)), p = beat(t, 32, 12) * (1 - u); return pose({
  lean: lerp(-3, 3, u), hy: lerp(10, 0, u), ha: lerp(-9, 8, u) + sn(t, 76, 1.4), turn: lerp(-0.1, 0.55, u), nod: lerp(0.65, -0.1, u), shrug: lerp(14, 4, u) + p * 4,
  L: {x: lerp(-86, -128, u) + p * 12, y: lerp(-150, -70, u), a: lerp(82, 130, u), s: 'point', z: 2, h: [-1, 0.3]}, R: {x: lerp(44, 164, u), y: lerp(-66, -124, u), a: lerp(-80, 62, u), s: u > 0.5 ? 'open' : 'fist', z: 2, h: [1, 0.5]}, ll: {f: [-20, F], dir: 0.5}, rl: {f: [28, F], dir: -0.3}}); };
/** berdiri tegas: HP diangkat menghadap depan, tangan satunya di pinggang */
export const standing_firm_holding_phone: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  lean: 2, ha: 2 + sn(t, 80, 1), turn: 0.05, nod: -0.2, shrug: 2 + sn(t, 90, 2), hy: -4,
  L: {x: lerp(-110, -168, u), y: lerp(-30, -186, u) + sn(t, 58, 3), a: -6, s: 'hold', z: 2, gw: 82, h: [-0.6, 1]}, R: {x: 84, y: -46, a: 240, s: 'fist', z: 0, h: [1, -0.2]}, ll: {f: [-48, F], dir: -0.8}, rl: {f: [48, F], dir: 0.8}}); };
/** menatap matahari terbit: menggandeng lengan suami, tangan satunya di dada */
export const watching_sunrise_beside_husband: PoseFn = (t) => pose({
  lean: -4 + sn(t, 110, 0.8), hy: -2, ha: -10 + sn(t, 110, 1.4), turn: -0.75, nod: -0.5, shrug: 3 + sn(t, 104, 3),
  L: {x: -134, y: -96, a: 70, s: 'fist', z: 2, h: [-0.6, 1]}, R: {x: 4, y: -128 + sn(t, 104, 3), a: -70, s: 'open', z: 2, h: [1, 0.6]}, ll: {f: [-28, F], dir: -0.4}, rl: {f: [32, F], dir: 0.3}});

export const POSES_M: Record<string, PoseFn> = {standing_at_altar_phone_in_pocket, glancing_at_buzzing_phone_by_cake, thumbs_up_confident_promise, sinking_into_new_sofa_phone, showing_status_card, carrying_phone_through_doorway, grinning_scrolling_at_desk, hunched_under_heavy_sticker, turning_laptop_away_hood_up, snapping_back_at_door, hiding_folder_behind_back, sitting_edge_of_bed_unsure, watching_gauge_expectantly, staring_at_flipped_gauge, swiping_fast_new_videos, lying_back_hand_on_forehead, lying_beside_wife_mind_drifting, shrugging_just_watching, crossing_out_belief_sticker, holding_clean_phone_at_dawn};
export const POSES_F: Record<string, PoseFn> = {smiling_in_bridal_veil, cutting_cake_happy, clasped_hands_trusting, asleep_seen_through_door, asking_at_doorway, thinking_he_is_tired, reaching_hand_on_bed, standing_with_closed_umbrella, hand_on_glowing_cracked_heart, looking_at_rain_glass_reflection, holding_definition_card, pointing_at_herself_self_blame, standing_firm_holding_phone, watching_sunrise_beside_husband};
