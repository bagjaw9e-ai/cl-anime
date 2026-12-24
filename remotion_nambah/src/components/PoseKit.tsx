// Properti yang MELEKAT pada tiap pose (ikut sendi rig): dipakai character sheet dan semua scene, supaya ilustrasi selalu berinteraksi dengan karakter.
import React from 'react';
import {BigLens, CensorCard, CensorPhone, DopamineBadge, GamePad, GearBrain, Mosaic, RoundCard, StickerLabel, TissuePack, TwinGauge} from '../illustrations/props';
import {C, INK, OUT, STK, clamp, io} from '../theme';
import {Joints, RigSlots} from './FlatCharacter';
import {beat} from './flatPoses';

export type Kit = (j: Joints, t: number, k: number, o?: Record<string, number>) => RigSlots;
const HAND_PHONE: [number, number] = [132, 236];
const phone = (o: {swipe?: number; f: number; plus?: number; w?: number; h?: number; rot?: number; dy?: number; on?: number; back?: boolean}) =>
  <g transform={`translate(0,${o.dy ?? -30}) rotate(${o.rot ?? 0})`}><CensorPhone w={o.w ?? HAND_PHONE[0]} h={o.h ?? HAND_PHONE[1]} f={o.f} swipe={o.swipe ?? 0} plus={o.plus ?? -1} on={o.on ?? 1} back={o.back} /></g>;

/** tumpukan stiker di atas kepala (nempel ke rotasi kepala) */
export const HeadStack: React.FC<{j: Joints; items: {text: string; color: string; t: number; rot?: number; strike?: number; drop?: number; dx?: number}[]; size?: number; y0?: number}> = ({j, items, size = 50, y0 = -432}) => (
  <g transform={`translate(${j.head[0]},${j.head[1]}) rotate(${j.ha * 0.9})`}>
    {items.map((it, i) => { const fall = it.t < 0 ? 0 : 1 - io(clamp(it.t / 7)); const d = it.drop ?? 0; return it.t < 0 ? null : (
      <g key={i} transform={`translate(${(it.dx ?? (i % 2 ? 9 : -8)) + d * 260},${y0 - i * size * 1.66 - fall * 260 + d * d * 900}) rotate(${d * 70})`} opacity={clamp((1 - d) * 2.6)}><StickerLabel text={it.text} size={size} color={it.color} rot={it.rot ?? (i % 2 ? 4 : -4)} strike={it.strike ?? 0} /></g>); })}
  </g>
);

export const KIT: Record<string, Kit> = {
  slumped_on_bench_thumb_swiping: (_j, t) => { const c = Math.floor((t - 6) / 34), u = clamp((t - 6 - c * 34 - 3) / 9); return {heldR: phone({f: t, swipe: Math.max(0, c + u), plus: c >= 0 ? t - 6 - c * 34 - 8 : -1, w: 150, h: 268, dy: -52})}; },
  holding_brain_model_up: (_j, t, k) => ({heldR: <g transform={`translate(0,-150) rotate(${Math.sin(t * 0.09) * 4})`}><GearBrain f={t} s={1.06 * clamp(k * 1.4)} /></g>}),
  sitting_on_car_hood_yawning: () => ({}),
  looking_between_two_indicators: () => ({}),
  catching_dopamine_badge: (j, t, k, o) => ({handsTop: true, front: () => k >= 0.02 ? <g transform={`translate(${(j.Lh[0] + j.Rh[0]) / 2},${(j.Lh[1] + j.Rh[1]) / 2 + (k < 1 ? -90 * (1 - k) : 0)}) rotate(${Math.sin(t * 0.13) * 5}) translate(0,-36)`}><DopamineBadge f={t} s={1.12} label={o?.label !== 0} /></g> : null}),
  tapping_two_gauges: (_j, t) => ({onBody: () => <g transform="translate(-4,98)"><TwinGauge f={t} tap={beat(t, 13, 8)} w={640} /></g>}),
  swiping_card_carousel: (_j, t, k, o) => ({heldL: phone({f: t, swipe: o?.swipe ?? io(clamp(k)), w: 204, h: 356, dy: -84, rot: -3})}),
  leaning_back_head_turned_to_phone: (_j, t) => ({heldR: phone({f: t, swipe: 1, dy: -46, w: 138, h: 246})}),
  searching_with_magnifier: (_j, t) => ({heldR: <g transform="translate(116,155)"><BigLens r={118} ang={143}><g transform="rotate(-6) scale(1.6)"><Mosaic w={150} h={210} seed={Math.floor(t / 22) % 4} id="lensm" f={t} play={false} /></g></BigLens></g>}),
  sitting_on_curb_hood_up: (j, t) => ({front: () => <HeadStack j={j} size={58} y0={-486} items={[{text: 'RASA BERSALAH', color: STK.ungu, t, rot: -5}]} />}),
  crossing_fingers_promising: () => ({}),
  unlocking_phone_again: (_j, t, k) => ({heldL: phone({f: t, swipe: 0, on: 0.25 + 0.75 * clamp(k), w: 148, h: 264, dy: -42})}),
  flipping_round_cards: (j, _t, k, o) => ({handsTop: true, front: () => { const n = o?.n ?? 1; const fl = Math.cos(clamp(k) * Math.PI); return <g transform={`translate(${(j.Lh[0] + j.Rh[0]) / 2},${(j.Lh[1] + j.Rh[1]) / 2 + 4})`}><RoundCard n={fl < 0 ? n : Math.max(1, n - 1)} flip={fl} /></g>; }}),
  buried_under_stickers: (j, t) => ({front: () => <HeadStack j={j} size={52} y0={-430} items={[{text: 'STRES', color: STK.merah, t}, {text: 'DEADLINE', color: STK.biru, t}, {text: 'RASA BERSALAH', color: STK.ungu, t}, {text: 'CAPEK', color: STK.oranye, t}]} />}),
  stepping_onto_glowing_path: () => ({}),
  walking_in_circle_footprints: (j, _t, _k, o) => ({front: () => <g transform={`rotate(${j.lean})`}><StickerLabel text="WAKTU" x={-6} y={-146} size={42} color={STK.biru} rot={-5} t={o?.wt ?? 99} /><StickerLabel text="PSIKOLOGI" y={-72} size={42} color={STK.pink} rot={4} t={o?.pt ?? 99} /></g>}),
  repeating_same_gesture: (_j, t, k) => { const c = ((k % 1) + 1) % 1; return {heldR: phone({f: t, swipe: Math.floor(k) + clamp((c - 0.42) / 0.14), dy: -40, w: 132, h: 236})}; },
  walking_toward_exit_sign: () => ({}),
  holding_controller_hand_moves_first: (_j, t, k) => ({heldL: <g transform="translate(0,-34) rotate(4)"><GamePad s={0.98} f={t} /></g>, heldR: k > 0.12 ? phone({f: t, on: clamp((k - 0.3) * 6), dy: -46}) : null}),
  hiding_face_behind_phone: (_j, t, k) => { const u = io(clamp(k)); return {heldR: phone({f: t, back: true, w: 150 + 86 * u, h: 264 + 136 * u, dy: -50 - 46 * u, rot: 4})}; },
  sitting_alone_on_sand: () => ({}),
};

