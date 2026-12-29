// POSE BARU (nama & gerak dari storyboard "kemudi rumah tangga"). Pose = fungsi (t frame sejak pose mulai, k = progres khusus per kalimat) → gerak khas menyatu di pose.
// Bagian 1: 21 pose suami. Bagian 2: 19 pose istri. SIT = pinggul turun saat duduk di dudukan setinggi ±92 px.
import {clamp, io, lerp} from '../theme';
import {pose, PoseFn} from './rigCore';
const sn = (t: number, p: number, a = 1, ph = 0) => Math.sin((t / p) * Math.PI * 2 + ph) * a;
/** denyut tajam: 1 di awal siklus p, turun cepat */
export const beat = (t: number, p: number, d = 9) => { const u = ((t % p) + p) % p; return u < d ? Math.sin((u / d) * Math.PI) : 0; };
const eo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
/** pegas: melewati target lalu kembali (x = progres 0..1+) */
export const spring = (x: number, w = 9) => x <= 0 ? 0 : 1 - Math.exp(-5 * x) * Math.cos(w * x);
const SIT = 92, F = 180;

/* ================= SUAMI ================= */
/** (1) dua tangan "lengket" di HP depan dada, jempol bergantian; badan sedikit membelakangi istri (kiri layar). k = seberapa kencang HP ditarik balik mendekat */
export const eyes_on_phone_ignoring_helm: PoseFn = (t, k) => { const a = beat(t, 24, 10), b = beat(t + 12, 24, 10), u = io(clamp(k)); return pose({
  lean: 3 + u * 4 + sn(t, 90, 0.8), hx: 8, hy: 16, ha: 8 + sn(t, 64, 1.4) + u * 3, turn: 0.45, nod: 0.95, shrug: 10 + u * 8,
  L: {x: -8 + u * 10, y: -112 - u * 10 - a * 4, a: 4, s: 'grip', z: 1, h: [-1, 0.6], tip: a}, R: {x: 128 + u * 6, y: -112 - u * 10 - b * 4, a: -4, s: 'grip', z: 2, h: [1, 0.6], tip: b},
  ll: {f: [-34, F], dir: 0.5}, rl: {f: [60, F], dir: 0.9, a: beat(t, 30, 10) * -10}}); };

/** (2) dua telapak menekan gumpalan dorongan yang luber di atas kepala. k: 0 = tertahan di bawah, 1 = mental balik ke atas */
export const pushing_down_overflowing_bubble: PoseFn = (t, k) => { const u = clamp(k, 0, 1.2), sh = sn(t, 5, 2.4); return pose({
  py: lerp(38, 8, u) + sh * 0.4, hy: lerp(44, 16, u), lean: sn(t, 26, 2.4), ha: sn(t, 26, -3.4) + sh * 0.5, turn: sn(t, 52, 0.12), nod: -0.45, shrug: lerp(34, 48, u),
  L: {x: -222 + sh, y: lerp(-392, -486, u) + sh, a: 156, s: 'palm', z: 2, h: [-1, 0.2]}, R: {x: 222 + sh, y: lerp(-392, -486, u) - sh, a: -156, s: 'palm', z: 2, h: [1, 0.2]},
  ll: {f: [-74, F - lerp(38, 8, u)], dir: -1}, rl: {f: [74, F - lerp(38, 8, u)], dir: 1}}); };

/** (3) telunjuk "bentar" ke arah istri, tangan satunya kedutan di atas saku beskap yang berdenyut. k = tangan merapat ke saku */
export const glancing_at_glowing_pocket: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  lean: 4 + u * 3 + sn(t, 84, 0.8), hx: 10, hy: 8, ha: 11 + u * 4 + sn(t, 46, 1.2), turn: 0.6, nod: 0.75, shrug: 8,
  L: {x: -204, y: -214 + sn(t, 34, 5), a: -8 + sn(t, 34, 5), s: 'point', z: 2, h: [-1, 0.9]}, R: {x: lerp(176, 134, u) + sn(t, 6, 1.6), y: lerp(-122, -78, u) + sn(t, 6, 1.4, 1), a: 214, s: 'open', z: 2, h: [1, 0.1]},
  ll: {f: [-42, F], dir: -0.4}, rl: {f: [48, F], dir: 0.7, a: beat(t, 26, 10) * -12}}); };

/** (4) menunjuk kurva naik di kanan atas, berjinjit pede, tangan satu berkacak pinggang. k = telunjuk mengikuti kurva */
export const pointing_at_rising_chart: PoseFn = (t, k) => { const u = io(clamp(k)), b = Math.abs(Math.sin(t * 0.11)); return pose({
  py: -5 * b, lean: -3 - u * 4, hy: -4, ha: 5 + sn(t, 57, 2), turn: 0.35, nod: -0.4, shrug: 2 + b * 3,
  L: {x: -104, y: -34, a: 118, s: 'fist', z: 0, h: [-1, -0.25]}, R: {x: lerp(226, 262, u), y: lerp(-214, -356, u) + sn(t, 20, 4), a: lerp(66, 34, u), s: 'point', z: 2, h: [1, 0.9]},
  ll: {f: [-56, F + 5 * b], dir: -0.8}, rl: {f: [58, F + 5 * b], dir: 0.9, a: -8 * b}}); };

