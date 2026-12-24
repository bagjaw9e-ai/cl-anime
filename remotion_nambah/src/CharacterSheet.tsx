import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {BatteryMascot, BatGesture} from './components/BatteryMascot';
import {FlatCharacter, PoseFn, pose} from './components/FlatCharacter';
import {EXPR} from './components/flatFace';
import {POSES} from './components/flatPoses';
import {Glass, KIT, SeatBench, SeatCurb, SeatHood, SeatSand} from './components/PoseKit';
import {StickerLabel} from './illustrations/props';
import {FONT} from './fonts';
import {C, STK} from './theme';

export const TONE: Record<string, {a: string; b: string; rim: string; glow: string}> = {
  A: {a: '#26376E', b: '#0B1130', rim: '#8FB4FF', glow: '#7FA6FF'}, B: {a: '#5B2450', b: '#1A0A22', rim: '#FF9EC4', glow: '#FF8FC0'}, C: {a: '#6A4526', b: '#1D110B', rim: '#FFC27A', glow: '#FFB45E'},
  D: {a: '#8A6420', b: '#271808', rim: '#FFE08A', glow: '#FFD25E'}, E: {a: '#1C5561', b: '#07161F', rim: '#8FF0EA', glow: '#6FD8E0'},
};
type Row = {n: string; ph: string; no: number; e: string; t: number; k: number; o?: Record<string, number>; s?: number; dx?: number; seat?: React.FC; e2?: string; anim?: (t: number) => number};
const loop = (p: number, h = 0.25) => (t: number) => { const u = (t % p) / p; return u < h ? 0 : u > 1 - h ? 1 : (u - h) / (1 - 2 * h); };
export const ROWS: Row[] = [
  {n: 'slumped_on_bench_thumb_swiping', ph: 'A', no: 1, e: 'tired_but_scrolling', t: 14, k: 1, seat: SeatBench, s: 0.94},
  {n: 'holding_brain_model_up', ph: 'A', no: 2, dx: -30, e: 'gear_thinking', t: 30, k: 1, s: 0.86},
  {n: 'sitting_on_car_hood_yawning', ph: 'B', no: 3, e: 'giant_yawn', t: 36, k: 1, seat: SeatHood},
  {n: 'looking_between_two_indicators', ph: 'B', no: 4, e: 'torn_puzzled', t: 20, k: 1, anim: (t) => 0.5 - 0.5 * Math.cos((t / 45) * Math.PI * 2)},
  {n: 'catching_dopamine_badge', ph: 'B', no: 5, e: 'starstruck_shock', t: 20, k: 1, anim: (t) => Math.min(1, (t % 90) / 14)},
  {n: 'tapping_two_gauges', ph: 'B', no: 6, e: 'gauge_frustrated', t: 17, k: 1, s: 0.78},
  {n: 'swiping_card_carousel', ph: 'B', no: 7, e: 'heart_hooked', t: 20, k: 0.42, anim: loop(30)},
  {n: 'leaning_back_head_turned_to_phone', ph: 'B', no: 8, e: 'drained_curious', t: 20, k: 1, s: 0.86, dx: 20, seat: Glass},
  {n: 'searching_with_magnifier', ph: 'B', no: 9, e: 'obsessive_focus', t: 25, k: 1, s: 0.86, dx: -46},
  {n: 'sitting_on_curb_hood_up', ph: 'C', no: 10, e: 'heavy_guilt', t: 60, k: 0.8, s: 0.94, seat: SeatCurb},
  {n: 'crossing_fingers_promising', ph: 'C', no: 11, e: 'awkward_promise', t: 20, k: 1},
  {n: 'unlocking_phone_again', ph: 'C', no: 12, e: 'tempted_glance', t: 20, k: 0.9, anim: loop(40)},
  {n: 'flipping_round_cards', ph: 'C', no: 13, e: 'worn_out', t: 20, k: 1, o: {n: 3}, anim: loop(45)},
  {n: 'buried_under_stickers', ph: 'C', no: 14, e: 'squashed_overwhelmed', t: 60, k: 0.85, s: 0.8, anim: (t) => Math.min(1, t / 60)},
  {n: 'stepping_onto_glowing_path', ph: 'D', no: 15, e: 'relieved_sure', t: 20, k: 0.5, anim: loop(60)},
  {n: 'walking_in_circle_footprints', ph: 'E', no: 16, e: 'listless', t: 13, k: 1},
  {n: 'repeating_same_gesture', ph: 'E', no: 17, e: 'blank_loop', t: 20, k: 0.5, seat: SeatSand, anim: (t) => t / 45},
  {n: 'walking_toward_exit_sign', ph: 'E', no: 18, e: 'dragged_hypnotized', t: 12, k: 1, s: 0.9, dx: -20},
  {n: 'holding_controller_hand_moves_first', ph: 'E', no: 19, e: 'smug_in_control', t: 20, k: 0.52, s: 0.86, anim: loop(80)},
  {n: 'hiding_face_behind_phone', ph: 'E', no: 20, e: 'avoiding', t: 20, k: 1, anim: loop(80)},
  {n: 'sitting_alone_on_sand', ph: 'E', no: 21, e: 'lonely_pensive', t: 20, k: 1, seat: SeatSand},
];
const Panel: React.FC<{x: number; y: number; w: number; h: number; ph: string; children?: React.ReactNode; id: string}> = ({x, y, w, h, ph, children, id}) => (
  <g transform={`translate(${x},${y})`}>
    <defs><radialGradient id={id} cx="50%" cy="42%" r="75%"><stop offset="0" stopColor={TONE[ph].a} /><stop offset="1" stopColor={TONE[ph].b} /></radialGradient><clipPath id={`${id}k`}><rect width={w} height={h} rx={28} /></clipPath></defs>
    <rect width={w} height={h} rx={28} fill={`url(#${id})`} />
    <g clipPath={`url(#${id}k)`}><ellipse cx={w / 2} cy={h * 0.87} rx={w * 0.42} ry={h * 0.06} fill={TONE[ph].rim} opacity={0.16} />{children}</g>
  </g>
);
const T: React.FC<{x: number; y: number; s: number; c?: string; a?: 'start' | 'middle'; children: React.ReactNode; w?: number}> = ({x, y, s, c = '#F3EFE4', a = 'start', children, w = 800}) => <text x={x} y={y} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} textAnchor={a}>{children}</text>;

