// Properti yang MELEKAT pada tiap pose (ikut sendi rig): dipakai character sheet DAN semua adegan, supaya ilustrasi selalu berinteraksi dengan karakter.
import React from 'react';
import {AgeDisc, ApologySticker, CrayonFrame, HelmWheel, HugPillow, KnitWrap, MosaicPane, PhoneFaceDown, SensorPhone, SteamMug, UrgeCloud, VowNote} from '../illustrations/props';
import {HallWallEdge} from '../illustrations/furnish';
import {clamp, io, lerp} from '../theme';
import {Joints, RigSlots} from './rigCore';
import {beat} from './poses';
export type Kit = (j: Joints, t: number, k: number, o?: Record<string, number>) => RigSlots;
const mid = (j: Joints, dx = 0, dy = 0) => `translate(${(j.Lh[0] + j.Rh[0]) / 2 + dx},${(j.Lh[1] + j.Rh[1]) / 2 + dy})`;
const ph = (f: number, o: {w?: number; h?: number; dx?: number; dy?: number; rot?: number; on?: number; seed?: number; scroll?: number} = {}) => <g transform={`translate(${o.dx ?? 0},${o.dy ?? -44}) rotate(${o.rot ?? 0})`}><SensorPhone w={o.w ?? 138} h={o.h ?? 250} f={f} on={o.on} seed={o.seed} scroll={o.scroll} /></g>;
const mug = (s = 0.86, rip = 0): Kit => (j, t, k) => ({handsTop: true, front: () => <g transform={mid(j, 0, -8)}><SteamMug s={s} f={t} rip={rip * clamp(k)} steam={rip ? 1 - clamp(k) * 0.6 : 1} /></g>});

