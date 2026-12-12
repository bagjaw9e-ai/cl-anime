// POSE = rotasi joint (derajat) per pose; semua joint hierarki: pinggul → badan → leher → kepala; bahu → lengan atas → siku → tangan;
// pinggul → paha → lutut → pergelangan kaki. Sisi kanan (r*) ditulis SIMETRIS dengan kiri (sumbu y & z dicerminkan otomatis di rig).
// Konvensi: karakter menghadap +z. Lengan/kaki: x negatif = ayun ke depan, z positif = ke luar (menjauhi badan).
// Siku: x negatif = lengan bawah menekuk ke depan. Lutut: x positif = betis menekuk ke belakang. Badan/kepala: x positif = condong/nunduk.
// Pose boleh punya animasi prosedural `anim(t)` (t = detik global) → offset aditif (kibas jari, jinjit, putar gas, dsb).
export type V3 = [number, number, number];
export type JointName = 'hips' | 'spine' | 'neck' | 'head' | 'lSh' | 'lEl' | 'lWr' | 'rSh' | 'rEl' | 'rWr' | 'lHip' | 'lKnee' | 'lAnk' | 'rHip' | 'rKnee' | 'rAnk';
export const JOINTS: JointName[] = ['hips', 'spine', 'neck', 'head', 'lSh', 'lEl', 'lWr', 'rSh', 'rEl', 'rWr', 'lHip', 'lKnee', 'lAnk', 'rHip', 'rKnee', 'rAnk'];
export type HandShape = 'ball' | 'point' | 'flat';
export type Pose = Partial<Record<JointName, V3>> & {
  root?: V3;        // offset posisi pinggul (satuan dunia)
  rootRot?: V3;     // rotasi seluruh badan di pinggul (rebahan, dll)
  squash?: number;  // squash (+) / stretch (−) badan
  lHand?: HandShape; rHand?: HandShape;
  alive?: number;   // skala gerak sekunder (bounce/napas), default 1
};
export type PoseDef = {base: Pose; anim?: (t: number) => Pose};

const s = Math.sin;
export const REST: Pose = {lSh: [0, 0, 12], rSh: [0, 0, 12], lEl: [-8, 0, 0], rEl: [-8, 0, 0]};