/** (5) tiduran miring menghadap kamera, kepala di kiri layar disangga tangan, HP di depan dada; kaki tertekuk. rot = seluruh badan */
export const lying_sideways_tabs_multiplying: PoseFn = (t) => { const s = beat(t, 30, 11); return pose({
  rot: -84, lean: 5 + sn(t, 104, 0.8), hx: 14, hy: 8, ha: 34 + sn(t, 104, 1.2), turn: 0.35, nod: 0.6, shrug: sn(t, 104, 4),
  L: {x: -112, y: -352, a: 26, s: 'palm', z: 0, h: [-1, 0.4]}, R: {x: 34 + s * 4, y: -92, a: 86, s: 'hold', z: 2, gw: 70, h: [1, 0.35], tip: s},
  ll: {k: [-6, 92], f: [-64, 172], dir: 0.9}, rl: {k: [84, 74], f: [2, 158 + sn(t, 70, 4)], dir: 0.9}}); };

/** (6) duduk di tepi kasur, HP menyala rendah di pangkuan, mata dingin menilai ke arah istri (kiri layar), jari mengetuk paha */
export const eyeing_wife_with_phone_glow: PoseFn = (t) => pose({
  py: SIT, lean: 6 + sn(t, 110, 0.7), hx: 4, ha: -7 + sn(t, 120, 1.2), turn: -0.75, nod: 0.05, shrug: 3 + sn(t, 110, 2), lf: 1,
  L: {x: -112, y: 6 - beat(t, 22, 8) * 5, a: 150, s: 'fist', z: 2, h: [-1, 0.2]}, R: {x: 96, y: -92, a: 7, s: 'hold', z: 2, gw: 70, h: [1, 0.5]},
  ll: {k: [-78, 4], f: [-84, 88], dir: -0.8}, rl: {k: [84, 4], f: [70, 88], dir: 0.6}});

/** (7) mata tetap di HP, jari menyentil kartu ke luar frame. k 0 = ancang-ancang, 1 = jentik */
export const flicking_checklist_away: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  lean: lerp(-2, 4, u), hx: -6, hy: 14, ha: -9 + sn(t, 72, 1.2), turn: -0.45, nod: 0.95, shrug: 5,
  L: {x: -88, y: -106 + sn(t, 72, 2), a: -5, s: 'hold', z: 1, gw: 72, h: [-1, 0.6], tip: beat(t, 28, 10)}, R: {x: lerp(150, 246, u), y: lerp(-150, -196, u), a: lerp(28, 74, u), s: u < 0.35 ? 'pinch' : 'point', z: 2, h: [0.8, 1]},
  ll: {f: [-46, F], dir: -0.7}, rl: {f: [54, F], dir: 0.9}}); };

/** (8) muka merah: bahu naik, dua tinju menegang di samping badan, gemetar di tempat (TIDAK mengarah ke siapa pun) */
export const red_faced_after_rejection: PoseFn = (t, k) => { const u = eo(clamp(k)), sh = sn(t, 4, 2.6 * u); return pose({
  px: sh, lean: sn(t, 40, 1.2), hx: 0, hy: 14 * u, ha: sh * 0.9 + sn(t, 40, 2), turn: -0.1, nod: 0.25, shrug: 30 * u + Math.abs(sn(t, 9, 3)),
  L: {x: -168 + sh, y: -44 - 16 * u, a: 196, s: 'fist', z: 0, h: [-1, 0.1]}, R: {x: 168 + sh, y: -44 - 16 * u, a: 164, s: 'fist', z: 0, h: [1, 0.1]},
  ll: {f: [-78, F], dir: -1}, rl: {f: [78, F], dir: 1}}); };

/** (9) condong penasaran, telunjuk menekan tombol di kartu kanan; satu kaki terangkat. k = tekan */
export const tapping_link_card: PoseFn = (t, k) => { const u = clamp(k); return pose({
  px: 6 * u, lean: 7 + u * 4, hx: 8, ha: 4 + sn(t, 60, 1.6), turn: 0.65, nod: -0.05, shrug: 4,
  L: {x: -150, y: -150 + sn(t, 60, 4), a: -52, s: 'open', z: 0, h: [-1, 0.6]}, R: {x: lerp(214, 264, u), y: lerp(-206, -190, u) + sn(t, 40, 2), a: 72, s: 'point', z: 2, h: [0.9, 1]},
  ll: {f: [-92, F - 26 - sn(t, 60, 4)], dir: -0.7, a: 28}, rl: {f: [40, F], dir: 0.9}}); };

/** (10) sambil berjalan pergi ke kanan, punggung tangan mengibas kartu di kiri ("nanti aja") */
export const waving_off_card_later: PoseFn = (t) => { const w = sn(t, 18, 1), g = t * 0.15, a = Math.sin(g), up = (q: number) => Math.max(0, Math.cos(q)) * 26; return pose({
  py: Math.abs(Math.cos(g)) * 6, lean: 8, hx: 8, ha: 12 + sn(t, 48, 1.6), turn: 0.7, nod: -0.3, shrug: 6,
  L: {x: -214 + w * 26, y: -238 - w * 12, a: -50 + w * 28, s: 'palm', z: 0, h: [-0.6, 1]}, R: {x: 124 - a * 26, y: -40, a: 172, s: 'fist', z: 0, h: [1, 0]},
  ll: {f: [a * 72, F - up(g)], dir: 1}, rl: {f: [-a * 72 + 8, F - up(g + Math.PI)], dir: 1}}); };