export const KIT: Record<string, Kit> = {
  eyes_on_phone_ignoring_helm: (j, t) => ({heldL: <g transform={`translate(${(j.Rh[0] - j.Lh[0]) / 2},-14) rotate(-4)`}><SensorPhone w={142} h={250} f={t} scroll={Math.floor(t / 40) + clamp((t % 40) / 9) + 1} /></g>}),
  // awan dorongan DI BELAKANG kepala; telapak menekan dua sisinya
  pushing_down_overflowing_bubble: (_j, t, _k, o) => ({behind: (j) => <g transform={`translate(${(j.Lh[0] + j.Rh[0]) / 2},${(j.Lh[1] + j.Rh[1]) / 2 - 176}) scale(${1.14 + 0.03 * Math.sin(t * 0.3)},${1.1 - 0.03 * Math.sin(t * 0.3)})`}><UrgeCloud f={t} fill={o?.fill ?? 1} /></g>}),
  // saku beskap berdenyut pink: layar HP tidak kelihatan, hanya cahaya dari balik kain
  glancing_at_glowing_pocket: (j, t) => ({onBody: () => { const g = 0.6 + 0.4 * Math.sin(t * 0.3); return <g transform={`rotate(${j.lean})`}><ellipse cx={72} cy={-44} rx={92} ry={84} fill="#FF6FB0" opacity={0.55 * g} style={{filter: 'blur(22px)'}} /><path d="M50,-54 L96,-62 L99,-24 L53,-17Z" fill="#FF9CC8" opacity={0.85 * g} style={{filter: 'blur(5px)'}} /><g fill="none" stroke="#FFB3D3" strokeWidth={7} strokeLinecap="round" opacity={g}><path d="M112,-86 q16,14 14,34 M128,-104 q26,22 22,58" /></g></g>; }}),
  pointing_at_rising_chart: () => ({}),
  lying_sideways_tabs_multiplying: (_j, t) => ({heldR: ph(t, {w: 132, h: 224, dy: -40, rot: -4, scroll: Math.floor(t / 30) + clamp((t % 30) / 9) + 1})}),
  eyeing_wife_with_phone_glow: (_j, t) => ({heldR: ph(t, {w: 134, h: 236, dy: -48, seed: 2})}),
  flicking_checklist_away: (_j, t) => ({heldL: ph(t, {w: 138, h: 244, dy: -40, scroll: Math.floor(t / 28) + clamp((t % 28) / 9) + 1})}),
  red_faced_after_rejection: () => ({}), tapping_link_card: () => ({}), waving_off_card_later: () => ({}),
  walking_past_blank_face: (_j, t) => ({heldR: ph(t, {w: 126, h: 220, dy: -36, seed: 3})}),
  hunched_on_bar_stool_phone: (j, t) => ({heldL: <g transform={`translate(${(j.Rh[0] - j.Lh[0]) / 2},-22) rotate(-12)`}><SensorPhone w={122} h={196} f={t} scroll={Math.floor(t / 36) + clamp((t % 36) / 9) + 1} /></g>}),
  // HP di telapak (telungkup): ikut tangan, berhenti di meja
  slamming_phone_face_down_shouting: (j, t, k) => ({behind: () => null, onBody: () => null, heldR: <g transform={`translate(0,${lerp(-6, 10, clamp(k))}) rotate(${lerp(-20, -6, clamp(k))})`}><PhoneFaceDown w={200} f={t} leak={0.4 + 0.6 * clamp(k)} hit={k >= 1 ? clamp((t % 60) / 14) : 0} /></g>, front: () => <g transform={`translate(${j.Rh[0]},${j.Rh[1]})`} />}),
  shielding_phone_both_hands: (j, t) => ({onBody: () => <g transform={mid(j, 0, 16)}><PhoneFaceDown w={270} f={t} /></g>}),
  jolted_by_sticky_note: () => ({}), clutching_head_overheated: () => ({}),
  crumpling_apology_sticker: (j, t, k) => { const c = clamp(k / 0.55), fly = clamp((k - 0.62) / 0.4); return k > 1.2 ? {heldR: ph(t, {w: 130, h: 230, dy: -42})} : {front: () => <g transform={fly > 0 ? `translate(${lerp(j.Rh[0], j.Rh[0] + 260, fly)},${lerp(j.Rh[1] - 40, j.Rh[1] - 40 - Math.sin(fly * Math.PI) * 120 + fly * fly * 260, fly)}) rotate(${fly * 400})` : `${mid(j, 0, lerp(6, 0, c))} rotate(${lerp(-2, 20, c)})`}><ApologySticker c={io(c)} /></g>, handsTop: fly <= 0}; },
  caught_then_pleading_hands: () => ({}), relieved_half_smile: () => ({}), drooping_guilt_hem_wringing: () => ({}),
  tug_of_war_with_reflection: (j, t) => ({onBody: () => <g transform={`${mid(j, 74, -4)} rotate(${86 + Math.sin(t * 0.7) * 2})`}><SensorPhone w={140} h={250} f={t}><MosaicPane w={120} h={226} f={t} badge={false} rx={2} /><AgeDisc x={0} y={-58} s={0.78} rot={-86} /></SensorPhone></g>}),
  // istri
  offering_helm_in_bridal: (j, t, k) => ({front: () => <g transform={mid(j)}><HelmWheel s={0.92} rot={Math.sin(t * 0.05) * 7 - 10 * clamp(k)} /></g>, handsTop: true}),
  worried_side_glance_bridal: () => ({}),
  holding_future_frame: (j, t, k) => ({onBody: () => <g transform={`${mid(j, 0, -2)} rotate(${Math.sin(t * 0.07) * 1.4})`}><CrayonFrame s={0.86} f={t} draw={clamp(k * 1.4)} /></g>}),
  sitting_on_petal_bed_smiling: () => ({}), watching_husband_back: () => ({}),
  hugging_pillow_uneasy: () => ({onBody: () => <g transform="translate(4,-92) rotate(-5)"><HugPillow s={0.96} /></g>}),
  curled_at_bed_corner_teary: () => ({}), gentle_palm_decline: () => ({}),
  // tembok digambar di DEPAN badan, jari-jari ditumpuk di atas tepinya (tepi tembok = x 20 dari asal karakter)
  peeking_from_hallway: (j, _t, _k, o) => ({handsTop: true, front: () => <g transform={`translate(${20 - j.px},${-j.py})`}><HallWallEdge w={o?.wall ?? 320} /></g>}), welcoming_arms_dropping: () => ({}),
  asking_with_warm_mug: mug(1), flinching_mug_ripple: mug(1, 1), left_alone_holding_mug: (j, t) => ({handsTop: true, front: () => <g transform={mid(j, 0, -6)}><SteamMug s={0.96} f={t} steam={0.35} /></g>}),
  wrapped_in_blanket_alone: (_j, t) => ({onBody: () => <KnitWrap f={t} />}),
  holding_phone_history: (_j, t) => ({heldL: ph(t, {w: 158, h: 280, dy: -58, seed: 5})}),
  pinning_note_soft_smile: (j, _t, k) => ({onBody: () => <g transform={`translate(${j.Rh[0] + 98},${j.Rh[1] + 44}) rotate(${lerp(-8, 3, clamp(k))})`}><VowNote s={0.8} pinX={-122} /></g>}),
  discovering_phone_on_armrest: (_j, t) => ({heldR: ph(t, {w: 146, h: 256, dy: -44, seed: 5})}),
  holding_torn_note: (j) => ({handsTop: true, front: () => <g transform={`${mid(j, -70, 78)} rotate(-3)`}><VowNote s={0.94} part="R" /></g>}),
  hugging_helm_stepping_back: (j) => ({onBody: () => <g transform={`rotate(${j.lean}) translate(4,-112)`}><HelmWheel s={1.06} rot={8} /></g>}),
};
export {beat};
