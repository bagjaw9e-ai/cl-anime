import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {BatGesture, BatteryMascot} from './components/BatteryMascot';
import {FlatCharacter} from './components/FlatCharacter';
import {FlatFemale} from './components/FlatFemale';
import {EXPR} from './components/flatFace';
import {POSES_F, POSES_M} from './components/poses';
import {KIT} from './components/PoseKit';
import {PoseFn, pose} from './components/rigCore';
import {BarStool, BigPillow, FamilySofaBack, FamilySofaSeat, MirrorEdge, PetalMattress, SlimBar} from './illustrations/furnish';
import {StickerLabel} from './illustrations/base';
import {SensorPhone, StickyNote} from './illustrations/props';
import {FONT} from './fonts';
import {STK, TONE} from './theme';
import type {Phase} from './timeline';

type Row = {n: string; fem?: boolean; ph: Phase; no: string; e: string; t: number; k: number; o?: Record<string, number>; s?: number; dx?: number; dy?: number; sock?: boolean; Back?: React.FC<{f: number}>; Front?: React.FC<{f: number}>; anim?: (t: number) => number};
const loop = (p: number, h = 0.25) => (t: number) => { const u = (t % p) / p; return u < h ? 0 : u > 1 - h ? 1 : (u - h) / (1 - 2 * h); };
const Bed: React.FC = () => <PetalMattress w={860} top={36} />;
const Bar: React.FC<{leg?: number}> = ({leg = 1}) => <SlimBar w={560} leg={leg} />;
export const ROWS: Row[] = [
  {n: 'eyes_on_phone_ignoring_helm', ph: 'A', no: '1', e: 'glued_to_screen', t: 20, k: 0.3, anim: loop(90)},
  {n: 'pushing_down_overflowing_bubble', ph: 'A', no: '2', e: 'bubble_panic', t: 20, k: 0.4, s: 0.74, anim: (t) => 0.5 + 0.5 * Math.sin(t * 0.2)},
  {n: 'glancing_at_glowing_pocket', ph: 'A', no: '3', e: 'pocket_sly_look', t: 6, k: 0.6, anim: loop(80), dx: 16},
  {n: 'pointing_at_rising_chart', ph: 'B', no: '4', e: 'chart_smug', t: 20, k: 0.8, anim: loop(80), dx: -26, s: 0.94},
  {n: 'lying_sideways_tabs_multiplying', ph: 'B', no: '5', e: 'tab_hypnosis', t: 14, k: 1, s: 0.86, dx: 70, dy: -70, sock: true, Back: () => <g transform="translate(-130,60)"><PetalMattress w={1100} top={20} front={140} /><BigPillow x={-290} y={-16} w={270} h={170} rot={4} /></g>},
  {n: 'eyeing_wife_with_phone_glow', ph: 'B', no: '6', e: 'cold_appraise', t: 24, k: 1, Back: Bed},
  {n: 'flicking_checklist_away', ph: 'B', no: '7', e: 'flick_indifferent', t: 14, k: 1, anim: loop(60), dx: -20},
  {n: 'red_faced_after_rejection', ph: 'B', no: '8', e: 'rejected_rage', t: 21, k: 1},
  {n: 'tapping_link_card', ph: 'C', no: '9', e: 'link_curious', t: 20, k: 0.6, dx: -26, anim: loop(50)},
  {n: 'waving_off_card_later', ph: 'C', no: '10', e: 'later_shrug_off', t: 22, k: 1, dx: 26},
  {n: 'walking_past_blank_face', ph: 'C', no: '11', e: 'hollow_home', t: 18, k: 1, sock: true},
  {n: 'hunched_on_bar_stool_phone', ph: 'D', no: '12', e: 'midnight_sunken', t: 24, k: 1, Back: BarStool, Front: () => <Bar />},
  {n: 'slamming_phone_face_down_shouting', ph: 'D', no: '13', e: 'slam_roar', t: 6, k: 1, anim: loop(60, 0.3), Back: BarStool, Front: () => null},
  {n: 'shielding_phone_both_hands', ph: 'D', no: '14', e: 'cornered_guard', t: 30, k: 1, Back: BarStool},
  {n: 'jolted_by_sticky_note', ph: 'D', no: '15', e: 'jolt_spiked', t: 7, k: 1, dx: -30, s: 0.94, anim: loop(60, 0.35), Back: ({f}) => <g transform="translate(318,-352)"><StickyNote s={0.95} zap={1} f={f} /></g>},
  {n: 'clutching_head_overheated', ph: 'D', no: '16', e: 'brake_meltdown', t: 12, k: 1},
  {n: 'crumpling_apology_sticker', ph: 'D', no: '17', e: 'sorry_refused', t: 12, k: 0.16, anim: (t) => ((t % 100) / 100) * 2},
  {n: 'caught_then_pleading_hands', ph: 'E', no: '19', e: 'caught_frozen', t: 9, k: 0},
  {n: 'caught_then_pleading_hands', ph: 'E', no: '19', e: 'pleading_puppy', t: 12, k: 1, anim: loop(110)},
  {n: 'relieved_half_smile', ph: 'E', no: '20', e: 'off_the_hook', t: 20, k: 1},
  {n: 'drooping_guilt_hem_wringing', ph: 'E', no: '22', e: 'guilt_lowered', t: 24, k: 1},
  {n: 'tug_of_war_with_reflection', ph: 'F', no: '23', e: 'self_fight', t: 7, k: 0.3, dx: -44, s: 0.9, anim: (t) => Math.sin(t * 0.12), Back: () => <g transform="translate(206,0)"><MirrorEdge h={860} /></g>},
  {n: 'offering_helm_in_bridal', fem: true, ph: 'A', no: '1', e: 'offer_hopeful', t: 20, k: 0, dx: -58, s: 0.94, anim: loop(100)},
  {n: 'worried_side_glance_bridal', fem: true, ph: 'A', no: '2', e: 'bride_side_worry', t: 20, k: 1},
  {n: 'holding_future_frame', fem: true, ph: 'A', no: '3', e: 'future_glow', t: 20, k: 1, anim: loop(90)},
  {n: 'sitting_on_petal_bed_smiling', fem: true, ph: 'B', no: '4', e: 'petal_blush', t: 20, k: 1, Back: Bed},
  {n: 'watching_husband_back', fem: true, ph: 'B', no: '5', e: 'back_puzzled', t: 20, k: 1, anim: loop(100), Back: Bed},
  {n: 'hugging_pillow_uneasy', fem: true, ph: 'B', no: '6', e: 'pillow_uneasy', t: 20, k: 1, Back: Bed},
  {n: 'curled_at_bed_corner_teary', fem: true, ph: 'B', no: '7', e: 'corner_teary', t: 20, k: 1, Back: Bed, dy: -10},
  {n: 'gentle_palm_decline', fem: true, ph: 'B', no: '8', e: 'polite_no', t: 20, k: 1, anim: (t) => ((t % 120) / 120) * 2.2, Back: Bed},
  {n: 'peeking_from_hallway', fem: true, ph: 'C', no: '10', e: 'hallway_anxious', t: 20, k: 1, dx: -30, Front: undefined, anim: loop(100)},
  {n: 'welcoming_arms_dropping', fem: true, ph: 'C', no: '11', e: 'welcome_bright', t: 10, k: 0, anim: loop(110)},
  {n: 'welcoming_arms_dropping', fem: true, ph: 'C', no: '11', e: 'welcome_fading', t: 10, k: 0.85, anim: loop(110)},
  {n: 'asking_with_warm_mug', fem: true, ph: 'D', no: '12', e: 'tea_caring', t: 34, k: 1, dx: -20},
  {n: 'flinching_mug_ripple', fem: true, ph: 'D', no: '13', e: 'ripple_shock', t: 12, k: 1, dx: 24, anim: loop(70)},
  {n: 'left_alone_holding_mug', fem: true, ph: 'D', no: '14+17', e: 'left_silent', t: 20, k: 1},
  {n: 'wrapped_in_blanket_alone', fem: true, ph: 'E', no: '18', e: 'blanket_lonely', t: 20, k: 0.9, anim: loop(110), Back: () => <g><FamilySofaBack w={760} /><FamilySofaSeat w={760} arm="none" /></g>},
  {n: 'holding_phone_history', fem: true, ph: 'E', no: '19', e: 'history_stunned', t: 20, k: 1, dx: 14},
  {n: 'pinning_note_soft_smile', fem: true, ph: 'E', no: '20', e: 'thin_trust', t: 20, k: 1, dx: -64, s: 0.92, anim: loop(90)},
  {n: 'discovering_phone_on_armrest', fem: true, ph: 'E', no: '21', e: 'same_again', t: 20, k: 1, anim: loop(100)},
  {n: 'holding_torn_note', fem: true, ph: 'E', no: '22', e: 'trust_shattered', t: 20, k: 1, anim: loop(100)},
  {n: 'hugging_helm_stepping_back', fem: true, ph: 'F', no: '23', e: 'keep_the_helm', t: 20, k: 1, anim: loop(100), dx: 14},
];
const Panel: React.FC<{x: number; y: number; w: number; h: number; ph: Phase; children?: React.ReactNode; id: string}> = ({x, y, w, h, ph, children, id}) => (
  <g transform={`translate(${x},${y})`}>
    <defs><radialGradient id={id} cx="50%" cy="42%" r="75%"><stop offset="0" stopColor={TONE[ph].a} /><stop offset="1" stopColor={TONE[ph].b} /></radialGradient><clipPath id={`${id}k`}><rect width={w} height={h} rx={28} /></clipPath></defs>
    <rect width={w} height={h} rx={28} fill={`url(#${id})`} /><g clipPath={`url(#${id}k)`}><ellipse cx={w / 2} cy={h * 0.88} rx={w * 0.42} ry={h * 0.055} fill={TONE[ph].rim} opacity={0.17} />{children}</g>
  </g>
);
const T: React.FC<{x: number; y: number; s: number; c?: string; a?: 'start' | 'middle'; children: React.ReactNode; w?: number}> = ({x, y, s, c = '#F3EFE4', a = 'start', children, w = 800}) => <text x={x} y={y} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} textAnchor={a}>{children}</text>;
export const PoseCell: React.FC<{r: Row; w: number; h: number; f?: number}> = ({r, w, h, f}) => {
  const t = f ?? r.t, k = f !== undefined && r.anim ? r.anim(f) : r.k, sc = (h / 1000) * (r.s ?? 1) * 0.92, tone = TONE[r.ph];
  const pf = (r.fem ? POSES_F : POSES_M)[r.n], Rig = (r.fem ? FlatFemale : FlatCharacter) as React.FC<any>, wed = r.ph === 'A';
  // meja bar harus DI BELAKANG tangan tapi DI DEPAN badan → lewat slot onBody
  const bar = /slamming|shielding/.test(r.n);
  return (
    <g transform={`translate(${w / 2 + (r.dx ?? 0)},${h * 0.9 - 206 * sc + (r.dy ?? 0)}) scale(${sc})`}>
      {r.Back ? <r.Back f={t} /> : null}
      <Rig f={t + 200} x={0} y={0} poses={[[200, pf]]} k={() => k} expr={[[0, r.e]]} cos={r.fem ? (wed ? 'kebaya' : 'dress') : wed ? 'beskapHitam' : 'hoodie'} rim={tone.rim} glow={tone.glow} shadow={r.Back ? 0 : 1} seed={r.fem ? 5 : 2} sock={r.sock} still={r.n.startsWith('peeking')} bare={r.ph === 'B' && r.fem}
        slots={(j: any) => { const s = KIT[r.n](j, t, k, r.o); return bar ? {...s, onBody: (q: any) => <g><g transform={`translate(${-j.px},${-j.py})`}><Bar /></g>{s.onBody?.(q)}</g>} : s; }} />
      {r.Front ? <r.Front f={t} /> : null}
    </g>
  );
};
const HERO: PoseFn = (t) => pose({L: {x: -140, y: -20, a: 180, s: 'fist', z: 0}, R: {x: 140, y: -20 + Math.sin(t * 0.05), a: 180, s: 'fist', z: 0}});
const HEROF: PoseFn = () => pose({L: {x: -98, y: -8, a: 176, s: 'fist', z: 0}, R: {x: 98, y: -8, a: 184, s: 'fist', z: 0}, ll: {f: [-32, 180], dir: -0.4}, rl: {f: [32, 180], dir: 0.4}});
const ALL = Object.keys(EXPR), M_EXP = ALL.slice(0, ALL.indexOf('offer_hopeful')), F_EXP = ALL.slice(ALL.indexOf('offer_hopeful'));
const gh = 566;
export const SHEET_W = 2940, SHEET_H = 2330 + 4 * gh + 74 + 3 * gh + 30;
export const CharacterSheet: React.FC = () => {
  const cols = 7, gw = 398, x0 = 40;
  const bats: [BatGesture, number, number, string][] = [['idle', 12, 0.08, 'idle: ngetuk casing'], ['wave', 14, 0.21, 'wave: tiap ganti fase'], ['cover', 14, 0.37, 'cover: momen berat, dua tangan'], ['stop', 40, 0.5, 'stop: frame terakhir, mentok 50%']];
  const men = ROWS.filter((r) => !r.fem), wom = ROWS.filter((r) => r.fem), gy1 = 2330, gy2 = gy1 + 4 * gh + 74;
  const grid = (rows: Row[], gy: number, p: string) => rows.map((r, i) => { const x = x0 + (i % cols) * (gw + 12), y = gy + 14 + Math.floor(i / cols) * gh, h = gh - 58; return (
    <g key={i}><Panel x={x} y={y} w={gw} h={h} ph={r.ph} id={`${p}${i}`}><PoseCell r={r} w={gw} h={h} /></Panel><StickerLabel text={r.no} x={x + 34 + r.no.length * 9} y={y + 40} size={28} color={[STK.kuning, STK.pink, STK.hijau, STK.biru, STK.ungu, STK.oranye]['ABCDEF'.indexOf(r.ph)]} /><T x={x + gw / 2} y={y + h + 29} s={18.5} a="middle" c="#C9D0EA" w={700}>{r.n}</T></g>); });
  const heroes: [string, Phase, React.ReactNode][] = [
    ['SUAMI: beskap hitam emas (kalimat 1-3)', 'A', <FlatCharacter key="a" f={40} x={280} y={690} s={0.96} poses={[[0, HERO]]} expr={[[0, 'chart_smug']]} cos="beskapHitam" rim={TONE.A.rim} glow={TONE.A.glow} shadow={1} seed={2} />],
    ['ISTRI: kebaya krem emas + selendang (1-3)', 'A', <FlatFemale key="b" f={40} x={280} y={700} s={0.94} poses={[[0, HEROF]]} expr={[[0, 'offer_hopeful']]} cos="kebaya" rim={TONE.A.rim} glow={TONE.A.glow} shadow={1} />],
    ['SUAMI: hoodie navy #1F2747 (4-23)', 'B', <FlatCharacter key="c" f={61} x={280} y={690} s={0.96} poses={[[0, HERO]]} expr={[[0, 'off_the_hook']]} rim={TONE.B.rim} glow={TONE.B.glow} shadow={1} seed={3} />],
    ['ISTRI: dress kuning #F2C14E (4-23)', 'E', <FlatFemale key="d" f={61} x={280} y={690} s={0.96} poses={[[0, HEROF]]} expr={[[0, 'thin_trust']]} rim={TONE.E.rim} glow={TONE.E.glow} shadow={1} />],
  ];
  return (
    <AbsoluteFill style={{background: '#0A0C16'}}>
      <svg width={SHEET_W} height={SHEET_H}>
        <T x={40} y={78} s={52} w={900}>SUAMI + ISTRI · gaya flat ref-1 · 2 kostum</T>
        <T x={40} y={126} s={30} c="#A9B4D8" w={700}>Outline tinta tebal, shading 1-2 tone, pipi merah. Kiri = 1 frame ref-1, cuma pembanding gaya (karakternya nggak dipakai).</T>
        <foreignObject x={40} y={160} width={500} height={900}><Img src={staticFile('ref/ref1_crop.jpg')} style={{width: 500, height: 900, objectFit: 'cover', borderRadius: 28, background: '#1B0F18'}} /></foreignObject><T x={290} y={1104} s={26} a="middle" c="#A9B4D8">REFERENSI</T>
        {heroes.map(([l, p, n], i) => <g key={l}><Panel x={568 + i * 585} y={160} w={560} h={900} ph={p} id={`h${i}`}>{n}</Panel><T x={848 + i * 585} y={1104} s={25} a="middle" c="#A9B4D8">{l}</T></g>)}
        <T x={40} y={1186} s={40} w={900}>MASKOT BATERAI BERTANGAN · maksimal 50%</T>
        {bats.map(([g, gt, p, l], i) => <g key={g}><Panel x={x0 + i * 719} y={1212} w={700} h={330} ph={(['D', 'B', 'E', 'F'] as Phase[])[i]} id={`b${i}`}><g transform="translate(340,206) scale(1.4)"><BatteryMascot f={60 + i * 9} pct={p} g={g} gt={gt} x={0} y={0} /></g></Panel><T x={x0 + i * 719 + 350} y={1584} s={27} a="middle" c="#A9B4D8">{l}</T></g>)}
        <T x={40} y={1660} s={40} w={900}>{`${ALL.length} EKSPRESI BARU`}</T>
        {ALL.map((e, i) => { const fem = i >= M_EXP.length, n = fem ? i - M_EXP.length : i, per = Math.ceil((fem ? F_EXP : M_EXP).length / 2), cw = 2860 / per, row = Math.floor(n / per), c = n % per, x = 40 + c * cw, y = 1684 + (fem ? 300 : 0) + row * 150, p = 'ABCDEF'[i % 6] as Phase, w = cw - 10; const R = (fem ? FlatFemale : FlatCharacter) as React.FC<any>; return (
          <g key={e}><Panel x={x} y={y} w={w} h={140} ph={p} id={`e${i}`}><R f={300} x={74} y={fem ? 208 : 218} s={0.36} poses={[[0, fem ? HEROF : HERO]]} expr={[[0, e]]} rim={TONE[p].rim} seed={2} />{e.split('_').map((w2, q) => <T key={q} x={148} y={66 + q * 19} s={14} c="#F3EFE4" w={700}>{w2}</T>)}</Panel></g>); })}
        <T x={40} y={gy1 - 12} s={40} w={900}>{`${new Set(men.map((r) => r.n)).size} POSE BARU SUAMI (pemeran utama) · angka = nomor kalimat`}</T>{grid(men, gy1, 'm')}
        <T x={40} y={gy2 - 12} s={40} w={900}>{`${new Set(wom.map((r) => r.n)).size} POSE BARU ISTRI (pendukung)`}</T>{grid(wom, gy2, 'w')}
      </svg>
    </AbsoluteFill>
  );
};
/** grid gerak semua pose (preview/pose_motion.mp4) */
export const PoseMotion: React.FC = () => {
  const f = useCurrentFrame(); const w = 308, h = 420;
  return <AbsoluteFill style={{background: '#0A0C16'}}><svg width={2156} height={2580}>{ROWS.map((r, i) => <Panel key={i} x={(i % 7) * w + 3} y={Math.floor(i / 7) * 430 + 3} w={w - 6} h={h} ph={r.ph} id={`q${i}`}><PoseCell r={{...r, s: (r.s ?? 1) * 0.82, dx: (r.dx ?? 0) * 0.76, dy: (r.dy ?? 0) * 0.8}} w={w - 6} h={h} f={f} /></Panel>)}</svg></AbsoluteFill>;
};
export {SensorPhone};