/** (11) melangkah lunglai lewat depan istri, satu bahu turun, HP di perut, lengan kiri mati menggantung */
export const walking_past_blank_face: PoseFn = (t, k) => { const g = k > 1 ? k : t * 0.115, a = Math.sin(g), up = (q: number) => Math.max(0, Math.cos(q)) * 16; return pose({
  py: 5 + Math.abs(Math.cos(g)) * 5, lean: 5 + a * 1.4, hx: 12, hy: 20, ha: 9 + a * 2.2, turn: 0.55, nod: 0.9, shrug: -10,
  L: {x: -112 + a * 14, y: 4, a: 186, s: 'open', z: 0, h: [-1, 0]}, R: {x: 92, y: -78 + Math.abs(a) * 4, a: -6, s: 'hold', z: 2, gw: 66, h: [1, 0.4], tip: beat(t, 34, 10)},
  ll: {f: [a * 56, F - 5 - up(g)], dir: 0.9, a: a < -0.5 ? 10 : 0}, rl: {f: [-a * 56 + 6, F - 5 - up(g + Math.PI)], dir: 0.9, a: a > 0.5 ? 10 : 0}}); };

/** (12) bungkuk di kursi bar, siku di meja, HP dua tangan dekat dada; kaki nangkring di palang kursi */
export const hunched_on_bar_stool_phone: PoseFn = (t) => { const s = beat(t, 36, 11); return pose({
  py: 22, lean: 3 + sn(t, 120, 0.8), hx: 2, hy: 40, ha: 5 + sn(t, 120, 1.4), turn: 0.15, nod: 1, shrug: 18 + sn(t, 120, 2.6), lf: 1,
  L: {x: -44, y: -134, a: 12, s: 'grip', z: 2, h: [-1, 0.75]}, R: {x: 74 - s * 5, y: -134 - s * 6, a: -14, s: 'grip', z: 2, h: [1, 0.75], tip: s},
  ll: {k: [-92, 34], f: [-62, 116], dir: -0.6}, rl: {k: [92, 34], f: [62, 116], dir: 0.6}}); };

/** (13) k 0 = HP terangkat, 1 = HP dihantam telungkup ke meja sambil membentak ke arah kiri layar */
export const slamming_phone_face_down_shouting: PoseFn = (t, k) => { const u = clamp(k), q = u * u, sh = u >= 1 ? sn(t, 5, 1.8) : 0; return pose({
  py: 22 - 8 * u, lean: lerp(6, -7, q), hx: -10 * q, hy: lerp(4, 10, q), ha: lerp(6, -8, q) + sh, turn: lerp(0.1, -0.45, q), nod: lerp(-0.2, 0.15, q), shrug: 14 + sh,
  L: {x: -134, y: -64, a: 200, s: 'fist', z: 2, h: [-1, 0.3]}, R: {x: lerp(268, 130, q), y: lerp(-316, -72, q), a: lerp(26, 6, q), s: 'flat', z: 2, h: [1, 0.3]},
  ll: {k: [-92, 34], f: [-62, 116], dir: -0.6}, rl: {k: [92, 34], f: [62, 116], dir: 0.6}, lf: 1}); };

/** (14) dua telapak menutup rapat HP di meja, bahu melindungi, mata melirik curiga */
export const shielding_phone_both_hands: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  py: 22, lean: 4 * u, hx: 6, hy: lerp(14, 38, u), ha: lerp(0, 8, u) + sn(t, 58, 1.2), turn: lerp(0.1, -0.5, u), nod: 0.35, shrug: lerp(8, 32, u) + sn(t, 10, 0.8), lf: 1,
  L: {x: lerp(-120, -22, u), y: lerp(-120, -74, u), a: 10, s: 'flat', z: 2, h: [-1, 0.4]}, R: {x: lerp(150, 52, u), y: lerp(-120, -84, u), a: -10, s: 'flat', z: 2, h: [1, 0.4]},
  ll: {k: [-92, 34], f: [-62, 116], dir: -0.6}, rl: {k: [92, 34], f: [62, 116], dir: 0.6}}); };

/** (15) k 0 = telunjuk menyentuh catatan tempel kecil, 1 = tersentak seperti kesetrum (jari masih menempel) */
export const jolted_by_sticky_note: PoseFn = (t, k) => { const u = eo(clamp(k)), z = sn(t, 3.4, 5 * u); return pose({
  px: -16 * u + z * 0.5, py: -14 * u * Math.abs(Math.sin(t * 0.7)), lean: lerp(5, -13, u), ha: lerp(3, -9, u) + z, turn: 0.55, nod: -0.1, shrug: 34 * u,
  L: {x: lerp(-128, -214, u), y: lerp(-30, -236, u) + z, a: lerp(180, -52, u), s: u > 0.4 ? 'open' : 'fist', z: 0, h: [-1, 0.8]}, R: {x: 226 + 16 * u, y: -246 + z * 0.4, a: 44, s: 'point', z: 2, h: [0.9, 1]},
  ll: {f: [lerp(-40, -112, u), F - 30 * u], dir: -0.8, a: 22 * u}, rl: {f: [44, F], dir: 0.8}}); };

