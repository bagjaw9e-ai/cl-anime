// ALASAN 2 (beat 21-32, frame 1541-2528): KAMAR TIDUR PASANGAN malam, biru dingin (tiap zoom-in tone makin dingin), lantai kayu.
// Layout dunia: jendela bulan kiri (x -40..280), kasur dari furnitur pose (x≈350-900), nakas + lampu tidur (x≈870), AC di dinding atas,
// pintu kamar mandi KACA BURAM kanan (x 1120-1440). Masuk lewat fade gelap.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceBedroomEm, TONES_EM} from '../places/PlacesEm';
import {AcUnit, LockedBathroom, VendingMachine} from '../illustrations/emIll';
import {CupSizes, D2Padlock, PhoneMock} from '../assets/emCards';
import {act, ill, man, wife} from '../characterTrack';
import {DoNotDisturb, rp} from './setDressing';

const A = 1541, Z = 2528;
export const ALASAN2: SectionDef = {
  id: 'alasan2', from: A, to: Z, tones: TONES_EM.bedroom, spot: '#8FB8FF',
  place: (tone, f) => <PlaceBedroomEm tone={tone} t={f} lamp={f > 2207 && f < 2260 ? 0.4 : 1} />,
  cams: [
    // B21 reveal kamar -> zoom ke gelas
    {f: A, x: 560, y: 900, z: 0.9},
    {f: 1572, x: 560, y: 820, z: 1.2, dur: 22},
    // B22 tombol + DOPAMIN
    {f: 1643, x: 560, y: 880, z: 1.0, dur: 14},
    {f: 1668, x: 720, y: 790, z: 1.35, dur: 14},
    // B23 gembok D2 (tekstur berubah)
    {f: 1736, x: 540, y: 820, z: 1.0, dur: 14},
    {f: 1764, x: 540, y: 800, z: 1.4, dur: 16},
    // B24 album liburan (push)
    {f: 1818, x: 560, y: 920, z: 0.95, dur: 14},
    {f: 1840, x: 600, y: 880, z: 1.18, dur: 30},
    // B25 mesin vending
    {f: 1909, x: 560, y: 840, z: 1.0, dur: 14},
    {f: 1938, x: 560, y: 900, z: 1.35, dur: 16},
    // B26 pelukan dilepas (warna makin dingin)
    {f: 2014, x: 560, y: 940, z: 0.95, dur: 14},
    {f: 2070, x: 560, y: 900, z: 1.25, dur: 40},
    // B27 AC 16 derajat
    {f: 2129, x: 560, y: 880, z: 1.0, dur: 14},
    {f: 2168, x: 720, y: 580, z: 1.4, dur: 16},
    // B28 selimut ditarik
    {f: 2207, x: 600, y: 940, z: 1.0, dur: 14},
    {f: 2222, x: 520, y: 920, z: 1.22, dur: 20},
    // B29 istri menangis + kabar "Ibu masuk RS"
    {f: 2255, x: 600, y: 900, z: 1.0, dur: 14},
    {f: 2290, x: 640, y: 860, z: 1.3, dur: 20},
    // B30 pan dari istri ke suami membelakangi
    {f: 2371, x: 820, y: 920, z: 1.05, dur: 22},
    // B31 tilt ke pintu kamar mandi
    {f: 2420, x: 1280, y: 820, z: 1.15, dur: 18},
    // B32 ketukan -> celah pintu -> kertas "JANGAN GANGGU"
    {f: 2458, x: 1460, y: 900, z: 0.95, dur: 14},
    {f: 2487, x: 1440, y: 830, z: 1.22, dur: 14},
  ],
  shakes: [[2490, 12, 9]],
  els: [
    // B21-B23 kartu ala ref-2
    ill('a2_cup', 1560, 1643, 560, 800, 1.0, (t, _k, f) => <CupSizes t={t} k={rp(f, 1575, 1640)} />, {enter: 'glow', exit: 'slideOut', glow: '#FF6FD0'}),
    man('a2_m1', 1650, 1736, 330, 'hunched_in_dark_corner_phone', 'hooked', {s: 0.92, halo: '#FF6FB0'}),
    ill('a2_plus', 1660, 1736, 730, 790, 0.8, (t) => <PhoneMock t={t} mode="plus" />, {enter: 'slide', glow: '#FF6FD0', glowR: 260}),
    ill('a2_d2', 1740, 1818, 540, 800, 1.0, (t, _k, f) => <D2Padlock t={t} k={rp(f, 1760, 1812)} />, {enter: 'tape', exit: 'slideOut', glow: '#FFB23F'}),
    // B24 istri menunjukkan album liburan, suami menatap kosong (keduanya di tepi kasur)
    man('a2_m2', 1818, 1909, 450, 'staring_blank_at_album', 'blank', {s: 0.92}),
    wife('a2_w1', 1818, 1909, 720, 'showing_photo_album', 'hopeful', {s: 0.9, noFurn: true, halo: '#FFC89A', look: () => ({x: -0.6, y: 0})}),
    // B25 mesin vending: sekali pencet -> HP 18+ jatuh ke laci
    ill('a2_vend', 1912, 2014, 560, 900, 0.62, (t, _k, f) => <VendingMachine t={t} k={rp(f, 1922, 1975)} />, {enter: 'rise', glow: '#FF4F9A', glowR: 380}),
    // B26 pelukan dari belakang (badan istri -> suami -> lengan istri), suami melepas tangan & geser menjauh
    wife('a2_w2b', 2014, 2129, 640, 'hugging_from_behind_on_bed', [[2014, 'lonely'], [2090, 'hurt']], {s: 0.92, y: 1220, noFurn: true, part: 'body', halo: '#BFD8FF', layer: 0}),
    man('a2_m3', 2014, 2129, 480, 'pulling_hand_away_on_bed', 'bored', {s: 1.0, k: act(2050, 2100), dx: (f) => -70 * rp(f, 2095, 2125)}),
    wife('a2_w2a', 2014, 2092, 640, 'hugging_from_behind_on_bed', 'lonely', {s: 0.92, y: 1220, noFurn: true, part: 'arms', layer: 2}),
    // B27 AC disetel 16 derajat
    man('a2_m4', 2129, 2207, 430, 'setting_ac_remote_cold', 'cold', {s: 0.95, k: act(2140, 2190), halo: '#9FD8FF'}),
    ill('a2_ac', 2140, 2207, 720, 560, 0.9, (t, _k, f) => <AcUnit t={t} temp={Math.round(24 - 8 * rp(f, 2150, 2190))} />, {enter: 'glow', glow: '#6FD0FF', glowR: 300}),
    // B28 istri mulai bicara, suami tarik selimut menutup kepala
    man('a2_m5', 2207, 2255, 450, 'pulling_blanket_over_head', 'irritated', {s: 0.95, k: act(2218, 2248)}),
    wife('a2_w3', 2207, 2255, 860, 'gentle_touch_on_shoulder', 'worried', {s: 0.88, layer: 0, look: () => ({x: -0.5, y: 0.2})}),
    // B29 istri menangis di tepi kasur + pesan "Ibu masuk RS"
    wife('a2_w4', 2255, 2420, 560, 'sitting_on_bed_edge_crying_with_phone', 'crying', {s: 0.95, halo: '#BFD8FF'}),
    ill('a2_msg', 2300, 2371, 870, 720, 0.62, (t) => <PhoneMock t={t} mode="msg" />, {enter: 'flash', glow: '#9FC8FF', glowR: 240}),
    // B30 suami di sisi lain kasur, membelakangi, scroll HP
    man('a2_m6', 2371, 2420, 1000, 'scrolling_back_turned_on_bed', 'sneaky', {s: 0.92, halo: '#FF6FB0'}),
    // B31 pintu kaca buram: siluet menunduk ke HP + kipas exhaust
    ill('a2_bath', 2420, 2458, 1280, 860, 0.62, (t) => <LockedBathroom t={t} />, {enter: 'glow', glow: '#9FC8FF', glowR: 360, reflect: true}),
    // B32 istri mengetuk (pintu di kirinya), suami membentak dari celah (dicerminkan: menghadap istri), kertas JANGAN GANGGU
    wife('a2_w5', 2458, 2528, 1690, 'knocking_bathroom_door', [[2458, 'worried'], [2490, 'scared']], {s: 0.9, halo: '#BFD8FF', noFurn: true, dx: (f) => 90 * rp(f, 2484, 2500)}),
    man('a2_m7', 2484, 2528, 1460, 'shouting_through_door_gap', 'irritated', {s: 0.92, flip: true, inDur: 8, layer: 0}),
    ill('a2_dnd', 2508, 2528, 1250, 660, 0.8, (t) => <DoNotDisturb t={t} />, {enter: 'tape', exit: 'none', layer: 4}),
  ],
};
