import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {BatGesture, BatteryMascot} from './components/BatteryMascot';
import {FlatCharacter} from './components/FlatCharacter';
import {FlatFemale} from './components/FlatFemale';
import {EXPR} from './components/flatFace';
import {POSES_F, POSES_M} from './components/poses';
import {BlurLaptop, KIT} from './components/PoseKit';
import {PoseFn, pose} from './components/rigCore';
import {BedBlanket, BedEdge, BedHead, CakeTable, DeskFront, DoorFrameP, GlassPanel, SofaBack, SofaFront} from './illustrations/furniture';
import {StickerLabel} from './illustrations/base';
import {HusbandPhone, WeddingCake} from './illustrations/hand';
import {FONT} from './fonts';
import {STK, TONE} from './theme';
import type {Phase} from './timeline';

type Row = {n: string; fem?: boolean; ph: Phase; no: string; e: string; t: number; k: number; o?: Record<string, number>; s?: number; dx?: number; dy?: number; bed?: boolean; Back?: React.FC<{f: number}>; Front?: React.FC<{f: number}>; anim?: (t: number) => number};
const loop = (p: number, h = 0.25) => (t: number) => { const u = (t % p) / p; return u < h ? 0 : u > 1 - h ? 1 : (u - h) / (1 - 2 * h); };
export const ROWS: Row[] = [
  {n: 'standing_at_altar_phone_in_pocket', ph: 'A', no: '1', e: 'altar_awkward_smile', t: 20, k: 0, anim: loop(90)},
  {n: 'glancing_at_buzzing_phone_by_cake', ph: 'A', no: '2', e: 'cake_side_glance', t: 20, k: 0.8, s: 0.92, dx: -30, anim: loop(80), Front: ({f}) => <g transform="translate(90,0)"><CakeTable w={620} /><g transform="translate(168,-44)"><WeddingCake s={0.66} f={f} /></g><g transform="translate(6,-52) rotate(80) scale(1,.9)"><HusbandPhone w={92} h={164} f={f} buzz={1} /></g></g>},
  {n: 'thumbs_up_confident_promise', ph: 'A', no: '3', e: 'cocky_sure', t: 20, k: 1, dx: -8},
  {n: 'sinking_into_new_sofa_phone', ph: 'B', no: '4', e: 'sofa_drained', t: 24, k: 1, s: 0.94, Back: () => <g><SofaBack w={700} /><SofaFront w={700} dip={1} /></g>},
  {n: 'showing_status_card', ph: 'B', no: '5', e: 'dont_care_flat', t: 20, k: 0.55, dx: 24, s: 0.86, anim: loop(100)},
  {n: 'carrying_phone_through_doorway', ph: 'B', no: '6', e: 'pulled_in_glow', t: 11, k: 1, s: 0.9, dx: -10},
  {n: 'grinning_scrolling_at_desk', ph: 'C', no: '7', e: 'midnight_grin', t: 32, k: 1, s: 0.86, dx: -34, Front: ({f}) => <g><DeskFront w={760} dx={50} /><g transform="translate(262,-46)"><BlurLaptop s={0.86} f={f} /></g></g>},
  {n: 'hunched_under_heavy_sticker', ph: 'C', no: '8', e: 'crushed_load', t: 30, k: 1, s: 0.88, anim: loop(80, 0.1)},
  {n: 'turning_laptop_away_hood_up', ph: 'C', no: '9', e: 'guarded_glare', t: 30, k: 1, s: 0.84, dx: -30, anim: loop(80), Front: ({f}) => <g><DeskFront w={760} dx={50} /><g transform="translate(300,-46)"><BlurLaptop s={0.86} f={f} away={0.86} /></g></g>},
  {n: 'snapping_back_at_door', ph: 'C', no: '10', e: 'barking_mad', t: 30, k: 1, dx: 30, anim: loop(70, 0.3)},
  {n: 'hiding_folder_behind_back', ph: 'C', no: '11', e: 'hiding_tense', t: 6, k: 1, dx: -34, s: 0.92},
  {n: 'sitting_edge_of_bed_unsure', ph: 'D', no: '12', e: 'bedside_unsure', t: 30, k: 1, anim: loop(120), Back: () => <BedEdge w={760} />},
  {n: 'watching_gauge_expectantly', ph: 'D', no: '13', e: 'gauge_hopeful', t: 12, k: 1},
  {n: 'staring_at_flipped_gauge', ph: 'D', no: '14', e: 'gauge_stunned', t: 24, k: 1, anim: loop(80)},
  {n: 'swiping_fast_new_videos', ph: 'D', no: '15', e: 'swipe_hooked', t: 14, k: 1, Back: () => <BedEdge w={760} />},
  {n: 'lying_back_hand_on_forehead', ph: 'D', no: '16', e: 'ceiling_frustrated', t: 24, k: 1, bed: true, dy: -40},
  {n: 'lying_beside_wife_mind_drifting', ph: 'D', no: '17', e: 'drifted_empty', t: 24, k: 1, bed: true, dy: -40},
  {n: 'shrugging_just_watching', ph: 'E', no: '20', e: 'brush_off', t: 2, k: 1},
  {n: 'crossing_out_belief_sticker', ph: 'F', no: '24', e: 'waking_up_aware', t: 20, k: 0.72, s: 0.88, anim: loop(80, 0.15)},
  {n: 'holding_clean_phone_at_dawn', ph: 'F', no: '26', e: 'dawn_hopeful', t: 20, k: 1, s: 0.94, dx: 30},
  {n: 'smiling_in_bridal_veil', fem: true, ph: 'A', no: '1', e: 'bridal_glow', t: 20, k: 1},
  {n: 'cutting_cake_happy', fem: true, ph: 'A', no: '2', e: 'cake_joy', t: 20, k: 0.8, dx: 54, s: 0.94, anim: (t) => 0.5 + 0.5 * Math.sin(t * 0.18), Front: ({f}) => <g transform="translate(-130,0)"><CakeTable w={560} /><g transform="translate(-122,-44)"><WeddingCake s={0.7} f={f} cut={0.6} /></g></g>},
  {n: 'clasped_hands_trusting', fem: true, ph: 'A', no: '3', e: 'trusting_bride', t: 14, k: 1},
  {n: 'asleep_seen_through_door', fem: true, ph: 'C', no: '7', e: 'asleep_soft', t: 20, k: 1, bed: true, dy: -30},
  {n: 'asking_at_doorway', fem: true, ph: 'C', no: '10', e: 'door_concern', t: 8, k: 0, anim: loop(90), Back: () => <DoorFrameP w={420} h={860} hole="#2E3A4C" />, dx: 0, s: 0.92},
  {n: 'thinking_he_is_tired', fem: true, ph: 'C', no: '11', e: 'understanding_soft', t: 20, k: 1},
  {n: 'reaching_hand_on_bed', fem: true, ph: 'D', no: '16-17', e: 'bed_confused', t: 20, k: 1, bed: true, dx: -40, dy: -60, anim: loop(100)},
  {n: 'standing_with_closed_umbrella', fem: true, ph: 'E', no: '18-19', e: 'umbrella_sad', t: 20, k: 0.8, anim: loop(120)},
  {n: 'hand_on_glowing_cracked_heart', fem: true, ph: 'E', no: '20', e: 'heart_wounded', t: 30, k: 1, anim: loop(90)},
  {n: 'looking_at_rain_glass_reflection', fem: true, ph: 'E', no: '21', e: 'mirror_doubt', t: 20, k: 1, dx: -50, s: 0.94, Back: ({f}) => <g transform="translate(270,0)"><GlassPanel w={330} h={880} f={f} id="shgl" /></g>},
  {n: 'holding_definition_card', fem: true, ph: 'E', no: '22', e: 'card_quiet', t: 20, k: 1},
  {n: 'pointing_at_herself_self_blame', fem: true, ph: 'E', no: '23', e: 'self_blame', t: 20, k: 0, anim: loop(110)},
  {n: 'standing_firm_holding_phone', fem: true, ph: 'F', no: '25', e: 'stand_firm', t: 20, k: 1, dx: 10},
  {n: 'watching_sunrise_beside_husband', fem: true, ph: 'F', no: '26', e: 'sunrise_calm', t: 20, k: 1},
];
const Panel: React.FC<{x: number; y: number; w: number; h: number; ph: Phase; children?: React.ReactNode; id: string}> = ({x, y, w, h, ph, children, id}) => (
  <g transform={`translate(${x},${y})`}>
    <defs><radialGradient id={id} cx="50%" cy="42%" r="75%"><stop offset="0" stopColor={TONE[ph].a} /><stop offset="1" stopColor={TONE[ph].b} /></radialGradient><clipPath id={`${id}k`}><rect width={w} height={h} rx={28} /></clipPath></defs>
    <rect width={w} height={h} rx={28} fill={`url(#${id})`} /><g clipPath={`url(#${id}k)`}><ellipse cx={w / 2} cy={h * 0.88} rx={w * 0.42} ry={h * 0.055} fill={TONE[ph].rim} opacity={0.17} />{children}</g>
  </g>
);
const T: React.FC<{x: number; y: number; s: number; c?: string; a?: 'start' | 'middle'; children: React.ReactNode; w?: number}> = ({x, y, s, c = '#F3EFE4', a = 'start', children, w = 800}) => <text x={x} y={y} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} textAnchor={a}>{children}</text>;
export const PoseCell: React.FC<{r: Row; w: number; h: number; f?: number}> = ({r, w, h, f}) => {
  const t = f ?? r.t, k = f !== undefined && r.anim ? r.anim(f) : r.k, sc = (h / 1000) * (r.s ?? 1) * 0.92, wed = r.ph === 'A', tone = TONE[r.ph];
  const pf = (r.fem ? POSES_F : POSES_M)[r.n], Rig = (r.fem ? FlatFemale : FlatCharacter) as React.FC<any>;
  const el = (layer?: 'under' | 'over') => <Rig f={t + 200} x={0} y={0} poses={[[200, pf]]} k={() => k} expr={[[0, r.e]]} cos={r.fem ? (wed ? 'gown' : 'dress') : wed ? 'beskap' : 'hoodie'} rim={tone.rim} glow={r.bed ? undefined : tone.glow} shadow={r.bed || r.Back ? 0 : 1} seed={r.fem ? 5 : 2} layer={layer} slots={(j: any) => KIT[r.n](j, t, k, r.o)} />;
  return (
    <g transform={`translate(${w / 2 + (r.dx ?? 0)},${h * 0.9 - 206 * sc + (r.dy ?? 0)}) scale(${sc})`}>
      {r.Back ? <r.Back f={t} /> : null}{r.bed ? <g transform={r.fem ? 'translate(0,24)' : undefined}><BedHead w={860} pillows={[0]} /></g> : null}
      {r.bed ? <>{el('under')}<BedBlanket w={900} f={t} humps={[0]} />{el('over')}</> : el()}
      {r.Front ? <r.Front f={t} /> : null}
    </g>
  );
};
const HERO: PoseFn = (t) => pose({L: {x: -140, y: -20, a: 180, s: 'fist', z: 0}, R: {x: 140, y: -20 + Math.sin(t * 0.05), a: 180, s: 'fist', z: 0}});
const HEROF: PoseFn = () => pose({L: {x: -98, y: -8, a: 176, s: 'fist', z: 0}, R: {x: 98, y: -8, a: 184, s: 'fist', z: 0}, ll: {f: [-32, 180], dir: -0.4}, rl: {f: [32, 180], dir: 0.4}});
export const SHEET_W = 2940, SHEET_H = 5256;
const M_EXP = Object.keys(EXPR).slice(0, 20), F_EXP = Object.keys(EXPR).slice(20);
export const CharacterSheet: React.FC = () => {
  const cols = 7, gw = 398, gh = 566, x0 = 40;
  const bats: [BatGesture, number, number, string][] = [['idle', 12, 0.08, 'idle: ngetuk casing'], ['wave', 14, 0.37, 'wave: tiap ganti fase'], ['cover', 14, 0.62, 'cover: momen berat, dua tangan'], ['thumb', 40, 1, 'thumb: frame terakhir']];
  const men = ROWS.filter((r) => !r.fem), wom = ROWS.filter((r) => r.fem), gy1 = 2330, gy2 = gy1 + 3 * gh + 74;
  const grid = (rows: Row[], gy: number, p: string) => rows.map((r, i) => { const x = x0 + (i % cols) * (gw + 12), y = gy + 14 + Math.floor(i / cols) * gh, h = gh - 58; return (
    <g key={r.n}><Panel x={x} y={y} w={gw} h={h} ph={r.ph} id={`${p}${i}`}><PoseCell r={r} w={gw} h={h} /></Panel><StickerLabel text={r.no} x={x + 34 + r.no.length * 9} y={y + 40} size={28} color={[STK.kuning, STK.oranye, STK.hijau, STK.pink, STK.biru, STK.ungu]['ABCDEF'.indexOf(r.ph)]} /><T x={x + gw / 2} y={y + h + 29} s={19} a="middle" c="#C9D0EA" w={700}>{r.n}</T></g>); });
  const heroes: [string, Phase, React.ReactNode][] = [
    ['SUAMI: beskap pengantin (kalimat 1-3)', 'A', <FlatCharacter key="a" f={40} x={280} y={690} s={0.96} poses={[[0, HERO]]} expr={[[0, 'dawn_hopeful']]} cos="beskap" rim={TONE.A.rim} glow={TONE.A.glow} shadow={1} seed={2} />],
    ['ISTRI: kebaya gaun + selendang (1-3)', 'A', <FlatFemale key="b" f={40} x={280} y={690} s={0.96} poses={[[0, HEROF]]} expr={[[0, 'bridal_glow']]} cos="gown" rim={TONE.A.rim} glow={TONE.A.glow} shadow={1} />],
    ['SUAMI: hoodie navy #1F2747 (4-26)', 'B', <FlatCharacter key="c" f={61} x={280} y={690} s={0.96} poses={[[0, HERO]]} expr={[[0, 'dawn_hopeful']]} rim={TONE.B.rim} glow={TONE.B.glow} shadow={1} seed={3} />],
    ['ISTRI: dress kuning #F2C14E (4-26)', 'E', <FlatFemale key="d" f={61} x={280} y={690} s={0.96} poses={[[0, HEROF]]} expr={[[0, 'trusting_bride']]} rim={TONE.E.rim} glow={TONE.E.glow} shadow={1} />],
  ];
  return (
    <AbsoluteFill style={{background: '#0A0C16'}}>
      <svg width={SHEET_W} height={SHEET_H}>
        <T x={40} y={78} s={52} w={900}>SUAMI + ISTRI · gaya flat referensi · 2 kostum</T>
        <T x={40} y={126} s={30} c="#A9B4D8" w={700}>Outline tinta tebal, shading 1-2 tone, pipi merah. Kiri = 1 frame referensi, cuma pembanding gaya (karakternya nggak dipakai).</T>
        <foreignObject x={40} y={160} width={500} height={900}><Img src={staticFile('ref/ref_couple_crop.jpg')} style={{width: 500, height: 900, objectFit: 'contain', borderRadius: 28, background: '#1B0F18'}} /></foreignObject><T x={290} y={1104} s={26} a="middle" c="#A9B4D8">REFERENSI</T>
        {heroes.map(([l, p, n], i) => <g key={l}><Panel x={568 + i * 585} y={160} w={560} h={900} ph={p} id={`h${i}`}>{n}</Panel><T x={848 + i * 585} y={1104} s={26} a="middle" c="#A9B4D8">{l}</T></g>)}
        <T x={40} y={1186} s={40} w={900}>MASKOT BATERAI BERTANGAN</T>
        {bats.map(([g, gt, p, l], i) => <g key={g}><Panel x={x0 + i * 719} y={1212} w={700} h={330} ph="D" id={`b${i}`}><g transform="translate(340,206) scale(1.4)"><BatteryMascot f={60 + i * 9} pct={p} g={g} gt={gt} x={0} y={0} /></g></Panel><T x={x0 + i * 719 + 350} y={1584} s={27} a="middle" c="#A9B4D8">{l}</T></g>)}
        <T x={40} y={1660} s={40} w={900}>{`${M_EXP.length + F_EXP.length} EKSPRESI BARU`}</T>
        {[...M_EXP, ...F_EXP].map((e, i) => { const fem = i >= 20, n = fem ? i - 20 : i, per = fem ? 18 : 20, cw = 2860 / (per / 2), row = Math.floor(n / (per / 2)), c = n % (per / 2), x = 40 + c * cw, y = 1684 + (fem ? 300 : 0) + row * 150, p = 'ABCDEF'[i % 6] as Phase, w = cw - 10; const R = (fem ? FlatFemale : FlatCharacter) as React.FC<any>; return (
          <g key={e}><Panel x={x} y={y} w={w} h={140} ph={p} id={`e${i}`}><R f={300} x={74} y={fem ? 208 : 218} s={0.36} poses={[[0, fem ? HEROF : HERO]]} expr={[[0, e]]} rim={TONE[p].rim} seed={2} /><T x={150} y={78} s={fem ? 15 : 13} c="#F3EFE4" w={700}>{e.split('_')[0]}</T><T x={150} y={98} s={fem ? 15 : 13} c="#F3EFE4" w={700}>{e.split('_').slice(1).join('_')}</T></Panel></g>); })}
        <T x={40} y={gy1 - 12} s={40} w={900}>20 POSE BARU SUAMI (pemeran utama) · angka = nomor kalimat</T>{grid(men, gy1, 'm')}
        <T x={40} y={gy2 - 12} s={40} w={900}>14 POSE BARU ISTRI (pendukung)</T>{grid(wom, gy2, 'w')}
      </svg>
    </AbsoluteFill>
  );
};
/** grid gerak semua pose (preview/pose_motion.mp4) */
export const PoseMotion: React.FC = () => {
  const f = useCurrentFrame(); const w = 308, h = 420;
  return <AbsoluteFill style={{background: '#0A0C16'}}><svg width={2156} height={2150}>{ROWS.map((r, i) => <Panel key={r.n} x={(i % 7) * w + 3} y={Math.floor(i / 7) * 430 + 3} w={w - 6} h={h} ph={r.ph} id={`q${i}`}><PoseCell r={{...r, s: (r.s ?? 1) * 0.82, dx: (r.dx ?? 0) * 0.76, dy: (r.dy ?? 0) * 0.8}} w={w - 6} h={h} f={f} /></Panel>)}</svg></AbsoluteFill>;
};