/** (16) dua telapak menekan sisi kepala yang kepanasan, badan oleng */
export const clutching_head_overheated: PoseFn = (t) => { const w = sn(t, 44, 1), p = beat(t, 22, 10); return pose({
  px: w * 8, lean: w * 4, hy: 20, ha: -w * 7 + sn(t, 6, 0.8), turn: w * 0.12, nod: 0.35, shrug: 34 + p * 5,
  L: {x: -170 + w * 14 + p * 5, y: -372, a: 24, s: 'palm', z: 2, h: [-1, 0.6]}, R: {x: 170 + w * 14 - p * 5, y: -372, a: -24, s: 'palm', z: 2, h: [1, 0.6]},
  ll: {f: [-52, F], dir: 0.6}, rl: {f: [52, F], dir: -0.6}}); };

/** (17) k 0 = stiker di depan mulut, 0.55 = diremas, 0.55-1 = dilempar ke kanan; k > 1.2 = ambil HP & melangkah cepat pergi */
export const crumpling_apology_sticker: PoseFn = (t, k) => { const c = io(clamp(k / 0.55)), th = eo(clamp((k - 0.6) / 0.4)), go = io(clamp((k - 1.2) / 0.4)), sq = c > 0.1 && th < 0.1 ? sn(t, 5, 5) : 0, g = t * 0.2, a = Math.sin(g) * go, up = (q: number) => Math.max(0, Math.cos(q)) * 30 * go; return pose({
  py: Math.abs(Math.cos(g)) * 6 * go, lean: lerp(lerp(2, 7, th), 11, go), hy: 6, ha: lerp(-4, 8, Math.max(th, go)) + sq * 0.2, turn: lerp(-0.15, 0.7, Math.max(th, go)), nod: lerp(0.35, 0.6, go), shrug: 10 * c * (1 - go) + 4,
  L: {x: lerp(lerp(-172, -26, c) + sq, -130 + a * 40, Math.max(th * 0.8, go)), y: lerp(lerp(-262, -196, c), -50, Math.max(th * 0.8, go)), a: lerp(-6, 60, c) + go * 120, s: c > 0.3 ? 'fist' : 'pinch', z: 2, h: [-1, 0.4]},
  R: {x: lerp(lerp(lerp(172, 28, c) - sq, 236, th), 136, go), y: lerp(lerp(lerp(-262, -190, c), -268, th), -146, go), a: lerp(lerp(lerp(6, -60, c), 70, th), 8, go), s: go > 0.4 ? 'hold' : th > 0.3 ? 'open' : c > 0.3 ? 'fist' : 'pinch', z: 2, gw: 66, h: [1, 0.5]},
  ll: {f: [lerp(-52, a * 96, go), F - up(g)], dir: lerp(-0.7, 1, go)}, rl: {f: [lerp(54, -a * 96 + 8, go), F - up(g + Math.PI)], dir: 0.9}}); };

/** (19) k 0 = beku ketahuan, dua telapak terangkat; 1 = turun berlutut, tangan ditangkupkan memohon ke arah kiri layar */
export const caught_then_pleading_hands: PoseFn = (t, k) => { const u = io(clamp(k)), b = beat(t, 26, 12) * u, sh = sn(t, 4, 1.6 * (1 - u)); return pose({
  py: lerp(-4, 96, u), lean: lerp(7, -7, u), hy: lerp(0, 12, u) + b * 10, ha: lerp(6, -9, u) + sh, turn: lerp(-0.2, -0.5, u), nod: lerp(-0.1, -0.15, u) + b * 0.4, shrug: lerp(28, 14, u), lf: 1,
  L: {x: lerp(-196, -46, u) + sh, y: lerp(-282, -186, u) + b * 14, a: lerp(-14, 12, u), s: 'palm', z: 2, h: [-1, 0.6]}, R: {x: lerp(196, -4, u) + sh, y: lerp(-282, -188, u) + b * 14, a: lerp(14, -8, u), s: 'palm', z: 2, h: [1, 0.6]},
  ll: {k: u > 0.5 ? [-62, 76] : undefined, f: [lerp(-46, -138, u), lerp(F, F - 90, u)], dir: -1, a: 10 * u}, rl: {k: u > 0.5 ? [80, -2] : undefined, f: [lerp(46, 84, u), lerp(F, F - 96, u)], dir: 0.7}}); };

/** (20) hembusan lega: tangan menggaruk tengkuk, tangan satunya mengelus dada */
export const relieved_half_smile: PoseFn = (t) => { const h = sn(t, 70, 1); return pose({
  lean: -4 + h * 0.8, hy: 6 + h * 4, ha: -8 + h * 2, turn: -0.4, nod: 0.05, shrug: -4 + h * 7,
  L: {x: 22, y: -150 + h * 6, a: 70, s: 'open', z: 2, h: [-1, 0.5]}, R: {x: 164 + sn(t, 12, 3), y: -356, a: -34 + sn(t, 12, 5), s: 'fist', z: 0, h: [1, 0.5]},
  ll: {f: [-40, F], dir: -0.5}, rl: {f: [56, F], dir: 0.9}}); };

