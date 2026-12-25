// Properti yang MELEKAT pada tiap pose (ikut sendi rig): dipakai character sheet DAN semua adegan, supaya ilustrasi selalu berinteraksi dengan karakter.
import React from 'react';
import {BlurLaptop, CakeKnife, CleanPhone, ClosedUmbrella, CrackedHeart, DefinitionCard, HeavySticker, HusbandPhone, RedMarker, SecretFolder, StatusIdCard, Tag18} from '../illustrations/hand';
import {StickerLabel} from '../illustrations/base';
import {C, INK, STK, clamp, io, lerp} from '../theme';
import {Joints, RigSlots} from './rigCore';
import {beat} from './poses';
export type Kit = (j: Joints, t: number, k: number, o?: Record<string, number>) => RigSlots;
const ph = (f: number, o: {w?: number; h?: number; dy?: number; rot?: number; swipe?: number; on?: number; seed?: number; buzz?: number} = {}) => <g transform={`translate(0,${o.dy ?? -40}) rotate(${o.rot ?? 0})`}><HusbandPhone w={o.w ?? 138} h={o.h ?? 246} f={f} swipe={o.swipe} on={o.on} seed={o.seed} buzz={o.buzz} /></g>;

export const KIT: Record<string, Kit> = {
  // HP menyala dari saku beskap: ujung HP nongol + cahaya pink bocor
  standing_at_altar_phone_in_pocket: (j, t) => ({onBody: () => { const g = 0.75 + 0.25 * Math.sin(t * 0.28); return <g transform={`rotate(${j.lean})`}><ellipse cx={-66} cy={-52} rx={96} ry={88} fill="#FF7DB0" opacity={0.6 * g} style={{filter: 'blur(22px)'}} /><g transform="translate(-64,-84) rotate(-7)"><HusbandPhone w={62} h={92} f={t} /></g><path d="M-96,-58 L-32,-46 L-36,4 L-98,-8Z" fill="#FFD0DF" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M-92,-49 L-38,-39" stroke={C.gold} strokeWidth={7} strokeLinecap="round" /><Tag18 x={-66} y={-26} s={0.52} rot={9} /></g>; }}),
  glancing_at_buzzing_phone_by_cake: () => ({}),
  thumbs_up_confident_promise: (_j, t) => ({behind: (j) => <g transform={`translate(${j.Lh[0] - 30},${j.Lh[1] - 26}) rotate(-24)`}><HusbandPhone w={138} h={246} f={t} seed={1} /></g>}),
  sinking_into_new_sofa_phone: (_j, t) => ({heldL: <g transform="translate(6,-30) rotate(4)"><HusbandPhone w={156} h={272} f={t} swipe={Math.floor(t / 44) + clamp((t % 44) / 9)} /></g>}),
  showing_status_card: (_j, t, k, o) => ({heldL: <g transform="translate(-26,-122) rotate(2)"><StatusIdCard s={0.86} st={o?.st ?? 1} /></g>, heldR: ph(t, {w: 146, h: 258, dy: -44, on: 0.35 + 0.65 * clamp(k)})}),
  carrying_phone_through_doorway: (_j, t) => ({heldR: ph(t, {w: 134, h: 236, dy: -44})}),
  grinning_scrolling_at_desk: () => ({}),
  hunched_under_heavy_sticker: (j, _t, k) => ({onBody: () => { const u = clamp(k * 1.6), d = lerp(-900, 0, u * u); return <g transform={`rotate(${j.lean}) translate(-184,-104) rotate(${lerp(-62, -84, u)}) translate(-92,${d})`}><HeavySticker text="RAHASIA" size={68} /></g>; }}),
  turning_laptop_away_hood_up: () => ({}), snapping_back_at_door: () => ({}),
  hiding_folder_behind_back: (_j, t) => ({behind: () => <g transform={`translate(268,-88) rotate(${11 + Math.sin(t * 0.1) * 2})`}><SecretFolder s={0.92} f={t} /></g>}),
  sitting_edge_of_bed_unsure: () => ({}), watching_gauge_expectantly: () => ({}), staring_at_flipped_gauge: () => ({}),
  swiping_fast_new_videos: (_j, t) => ({heldL: <g transform="translate(0,-60) rotate(5)"><HusbandPhone w={184} h={318} f={t} swipe={Math.floor(t / 11) + clamp((t % 11) / 8)} /></g>}),
  lying_back_hand_on_forehead: () => ({}), lying_beside_wife_mind_drifting: () => ({}),
  shrugging_just_watching: (_j, t) => ({heldR: <g transform="translate(-20,-96) rotate(-74)"><HusbandPhone w={112} h={200} f={t} seed={2} /></g>}),
  crossing_out_belief_sticker: (j, _t, k, o) => ({heldR: <g transform="rotate(-6)"><RedMarker /></g>, onBody: () => null, front: () => null, behind: () => null, ...(o?.plain ? {} : {front: () => <BeliefSticker j={j} k={Math.max(0, k)} />})}),
  holding_clean_phone_at_dawn: (_j, t) => ({heldL: <g transform="translate(0,-60) rotate(1)"><CleanPhone w={244} h={424} f={t} /></g>}),
  // istri
  smiling_in_bridal_veil: () => ({}),
  cutting_cake_happy: () => ({heldL: <CakeKnife />}),
  clasped_hands_trusting: () => ({}), asleep_seen_through_door: () => ({}), asking_at_doorway: () => ({}), thinking_he_is_tired: () => ({}), reaching_hand_on_bed: () => ({}),
  standing_with_closed_umbrella: (j, t) => ({onBody: () => <g transform={`translate(${j.Lh[0] + 16},${j.Lh[1]})`}><ClosedUmbrella f={t} /></g>}),
  hand_on_glowing_cracked_heart: (j, t, k) => ({onBody: () => <g transform={`rotate(${j.lean}) translate(2,-126)`}><CrackedHeart s={0.96} f={t} crack={io(clamp(k))} /></g>}),
  looking_at_rain_glass_reflection: (_j, t) => ({heldL: ph(t, {w: 118, h: 206, dy: -34, rot: 4})}),
  holding_definition_card: (j, t, _k, o) => ({handsTop: true, front: () => <g transform={`translate(${(j.Lh[0] + j.Rh[0]) / 2},${(j.Lh[1] + j.Rh[1]) / 2 + 8}) rotate(-2)`}><DefinitionCard s={0.9} f={t} line={o?.line ?? 1} /></g>}),
  pointing_at_herself_self_blame: () => ({}),
  standing_firm_holding_phone: (_j, t) => ({heldL: <g transform="translate(0,-56)"><HusbandPhone w={172} h={304} f={t} seed={3} glow="#FF4757" /></g>}),
  watching_sunrise_beside_husband: () => ({}),
};
/** stiker keyakinan di dahi, coretan spidol mengikuti tangan */
export const BeliefSticker: React.FC<{j: Joints; k: number}> = ({j, k}) => (
  <g transform={`translate(${j.head[0]},${j.head[1]}) rotate(${j.ha})`}><g transform="translate(0,-344)"><StickerLabel text="NIKAH = SELESAI" size={52} color={STK.biru} rot={-3} />
    {k > 0 ? <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={zig(k)} stroke={INK} strokeWidth={24} /><path d={zig(k)} stroke="#FF3B47" strokeWidth={14} /></g> : null}</g></g>
);
const zig = (k: number) => { const n = Math.max(1, Math.round(clamp(k) * 50)); let d = ''; for (let i = 0; i <= n; i++) { const u = i / 50; d += `${i ? 'L' : 'M'}${(-226 + u * 452).toFixed(1)},${(-Math.sin(u * Math.PI * 5) * 26 + 4).toFixed(1)}`; } return d; };
export {BlurLaptop, beat};
