// RIG video "sejak remaja": 43 pose BARU + gerak khas tiap pose (dipanggil dari Character.tsx; tanpa import runtime balik → tidak sirkular).
// Koordinat target tangan = frame torso (pinggul 0,0; bahu ±66,-156; pusat kepala 0,-296; mulut y -240; x positif = kanan layar).
// R = tangan kanan karakter (kiri layar), L = tangan kiri (kanan layar). k = propK (progres aksi per pose, dijelaskan di tiap pose).
export type Limb = {a: number; b: number};
type Ik = (side: -1 | 1, hx: number, hy: number, out?: number) => Limb;
type Mk = (o: Record<string, unknown>) => unknown;

export const RJ_NAMES = ['cradling_glowing_brain', 'holding_old_teen_photo', 'staring_into_convex_mirror', 'pushing_school_gate_open', 'balancing_brain_on_palm',
  'catching_floating_icons', 'wearing_hardhat_holding_cone', 'picking_up_sliding_phone', 'gripping_spraying_hose', 'measuring_with_tall_pole',
  'holding_grey_book_yawning', 'zoning_out_on_bleacher_call', 'chewing_bland_gum', 'staring_at_locked_watch', 'arriving_at_gas_station',
  'unfolding_map_pins_shifting', 'legs_walking_on_their_own', 'leaning_on_pump_bored', 'spraying_fire_extinguisher', 'looking_back_at_unsolved_pile',
  'refueling_nonstop', 'staring_up_at_price_board', 'choosing_highest_nozzle', 'tiny_relief_sigh', 'watching_brain_sprout_wires',
  'putting_plaster_on_brain', 'pointing_at_canopy_sign', 'looking_around_lights_off', 'holding_heavy_wobbling_head', 'walking_into_fog',
  'getting_zapped_by_sparks', 'watching_slow_signal_brain', 'chasing_runaway_close_buttons', 'sitting_bench_laptop_revision', 'holding_module_page',
  'eyes_empty_after_three_lines', 'reading_friend_chat', 'blank_memory_bubble', 'hammering_backspace', 'relieved_at_steady_meter',
  'untangling_kinked_cable', 'yawning_phone_glow', 'followed_by_thought_bubble'] as const;
export type RjPose = (typeof RJ_NAMES)[number];

const cl = (v: number) => Math.max(0, Math.min(1, v));
const ss = (v: number) => { const c = cl(v); return c * c * (3 - 2 * c); };
const mixN = (a: number, b: number, k: number) => a + (b - a) * k;
const TAU = Math.PI * 2;
// bangku / tribun: duduk menghadap kamera
const SIT = {pelvisY: 150, legR: {a: 25, b: -30}, legL: {a: 23, b: -28}, thighS: 0.45, shinS: 1};

export const CATCH_T: Array<[number, number]> = [[-150, -318], [-98, -404], [-186, -236]]; // titik tangkap ikon rem / peta / target
// tombol X tab yang kabur: posisi (frame torso) — tangan mengejar, X melompat tepat sebelum tersentuh
export const TAB_X: Array<[number, number]> = [[168, -236], [140, -408], [212, -322], [146, -146], [226, -420], [128, -322]];
export const TAB_PER = 0.62; // detik per kejaran

