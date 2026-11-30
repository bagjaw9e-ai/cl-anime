// KAMERA VIRTUAL + PENCAHAYAAN per shot, dikunci ke beat lagu.
// - Tempat/latar TIDAK berubah saat kamera gerak; yang berubah = framing (zoom/tilt/roll) + arah & warna cahaya.
// - Tiap key: gerak "nyentak" tepat di beat (ease-out 0,45 dtk), lalu drift pelan sampai key berikutnya.
// - Panggung presenter: key di awal kartu + tiap setengah bar (1,6 dtk); bridge (tempo tegang) tiap beat (0,8 dtk).
// - Reff: 4 shot per baris (tiap beat), lampu meja ganti warna/arah. Finale & transisi ke papan gabus punya kamera sendiri.
import {BEATS, DOWNBEATS} from './beats';
import {SCENES} from './sections';
import {eout, lin} from './anim';

export type LightName = 'cool' | 'warm' | 'red' | 'teal' | 'violet' | 'amber' | 'redroom' | 'gold' | 'moon';
export type Shot = {s: number; fx: number; fy: number; rot: number; light: LightName};
export type CamKey = {t: number; shot: Shot};

// cahaya: warna kunci, posisi sumber (0..1 layar), intensitas; rim presenter (2 warna)
export const LIGHTS: Record<LightName, {c: string; x: number; y: number; k: number; rim: [string, string]}> = {
  cool: {c: '#6FA8DC', x: 0.5, y: 0.08, k: 0.42, rim: ['#DCEBFF', '#2EC4B6']},
  warm: {c: '#FFB866', x: 0.08, y: 0.2, k: 0.4, rim: ['#FFE2B8', '#FFB866']},
  red: {c: '#E5484D', x: 0.95, y: 0.9, k: 0.42, rim: ['#FFD0D0', '#E5484D']},
  teal: {c: '#2EC4B6', x: 0.95, y: 0.35, k: 0.36, rim: ['#D8FFF8', '#2EC4B6']},
  violet: {c: '#C04FD8', x: 0.85, y: 0.12, k: 0.4, rim: ['#F4DCFF', '#FF4FA8']},
  // ruangan papan gabus (reff)
  amber: {c: '#FFB866', x: 0.22, y: 0.18, k: 0.55, rim: ['#FFE2B8', '#FFB866']},
  redroom: {c: '#E0283A', x: 0.85, y: 0.6, k: 0.5, rim: ['#FFD0D0', '#E0283A']},
  gold: {c: '#FFD27A', x: 0.5, y: 0.05, k: 0.5, rim: ['#FFF0C8', '#FFD27A']},
  moon: {c: '#6F8FD8', x: 0.9, y: 0.1, k: 0.4, rim: ['#DCE6FF', '#6F8FD8']},
};

const W: Omit<Shot, 'light'> = {s: 1, fx: 540, fy: 960, rot: 0};
// shot panggung presenter (fy dijaga supaya kartu tidak terlalu masuk zona caption; scrim menutup sisanya)
const P = {
  wide: {s: 1.02, fx: 540, fy: 950, rot: 0},
  card: {s: 1.11, fx: 540, fy: 900, rot: -1.1},
  pres: {s: 1.13, fx: 540, fy: 1070, rot: 0.9},
  up: {s: 1.07, fx: 540, fy: 875, rot: 0},
  diagL: {s: 1.09, fx: 526, fy: 935, rot: 1.8},
  diagR: {s: 1.09, fx: 556, fy: 925, rot: -1.9},
};
const START_SHOTS = [P.card, P.up, P.diagL, P.wide, P.diagR];
const MID_SHOTS = [P.pres, P.wide, P.diagR, P.pres, P.card, P.diagL];
const LIGHT_CYCLE: LightName[] = ['cool', 'warm', 'teal', 'red', 'cool', 'warm', 'red', 'teal'];
// cahaya khusus per scene (18+ = ungu-pink, subuh = hangat, medis = dingin/teal, emosi = merah)
const SCENE_LIGHT: Record<number, LightName> = {1: 'violet', 6: 'violet', 7: 'warm', 8: 'teal', 9: 'cool', 14: 'teal', 17: 'cool', 18: 'violet', 22: 'violet', 23: 'cool', 26: 'red'};

// shot reff per jenis adegan (4 per baris, tiap beat)
const R: Record<string, Array<[Omit<Shot, 'light'>, LightName]>> = {
  board: [[{s: 1.0, fx: 540, fy: 960, rot: 0}, 'amber'], [{s: 1.2, fx: 540, fy: 900, rot: -1.2}, 'redroom'], [{s: 1.32, fx: 400, fy: 820, rot: 1.2}, 'gold'], [{s: 1.16, fx: 660, fy: 1100, rot: -0.6}, 'moon']],
  tear: [[{s: 1.0, fx: 540, fy: 640, rot: 0}, 'amber'], [{s: 1.08, fx: 540, fy: 960, rot: 0}, 'gold'], [{s: 1.22, fx: 540, fy: 1000, rot: -1}, 'redroom'], [{s: 1.34, fx: 560, fy: 1020, rot: -2}, 'redroom']],
  slam: [[{s: 1.0, fx: 540, fy: 1080, rot: 0}, 'redroom'], [{s: 1.18, fx: 540, fy: 1130, rot: 1.4}, 'amber'], [{s: 1.06, fx: 520, fy: 1040, rot: -1}, 'redroom'], [{s: 1.26, fx: 560, fy: 1160, rot: 1.8}, 'moon']],
  heart: [[{s: 1.0, fx: 540, fy: 1000, rot: 0}, 'amber'], [{s: 1.12, fx: 540, fy: 960, rot: -1}, 'redroom'], [{s: 1.24, fx: 540, fy: 1100, rot: -1.6}, 'redroom'], [{s: 1.34, fx: 540, fy: 1180, rot: 0.8}, 'gold']],
};