export const PoseCell: React.FC<{r: Row; w: number; h: number; f?: number}> = ({r, w, h, f}) => {
  const t = f ?? r.t, k = f !== undefined && r.anim ? r.anim(f) : r.k, sc = (h / 1000) * (r.s ?? 1) * 0.92;
  const Seat = r.seat; const o = r.o;
  return (
    <g transform={`translate(${w / 2 + (r.dx ?? 0)},${h * 0.9 - 206 * sc}) scale(${sc})`}>
      {Seat ? <Seat /> : null}
      <FlatCharacter f={t + 200} x={0} y={0} poses={[[200, POSES[r.n] as PoseFn]]} k={() => k} expr={[[0, r.e]]} rim={TONE[r.ph].rim} glow={TONE[r.ph].glow} shadow={Seat ? 0 : 1} seed={r.no}
        slots={(j) => KIT[r.n](j, t, k, o)} />
    </g>
  );
};
const HERO: PoseFn = (t) => pose({L: {x: -140, y: -20, a: 180, s: 'fist', z: 0}, R: {x: 140, y: -20 + Math.sin(t * 0.05), a: 180, s: 'fist', z: 0}});
export const SHEET_W = 2940, SHEET_H = 3990;
export const CharacterSheet: React.FC = () => {
  const cols = 7, gw = 398, gh = 546, x0 = 40, gy = 2226;
  const exprs = Object.keys(EXPR);
  const bats: [BatGesture, number, number, string][] = [['idle', 12, 0.08, 'idle: ngetuk casing'], ['wave', 14, 0.37, 'wave: tiap ganti fase'], ['facepalm', 13, 0.55, 'facepalm: momen berat'], ['thumb', 40, 1, 'thumb: frame terakhir']];
  return (
    <AbsoluteFill style={{background: '#0A0C16'}}>
      <svg width={SHEET_W} height={SHEET_H}>
        <T x={40} y={78} s={52} w={900}>KARAKTER PRIA · gaya flat referensi · hoodie navy #1F2747</T>
        <T x={40} y={126} s={30} c="#A9B4D8" w={700}>Rig digambar ulang: outline tinta tebal, 1-2 tone, pipi merah, gelang manik kayu di tangan kanan. Kiri = 1 frame referensi (hanya pembanding gaya).</T>
        <foreignObject x={40} y={160} width={600} height={900}><Img src={staticFile('ref/ref_char.jpg')} style={{width: 600, height: 900, objectFit: 'cover', borderRadius: 28}} /></foreignObject>
        <T x={340} y={1104} s={28} a="middle" c="#A9B4D8">REFERENSI</T>
        {[['A', 'calm_ready', 1, 0], ['C', 'hopeful_look', 1, 0], ['E', 'heavy_guilt', 1, 1]].map(([ph, e, l, hood], i) => (
          <g key={i}><Panel x={670 + i * 752} y={160} w={722} h={900} ph={ph as string} id={`h${i}`}>
            <FlatCharacter f={40 + i * 21} x={361} y={680} s={0.96} poses={[[0, (t) => ({...HERO(t, 1), hood: hood as number, turn: i === 1 ? 0.7 : 0})]]} expr={[[0, e as string]]} rim={TONE[ph as string].rim} glow={TONE[ph as string].glow} shadow={1} lit={l as 1} seed={i + 2} />
          </Panel><T x={1031 + i * 752} y={1104} s={28} a="middle" c="#A9B4D8">{['KITA: depan', 'KITA: noleh', 'KITA: tudung dipakai'][i]}</T></g>
        ))}
        <T x={40} y={1186} s={40} w={900}>MASKOT BATERAI BERTANGAN</T>
        {bats.map(([g, gt, p, l], i) => <g key={g}><Panel x={x0 + i * 719} y={1212} w={700} h={330} ph="B" id={`b${i}`}><g transform="translate(330,200) scale(1.42)"><BatteryMascot f={60 + i * 9} pct={p} g={g} gt={gt} x={0} y={0} /></g></Panel><T x={x0 + i * 719 + 350} y={1584} s={27} a="middle" c="#A9B4D8">{l}</T></g>)}
        <T x={40} y={1660} s={40} w={900}>{`${exprs.length} EKSPRESI BARU`}</T>
        {exprs.map((e, i) => { const c = 12, w = 232, x = 40 + (i % c) * 239, y = 1684 + Math.floor(i / c) * 248; return (
          <g key={e}><Panel x={x} y={y} w={w} h={208} ph={'ABCDE'[i % 5]} id={`e${i}`}><FlatCharacter f={300} x={w / 2} y={318} s={0.5} poses={[[0, HERO]]} expr={[[0, e]]} rim={TONE['ABCDE'[i % 5]].rim} seed={2} /></Panel><T x={x + w / 2} y={y + 232} s={18} a="middle" c="#C9D0EA" w={700}>{e}</T></g>); })}
        <T x={40} y={gy - 14} s={40} w={900}>21 POSE BARU · 0 bentrok dengan pose lama</T>
        {ROWS.map((r, i) => { const x = x0 + (i % cols) * (gw + 12), y = gy + 14 + Math.floor(i / cols) * (gh + 28); const h = gh - 30; return (
          <g key={r.n}><Panel x={x} y={y} w={gw} h={h} ph={r.ph} id={`p${i}`}><PoseCell r={r} w={gw} h={h} /></Panel><StickerLabel text={`${r.no}`} x={x + 44} y={y + 42} size={30} color={[STK.biru, STK.pink, STK.oranye, STK.kuning, STK.hijau]['ABCDE'.indexOf(r.ph)]} /><T x={x + gw / 2} y={y + h + 30} s={19} a="middle" c="#C9D0EA" w={700}>{r.n}</T></g>); })}
      </svg>
    </AbsoluteFill>
  );
};
/** grid gerak semua pose (preview/pose_motion.mp4) */
export const PoseMotion: React.FC = () => {
  const f = useCurrentFrame(); const w = 308, h = 420;
  return <AbsoluteFill style={{background: '#0A0C16'}}><svg width={2156} height={1290}>{ROWS.map((r, i) => <Panel key={r.n} x={(i % 7) * w + 3} y={Math.floor(i / 7) * 430 + 3} w={w - 6} h={h} ph={r.ph} id={`m${i}`}><PoseCell r={{...r, s: (r.s ?? 1) * 0.82}} w={w - 6} h={h} f={f} /></Panel>)}</svg></AbsoluteFill>;
};
export const _s = C;