export const rjPoses = (mk: Mk, A: Ik) => ({
  // B1a: foto lama diangkat ke dekat muka (kiri layar), otak ditopang di telapak kiri; menatap foto. k = retak otak
  holding_old_teen_photo: mk({armR: A(-1, -118, -206), armL: A(1, 74, -128), turn: -0.32, pitch: 0.08, headTilt: -6, shoulder: 0.15}),
  // B1b: otak ditimang di depan dada, foto turun; menunduk cemas ke otak. k = retak otak
  cradling_glowing_brain: mk({armR: A(-1, -122, -96), armL: A(1, 74, -128), pitch: 0.3, turn: 0.22, headTilt: 7, headDY: 6, shoulder: 0.3}),
  // B2: otak tetap di posisi sama (one shot kontinu), menoleh bergantian ke cermin (kiri atas) dan ke otak
  staring_into_convex_mirror: mk({armR: A(-1, -104, -34), armL: A(1, 74, -128), turn: -0.5, pitch: -0.12, headTilt: -4, shoulder: 0.1}),
  // B3: dua telapak di jeruji pagar (kanan layar), badan condong mendorong. k = pagar terbuka
  pushing_school_gate_open: mk({armL: A(1, 172, -206), armR: A(-1, 78, -118, 1), palmL: 1, lean: 9, turn: 0.45, walk: 0.2, pitch: 0.05, headTilt: 3,
    legR: {a: 20, b: -10}, legL: {a: 4, b: -16}}),
  // B4: otak diseimbangkan di telapak terangkat setinggi mata. k = PFC menyala
  balancing_brain_on_palm: mk({armL: A(1, 146, -186), armR: A(-1, -96, -26, 1), turn: 0.36, pitch: -0.02, headTilt: 8, lean: -3}),
  // B5: tangan kanan menangkap 3 ikon. k 0..3 = ikon ke-1, 2, 3
  catching_floating_icons: mk({armL: A(1, 92, -112), armR: A(-1, -118, -150), palmR: 1, turn: -0.15, pitch: -0.05}),
  // B6: helm proyek, menaruh kerucut kecil di samping otak (peti kanan). k = kerucut turun
  wearing_hardhat_holding_cone: mk({armL: A(1, 146, -22), armR: A(-1, -92, -30, 1), turn: 0.35, pitch: 0.16, lean: 5, headTilt: 3, shoulder: 0.1}),
  // B7: jongkok memungut HP yang meluncur → berdiri memegangnya. k 0 = jongkok meraih, 1 = berdiri menatap HP
  picking_up_sliding_phone: mk({pelvisY: 116, lean: 40, legR: {a: 56, b: -110}, legL: {a: 50, b: -100}, armL: A(1, 158, -52, 1), armR: A(-1, -60, 14, 1),
    turn: 0.4, pitch: 0.2, headTilt: -16}),
  // B8: kaki kuda-kuda, dua tangan menahan pipa semprot setinggi dada, badan terdorong ke belakang. k = kekuatan semprot
  gripping_spraying_hose: mk({armL: A(1, 126, -164), armR: A(-1, 18, -132, 1), lean: -11, turn: 0.35, shoulder: 0.4, headTilt: 9, pitch: 0.06, pelvisY: 212,
    legR: {a: 26, b: -18}, legL: {a: 16, b: -26}}),
  // B9: tongkat ukur tegak di tangan kiri, tangan kanan menaungi mata, mendongak. k = garis semprotan naik
  measuring_with_tall_pole: mk({armL: A(1, 140, -150), armR: A(-1, -70, -362, 1), turn: 0.3, pitch: -0.32, headTilt: 6, lean: -5}),
  // B10: buku abu-abu di dua tangan, kepala jatuh lalu menguap. k = warna pudar
  holding_grey_book_yawning: mk({armR: A(-1, -56, -112), armL: A(1, 56, -112), pitch: 0.24, headDY: 6, headTilt: 5, shoulder: -0.1}),
  // B11: duduk di tribun, HP di telinga kanan, menatap kosong ke arah lain
  zoning_out_on_bleacher_call: mk({...SIT, armR: A(-1, -96, -276), armL: A(1, 60, -26, 1), turn: 0.5, pitch: -0.06, headTilt: -8, lean: -3}),
  // B12: permen karet ditarik dari mulut dengan jari kanan, mengunyah datar. k = warna jadi abu
  chewing_bland_gum: mk({armR: A(-1, -62, -206, 1), armL: A(1, 94, -20, 1), headTilt: 3, turn: -0.1}),
  // B13: lengan kiri melintang di dada menampilkan jam, tangan kanan menarik gembok. k = gembok mengunci
  staring_at_locked_watch: mk({armL: A(1, -34, -150, 1), armR: A(-1, -70, -92, 1), pitch: 0.36, headDY: 8, headTilt: -5, shoulder: 0.3}),
  // B14: jalan masuk, tangan kiri menaungi mata dari terang kanopi
  arriving_at_gas_station: mk({walk: 0.62, armL: A(1, 66, -366, 1), armR: A(-1, -92, -24), pocketWalk: 0.85, pitch: -0.18, turn: 0.18, lean: 3}),
  // B15: peta bercahaya dibentang. k 0..1 = terbuka, 1..2 = pin bergeser
  unfolding_map_pins_shifting: mk({armR: A(-1, -142, -150), armL: A(1, 142, -150), pitch: 0.22, headTilt: 5, shoulder: 0.15}),
  // B16: kaki berjalan sendiri ke kanan, badan menahan ke belakang, satu tangan menahan paha
  legs_walking_on_their_own: mk({walk: 0.95, pocketWalk: 1, lean: -15, armR: A(-1, -196, -224), armL: A(1, 72, 8, 1), palmR: 1, pitch: 0.18, headTilt: 12, turn: 0.3, shoulder: 0.45}),
  // B17: siku & punggung bersandar ke dispenser (kiri layar), pipi ditopang, kaki menyilang
  leaning_on_pump_bored: mk({lean: -12, armR: A(-1, -84, -246, 1), armL: A(1, 84, -30, 1), headTilt: -11, pitch: 0.12, legR: {a: -8, b: 6}, legL: {a: -16, b: 4}}),
  // B18: APAR di tangan kanan, corong di tangan kiri menyemprot ke kanan bawah. k = semprotan
  spraying_fire_extinguisher: mk({armL: A(1, 158, -112), armR: A(-1, -52, -58, 1), lean: 10, turn: 0.42, pitch: 0.2, shoulder: 0.3, legR: {a: 22, b: -8}, legL: {a: 6, b: -20}, pelvisY: 220}),
  // B19: badan mau pergi, kepala menengok balik ke tumpukan (kanan bawah), tangan kiri memegang tengkuk
  looking_back_at_unsolved_pile: mk({armL: A(1, 92, -262, 1), armR: A(-1, -98, -22), turn: 0.8, pitch: 0.24, headTilt: 9, lean: -7, shoulder: 0.45}),
  // B20: nozzle di tangan kiri mengisi jeriken terus, wajah terpaku ke angka dispenser (kiri atas)
  refueling_nonstop: mk({armL: A(1, 120, -46, 1), armR: A(-1, -120, -166), lean: 5, turn: -0.42, pitch: -0.08, headTilt: 5, shoulder: 0.2}),
  // B21: mundur setengah langkah, kedua lengan terbuka rendah, mendongak menganga ke papan harga
  staring_up_at_price_board: mk({armR: A(-1, -142, -70), armL: A(1, 142, -70), palmR: 1, palmL: 1, pitch: -0.42, headTilt: -4, lean: -9, legR: {a: 14, b: -6}, legL: {a: 2, b: -8}, shoulder: 0.25}),
  // B22: menyapu sepanjang nozzle lalu meraih yang paling ujung/tinggi. k 0..1 = tangan bergeser ke MAX, >0,85 = dicabut
  choosing_highest_nozzle: mk({armL: A(1, 186, -262), armR: A(-1, -22, -214, 1), lean: 8, turn: 0.5, pitch: -0.1, headTilt: 4}),
  // B23: telapak di dada, bahu jatuh, hembusan kecil; menatap bubble "LEGA" yang mungil
  tiny_relief_sigh: mk({armR: A(-1, 22, -128, 1), palmR: 1, armL: A(1, 82, -14), pitch: -0.06, headTilt: 6, shoulder: -0.2}),
  // B24: otak ditangkup dua tangan setinggi dada, kabel cahaya tumbuh. k = tumbuh
  watching_brain_sprout_wires: mk({armR: A(-1, -64, -78), armL: A(1, 64, -78), pitch: 0.2, headTilt: -3, shoulder: 0.2}),
  // B25: otak di tangan kiri, tangan kanan menekan plester. k = plester menempel & retak menutup
  putting_plaster_on_brain: mk({armL: A(1, 70, -104), armR: A(-1, 8, -176, 1), pitch: 0.28, turn: 0.18, headTilt: 5}),
  // B26: menunjuk papan kanopi (kanan atas), tangan kanan di pinggang
  pointing_at_canopy_sign: mk({armL: A(1, 132, -302), pointL: 1, armR: A(-1, -94, -28, 1), turn: 0.24, pitch: -0.14, headTilt: -5, lean: -4}),
  // B27: lutut ditekuk, dua tangan siaga, kepala celingak-celinguk
  looking_around_lights_off: mk({pelvisY: 208, legR: {a: 16, b: -26}, legL: {a: 16, b: -26}, armR: A(-1, -114, -140), armL: A(1, 114, -132), palmR: 1, palmL: 1, shoulder: 0.5, lean: 4}),
  // B28: kepala membesar & berat, dua telapak menyangga rahang dari bawah, lutut goyah
  holding_heavy_wobbling_head: mk({armR: A(-1, -58, -206, 1), armL: A(1, 58, -206, 1), pitch: 0.22, headDY: 4, shoulder: 0.5, pelvisY: 214, legR: {a: 14, b: -22}, legL: {a: 14, b: -22}}),
  // B29: jalan pelan masuk kabut, dua tangan meraba ke depan
  walking_into_fog: mk({walk: 0.38, pocketWalk: 1, armR: A(-1, -168, -146), armL: A(1, 160, -196), palmR: 1, palmL: 1, pitch: 0.06, headTilt: 5, lean: 5}),
  // B30: tersetrum berulang, lengan kaku tersentak
  getting_zapped_by_sparks: mk({armR: A(-1, -186, -168), armL: A(1, 186, -186), palmR: 1, palmL: 1, shoulder: 0.8, pitch: -0.08, legR: {a: 14, b: -14}, legL: {a: 14, b: -14}, pelvisY: 220}),
  // B31: otak diangkat sejajar mata di tangan kanan, telunjuk kiri menelusuri titik sinyal yang lambat
  watching_slow_signal_brain: mk({armR: A(-1, -120, -172), armL: A(1, -46, -168, 1), pointL: 1, turn: -0.42, pitch: 0.04, headTilt: -7, lean: -2}),
  // B32: telunjuk kiri mengejar tombol X yang kabur
  chasing_runaway_close_buttons: mk({armL: A(1, 182, -300), pointL: 1, armR: A(-1, -98, -50, 1), turn: 0.4, pitch: -0.12, lean: 7, shoulder: 0.25}),
  // B33: duduk di bangku jembatan, dua tangan di laptop (kanan layar)
  sitting_bench_laptop_revision: mk({...SIT, armL: A(1, 138, -28), armR: A(-1, 62, -34, 1), lean: 8, turn: 0.5, pitch: 0.14, faceGlow: 0.25}),
  // B34: masih duduk, satu lembar modul diangkat ke arah lampu
  holding_module_page: mk({...SIT, armR: A(-1, -104, -284), armL: A(1, 60, -28, 1), turn: -0.34, pitch: -0.2, headTilt: -7, lean: -3}),
  // B35: lembar modul di depan dada, 3 baris disorot lalu mata kosong. k 0..3 = baris tersorot
  eyes_empty_after_three_lines: mk({...SIT, armR: A(-1, -76, -92), armL: A(1, 76, -92), pitch: 0.12, headDY: 4}),
  // B36: HP di tangan kiri menampilkan chat "Teman", tangan kanan bertumpu di paha
  reading_friend_chat: mk({...SIT, armL: A(1, 104, -168), armR: A(-1, -64, -26, 1), turn: 0.34, pitch: 0.1, headTilt: 6, faceGlow: 0.2}),
  // B37: tangan kanan menggaruk belakang kepala, telunjuk kiri menusuk bubble ingatan yang kosong
  blank_memory_bubble: mk({...SIT, armR: A(-1, -98, -330, 1), armL: A(1, 150, -262), pointL: 1, turn: 0.2, pitch: -0.16, headTilt: 8}),
  // B38: telunjuk kanan menghantam backspace berulang, condong ke layar
  hammering_backspace: mk({...SIT, lean: 13, armR: A(-1, 84, -44, 1), pointR: 1, armL: A(1, 146, -30), turn: 0.5, pitch: 0.18, shoulder: 0.45, faceGlow: 0.25}),
  // B39: bersandar lega, tangan kanan di dada, tangan kiri menepuk laptop
  relieved_at_steady_meter: mk({...SIT, lean: -5, armR: A(-1, 18, -118, 1), palmR: 1, armL: A(1, 140, -44), turn: 0.36, headTilt: 5, pitch: 0.02}),
  // B40: dua tangan menarik kabel saraf kusut bergantian. k = lipatan terbuka
  untangling_kinked_cable: mk({armR: A(-1, -110, -158), armL: A(1, 110, -158), pitch: 0.26, headTilt: -5, shoulder: 0.3}),
  // B41: menguap panjang, punggung tangan kiri di mulut, tangan kanan meregang ke samping atas; saku dada menyala
  yawning_phone_glow: mk({armL: A(1, 34, -214, 1), armR: A(-1, -158, -300), pitch: -0.14, headTilt: -7, lean: -5, shoulder: 0.1}),
  // B42: jalan pelan, tangan di saku, kepala tertunduk, gelembung pikiran mengikuti
  followed_by_thought_bubble: mk({walk: 0.4, pocketWalk: 1, armR: A(-1, -88, -20, 1), armL: A(1, 88, -20, 1), pitch: 0.34, headDY: 8, shoulder: 0.35, turn: 0.2, lean: 3}),
});