export const POSES: Record<string, PoseDef> = {
  rest: {base: REST},
  // 1 HOOK kamar mandi: goyang jari telunjuk "no-no" ke cermin/kamera, tangan kiri di pinggang
  wagging_finger_at_mirror: {
    base: {spine: [-4, 0, 0], head: [-6, 0, 4], rSh: [-55, 0, 48], rEl: [-95, 0, 0], rWr: [0, 0, -20], rHand: 'point',
      lSh: [-10, 0, 38], lEl: [-75, 40, 0], lWr: [0, 0, 0], rHip: [0, 0, 3], lHip: [0, 0, 4]},
    anim: (t) => ({rEl: [0, 0, 0], rWr: [0, 0, 0], rSh: [0, s(t * 18) * 9, s(t * 18) * 6], head: [0, s(t * 18) * 5, 0]}),
  },
  // 2 HOOK lorong: jinjit diam-diam, HP di tangan kanan (depan dada), kotak tisu dikepit tangan kiri
  tiptoeing_with_phone_and_tissue: {
    base: {root: [0, 0.03, 0], spine: [14, 0, 0], head: [-10, 0, 0], rSh: [-55, 0, 8], rEl: [-60, 0, 0], rWr: [-20, 0, 0],
      lSh: [-12, 0, 28], lEl: [-95, -30, 0], lHip: [-10, 0, 3], lKnee: [22, 0, 0], lAnk: [38, 0, 0], rHip: [4, 0, 3], rKnee: [16, 0, 0], rAnk: [40, 0, 0]},
    anim: (t) => {
      const p = s(t * 9); const q = Math.max(0, s(t * 9));
      return {root: [0, Math.abs(p) * 0.035, 0], lHip: [-p * 22, 0, 0], rHip: [p * 22, 0, 0], lKnee: [q * 25, 0, 0], rKnee: [Math.max(0, -p) * 25, 0, 0],
        spine: [0, s(t * 9) * 3, 0], head: [0, s(t * 4.5) * 14, 0]};
    },
  },
  // 3 HOOK/ONE kamar tidur: rebahan telentang, HP diangkat di atas wajah dua tangan
  lying_in_bed_phone_glow: {
    base: {rootRot: [-84, 0, 0], head: [16, 0, 0], neck: [8, 0, 0], lSh: [-88, 0, -16], lEl: [-22, 0, 0], rSh: [-88, 0, -16], rEl: [-22, 0, 0],
      lHip: [19, 0, 6], rHip: [19, 0, 3], lKnee: [4, 0, 0], alive: 0.3},
    anim: (t) => ({rWr: [s(t * 2.3) * 4, 0, 0], lWr: [s(t * 2.3) * 4, 0, 0], head: [s(t * 0.8) * 2, s(t * 0.6) * 4, 0]}),
  },
  // 4 ONE SHOT: setengah rebahan, tangan kanan menyingkirkan gelas susu ke samping (telapak mendorong), tangan kiri pegang HP
  pushing_away_warm_milk: {
    base: {rootRot: [-62, 0, 0], spine: [8, 0, 0], head: [10, -24, 0], rSh: [-30, -20, 72], rEl: [-20, 0, 0], rWr: [0, 0, 70], rHand: 'flat',
      lSh: [-78, 0, -4], lEl: [-48, 0, 0], lHip: [-26, 0, 5], rHip: [-26, 0, 4], alive: 0.4},
    anim: (t) => ({rSh: [0, 0, s(t * 6) * 6]}),
  },
  // 5 FASE 1: duduk tegak kaku di sofa, tangan di lutut, menatap TV mati
  staring_at_dark_tv_on_sofa: {
    base: {root: [0, -0.2, 0], spine: [-4, 0, 0], head: [2, 0, 0], lHip: [-88, 0, 6], rHip: [-88, 0, 6], lKnee: [88, 0, 0], rKnee: [88, 0, 0],
      lSh: [-38, 0, 12], lEl: [-38, 0, 0], rSh: [-38, 0, 12], rEl: [-38, 0, 0], alive: 0.35},
  },
  // 6 FASE 1: melangkah ke perangkap tikus — kaki kanan terangkat ke depan, tangan terbuka menjaga keseimbangan
  stepping_into_mousetrap: {
    base: {spine: [10, 0, 0], head: [16, 0, 0], rHip: [-42, 0, 4], rKnee: [48, 0, 0], rAnk: [-12, 0, 0], lHip: [8, 0, 3], lKnee: [8, 0, 0],
      lSh: [-20, 0, 50], lEl: [-30, 0, 0], rSh: [-20, 0, 50], rEl: [-30, 0, 0]},
    anim: (t) => ({lSh: [0, 0, s(t * 7) * 6], rSh: [0, 0, -s(t * 7) * 6]}),
  },
  // 10 FASE 1: ngulet santai di sofa — dua tangan lurus ke atas, badan condong ke belakang, kaki selonjor
  stretching_relaxed_on_sofa: {
    base: {root: [0, -0.2, 0], spine: [-18, 0, 0], head: [-14, 0, 6], lSh: [-170, 0, 22], rSh: [-170, 0, 22], lEl: [-12, 0, 0], rEl: [-12, 0, 0],
      lHip: [-75, 0, 8], rHip: [-75, 0, 8], lKnee: [30, 0, 0], rKnee: [30, 0, 0], squash: -0.06, alive: 0.5},
    anim: (t) => ({spine: [s(t * 2) * 3, 0, s(t * 1.3) * 4], lSh: [s(t * 2) * 5, 0, 0], rSh: [s(t * 2) * 5, 0, 0]}),
  },
  // 13 FASE 2: duduk di tepi kasur kos, membungkuk, dua tangan pegang HP dekat dada, mata melebar
  sitting_on_kos_bed_wide_eyed: {
    base: {root: [0, -0.18, 0], spine: [22, 0, 0], head: [12, 0, 0], lHip: [-92, 0, 8], rHip: [-92, 0, 8], lKnee: [95, 0, 0], rKnee: [95, 0, 0],
      lSh: [-62, 0, 10], lEl: [-75, 0, 0], rSh: [-62, 0, 10], rEl: [-75, 0, 0], alive: 0.4},
    anim: (t) => ({spine: [s(t * 3) * 1.5, 0, 0]}),
  },
  // 14 FASE 2: kuda-kuda pengendara, dua tangan pegang setang, tangan kanan memutar gas
  twisting_motorbike_throttle: {
    base: {root: [0, -0.06, 0], spine: [18, 0, 0], head: [-6, 0, 0], lHip: [-26, 0, 12], rHip: [-26, 0, 12], lKnee: [42, 0, 0], rKnee: [42, 0, 0],
      lAnk: [-14, 0, 0], rAnk: [-14, 0, 0], lSh: [-62, 0, 30], lEl: [-40, 0, 0], rSh: [-62, 0, 30], rEl: [-40, 0, 0]},
    anim: (t) => ({rWr: [-((s(t * 14) + 1) / 2) * 50, 0, 0], root: [0, s(t * 30) * 0.008, 0], spine: [0, 0, s(t * 30) * 1.5]}),
  },
  // 16-17 FASE 2: berdiri tegak kaku siaga, tangan lurus menempel badan (sirene di kepala = prop slot kepala)
  standing_alert_siren_on_head: {
    base: {spine: [-6, 0, 0], head: [-4, 0, 0], lSh: [0, 0, 3], rSh: [0, 0, 3], lEl: [0, 0, 0], rEl: [0, 0, 0], lHand: 'flat', rHand: 'flat', squash: -0.04, alive: 0.25},
    anim: (t) => ({root: [0, Math.abs(s(t * 12)) * 0.01, 0]}),
  },
  // 21 FASE 3: ambruk tengkurap lemas di kasur pasien, tangan terkulai
  collapsing_on_lab_bed: {
    base: {rootRot: [88, 0, 0], head: [-14, 30, 0], lSh: [-150, 0, 40], lEl: [-20, 0, 0], rSh: [-30, 0, 30], rEl: [-10, 0, 0],
      lHip: [4, 0, 10], rHip: [4, 0, 4], lKnee: [20, 0, 0], squash: 0.1, alive: 0.1},
  },
  // 23 FASE 3: kunci putar di punggung berhenti — badan melorot, tangan kaku ke depan lalu terkulai, kepala tertunduk
  winding_down_like_toy: {
    base: {root: [0, -0.04, 0], spine: [24, 0, 6], head: [30, 0, 14], lSh: [-40, 0, 8], rSh: [-40, 0, 8], lEl: [-10, 0, 0], rEl: [-10, 0, 0],
      lHip: [-8, 0, 6], rHip: [-8, 0, 6], lKnee: [18, 0, 0], rKnee: [18, 0, 0], squash: 0.08, alive: 0},
    anim: (t) => ({spine: [s(t * 1.6) * 2, 0, 0]}),
  },
  // 24 FASE 3: membungkuk & mencolek kasur hologram dengan telunjuk
  poking_hologram_bed: {
    base: {spine: [26, 0, 0], head: [18, 0, 0], rSh: [-70, 0, 6], rEl: [-12, 0, 0], rWr: [-20, 0, 0], rHand: 'point', lSh: [10, 0, 28], lEl: [-40, 0, 0],
      lHip: [-4, 0, 3], rHip: [8, 0, 3], rKnee: [10, 0, 0]},
    anim: (t) => ({rSh: [-Math.max(0, s(t * 5)) * 14, 0, 0]}),
  },
  // 29 FASE 4: jalan nyeret kaki, bahu turun, kepala tertunduk, lengan menggantung
  dragging_feet_into_office: {
    base: {spine: [20, 0, 0], head: [22, 0, 0], lSh: [6, 0, 4], rSh: [6, 0, 4], lEl: [-4, 0, 0], rEl: [-4, 0, 0], squash: 0.05, alive: 0.4},
    anim: (t) => {
      const p = s(t * 4.2);
      return {lHip: [-p * 14, 0, 2], rHip: [p * 14, 0, 2], lKnee: [Math.max(0, p) * 10, 0, 0], rKnee: [Math.max(0, -p) * 10, 0, 0],
        lSh: [p * 6, 0, 0], rSh: [-p * 6, 0, 0], spine: [0, p * 3, 0], root: [0, -Math.abs(p) * 0.012, 0]};
    },
  },
  // 30 FASE 4: jalan kaku, siku kanan menekuk tersentak (sendi "krek", baut copot)
  joint_creaking_bolt_falling: {
    base: {spine: [6, 0, 0], head: [6, 0, -6], rSh: [-12, 0, 18], rEl: [-80, 0, 0], lSh: [8, 0, 8], lEl: [-6, 0, 0]},
    anim: (t) => {
      const p = s(t * 3.5); const jerk = Math.round((s(t * 7) + 1) * 2) / 4; // patah-patah
      return {lHip: [-p * 18, 0, 3], rHip: [p * 18, 0, 3], lKnee: [Math.max(0, p) * 12, 0, 0], rKnee: [Math.max(0, -p) * 12, 0, 0],
        rEl: [jerk * 30, 0, 0], root: [0, Math.abs(p) * 0.015, 0], head: [0, 0, jerk * 5]};
    },
  },
  // 31 FASE 4: duduk di meja kerja, siku kiri di meja menopang pipi, tangan kanan di mouse, kepala miring berkabut
  foggy_head_at_desk: {
    base: {root: [0, -0.2, 0], spine: [16, 0, 0], head: [6, 0, -16], lHip: [-88, 0, 6], rHip: [-88, 0, 6], lKnee: [88, 0, 0], rKnee: [88, 0, 0],
      lSh: [-75, 0, 18], lEl: [-128, 0, 0], lWr: [10, 0, 0], rSh: [-58, 0, 10], rEl: [-40, 0, 0], alive: 0.3},
    anim: (t) => ({head: [s(t * 1.2) * 3, 0, s(t * 0.9) * 3]}),
  },
  // 32 FASE 4: bersandar ke samping ke dinding kubikel, lalu merosot pelan (lutut menekuk)
  leaning_on_cubicle_sleepy: {
    base: {rootRot: [0, 0, 14], spine: [4, 0, 6], head: [12, 0, 18], lSh: [2, 0, 10], rSh: [6, 0, 2], lEl: [-6, 0, 0], rEl: [-6, 0, 0],
      lHip: [-12, 0, 2], rHip: [-12, 0, 6], lKnee: [24, 0, 0], rKnee: [24, 0, 0], root: [0, -0.04, 0], alive: 0.3},
  },
  // 34 FASE 5: tutup kuping dua tangan sambil geleng-geleng
  covering_ears_denial: {
    base: {spine: [-4, 0, 0], lSh: [-30, 0, 120], lEl: [-100, 0, 0], lWr: [0, 0, 0], rSh: [-30, 0, 120], rEl: [-100, 0, 0], lHand: 'flat', rHand: 'flat'},
    anim: (t) => ({head: [0, s(t * 11) * 24, 0], spine: [0, s(t * 11) * 6, 0]}),
  },
  // 37 FASE 5: berdiri menatap isi kulkas, tangan kiri menahan pintu kulkas (terentang ke samping), badan condong
  staring_into_fridge_midnight: {
    base: {spine: [12, 0, 0], head: [10, 8, 0], lSh: [-82, 0, 58], lEl: [-10, 0, 0], lHand: 'flat', rSh: [4, 0, 8], rEl: [-10, 0, 0], rHip: [-6, 0, 3]},
    anim: (t) => ({spine: [s(t * 1.5) * 2, 0, 0]}),
  },
  // 38 FASE 5: rebahan di bangku dapur, tangan bersedekap di dada (kelopak mata mental = animasi decal wajah)
  eyelids_springing_open: {
    base: {rootRot: [-90, 0, 0], head: [-8, 0, 0], lSh: [-60, 0, -14], lEl: [-100, 0, 0], rSh: [-60, 0, -14], rEl: [-100, 0, 0],
      lHip: [0, 0, 3], rHip: [0, 0, 3], alive: 0.2},
  },
  // 39-40 FASE 6: menekan tombol RESET raksasa dengan dua telapak tangan, badan condong
  pressing_big_reset_button: {
    base: {spine: [24, 0, 0], head: [-4, 0, 0], lSh: [-60, 0, 10], lEl: [-30, 0, 0], rSh: [-60, 0, 10], rEl: [-30, 0, 0], lWr: [-40, 0, 0], rWr: [-40, 0, 0],
      lHand: 'flat', rHand: 'flat', rHip: [10, 0, 3], lHip: [-12, 0, 3], lKnee: [10, 0, 0]},
  },
  // 42 FASE 6: tangan kiri memegang agenda di depan, tangan kanan menyoret dengan spidol besar
  crossing_out_planner: {
    base: {spine: [8, 0, 0], head: [16, 0, 0], lSh: [-58, 0, 8], lEl: [-55, -30, 0], rSh: [-50, 0, 10], rEl: [-60, 20, 0]},
    anim: (t) => ({rSh: [s(t * 9) * 8, s(t * 9) * 14, 0], rEl: [0, s(t * 9) * 10, 0]}),
  },
  // ---------- pose tambahan animatic (beat tanpa pose khusus di storyboard; semua BARU) ----------
  // 4 ONE SHOT mikro: rebahan, HP tetap di tangan kiri, tangan kanan garuk kepala
  scratching_head_lying: {
    base: {rootRot: [-84, 0, 0], head: [16, 0, 0], neck: [8, 0, 0], lSh: [-88, 0, -16], lEl: [-22, 0, 0], rSh: [-158, 0, 24], rEl: [-104, 0, 0],
      lHip: [19, 0, 6], rHip: [19, 0, 3], lKnee: [4, 0, 0], alive: 0.3},
    anim: (t) => ({rWr: [s(t * 16) * 14, 0, 0], rEl: [s(t * 16) * 6, 0, 0], head: [0, s(t * 0.8) * 4, 0]}),
  },
  // 7-8 FASE 1: duduk condong ke depan, siku kiri di lutut, tangan kanan di dagu (penasaran)
  curious_lean_on_sofa: {
    base: {root: [0, -0.2, 0], spine: [24, 0, 0], head: [-14, 0, 8], lHip: [-88, 0, 6], rHip: [-88, 0, 6], lKnee: [88, 0, 0], rKnee: [88, 0, 0],
      rSh: [-72, 0, 6], rEl: [-122, 0, 0], lSh: [-42, 0, 10], lEl: [-52, 0, 0], alive: 0.4},
    anim: (t) => ({head: [0, s(t * 1.1) * 6, s(t * 0.9) * 4]}),
  },
  // 9 FASE 1: duduk lunglai di sofa, kepala bergoyang memutar (pusing)
  dizzy_on_sofa: {
    base: {root: [0, -0.21, 0], spine: [-10, 0, 6], head: [10, 0, 14], lHip: [-84, 0, 10], rHip: [-84, 0, 10], lKnee: [80, 0, 0], rKnee: [80, 0, 0],
      lSh: [6, 0, 22], rSh: [6, 0, 22], lEl: [-12, 0, 0], rEl: [-12, 0, 0], alive: 0.2},
    anim: (t) => ({head: [s(t * 5) * 8, 0, Math.cos(t * 5) * 10], spine: [0, 0, s(t * 2.5) * 5]}),
  },
  // 11 FASE 1: kaget di sofa, badan mundur, dua telapak terangkat di depan dada
  startled_on_sofa: {
    base: {root: [0, -0.2, 0], spine: [-16, 0, 0], head: [-10, 0, 0], lHip: [-80, 0, 8], rHip: [-80, 0, 8], lKnee: [70, 0, 0], rKnee: [70, 0, 0],
      lSh: [-52, 0, 40], lEl: [-92, 0, 0], rSh: [-52, 0, 40], rEl: [-92, 0, 0], lHand: 'flat', rHand: 'flat', alive: 0.3},
    anim: (t) => ({root: [s(t * 40) * 0.004, 0, 0], head: [0, s(t * 30) * 2, 0]}),
  },
  // 12 FASE 1: duduk di sofa, scroll HP dengan jempol (HP di tangan kanan setinggi dada)
  scrolling_phone_on_sofa: {
    base: {root: [0, -0.2, 0], spine: [12, 0, 0], head: [24, 0, 0], lHip: [-88, 0, 6], rHip: [-88, 0, 6], lKnee: [88, 0, 0], rKnee: [88, 0, 0],
      rSh: [-42, 0, 4], rEl: [-84, 0, 0], lSh: [-38, 0, 8], lEl: [-80, 0, 0], alive: 0.35},
    anim: (t) => ({rWr: [Math.max(0, s(t * 9)) * 10, 0, 0]}),
  },
  // 19-20 FASE 2: duduk di tepi kasur kos, ngantuk membungkuk, HP di pangkuan (kepala terangguk)
  drowsy_phone_on_bed: {
    base: {root: [0, -0.18, 0], spine: [28, 0, 4], head: [24, 0, 8], lHip: [-90, 0, 8], rHip: [-90, 0, 8], lKnee: [92, 0, 0], rKnee: [92, 0, 0],
      rSh: [-32, 0, 6], rEl: [-52, 0, 0], lSh: [-30, 0, 6], lEl: [-54, 0, 0], alive: 0.3},
    anim: (t) => ({head: [Math.max(0, s(t * 1.6)) * 12, 0, 0]}),
  },
  // 21 FASE 3: detik sebelum ambruk — badan condong jatuh ke depan, tangan terjulur
  falling_onto_bed: {
    base: {root: [0, 0.42, 0.1], rootRot: [34, 0, 0], head: [-10, 0, 0], lSh: [-122, 0, 30], rSh: [-122, 0, 30], lEl: [-10, 0, 0], rEl: [-10, 0, 0],
      lHip: [-10, 0, 6], rHip: [6, 0, 6], lKnee: [24, 0, 0], rKnee: [14, 0, 0], alive: 0},
  },
  // 26 FASE 3: berdiri terhuyung setengah tidur, kepala miring
  swaying_half_asleep: {
    base: {spine: [8, 0, 0], head: [18, 0, 12], lSh: [4, 0, 6], rSh: [4, 0, 6], lEl: [-8, 0, 0], rEl: [-8, 0, 0], lKnee: [8, 0, 0], rKnee: [8, 0, 0], squash: 0.04, alive: 0.3},
    anim: (t) => ({rootRot: [0, 0, s(t * 1.3) * 5], head: [0, 0, s(t * 1.3 + 0.6) * 6]}),
  },
  // 28 FASE 3: berdiri mendongak ke roda jam, tangan terentang menjaga keseimbangan (pusing)
  dizzy_looking_up: {
    base: {spine: [-6, 0, 0], head: [-30, 0, 0], lSh: [-10, 0, 42], rSh: [-10, 0, 42], lEl: [-20, 0, 0], rEl: [-20, 0, 0], lHand: 'flat', rHand: 'flat'},
    anim: (t) => ({rootRot: [0, 0, s(t * 3) * 6], head: [0, s(t * 2) * 15, 0]}),
  },
  // 32 FASE 4: merosot di dinding kubikel (lutut menekuk dalam)
  leaning_slide_down: {
    base: {rootRot: [0, 0, 10], root: [0, -0.3, 0], spine: [6, 0, 8], head: [20, 0, 22], lSh: [4, 0, 12], rSh: [8, 0, 2], lEl: [-6, 0, 0], rEl: [-6, 0, 0],
      lHip: [-52, 0, 2], rHip: [-52, 0, 6], lKnee: [84, 0, 0], rKnee: [84, 0, 0], lAnk: [-20, 0, 0], rAnk: [-20, 0, 0], alive: 0.2},
  },
  // 33 FASE 4: kaget mundur, dua telapak terangkat, satu kaki ke belakang
  recoil_surprised: {
    base: {spine: [-14, 0, 0], head: [-8, 0, 0], lSh: [-42, 0, 48], lEl: [-82, 0, 0], rSh: [-42, 0, 48], rEl: [-82, 0, 0], lHand: 'flat', rHand: 'flat',
      rHip: [12, 0, 3], rKnee: [8, 0, 0], lKnee: [8, 0, 0]},
    anim: (t) => ({root: [0, Math.abs(s(t * 14)) * 0.008, 0]}),
  },
  // 39 FASE 6: peregangan menyambut matahari terbit (dua tangan ke atas, badan sedikit melengkung ke belakang)
  stretching_at_sunrise: {
    base: {spine: [-8, 0, 0], head: [-12, 0, 0], lSh: [-150, 0, 52], rSh: [-150, 0, 52], lEl: [-12, 0, 0], rEl: [-12, 0, 0], lHand: 'flat', rHand: 'flat',
      lHip: [0, 0, 4], rHip: [0, 0, 4]},
    anim: (t) => ({spine: [0, 0, s(t * 1.4) * 5], head: [0, 0, s(t * 1.4) * 4], root: [0, Math.abs(s(t * 1.4)) * 0.01, 0]}),
  },
  // 39 FASE 6: menunjuk ke atas (chip "LINK DI BIO"), tangan kiri di pinggang, kepala mendongak
  pointing_up_at_link: {
    base: {spine: [-6, 0, 0], head: [-16, 0, 0], rSh: [-150, 0, 22], rEl: [-12, 0, 0], rHand: 'point', lSh: [-10, 0, 38], lEl: [-75, 40, 0],
      rHip: [0, 0, 3], lHip: [0, 0, 5]},
    anim: (t) => ({rSh: [s(t * 6) * 4, 0, 0], root: [0, Math.abs(s(t * 3)) * 0.006, 0]}),
  },
  // 36 FASE 5: berdiri menunduk ke HP di dua tangan, jempol menekan cepat
  thumbing_phone_standing: {
    base: {spine: [10, 0, 0], head: [24, 0, 0], rSh: [-42, 0, 4], rEl: [-86, 0, 0], lSh: [-40, 0, 6], lEl: [-88, 0, 0], rHip: [0, 0, 4], lHip: [0, 0, 4]},
    anim: (t) => ({rWr: [Math.max(0, s(t * 12)) * 12, 0, 0], head: [0, s(t * 1.2) * 3, 0]}),
  },
};
export type PoseName = keyof typeof POSES;