/* ---------- dudukan sederhana untuk character sheet (versi lengkap ada di tempat tiap fase) ---------- */
export const SeatBench: React.FC = () => <g><rect x={-330} y={104} width={660} height={34} rx={10} fill="#8C5A3A" stroke={INK} strokeWidth={OUT} /><rect x={-322} y={110} width={644} height={9} rx={4} fill="#B57A50" /><path d="M-270,138 V206 M270,138 V206" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M-270,138 V204 M270,138 V204" stroke="#4A4F68" strokeWidth={18} strokeLinecap="round" /></g>;
export const SeatHood: React.FC = () => <g><path d="M-400,206 V150 C-390,116 -300,100 -120,96 H180 C300,98 380,116 400,150 V206Z" fill="#B5475C" stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d="M-370,146 C-330,118 -230,108 -100,106 H170" stroke="#E07C8C" strokeWidth={10} strokeLinecap="round" fill="none" /><ellipse cx={-330} cy={168} rx={40} ry={24} fill="#FFE9A8" stroke={INK} strokeWidth={OUT} /><ellipse cx={330} cy={168} rx={40} ry={24} fill="#FFE9A8" stroke={INK} strokeWidth={OUT} /></g>;
export const SeatCurb: React.FC = () => <g><rect x={-400} y={136} width={800} height={70} rx={6} fill="#6B6259" stroke={INK} strokeWidth={OUT} /><rect x={-394} y={142} width={788} height={16} fill="#8F857A" />{[-300, -100, 100, 300].map((x) => <path key={x} d={`M${x},146 V200`} stroke={INK} strokeWidth={5} />)}</g>;
export const SeatSand: React.FC = () => <path d="M-420,206 C-300,150 -140,164 0,158 C160,150 300,168 420,206Z" fill="#6E6A5E" stroke={INK} strokeWidth={OUT} />;
export const Glass: React.FC = () => <g><path d="M-420,206 V-176 H-250 L-36,96 H-20 V206Z" fill="#8E3448" stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d="M-268,-152 L-62,92 H-200 L-330,-152Z" fill="#4C7F9E" stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d="M-286,-128 L-140,64 M-316,-128 L-206,20" stroke="#BFE8FF" strokeWidth={9} opacity={0.55} strokeLinecap="round" /><path d="M-110,96 H250 C330,98 392,118 404,150 V206 H-110Z" fill="#B5475C" stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d="M-80,107 H250 C310,108 356,122 380,140" stroke="#E07C8C" strokeWidth={9} fill="none" strokeLinecap="round" /><g transform="translate(318,66)"><TissuePack s={0.62} /></g></g>;
export const _c = C;