export type RjX = {lid: number; glance: number; breath: number; headS: number; mouthSY: number; yawn: number; lookX: number; lookY: number};
export const rjX0 = (): RjX => ({lid: 0, glance: 1, breath: 1, headS: 1, mouthSY: 1, yawn: 0, lookX: 0, lookY: 0});
type PoseLike = {[k: string]: any};

// gerak khas: memodifikasi P (pose terinterpolasi) dengan bobot w (0..1, crossfade antar pose)
export const rjMove = (name: string, P: PoseLike, X: RjX, t: number, k: number, w: number, A: Ik) => {
  const add = (key: string, v: number) => { P[key] += v * w; };
  const mixL = (a: Limb, b: Limb, q: number): Limb => ({a: mixN(a.a, b.a, q), b: mixN(a.b, b.b, q)});
  const armR = (l: Limb, q = 1) => { P.armR = mixL(P.armR, l, q * w); };
  const armL = (l: Limb, q = 1) => { P.armL = mixL(P.armL, l, q * w); };
  const jR = (a: number, b: number) => { P.armR = {a: P.armR.a + a * w, b: P.armR.b + b * w}; };
  const jL = (a: number, b: number) => { P.armL = {a: P.armL.a + a * w, b: P.armL.b + b * w}; };
  const S = (hz: number, ph = 0) => Math.sin(t * TAU * hz + ph);
  const cyc = (per: number, off = 0) => (((t + off) / per) % 1 + 1) % 1;
  switch (name) {
    case 'holding_old_teen_photo': jR(S(0.4) * 2, S(0.4, 1) * 2); add('headTilt', S(0.25) * 2.5); X.lookX -= 0.5 * w; X.lookY += 0.1 * w; break;
    case 'cradling_glowing_brain': X.lookX += 0.35 * w; X.lookY += 0.75 * w; add('headTilt', S(0.3) * 2); add('shoulder', Math.max(0, S(0.5)) * 0.15);
      jR(S(9) * 0.5, S(11) * 0.7); break;
    case 'staring_into_convex_mirror': { // k 0..1 mengatur arah pandang: cermin → otak → cermin (k = 0,5 menatap otak)
      const q = k <= 0 ? ss((Math.sin(t * TAU * 0.3) + 0.3) * 1.4) : ss(1 - Math.abs(k - 0.5) * 4);
      add('turn', q * 0.75); add('pitch', q * 0.42); add('headTilt', q * 11); X.lookX += mixN(-0.7, 0.35, q) * w; X.lookY += mixN(-0.6, 0.75, q) * w; X.glance *= 1 - w; break; }
    case 'pushing_school_gate_open': { const q = ss(k); add('lean', S(0.9) * 1.2 + q * 3); jL(S(0.9) * 2, -S(0.9) * 3); jR(S(0.9) * 2, -S(0.9) * 3); add('shoulder', 0.2 + S(0.9) * 0.1); X.lookX += 0.4 * w; break; }
    case 'balancing_brain_on_palm': { const b = S(0.55) * 5 + S(1.3) * 2; jL(b * 0.5, -b * 0.8); add('lean', -b * 0.35); add('headTilt', b * 0.4); X.lookX += 0.7 * w; X.lookY -= 0.05 * w; X.glance *= 1 - w; break; }
    case 'catching_floating_icons': { // tangan berpindah ke titik tangkap ikon ke-i, menggenggam, lalu ke ikon berikut
      let tx = -118, ty = -150;
      for (let i = 0; i < 3; i++) { const q = ss((k - i - 0.12) / 0.42); tx = mixN(tx, CATCH_T[i][0], q); ty = mixN(ty, CATCH_T[i][1], q); }
      const grab = Math.max(0, Math.sin(cl(((k % 1) - 0.5) / 0.25) * Math.PI)) * (k > 0 && k < 3.2 ? 1 : 0);
      armR(A(-1, tx + grab * 8, ty + grab * 12)); add('pelvisY', Math.max(0, -ty - 300) * 0.06); add('headTilt', (tx + 118) * 0.05); X.lookX += cl(-tx / 200) * -0.7 * w; X.lookY += mixN(0.2, -0.8, cl((-ty - 150) / 250)) * w; X.glance *= 1 - w; break; }
    case 'wearing_hardhat_holding_cone': { const q = ss(k > 0 ? k : 1); armL(A(1, mixN(118, 146, q), mixN(-196, -22, q))); add('pitch', q * 0.1); add('lean', q * 3); X.lookX += 0.5 * w; X.lookY += mixN(0.1, 0.6, q) * w; break; }
    case 'picking_up_sliding_phone': { const q = ss(k); if (q > 0) { // selisih (berdiri − jongkok) × bobot → crossfade ke pose lain tidak "jongkok" lagi
      const g = q * w, d = (l: Limb, to: Limb, from: Limb): Limb => ({a: l.a + (to.a - from.a) * g, b: l.b + (to.b - from.b) * g});
      P.pelvisY += (226 - 116) * g; P.lean += (3 - 40) * g; P.headTilt += (7 + 16) * g; P.pitch += 0.04 * g; P.turn += (0.18 - 0.4) * g; P.faceGlow += 0.8 * g;
      P.legR = d(P.legR, {a: 7, b: -5}, {a: 56, b: -110}); P.legL = d(P.legL, {a: 7, b: -5}, {a: 50, b: -100});
      P.armL = d(P.armL, A(1, 54, -112, 1), A(1, 158, -52, 1)); P.armR = d(P.armR, A(-1, -92, -40, 1), A(-1, -60, 14, 1)); }
      X.lookX += 0.4 * w; X.lookY += 0.6 * w; if (q < 0.1) jL(S(1.5) * 4, S(1.5) * 4); break; }
    case 'gripping_spraying_hose': { const p = k > 0 ? cl(k) : 1; const j = p * (S(9) * 1.6 + S(14.3) * 1.1), sw = S(0.8) * 5 * p;
      add('lean', -p * 3 + j * 0.5 + sw * 0.5); jL(j + sw, j * 1.2); jR(j * 0.8 + sw * 0.7, -j); add('headTilt', j * 0.6 + sw * 0.5); add('shoulder', Math.abs(j) * 0.05);
      P.legR = {a: P.legR.a + p * Math.max(0, S(0.8)) * 5 * w, b: P.legR.b}; X.glance *= 1 - w; X.lookX += 0.4 * w; X.lookY -= 0.4 * p * w; break; }
    case 'measuring_with_tall_pole': jL(S(0.5) * 1.5, 0); add('pitch', S(0.45) * 0.05 - k * 0.06); add('lean', -k * 3); X.lookX += 0.45 * w; X.lookY -= (0.5 + 0.4 * cl(k)) * w; X.glance *= 1 - w; break;
    case 'holding_grey_book_yawning': { const c = cyc(2.7, 0.9), y = c > 0.42 && c < 0.88 ? Math.sin(((c - 0.42) / 0.46) * Math.PI) : 0; X.yawn = Math.max(X.yawn, ss(y * 1.5) * w);
      add('pitch', -y * 0.42 + (c < 0.42 ? ss(c / 0.42) * 0.14 : 0)); add('headTilt', -y * 6); add('shoulder', y * 0.4); X.lid += (0.18 + (c < 0.42 ? c * 0.5 : 0)) * w; break; }
    case 'zoning_out_on_bleacher_call': X.glance *= 1 - w; add('headTilt', S(0.12) * 4); X.breath = mixN(X.breath, 1.8, w); X.lookX += 0.55 * w; X.lookY -= 0.25 * w; X.lid += 0.12 * w; jR(S(0.5) * 1.2, 0); break;
    case 'chewing_bland_gum': { const c = cyc(1.9), pull = c < 0.35 ? ss(c / 0.35) : c < 0.55 ? 1 : 1 - ss((c - 0.55) / 0.25); // tarik karet lalu kembali
      armR(A(-1, mixN(-14, -88, pull), mixN(-226, -176, pull), 1)); X.mouthSY *= mixN(1, 0.75 + 0.55 * Math.abs(S(1.7)), w); add('headTilt', S(0.85) * 1.6); X.lid += 0.1 * w; X.glance *= 1 - 0.6 * w; break; }
    case 'staring_at_locked_watch': { const c = cyc(1.4), tug = c < 0.3 ? Math.sin((c / 0.3) * Math.PI) : 0; jR(-tug * 7, tug * 8); add('shoulder', tug * 0.2); add('headTilt', S(0.4) * 2.5); X.lookX -= 0.35 * w; X.lookY += 0.8 * w; X.glance *= 1 - w; break; }
    case 'arriving_at_gas_station': jL(S(0.7) * 1.5, 0); add('headTilt', S(0.8) * 1.6); X.lookY -= 0.6 * w; X.lid += 0.14 * w; break;
    case 'unfolding_map_pins_shifting': { const q = ss(k > 0 ? Math.min(1, k) : 1), x = mixN(46, 142, q), y = mixN(-120, -150, q); armR(A(-1, -x, y)); armL(A(1, x, y)); jR(S(0.5) * 1.5, 0); jL(-S(0.5) * 1.5, 0);
      X.lookY += 0.7 * w; X.lookX += S(0.55) * 0.6 * w; X.glance *= 1 - w; add('headTilt', S(0.45) * 3); break; }
    case 'legs_walking_on_their_own': add('lean', S(1.6) * 2.5); jR(S(1.6) * 10, S(3.2) * 8); jL(S(1.6) * 4, 0); add('headTilt', S(1.6, 0.6) * 4); X.lookY += 0.7 * w; X.lookX += 0.3 * w; X.glance *= 1 - w; break;
    case 'leaning_on_pump_bored': { const c = cyc(2.2), sg = Math.sin(c * Math.PI); add('shoulder', sg * 0.35 - 0.1); X.breath = mixN(X.breath, 3, w); add('headTilt', -sg * 2); X.lid += 0.16 * w; P.legL = {a: P.legL.a, b: P.legL.b + Math.max(0, S(1.6)) * 7 * w}; break; }
    case 'spraying_fire_extinguisher': { const p = k > 0 ? cl(k) : 1, sw = S(1.3) * 9 * p; jL(sw, S(11) * 1.3 * p); add('lean', S(1.3) * 1.2); add('headTilt', S(1.3, 1) * 2); X.lookX += 0.5 * w; X.lookY += 0.6 * w; X.glance *= 1 - w; break; }
    case 'looking_back_at_unsolved_pile': jL(S(1.1) * 3, S(1.1, 1) * 4); add('headTilt', S(0.3) * 2); X.lookX += 0.6 * w; X.lookY += 0.6 * w; X.glance *= 1 - w; break;
    case 'refueling_nonstop': { const tr = S(8) * 0.8; jL(tr, tr); jR(S(1.1) * 4, S(2.2) * 7); add('headTilt', S(1.1) * 2.5); add('pelvisY', Math.abs(S(1.1)) * 4); X.lookX -= 0.6 * w; X.lookY -= 0.35 * w; X.glance *= 1 - w; break; }
    case 'staring_up_at_price_board': add('pitch', -k * 0.05 + S(0.35) * 0.03); add('lean', -k * 4); jR(S(0.6) * 4, S(0.6) * 4); jL(S(0.6, 1) * 4, S(0.6, 1) * 4); X.lookY -= 1 * w; X.glance *= 1 - w; break;
    case 'choosing_highest_nozzle': { const kk = k > 0 ? k : 1, q = ss(kk / 0.8), pullK = ss((kk - 0.85) / 0.15), hop = Math.sin(cl(kk / 0.8) * Math.PI * 3) ** 2 * 14 * (kk < 0.8 ? 1 : 0);
      armL(A(1, mixN(96, 186, q) - pullK * 26, mixN(-176, -262, q) - hop + pullK * 26)); add('lean', mixN(-6, 2, q)); add('pelvisY', q * 5); jR(0, S(1.4) * 5); X.lookX += 0.6 * w; X.lookY += mixN(0.2, -0.4, q) * w; X.glance *= 1 - w; break; }
    case 'tiny_relief_sigh': { const c = cyc(2.4), i = c < 0.3 ? ss(c / 0.3) : 1 - ss((c - 0.3) / 0.5); add('shoulder', i * 0.6); add('pitch', -i * 0.1 + 0.06); jR(i * 2, 0); X.breath = mixN(X.breath, 3.5, w); X.lookY -= 0.7 * w; X.lookX += 0.35 * w; X.glance *= 1 - w; break; }
    case 'watching_brain_sprout_wires': { const l = S(0.35) * 3; jR(l * 0.6, l); jL(l * 0.6, l); add('pitch', -k * 0.05); X.lookY += 0.75 * w; X.lookX += S(0.5) * 0.45 * w; X.glance *= 1 - w; add('headTilt', S(0.4) * 3.5); break; }
    case 'putting_plaster_on_brain': { const kk = k > 0 ? k : 1, q = ss(kk / 0.4), rub = kk > 0.4 ? S(1.6) * 7 : 0; armR(A(-1, mixN(-92, 8 + rub, q), mixN(-196, -176, q), 1)); X.lookX += 0.25 * w; X.lookY += 0.75 * w; X.glance *= 1 - w; break; }
    case 'pointing_at_canopy_sign': { const c = cyc(1.2), j = c < 0.25 ? Math.sin((c / 0.25) * Math.PI) : 0; jL(j * 5, -j * 9); add('pitch', j * 0.05); X.lookY -= 0.15 * w; break; }
    case 'looking_around_lights_off': { const c = cyc(1.9), q = c < 0.16 ? ss(c / 0.16) : c < 0.5 ? 1 : c < 0.66 ? 1 - ss((c - 0.5) / 0.16) : 0, d = q * 2 - 1; add('turn', d * 0.85); X.lookX += d * 0.6 * w; add('headTilt', d * 5); add('lean', d * 2.5); jR(S(7) * 0.8, 0); jL(S(7.7) * 0.8, 0); X.glance *= 1 - w; break; }
    case 'holding_heavy_wobbling_head': { const p = t * TAU * 0.42; X.headS = mixN(X.headS, 1.2 + Math.sin(p * 2) * 0.012, w); add('headTilt', Math.sin(p) * 15); add('lean', Math.sin(p - 0.5) * 6); add('headDY', (Math.cos(p * 2) * 0.5 + 0.5) * 8 - 10);
      jR(-Math.sin(p) * 8, Math.sin(p) * 8); jL(Math.sin(p) * 8, -Math.sin(p) * 8); add('pelvisY', -Math.abs(Math.sin(p)) * 10); X.lid += 0.12 * w; X.glance *= 1 - w; break; }
    case 'walking_into_fog': jR(S(0.5) * 7, S(0.7) * 8); jL(S(0.5, 2) * 7, S(0.7, 2) * 8); add('headTilt', S(0.28) * 6); add('lean', S(0.28, 0.6) * 3); X.lid += 0.15 * w; break;
    case 'getting_zapped_by_sparks': { const c = cyc(0.55), z = c < 0.3 ? 1 - c / 0.3 : 0; const e = z * (Math.sin(t * 97) > 0 ? 1 : -1); add('pelvisY', z * 14); jR(z * 26 + e * 5, -z * 18); jL(z * 22 - e * 5, -z * 20); add('headTilt', e * 9); add('lean', e * 4); add('shoulder', z * 0.4); X.glance *= 1 - w; break; }
    case 'watching_slow_signal_brain': { const c = cyc(3.2); armL(A(1, mixN(-66, -34, c), -166 + S(0.6) * 5, 1)); X.lookX -= 0.7 * w; X.lookY += 0.15 * w; X.glance *= 1 - w; add('headTilt', S(0.3) * 2.5); break; }
    case 'chasing_runaway_close_buttons': { const n = Math.floor(t / TAB_PER), c = t / TAB_PER - n, a = TAB_X[((n - 1) % 6 + 6) % 6], b = TAB_X[n % 6], q = ss(c / 0.5), jab = c > 0.5 && c < 0.75 ? Math.sin(((c - 0.5) / 0.25) * Math.PI) : 0;
      armL(A(1, mixN(a[0], b[0], q) * 0.84 + jab * 16, mixN(a[1], b[1], q) * 0.96 + 8)); add('lean', jab * 3); add('headTilt', S(0.9) * 3); X.lookX += 0.5 * w; X.lookY += mixN(0, -0.7, cl((-mixN(a[1], b[1], q) - 220) / 170)) * w; X.glance *= 1 - w; break; }
    case 'sitting_bench_laptop_revision': jL(0, S(3.1) > 0.2 ? -5 : 1); jR(0, S(3.7, 1) > 0.2 ? -5 : 1); X.lookX += 0.55 * w; X.lookY += 0.35 * w; X.glance *= 1 - w; break;
    case 'holding_module_page': jR(S(0.45) * 2.5, S(0.45, 1) * 3); X.lookX -= 0.6 * w; X.lookY -= 0.3 * w; X.glance *= 1 - w; break;
    case 'eyes_empty_after_three_lines': { const e = ss((k - 3) / 0.5); X.lookY += mixN(0.85, -0.05, e) * w; X.lookX += (k < 3 ? ((k % 1) - 0.5) * 1.1 : 0) * w; X.glance *= 1 - w; add('pitch', mixN(0.16, -0.06, e)); add('headTilt', e * 4 + S(0.1) * 1.5 * e); armR(A(-1, -76, mixN(-92, -8, e))); armL(A(1, 76, mixN(-92, -8, e))); X.breath = mixN(X.breath, 1 - 0.5 * e, w); break; }
    case 'reading_friend_chat': jL(S(0.6) * 1.5, 0); X.lookX += 0.65 * w; X.lookY += 0.3 * w; X.glance *= 1 - w; add('headTilt', S(0.4) * 2); break;
    case 'blank_memory_bubble': { jR(S(3.1) * 3, S(3.1) * 8); const c = cyc(1.3), p = c < 0.3 ? Math.sin((c / 0.3) * Math.PI) : 0; jL(p * 4, -p * 10); X.lookX += 0.45 * w; X.lookY -= 0.75 * w; X.glance *= 1 - w; break; }
    case 'hammering_backspace': { const c = cyc(0.26), h = Math.sin(c * Math.PI); jR(-h * 7, h * 16); add('lean', (1 - h) * 2); add('headTilt', S(1.9) * 2); add('shoulder', h * 0.12); X.lookX += 0.55 * w; X.lookY += 0.3 * w; X.glance *= 1 - w; break; }
    case 'relieved_at_steady_meter': { const c = cyc(2.6), i = c < 0.35 ? ss(c / 0.35) : 1 - ss((c - 0.35) / 0.45); add('shoulder', i * 0.5 - 0.1); X.breath = mixN(X.breath, 3, w); X.lookX += 0.5 * w; add('headTilt', S(0.35) * 2); break; }
    case 'untangling_kinked_cable': { const s = S(1.15), g = s > 0 ? s : 0, h = s < 0 ? -s : 0; armR(A(-1, -96 - g * 34, -158 - g * 12)); armL(A(1, 96 + h * 34, -158 - h * 12)); add('headTilt', s * 3); X.lookY += 0.75 * w; X.lookX += -s * 0.4 * w; X.glance *= 1 - w; break; }
    case 'yawning_phone_glow': { const c = cyc(2.6, 0.5), y = c < 0.75 ? Math.sin((c / 0.75) * Math.PI) : 0; X.yawn = Math.max(X.yawn, ss(y * 1.8) * w); add('pitch', -y * 0.12); add('shoulder', y * 0.35); jR(y * 10, -y * 14); X.lid += 0.35 * y * w; break; }
    case 'followed_by_thought_bubble': add('headTilt', S(0.4) * 2.5); add('shoulder', S(0.8) * 0.05); X.lookY += 0.6 * w; X.lid += 0.14 * w; X.glance *= 1 - 0.7 * w; break;
    default: break;
  }
};