/** (22) latar: menunduk bersalah, dua tangan meremas ujung hoodie */
export const drooping_guilt_hem_wringing: PoseFn = (t) => { const w = sn(t, 24, 3); return pose({
  lean: -3 + sn(t, 110, 0.8), hy: 24, ha: -10 + sn(t, 110, 1.4), turn: -0.35, nod: 1, shrug: 8 + sn(t, 110, 2),
  L: {x: -26 + w, y: -34 + w, a: 128, s: 'fist', z: 2, h: [-1, 0.3]}, R: {x: 30 + w, y: -30 - w, a: 230, s: 'fist', z: 2, h: [1, 0.3]},
  ll: {f: [-30, F], dir: 0.6}, rl: {f: [36, F], dir: -0.5, a: beat(t, 40, 14) * -14}}); };

/** (23) tarik tambang HP dengan pantulan di cermin (kanan layar): badan rebah ke belakang, satu kaki menjejak bingkai. k -1..1 = kalah/menang tarikan */
export const tug_of_war_with_reflection: PoseFn = (t, k) => { const q = clamp(k, -1, 1), sh = sn(t, 5, 1.6); return pose({
  px: -q * 20, py: 26, lean: -11 - q * 4 + sh * 0.4, hx: -6, hy: 12, ha: 6 + sh, turn: 0.6, nod: 0.2, shrug: 22,
  L: {x: 128 + q * -6, y: -186 + sh, a: 74, s: 'grip', z: 2, h: [-0.2, 1]}, R: {x: 172 + q * -6, y: -148 + sh, a: 82, s: 'grip', z: 2, h: [0.5, 1]},
  ll: {f: [-104, F - 26], dir: -0.9}, rl: {k: [128, 24], f: [186, 88], dir: 0.9, a: -52}}); };

/* ================= ISTRI ================= */
/** (1) menyodorkan kemudi ke kanan layar. k 0 = penuh harap, 1 = berhenti di tengah jalan & menarik diri */
export const offering_helm_in_bridal: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  px: -10 * u, lean: lerp(7, -2, u) + sn(t, 84, 0.7), ha: lerp(-4, 9, u) + sn(t, 66, 1.6), turn: lerp(0.5, 0.65, u), nod: lerp(-0.1, 0.1, u), shrug: lerp(3, 14, u),
  L: {x: lerp(74, 14, u), y: lerp(-96, -72, u) + sn(t, 60, 3), a: 74, s: 'fist', z: 1, h: [-1, 0.8]}, R: {x: lerp(264, 204, u), y: lerp(-96, -72, u) + sn(t, 60, 3), a: -74, s: 'fist', z: 1, h: [0.4, -1]},
  ll: {f: [-24, F], dir: 0.5}, rl: {f: [38, F], dir: 0.9}}); };
/** (2) badan menjauh tapi mata melirik ke gumpalan di atas kepala suami; ujung jari di dagu, tangan satunya menggenggam selendang */
export const worried_side_glance_bridal: PoseFn = (t) => pose({
  lean: -8 + sn(t, 72, 0.9), ha: -7 + sn(t, 58, 1.8), turn: 0.3, nod: -0.25, shrug: 13 + sn(t, 24, 1.4),
  L: {x: -70, y: -34 + sn(t, 20, 2), a: 190, s: 'fist', z: 2, h: [-1, 0.1]}, R: {x: 70, y: -210 + sn(t, 30, 2.4), a: -22, s: 'open', z: 2, h: [1, 0.6]}, ll: {f: [-36, F], dir: -0.6}, rl: {f: [26, F], dir: -0.3}});
/** (3) mengangkat bingkai gambar krayon setinggi dada. k = diangkat */
export const holding_future_frame: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  lean: -3 + sn(t, 88, 0.9), hy: -2, ha: -8 + sn(t, 62, 2), turn: 0.2, nod: 0.05, shrug: 6 * u,
  L: {x: -132, y: lerp(0, -92, u) + sn(t, 62, 3), a: 72, s: 'fist', z: 2, h: [-1, 0.35]}, R: {x: 132, y: lerp(0, -96, u) + sn(t, 62, 3), a: -72, s: 'fist', z: 2, h: [1, 0.35]}, ll: {f: [-28, F]}, rl: {f: [30, F]}}); };
/** (4) duduk manis di ujung kasur, menangkap kelopak yang jatuh, kaki berayun pelan */
export const sitting_on_petal_bed_smiling: PoseFn = (t) => pose({
  py: SIT, lean: 3 + sn(t, 80, 1), ha: 8 + sn(t, 80, 2.2), turn: 0.2, nod: 0.1, shrug: 5,
  L: {x: -64, y: -8, a: 150, s: 'fist', z: 2, h: [-1, 0.2]}, R: {x: 122, y: -136 + sn(t, 54, 6), a: 62, s: 'open', z: 2, h: [1, 0.7]},
  ll: {k: [-46, 30], f: [-34 + sn(t, 60, 7), 84], dir: 0.4}, rl: {k: [46, 30], f: [24 + sn(t, 60, 7, 0.8), 88], dir: 0.6}});