const add = (a: V3 | undefined, b: V3 | undefined): V3 => [(a?.[0] ?? 0) + (b?.[0] ?? 0), (a?.[1] ?? 0) + (b?.[1] ?? 0), (a?.[2] ?? 0) + (b?.[2] ?? 0)];
export type FullPose = Record<JointName | 'root' | 'rootRot', V3> & {squash: number; lHand: HandShape; rHand: HandShape; alive: number};
export const evalPose = (p: string | Pose, t: number): FullPose => {
  const def: PoseDef = typeof p === 'string' ? POSES[p] ?? POSES.rest : {base: p};
  const b = def.base, a = def.anim ? def.anim(t) : {};
  const out = {} as FullPose;
  for (const j of [...JOINTS, 'root', 'rootRot'] as const) out[j] = add(b[j] ?? (REST as Pose)[j], a[j]);
  out.squash = (b.squash ?? 0) + (a.squash ?? 0);
  out.lHand = b.lHand ?? 'ball'; out.rHand = b.rHand ?? 'ball'; out.alive = b.alive ?? 1;
  return out;
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const blendPose = (A: FullPose, B: FullPose, k: number): FullPose => {
  const out = {} as FullPose;
  for (const j of [...JOINTS, 'root', 'rootRot'] as const) out[j] = [lerp(A[j][0], B[j][0], k), lerp(A[j][1], B[j][1], k), lerp(A[j][2], B[j][2], k)];
  out.squash = lerp(A.squash, B.squash, k); out.alive = lerp(A.alive, B.alive, k);
  out.lHand = k < 0.5 ? A.lHand : B.lHand; out.rHand = k < 0.5 ? A.rHand : B.rHand;
  return out;
};
// track pose: string | Pose | [[frame, pose], ...] (frame lokal); transisi antar keyframe BLEND frame (easeInOut + overshoot kecil)
export type PoseTrack = string | Pose | Array<[number, string | Pose, number?]>;
const ease = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
export const poseAt = (track: PoseTrack, f: number, fps = 30): FullPose => {
  const t = f / fps;
  if (!Array.isArray(track)) return evalPose(track, t);
  let i = 0;
  while (i + 1 < track.length && track[i + 1][0] <= f) i++;
  const [f0, p0, blend] = track[i];
  const cur = evalPose(p0, t);
  if (i === 0 || f < f0) return cur;
  const prev = evalPose(track[i - 1][1], t);
  const k = ease((f - f0) / (blend ?? 8));
  return k >= 1 ? cur : blendPose(prev, cur, k);
};
