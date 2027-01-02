// Pose + ekspresi BARU per shot. POSES = fungsi murni (t = frame lokal, d = panjang shot). EV = frame kejadian (dipakai pose, adegan, DAN jadwal SFX).
// ACT: kunci n = tokoh utama shot n, n+100 = tokoh kedua, n+200 = pantulan/gambar tambahan. who: 'm' suami, 'f' istri. Shot tanpa kunci = close-up tangan/kaki (HANDS).
import {at, atIo, beat, clamp, eo, io, lerp, sn, spring} from './theme';
import type {ExprName} from './components/face';
import {P2, Pose, lerpPose, mk} from './components/rig';
export const EV = {
  1: {out: 1, ask: 16, key: 44}, 2: {flip: 7, open: 19, tap: 33}, 3: {star: 40, fav: 55}, 4: {reach: 1, scoot: 13, hurt: 20}, 5: {page: 0, mark1: 41, mark2: 55}, 6: {first: 3, last: 62}, 7: {q1: 3, r1: 21, q2: 30, r2: 44, q3: 50, r3: 68},
  8: {full1: 21, zero1: 25, full2: 40, zero2: 43}, 9: {first: 3, no: 66}, 10: {score: 15}, 11: {reach: 1, call: 14}, 12: {lock: 26}, 13: {m1: 24, m2: 42, more: 61}, 14: {inf: 14}, 15: {p1: 8, p2: 18, p3: 29, p4: 41, p5: 53, p6: 64, glow: 66},
  16: {tap: 12, card: 14, link: 18, bio: 52}, 17: {p1: 9, p2: 29, p3: 47}, 18: {slam: 22}, 19: {err: 42}, 20: {s1: 7, s2: 17}, 21: {h1: 3, h2: 20, h3: 38, h4: 51, back1: 20, back2: 40, plate: 67}, 22: {firm: 8}, 23: {p1: 11, p2: 18, p3: 25, click: 32},
  24: {slide: 3, land: 17, let: 31}, 25: {push: 12, fold: 23}, 26: {crack: 14, flop: 52},
} as const;
type PF = (t: number, d: number) => Pose;
const PERCH_L = {la: {k: [-130, 34] as P2, f: [-136, 176] as P2, dir: -0.8}, lb: {k: [-112, 40] as P2, f: [-96, 180] as P2, dir: -0.8}}; // duduk menghadap kiri, kaki di lantai
/** geser suami menjauh (shot 4), dipakai adegan juga */
export const scoot4 = (t: number) => -78 * atIo(t, EV[4].scoot, 9) - 12 * beat(t - EV[4].scoot - 3, 999, 9);
/** mundur istri (shot 21) */
export const back21 = (t: number) => 42 * atIo(t, EV[21].back1, 8) + 46 * atIo(t, EV[21].back2, 8);
/** titik tempel polaroid (shot 17) */
export const PINS: P2[] = [[640, 780], [856, 900], [652, 1092]];
export const POSES = {
  // 1
  offering_phone_grinning: (t) => { const k = at(t, -2, 9), n = sn(t, 22, 1); return mk({lean: 5 + n * 1.2, ha: 5 + sn(t, 31, 3), turn: 0.3, nod: 0.05 + n * 0.08, look: [0.15, 0.05], py: -Math.abs(sn(t, 26, 5)), shrug: 6 + n * 3, A: {x: lerp(-120, -150, k) + sn(t, 20, 8), y: lerp(-60, -150, k) + sn(t, 20, 8, 1), a: -26 + sn(t, 20, 10), s: 'open', z: 2, h: [-1, 0.6]}, B: {x: 190, y: -20, a: 60, s: 'none', z: 0, h: [1, 0.6]}}); },
  // 2
  raised_brow_unconvinced: (t) => { const k = atIo(t, EV[2].open + 2, 9); return mk({lean: -3 - k * 4, ha: -4 - k * 8 + sn(t, 46, 1.5), turn: -0.35, nod: 0.25 - k * 0.1, shrug: 4 + k * 5, A: {x: 48, y: -96, a: 82, s: 'flat', z: 1, h: [-1, 0.6]}, B: {x: -42, y: -74, a: -82, s: 'fist', z: 2, h: [1, 0.6]}}); },
  // 3
  leaning_into_screen_starry_eyed: (t) => { const k = at(t, EV[3].star - 2, 9); return mk({back: true, lean: 4 + k * 5 + sn(t, 48, 1.4), ha: 3 + k * 4 + sn(t, 60, 2), shrug: 6 + k * 8 + sn(t, 30, 3), hy: -k * 8, A: {x: -150, y: -150, a: 20, s: 'none', z: 0, h: [-1, 0.4]}, B: {x: 282 + sn(t, 23, 7), y: -262 + sn(t, 31, 4), a: -10, s: 'flat', z: 2, h: [1, -0.4]}}); },
  starry_reflection: (t) => mk({ha: sn(t, 50, 2), nod: 0.1 + at(t, EV[3].star, 8) * 0.12, A: {x: -60, y: -60, s: 'none'}, B: {x: 60, y: -60, s: 'none'}}),
  // 4
  shifting_away_eyes_on_screen: (t) => { const k = atIo(t, EV[4].scoot, 9), b = beat(t - EV[4].scoot, 999, 12); return mk({side: -1, px: scoot4(t), py: -b * 14, lean: -4 - b * 9 + sn(t, 44, 1), ha: -9 - k * 3, nod: 0.5, hx: -6, shrug: 5 + b * 9, A: {x: -150, y: -58 + sn(t, 9, 3), a: -70, s: 'flat', z: 0, h: [0.2, 1]}, B: {x: -136, y: -50 + sn(t, 7, 3, 1), a: -76, s: 'flat', z: 2, h: [0.3, 1]}, la: {k: [-142, -52], f: [-272, -6], dir: -0.9, a: 74}, lb: {k: [-120, -40], f: [-256, 4], dir: -0.9, a: 74}}); },
  reaching_then_withdrawing: (t) => { const r = at(t, EV[4].reach - 2, 11), w = atIo(t, EV[4].hurt - 2, 10); return mk({side: -1, ...PERCH_L, lean: lerp(-4, -15, r) + w * 17, ha: -r * 2 + w * 13 + sn(t, 50, 1.5), nod: w * 0.5, shrug: w * 8 + sn(t, 32, 2), A: {x: lerp(-70, -80, w), y: -30, a: -80, s: 'fist', z: 0, h: [0.3, 1]}, B: {x: lerp(lerp(-90, -262, r), -56, w), y: lerp(lerp(-100, -216, r), -148, w) + sn(t, 18, 3) * r, a: lerp(-66, -58, w), s: 'open', z: 2, h: [0.2, 1]}}); },
  // 8
  frustrated_lying_phone_up: (t) => { const b = Math.max(beat(t - EV[8].zero1, 999, 9), beat(t - EV[8].zero2, 999, 9)), k = at(t, EV[8].zero1, 7) - at(t, EV[8].zero1 + 9, 7) + at(t, EV[8].zero2, 6); return mk({side: 1, rot: -90, px: 0, lean: 3 + b * 5, ha: 4 + k * 5 + sn(t, 40, 1.5), nod: 0.05, shrug: sn(t, 40, 4) + b * 10, A: {x: 236 + sn(t, 23, 4), y: -336 + sn(t, 31, 5) + b * 14, a: 96, s: 'none', z: 2, h: [0.3, 1]}, B: {x: 210, y: -300 + sn(t, 31, 5), a: 92, s: 'none', z: 0, h: [0.6, 1]}, la: {k: [26, 150], f: [0, 300], dir: 0.4}, lb: {k: [70, 138], f: [16, 292], dir: 0.4}}); },
  // 10
  slumped_on_bench: (t) => { const q = atIo(t, EV[10].score, 9), b = beat(t - EV[10].score, 999, 9); return mk({hs: 0.9, lean: 5 + q * 5 + sn(t, 52, 1), ha: 8 + q * 8, nod: 0.55 + q * 0.3, hy: 12 + q * 14, bend: 0.25 + q * 0.2, shrug: -4 + b * 10 + sn(t, 42, 3), turn: 0.12, A: {x: -66, y: 46 + sn(t, 42, 3), a: 166, s: 'open', z: 2, h: [-1, 0.2]}, B: {x: 74, y: 44 + sn(t, 42, 3), a: 194, s: 'open', z: 2, h: [1, 0.2]}, la: {k: [-104, 40], f: [-92, 214], dir: -0.5, a: -Math.abs(sn(t, 22, 5))}, lb: {k: [104, 40], f: [96, 214], dir: 0.5}}); },
  // 11
  reaching_to_empty_side: (t) => { const k = at(t, EV[11].reach, 12), c = t > EV[11].call ? sn(t - EV[11].call, 16, 1) : 0; return mk({side: -1, lean: 5 - k * 6 + sn(t, 50, 1), ha: 2 + sn(t, 44, 2), nod: 0.15, shrug: sn(t, 40, 3), A: {x: -70, y: -66, a: -84, s: 'flat', z: 0, h: [0.4, 1]}, B: {x: lerp(-120, -248, k), y: lerp(-90, -178, k) + c * 7, a: -96 + c * 15, s: 'open', k: c, z: 2, h: [0.2, 1]}}); },
  // 12
  hunched_back_headphones: (t) => { const j = beat(t - EV[12].lock, 999, 8); return mk({back: true, lean: 3 + sn(t, 46, 1.2), ha: sn(t, 23, 3), hy: 22 + sn(t, 23, 2), shrug: 12 + sn(t, 46, 3) + j * 4, A: {x: -128, y: -206 + sn(t, 8, 3), a: 20, s: 'none', z: 0, h: [-1, 0.7]}, B: {x: 176 + sn(t, 19, 7), y: -206 + sn(t, 13, 3), a: -6, s: 'flat', z: 0, h: [1, 0.8]}}); },
  // 15
  reassembling_brain_puzzle: (t) => { const g = at(t, EV[15].glow, 8), P = [EV[15].p1, EV[15].p2, EV[15].p3, EV[15].p4, EV[15].p5, EV[15].p6], b = Math.max(...P.map((q) => beat(t - q, 999, 6))); return mk({py: -g * 8 - b * 4, lean: sn(t, 60, 1.6), ha: sn(t, 47, 3) - g * 4, nod: 0.5 - g * 0.5, look: [0, 0.3 - g * 0.3], shrug: 5 + g * 7 + sn(t, 38, 2), A: {x: -150 + b * 9, y: -150 + sn(t, 38, 4), a: 34, s: 'open', z: 2, h: [-1, 0.7]}, B: {x: 150 - b * 9, y: -150 + sn(t, 38, 4, 0.6), a: -34, s: 'open', z: 2, h: [1, 0.7]}}); },
  // 17
  pinning_polaroids_worried: (t) => { const T = [EV[17].p1, EV[17].p2, EV[17].p3], i = t < T[0] + 6 ? 0 : t < T[1] + 6 ? 1 : 2, a = i ? PINS[i - 1] : [470, 1150] as P2, b = PINS[i], k = io((t - (i ? T[i - 1] + 6 : T[0] - 9)) / (i ? T[i] - T[i - 1] - 6 : 9)), dip = i ? Math.sin(Math.PI * clamp(k)) : 0, w = atIo(t, T[2] + 7, 8); const hx = lerp(a[0], b[0], k) - dip * 120, hy = lerp(a[1], b[1], k) + dip * 170; // titik dunia → badan istri (x 300, hy 1330, s 1.12)
    const lx = (hx - 300) / 1.12, ly = (hy - 1330) / 1.12; return mk({side: 1, lean: 6 + clamp((lx - 240) / 260) * 8 - w * 9, ha: sn(t, 44, 1.5) - w * 4, nod: -0.1 + (b[1] - 780) / 900 + w * 0.15, shrug: w * 8 + sn(t, 36, 2), A: {x: lerp(lx - 34, 66, w), y: lerp(ly + 96, -190, w), a: lerp(34, 40, w), s: w > 0.5 ? 'flat' : 'pinch', z: 2, h: [-0.2, 1]}, B: {x: lerp(96, 50, w), y: lerp(-60, -160, w), a: 60, s: 'fist', z: 0, h: [-0.2, 1]}}); },
  // 18
  slamming_cabinet_red_faced: (t) => { const S0 = EV[18].slam, w = atIo(t, 2, 12), h = eo((t - S0 + 4) / 4), b = beat(t - S0, 999, 9), q = t > S0 ? sn(t, 4, 2.5 * clamp(1 - (t - S0) / 14)) : 0; return mk({hs: 0.93, px: q - w * 16 + h * 26, lean: -4 - w * 8 + h * 21 - b * 4, turn: 0.72, ha: 4 - w * 6 + h * 9, nod: 0.1 + h * 0.1, shrug: 8 + w * 8 - h * 6 + sn(t, 20, 2), A: {x: lerp(lerp(-96, -128, w), 46, h), y: lerp(lerp(-60, -150, w), -176, h), a: lerp(-30, 74, h), s: h > 0.5 ? 'palm' : 'fist', z: 2, h: [-1, 0.4]}, B: {x: lerp(178, 378, h), y: lerp(-206, -196, h), a: lerp(50, 82, h), s: 'palm', z: 2, h: [0.3, 1]}}); },
  // 19
  temple_vein_fuming: (t) => { const k = at(t, EV[19].err, 7), b = beat(t - EV[19].err, 999, 9), q = t > EV[19].err ? sn(t, 4, 0.9) : 0; return mk({side: 1, lean: 1 + b * 2 + sn(t, 46, 0.7), ha: -4 + k * 6 + q + sn(t, 52, 1.2), nod: 0.05, hx: k * 4, shrug: 2 + k * 6 + sn(t, 26, 2), A: {x: -20, y: -20, s: 'none', z: 0}, B: {x: 20, y: -20, s: 'none', z: 0}}); },
  // 20
  lounging_out_of_focus: (t) => mk({ha: sn(t, 40, 2), nod: 0.5, lean: sn(t, 50, 1), A: {x: -36, y: -150 + sn(t, 21, 4), a: 40, s: 'grip', z: 2, h: [-1, 0.6]}, B: {x: 36, y: -150 + sn(t, 21, 4), a: -40, s: 'grip', z: 2, h: [1, 0.6]}}),
  // 21
  pointing_shouting: (t) => { const E = EV[21], j = Math.max(...[E.h1, E.h2, E.h3, E.h4].map((q) => beat(t - q, 999, 9))), p = beat(t - E.plate, 999, 12); return mk({side: 1, hs: 0.94, lean: 7 + j * 9 + sn(t, 7, 0.8), ha: 2 + j * 5 + sn(t, 5, 1.1), nod: -0.05, shrug: 8 + j * 8, px: j * 10, A: {x: 196 + j * 40, y: -232 + sn(t, 11, 9) - j * 8, a: 82 + sn(t, 11, 7), s: 'point', z: 2, h: [-0.2, 1]}, B: {x: 62, y: -44 + p * -30, a: 150, s: 'fist', z: 0, h: [-1, 0.4]}, la: {f: [-52, 374], dir: 0.9}, lb: {f: [66, 374], dir: 0.9}}); },
  backing_away_scared: (t) => { const s = beat(t - EV[21].back1, 999, 9) + beat(t - EV[21].back2, 999, 9), sh = sn(t, 4, 1.6); return mk({hs: 0.96, px: sh, py: -s * 9, lean: 8 + s * 6, turn: -0.8, ha: 7 + sn(t, 5, 1.4), nod: 0.15, look: [-0.5, -0.1], shrug: 15 + sh * 1.4, A: {x: -4, y: -166 + sn(t, 13, 3), a: 62, s: 'flat', z: 2, h: [-1, 0.6]}, B: {x: 46, y: -128 + sn(t, 13, 3), a: -58, s: 'flat', z: 1, h: [1, 0.5]}, la: {f: [-46 + s * 14, 374 - s * 16], dir: -0.8}, lb: {f: [52 + s * 18, 374], dir: -0.5}}); },
  // 22
  deep_breath_resolve: (t) => { const k = at(t, -2, 9), r = atIo(t, EV[22].firm - 1, 5); return mk({py: -k * 9 + r * 5, shrug: k * 17 - r * 11, ha: -3 * k + r * 3, nod: -0.28 * k + r * 0.34, A: {x: -96, y: -20, s: 'none'}, B: {x: 96, y: -20, s: 'none'}}); },
  // 23
  patting_bed_with_remote: (t) => { const E = EV[23], b = Math.max(beat(t - E.p1 + 4, 999, 8), beat(t - E.p2 + 4, 999, 8), beat(t - E.p3 + 4, 999, 8)), c = beat(t - E.click + 2, 999, 7), up = atIo(t, 1, 9); return mk({lean: 5 + b * 2 + sn(t, 40, 1), ha: 5 + sn(t, 27, 4), turn: 0.2, nod: -0.05 + b * 0.1, shrug: 6 + b * 4, A: {x: lerp(-90, -146, up), y: lerp(-30, -172, up) + sn(t, 33, 4) + c * 8, a: 32 - c * 8, s: 'grip', z: 2, h: [-1, 0.6]}, B: {x: 208, y: -24 - b * 62, a: 96 - b * 16, s: 'flat', z: 2, h: [1, -0.4]}, la: {k: [-96, 66], f: [-84, 236], dir: -0.4}, lb: {k: [92, 66], f: [82, 236], dir: 0.4}}); },
  // 25
  pushing_card_back_arms_crossed: (t) => { const E = EV[25], sh = t < E.push ? Math.sin(t * 1.05) * (1 - clamp((t - 8) / 5)) : 0, k = eo((t - E.push + 2) / 7), f = atIo(t, E.fold, 8); const a = mk({side: -1, px: 0, lean: 2 - k * 11, ha: sh * 5 - k * 2, nod: -0.05, hx: sh * 9, shrug: 5 + k * 4 + sn(t, 36, 2), A: {x: -60, y: -90, a: -70, s: 'fist', z: 0, h: [0.3, 1]}, B: {x: lerp(-96, -172, k), y: lerp(-120, -170, k), a: -84, s: 'palm', z: 2, h: [0.2, 1]}}), b = mk({side: -1, lean: 5, ha: 6 + sn(t, 42, 1.4), nod: -0.1, shrug: 5 + sn(t, 36, 3), A: {x: 2, y: -150, a: 30, s: 'fist', z: 1, h: [0.6, 1]}, B: {x: -44, y: -132 + sn(t, 21, 2), a: -74, s: 'fist', z: 2, h: [0.9, 0.8]}}); return lerpPose(a, b, f); },
  offering_ticket_rebuffed: (t) => { const k = eo((t - EV[25].push) / 6), b = beat(t - EV[25].push, 999, 12); return mk({side: 1, lean: 9 - k * 16 - b * 4, ha: 3 - k * 9 + sn(t, 38, 1.5), nod: -0.05, shrug: 6 + k * 9 + sn(t, 30, 2), A: {x: lerp(186, 92, k) + sn(t, 21, 3), y: lerp(-158, -176, k), a: 76, s: 'pinch', z: 2, h: [-0.2, 1]}, B: {x: 70, y: -40, a: 150, s: 'fist', z: 0, h: [-1, 0.4]}}); },
} satisfies Record<string, PF>;
export type PoseName = keyof typeof POSES;
type X = ExprName | ((t: number) => ExprName);
type Act = {who: 'm' | 'f'; name: PoseName; pose: PF; expr: X; mess?: number};
const M = (name: PoseName, expr: X, mess?: number): Act => ({who: 'm', name, pose: POSES[name], expr, mess}), F = (name: PoseName, expr: X, mess?: number): Act => ({who: 'f', name, pose: POSES[name], expr, mess});
export const ACT: Record<number, Act> = {
  1: M('offering_phone_grinning', (t) => t > 24 && t < 36 ? 'nobar_wink' : 'nobar_grin'), 2: F('raised_brow_unconvinced', (t) => t > EV[2].open + 3 ? 'brow_doubt' : 'brow_doubt_low'), 3: M('leaning_into_screen_starry_eyed', 'desk_absorbed'), 203: M('starry_reflection', 'starry_gaze'),
  4: M('shifting_away_eyes_on_screen', 'glued_smirk'), 104: F('reaching_then_withdrawing', (t) => t > EV[4].scoot + 4 ? 'reach_sting' : 'reach_wish'), 8: M('frustrated_lying_phone_up', (t) => (t >= EV[8].zero1 && t < EV[8].zero1 + 10) || t >= EV[8].zero2 ? 'bar_zero' : 'bar_eager', 1), 10: M('slumped_on_bench', (t) => t >= EV[10].score && t < EV[10].score + 9 ? 'bench_flinch' : 'bench_lost', 0.6),
  11: F('reaching_to_empty_side', (t) => t > 28 ? 'empty_side_wait' : 'empty_side_soft'), 12: M('hunched_back_headphones', 'desk_absorbed'), 15: M('reassembling_brain_puzzle', (t) => t >= EV[15].glow ? 'puzzle_light' : 'puzzle_wow'), 17: F('pinning_polaroids_worried', (t) => t > EV[17].p3 + 6 ? 'magnet_dread' : 'magnet_uneasy'),
  18: M('slamming_cabinet_red_faced', (t) => t >= EV[18].slam - 3 ? 'slam_burst' : 'slam_brew'), 19: M('temple_vein_fuming', (t) => t >= EV[19].err ? 'temple_boil' : 'temple_itch'), 20: M('lounging_out_of_focus', 'glued_smirk'), 21: M('pointing_shouting', 'hall_roar'), 121: F('backing_away_scared', (t) => (t >= EV[21].h1 && t < 14) || (t >= EV[21].h3 && t < 50) || t >= EV[21].plate ? 'hall_gasp' : 'hall_fear'),
  22: F('deep_breath_resolve', (t) => t >= EV[22].firm ? 'breath_resolve' : 'breath_in'), 23: M('patting_bed_with_remote', (t) => t > 10 && t < 30 ? 'pat_talk' : 'pat_invite'), 25: F('pushing_card_back_arms_crossed', (t) => t < EV[25].push ? 'refuse_shake' : 'refuse_calm'), 125: M('offering_ticket_rebuffed', (t) => t >= EV[25].push ? 'card_bounced' : 'nobar_grin'),
};
/** pose tangan/kaki/kepala close-up + tampak atas (digambar di adegan, bukan rig utuh) */
export const HANDS = ['flipping_excuse_notebook', 'pointing_at_dictionary', 'stacking_cards', 'typing_search_again', 'gripping_phone_tight', 'clicking_mouse_fast', 'endless_scrolling', 'tapping_bio_link', 'sofa_feet_swaying', 'tiptoe_backing', 'sliding_ticket_card', 'sitting_apart_him', 'sitting_apart_her'] as const;
void [spring];