/** (5) duduk bersimpuh di belakang suami, condong mengintip, tangan setengah terulur lalu ragu. k = uluran */
export const watching_husband_back: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  py: 60, lean: lerp(2, 8, u) + sn(t, 90, 0.8), ha: lerp(-6, 10, u) + sn(t, 74, 1.6), turn: 0.25, nod: 0.7, shrug: 6 + u * 5, sk: 0,
  L: {x: -42, y: -140, a: 46, s: 'fist', z: 2, h: [-1, 0.3]}, R: {x: lerp(80, 158, u) + sn(t, 40, 3), y: lerp(-60, -92, u), a: lerp(140, 112, u), s: 'open', z: 2, h: [1, 0.7]},
  ll: {k: [-54, 60], f: [-60, 92], dir: -0.8}, rl: {k: [54, 60], f: [60, 92], dir: 0.8}}); };
/** (6) duduk di kasur, bantal dipeluk rapat menutup badan, bahu naik */
export const hugging_pillow_uneasy: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  py: SIT, lean: -5 * u + sn(t, 96, 0.7), hy: 8 * u, ha: -6 + sn(t, 84, 1.4), turn: 0.35, nod: 0.3, shrug: 10 + u * 12 + sn(t, 30, 1),
  L: {x: 52, y: -92, a: 84, s: 'fist', z: 2, h: [-1, 0.6]}, R: {x: -44, y: -120, a: -80, s: 'fist', z: 2, h: [1, 0.6]},
  ll: {k: [-34, 24], f: [-20, 86], dir: 0.5}, rl: {k: [34, 24], f: [24, 86], dir: -0.5}}); };
/** (7) meringkuk di sudut kasur memeluk lutut, dagu di lutut, terisak pelan */
export const curled_at_bed_corner_teary: PoseFn = (t) => { const s = beat(t, 46, 14); return pose({
  py: 50, sk: 1, lean: sn(t, 100, 0.8), hy: 22 - s * 6, ha: 9 + sn(t, 100, 1.4), turn: 0.15, nod: 0.75, shrug: 16 + s * 9,
  L: {x: 26, y: -44, a: 92, s: 'fist', z: 2, h: [-1, 0.5]}, R: {x: -30, y: -62, a: -92, s: 'fist', z: 2, h: [1, 0.5]},
  ll: {k: [-50, -140], f: [-44, 48]}, rl: {k: [50, -140], f: [44, 48]}}); };
/** (8) telapak "stop" yang sopan setinggi dada, tangan satunya di dada. k 0 = duduk, 1 = telapak terangkat; >1 = berdiri & menjauh ke kiri */
export const gentle_palm_decline: PoseFn = (t, k) => { const u = eo(clamp(k)), g = io(clamp(k - 1)), a = Math.sin(t * 0.17) * Math.sin(g * Math.PI); return pose({
  px: -150 * g, py: lerp(SIT, 0, io(clamp(g * 2.2))), lean: lerp(-5 * u, -9, g) + sn(t, 90, 0.8), ha: lerp(-8, -4, u) + sn(t, 70, 1.4), turn: lerp(0.35, 0.2, g), nod: 0.35, shrug: 5 + 5 * u,
  L: {x: -4, y: -148, a: 62, s: 'open', z: 2, h: [-1, 0.4]}, R: {x: lerp(80, 172, u), y: lerp(-40, -176, u) + sn(t, 50, 3), a: lerp(140, 10, u), s: 'palm', z: 2, h: [0.9, 1]},
  ll: {k: g < 0.3 ? [-38, 28] : undefined, f: [lerp(-28, -34 + a * 50, g), lerp(86, F, io(clamp(g * 2.2)))], dir: -0.5}, rl: {k: g < 0.3 ? [38, 28] : undefined, f: [lerp(26, 34 - a * 50, g), lerp(86, F, io(clamp(g * 2.2)))], dir: -0.3}}); };
/** (10) mengintip dari balik tembok (tembok di kanan layar menutup separuh badan): jari dua tangan bertumpuk di tepinya. k = kepala keluar */
export const peeking_from_hallway: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  px: lerp(60, -46, u), lean: lerp(4, -9, u) + sn(t, 84, 0.8), hx: -8, ha: lerp(4, -15, u) + sn(t, 84, 1.6), turn: -0.5, nod: 0.1, shrug: 12,
  L: {x: 20 - lerp(60, -46, u), y: -206, a: 84, s: 'fist', z: 1, h: [-1, 0.6]}, R: {x: 24 - lerp(60, -46, u), y: -132, a: 84, s: 'fist', z: 1, h: [1, 0.6]}, ll: {f: [-18, F], dir: -0.6}, rl: {f: [44, F], dir: -0.4}}); };