const presenterSecs = ['bait1', 'bait2', 'bridge'];
export const CAM_KEYS: CamKey[] = (() => {
  const keys: CamKey[] = [{t: -1, shot: {...W, light: 'cool'}}];
  let si = 0, mi = 0, li = 0;
  for (const sc of SCENES) {
    if (presenterSecs.includes(sc.sec)) {
      keys.push({t: sc.start, shot: {...START_SHOTS[si++ % START_SHOTS.length], light: SCENE_LIGHT[sc.no] ?? LIGHT_CYCLE[li++ % LIGHT_CYCLE.length]}});
      const grid = sc.sec === 'bridge' ? BEATS : [...DOWNBEATS, ...DOWNBEATS.map((d) => d + 1.6)].sort((a, b) => a - b);
      for (const g of grid) {
        if (g > sc.start + 0.5 && g < sc.end - 0.3) keys.push({t: g, shot: {...MID_SHOTS[mi++ % MID_SHOTS.length], light: LIGHT_CYCLE[li++ % LIGHT_CYCLE.length]}});
      }
    } else if (sc.sec.startsWith('reff')) {
      const idx = SCENES.filter((s) => s.sec === sc.sec).indexOf(sc);
      const kind = ['board', 'tear', 'slam', 'heart'][idx];
      if (sc.sec === 'reff3' && kind === 'heart') { keys.push({t: sc.start, shot: {...W, light: 'redroom'}}); continue; } // finale: kamera sendiri
      R[kind].forEach(([shot, light], k) => { const t = sc.start + k * 0.8; if (t < sc.end - 0.1) keys.push({t, shot: {...shot, light}}); });
    } else if (sc.sec === 'interlude') {
      // papan reff 2 dilihat dari jauh: tilt naik-turun + lampu ganti tiap downbeat (pull-out diatur InterludeScene)
      DOWNBEATS.filter((d) => d >= 77.03 && d < 86.6).forEach((d, k) =>
        keys.push({t: d, shot: {s: 1 + (k % 2) * 0.06, fx: 540 + (k % 3 - 1) * 60, fy: k % 2 ? 1040 : 880, rot: (k % 2 ? 1 : -1) * 0.8, light: (['amber', 'redroom', 'gold', 'moon'] as LightName[])[k % 4]}}));
      keys.push({t: 86.63, shot: {...W, light: 'cool'}});
    }
  }
  // sebelum transisi "ketarik ke papan gabus": kamera kembali wide supaya kartu menyusut ke pusat papan
  for (const t of [25.13, 63.53, 101.93]) keys.push({t, shot: {...W, light: 'amber'}});
  return keys.sort((a, b) => a.t - b.t);
})();

const hexRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mixHex = (a: string, b: string, k: number) => {
  const A = hexRgb(a), B = hexRgb(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};

export type CamState = {s: number; fx: number; fy: number; rot: number; light: LightName; prevLight: LightName; lk: number; rim: [string, string]};
export const camAt = (T: number): CamState => {
  let i = 0;
  for (let k = 0; k < CAM_KEYS.length; k++) if (CAM_KEYS[k].t <= T) i = k;
  const cur = CAM_KEYS[i].shot, prev = CAM_KEYS[Math.max(0, i - 1)].shot;
  const u = eout(lin(T, CAM_KEYS[i].t, CAM_KEYS[i].t + 0.45));
  const m = (a: number, b: number) => a + (b - a) * u;
  const drift = 1 + 0.012 * Math.min(2.5, Math.max(0, T - CAM_KEYS[i].t - 0.45));
  const L0 = LIGHTS[prev.light], L1 = LIGHTS[cur.light];
  return {
    s: m(prev.s, cur.s) * drift, fx: m(prev.fx, cur.fx), fy: m(prev.fy, cur.fy), rot: m(prev.rot, cur.rot),
    light: cur.light, prevLight: prev.light, lk: u,
    rim: [mixHex(L0.rim[0], L1.rim[0], u), mixHex(L0.rim[1], L1.rim[1], u)],
  };
};
// transform CSS: titik fokus (fx,fy) dibawa ke pusat layar, lalu zoom + roll
export const camCss = (c: {s: number; fx: number; fy: number; rot: number}, par = 1) => {
  const s = 1 + (c.s - 1) * par, fx = 540 + (c.fx - 540) * par, fy = 960 + (c.fy - 960) * par;
  return `translate(540px, 960px) rotate(${c.rot * par}deg) scale(${s}) translate(${-fx}px, ${-fy}px)`;
};