/** (11) k 0 = lengan terbuka menyambut, 1 = turun pelan, kepala mengikuti suami yang lewat ke kanan */
export const welcoming_arms_dropping: PoseFn = (t, k) => { const u = io(clamp(k)), b = Math.abs(Math.sin(t * 0.13)) * (1 - u); return pose({
  py: -8 * b, lean: lerp(4, -2, u) + sn(t, 80, 0.8), hy: 12 * u, ha: lerp(-8, 11, u) + sn(t, 66, 1.6), turn: lerp(-0.3, 0.7, u), nod: lerp(-0.1, 0.45, u), shrug: lerp(8, -4, u) + b * 5,
  L: {x: lerp(-206, -96, u), y: lerp(-206, 6, u) + b * 8, a: lerp(-58, 176, u), s: 'open', z: 2, h: [-0.5, 1]}, R: {x: lerp(206, 110, u), y: lerp(-206, -36, u) + b * 8, a: lerp(58, 150, u), s: 'open', z: 2, h: [0.5, 1]},
  ll: {f: [-32, F + 8 * b], dir: -0.4}, rl: {f: [34, F + 8 * b], dir: 0.6}}); };
/** (12) menyodorkan mug hangat dengan dua tangan ke kanan, badan sedikit membungkuk peduli */
export const asking_with_warm_mug: PoseFn = (t, k) => { const u = eo(clamp(k)); return pose({
  px: lerp(-24, 0, u), lean: lerp(2, 8, u) + sn(t, 84, 0.7), ha: lerp(2, 11, u) + sn(t, 70, 1.6), turn: 0.5, nod: 0.05, shrug: 6,
  L: {x: lerp(40, 92, u), y: -104 + sn(t, 60, 2), a: 28, s: 'fist', z: 1, h: [-1, 0.7]}, R: {x: lerp(132, 192, u), y: -104 + sn(t, 60, 2), a: -24, s: 'fist', z: 1, h: [1, 0.7]}, ll: {f: [-34, F], dir: 0.4}, rl: {f: [38, F], dir: 0.8}}); };
/** (13) tersentak mundur ke kiri, mug ditarik ke dada, teh beriak. k = kaget */
export const flinching_mug_ripple: PoseFn = (t, k) => { const u = eo(clamp(k)), z = sn(t, 4, 1.8) * u; return pose({
  px: -54 * u, lean: lerp(7, -13, u), hy: 8 * u, ha: lerp(8, -11, u) + z * 0.5, turn: 0.4, nod: -0.15, shrug: lerp(6, 26, u),
  L: {x: lerp(92, -52, u) + z, y: lerp(-104, -112, u), a: 24, s: 'fist', z: 1, h: [-1, 0.5]}, R: {x: lerp(192, 48, u) + z, y: lerp(-104, -112, u), a: -24, s: 'fist', z: 1, h: [1, 0.5]},
  ll: {f: [lerp(-34, -88, u), F - Math.sin(u * Math.PI) * 26], dir: -0.7}, rl: {f: [lerp(38, 48, u), F], dir: 0.7, a: -16 * u}}); };
/** (14, 17) berdiri sendiri, mug menggantung rendah di dua tangan, menatap ke arah suami pergi */
export const left_alone_holding_mug: PoseFn = (t) => { const h = sn(t, 116, 1); return pose({
  lean: -2 + h * 0.6, hy: 12, ha: 8 + h * 1.4, turn: 0.6, nod: 0.25, shrug: -6 + h * 4,
  L: {x: -46, y: -62, a: 34, s: 'fist', z: 1, h: [-1, 0.2]}, R: {x: 50, y: -62, a: -34, s: 'fist', z: 1, h: [1, 0.2]}, ll: {f: [-20, F], dir: 0.4}, rl: {f: [24, F], dir: -0.3}}); };
/** (18) terbungkus selimut di sofa; satu tangan keluar menyentuh titik "ISTRI" di denah. k = tangan terulur */
export const wrapped_in_blanket_alone: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  py: SIT, lean: sn(t, 110, 0.8), hy: 14, ha: lerp(-5, 8, u) + sn(t, 110, 1.4), turn: lerp(0, 0.55, u), nod: lerp(0.6, 0.1, u), shrug: 12 + sn(t, 110, 3),
  L: {x: -16, y: -118, a: 60, s: 'none', z: 0, h: [-1, 0.2]}, R: {x: lerp(40, 204, u), y: lerp(-110, -218, u), a: lerp(-60, 50, u), s: u > 0.4 ? 'point' : 'fist', z: 2, h: [0.8, 1]},
  ll: {k: [-34, 26], f: [-16, 86], dir: 0.6}, rl: {k: [34, 26], f: [18, 86], dir: -0.6}}); };
/** (19) HP suami terangkat menghadap penonton, tangan satunya menutup mulut. k = diangkat */
export const holding_phone_history: PoseFn = (t, k) => { const u = eo(clamp(k)), z = sn(t, 7, 1.2); return pose({
  lean: 4 + sn(t, 96, 0.7), hy: 6, ha: 9 + sn(t, 96, 1.2), turn: -0.2, nod: 0.4, shrug: 10 * u,
  L: {x: lerp(-90, -158, u) + z, y: lerp(-40, -132, u) + z, a: -7, s: 'hold', z: 2, gw: 82, h: [-0.8, 1]}, R: {x: lerp(90, 34, u), y: lerp(-40, -262, u) + z, a: lerp(120, -62, u), s: 'palm', z: 2, h: [1, 0.6]}, ll: {f: [-30, F], dir: -0.4}, rl: {f: [30, F], dir: 0.3}}); };
/** (20) menancapkan kertas ke papan gabus di kanan atas. k 0 = membawa kertas, 1 = jempol menekan paku */
export const pinning_note_soft_smile: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  py: -8 * u, lean: lerp(0, 5, u), ha: lerp(4, 9, u) + sn(t, 74, 1.4), turn: 0.6, nod: lerp(0.3, -0.35, u), shrug: 6 + 8 * u,
  L: {x: lerp(-10, 26, u), y: lerp(-104, -126, u), a: 60, s: 'open', z: 2, h: [-1, 0.5]}, R: {x: lerp(110, 232, u), y: lerp(-120, -326, u), a: lerp(-10, 30, u), s: 'pinch', z: 2, h: [1, 0.8]}, ll: {f: [-28, F + 8 * u], dir: 0.4, a: 10 * u}, rl: {f: [36, F + 8 * u], dir: 0.8, a: -6 * u}}); };
/** (21) k 0 = membungkuk memungut HP dari lengan sofa (kanan), 1 = tegak menatap layarnya, tangan turun lemas */
export const discovering_phone_on_armrest: PoseFn = (t, k) => { const u = io(clamp(k)), z = sn(t, 5, 1.2) * u; return pose({
  lean: lerp(18, 2, u), hy: lerp(4, 14, u), ha: lerp(10, 6, u) + sn(t, 90, 1.2), turn: lerp(0.75, 0.35, u), nod: lerp(0.6, 0.95, u), shrug: lerp(4, 9, u),
  L: {x: lerp(-88, -104, u), y: lerp(-20, 4, u), a: 180, s: u > 0.5 ? 'open' : 'fist', z: 0, h: [-1, 0.1]}, R: {x: lerp(214, 146, u) + z, y: lerp(-34, -76, u) + z, a: lerp(28, -5, u), s: 'hold', z: 2, gw: 78, h: [1, 0.7]}, ll: {f: [-40, F], dir: 0.4}, rl: {f: [42, F], dir: 0.9}}); };
/** (22) setengah kertas janji di dua telapak, bahu runtuh, menunduk. k = runtuh */
export const holding_torn_note: PoseFn = (t, k) => { const u = io(clamp(k)), s = beat(t, 44, 14); return pose({
  py: 6 * u, lean: sn(t, 100, 0.8), hy: lerp(4, 24, u) - s * 5, ha: lerp(3, 10, u) + sn(t, 100, 1.2), turn: 0.1, nod: lerp(0.4, 1, u), shrug: lerp(4, -12, u) + s * 10,
  L: {x: -56, y: -112 + sn(t, 9, 1), a: 30, s: 'fist', z: 1, h: [-1, 0.2]}, R: {x: 78, y: -112 + sn(t, 9, 1, 1), a: -30, s: 'fist', z: 1, h: [1, 0.2]}, ll: {f: [-20, F - 6 * u], dir: 0.6}, rl: {f: [22, F - 6 * u], dir: -0.5}}); };
/** (23) memeluk kemudi di dada dan mundur selangkah ke kiri, menggeleng kecil. k = mundur */
export const hugging_helm_stepping_back: PoseFn = (t, k) => { const u = io(clamp(k)); return pose({
  px: -46 * u, lean: lerp(3, -6, u) + sn(t, 96, 0.7), hy: -3, ha: lerp(4, -6, u) + sn(t, 34, 2.2), turn: 0.3 + sn(t, 34, 0.1), nod: -0.05, shrug: 9,
  L: {x: 74, y: -130, a: 76, s: 'fist', z: 2, h: [-1, 0.35]}, R: {x: -62, y: -164, a: -76, s: 'fist', z: 2, h: [1, 0.35]},
  ll: {f: [lerp(-34, -64, u), F - Math.sin(u * Math.PI) * 24], dir: -0.7}, rl: {f: [36, F], dir: 0.6}}); };

export const POSES_M: Record<string, PoseFn> = {eyes_on_phone_ignoring_helm, pushing_down_overflowing_bubble, glancing_at_glowing_pocket, pointing_at_rising_chart, lying_sideways_tabs_multiplying, eyeing_wife_with_phone_glow, flicking_checklist_away, red_faced_after_rejection, tapping_link_card, waving_off_card_later, walking_past_blank_face, hunched_on_bar_stool_phone, slamming_phone_face_down_shouting, shielding_phone_both_hands, jolted_by_sticky_note, clutching_head_overheated, crumpling_apology_sticker, caught_then_pleading_hands, relieved_half_smile, drooping_guilt_hem_wringing, tug_of_war_with_reflection};
export const POSES_F: Record<string, PoseFn> = {offering_helm_in_bridal, worried_side_glance_bridal, holding_future_frame, sitting_on_petal_bed_smiling, watching_husband_back, hugging_pillow_uneasy, curled_at_bed_corner_teary, gentle_palm_decline, peeking_from_hallway, welcoming_arms_dropping, asking_with_warm_mug, flinching_mug_ripple, left_alone_holding_mug, wrapped_in_blanket_alone, holding_phone_history, pinning_note_soft_smile, discovering_phone_on_armrest, holding_torn_note, hugging_helm_stepping_back};
