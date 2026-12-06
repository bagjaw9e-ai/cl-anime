// ALASAN 3 (beat 38-50, frame 2920-3929): RUANG KELUARGA malam (sofa, TV mati, lampu lantai), lantai marmer, ungu-magenta gelap.
// Masuk tembus pintu 3. Beat 47 = ruangan TERANG (tone family[2] + bright): HP disodorkan, istri menolak tegas & mundur.
// Akhir: pull-out pelan ke wide di bawah lampu interogasi, tahan sampai BGM habis.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceFamilyEm, TONES_EM} from '../places/PlacesEm';
import {ArmWrestle, InterrogationLamp, ReverseArrow} from '../illustrations/emIll';
import {HiddenPhoneCloseUp, JoystickBrain, PhoneMock} from '../assets/emCards';
import {act, ill, man, wife} from '../characterTrack';
import {rp} from './setDressing';

const A = 2920, Z = 3929;
export const ALASAN3: SectionDef = {
  id: 'alasan3', from: A, to: Z, tones: TONES_EM.family, spot: '#E86AD8',
  place: (tone, f) => <PlaceFamilyEm tone={tone} t={f} bright={rp(f, 3693, 3705) * (1 - rp(f, 3755, 3768))} />,
  cams: [
    // B38 reveal -> topeng senyum -> tangan di balik punggung
    {f: A, x: 560, y: 880, z: 1.25, tone: 0},
    {f: 2922, x: 560, y: 920, z: 0.95, dur: 24, tone: 0},
    {f: 2958, x: 430, y: 700, z: 1.35, dur: 16},
    {f: 3005, x: 470, y: 960, z: 1.6, dur: 18},
    {f: 3040, x: 600, y: 860, z: 1.0, dur: 16},
    // B39 joystick (kontras naik)
    {f: 3081, x: 540, y: 820, z: 1.0, dur: 14},
    {f: 3140, x: 600, y: 800, z: 1.4, dur: 18},
    // B40 meja panco (push)
    {f: 3187, x: 540, y: 860, z: 1.0, dur: 14},
    {f: 3205, x: 540, y: 880, z: 1.3, dur: 30},
    // B41 tatapan dingin (slow push, magenta makin gelap)
    {f: 3285, x: 560, y: 920, z: 0.95, dur: 14},
    {f: 3300, x: 600, y: 880, z: 1.22, dur: 90, ease: 'lin'},
    // B42 whip ke laptop
    {f: 3431, x: 540, y: 1000, z: 1.3, dur: 12, ease: 'snap'},
    // B43 bunga (push)
    {f: 3473, x: 560, y: 900, z: 1.0, dur: 12},
    {f: 3480, x: 560, y: 880, z: 1.2, dur: 20},
    // B44 bubble "kamu yang aneh"
    {f: 3502, x: 560, y: 880, z: 1.0, dur: 12},
    {f: 3520, x: 640, y: 640, z: 1.35, dur: 16},
    // B45 ikon kalkulator = brankas
    {f: 3544, x: 540, y: 820, z: 1.0, dur: 14},
    {f: 3568, x: 540, y: 780, z: 1.35, dur: 16},
    // B46 layar kunci berlapis
    {f: 3622, x: 620, y: 880, z: 1.0, dur: 14},
    {f: 3660, x: 760, y: 790, z: 1.3, dur: 16},
    // B47 RUANG TERANG: HP disodorkan, istri menolak (push)
    {f: 3693, x: 580, y: 920, z: 1.0, dur: 14, tone: 2},
    {f: 3710, x: 600, y: 900, z: 1.15, dur: 40, tone: 2},
    // B48 snap zoom ke suami membeku di ambang pintu
    {f: 3761, x: 560, y: 920, z: 1.0, dur: 12, tone: 0},
    {f: 3770, x: 330, y: 760, z: 1.5, dur: 12, ease: 'snap'},
    // B49 panah putar balik (kontras naik)
    {f: 3794, x: 580, y: 860, z: 1.0, dur: 14},
    {f: 3808, x: 600, y: 800, z: 1.25, dur: 18},
    // B50 lampu interogasi -> pull-out pelan ke wide, tahan
    {f: 3834, x: 560, y: 820, z: 1.45, dur: 14, tone: 3},
    {f: 3850, x: 560, y: 880, z: 1.0, dur: 70, tone: 3},
  ],
  shakes: [[3255, 10, 9], [3443, 10, 10], [3770, 12, 10]],
  els: [
    // B38
    man('a3_m1', A, 3081, 430, 'smiling_mask_hiding_phone_behind_back', 'fake_sweet', {s: 0.98, halo: '#C89AF0'}),
    wife('a3_w1', A, 3081, 820, 'standing_still', [[A, 'hopeful'], [3040, 'uncomfortable']], {s: 0.92, halo: '#FFB0E0', look: () => ({x: -0.5, y: 0})}),
    ill('a3_hid', 3046, 3081, 780, 720, 0.8, (t) => <HiddenPhoneCloseUp t={t} />, {enter: 'flash', glow: '#FF4F9A', glowR: 240}),
    // B39 joystick, B40 adu panco
    ill('a3_joy', 3084, 3187, 560, 800, 1.0, (t, _k, f) => <JoystickBrain t={t} k={rp(f, 3105, 3170)} />, {enter: 'tape', exit: 'slideOut', glow: '#FF3A3A'}),
    ill('a3_arm', 3190, 3285, 540, 900, 0.82, (t, _k, f) => <ArmWrestle t={t} k={rp(f, 3205, 3258)} />, {enter: 'rise', glow: '#FF3A5A', glowR: 360}),
    // B41 tatapan dingin, istri memeluk dirinya
    man('a3_m2', 3285, 3431, 330, 'cold_stare_hands_in_pockets', 'cold', {s: 1.0, halo: '#C89AF0'}),
    wife('a3_w2', 3285, 3431, 780, 'hugging_self_uncomfortable', [[3285, 'uncomfortable'], [3380, 'hurt']], {s: 0.95, halo: '#FFB0E0'}),
    // B42 laptop dibanting tutup (istri lewat)
    man('a3_m3', 3431, 3473, 540, 'snapping_laptop_shut', 'panicked', {s: 0.98, k: act(3436, 3458)}),
    wife('a3_w3', 3431, 3473, 960, 'standing_still', 'suspicious', {s: 0.88, layer: 0, dx: (f) => -40 * rp(f, 3431, 3473), look: () => ({x: -0.6, y: 0.2})}),
    // B43 bunga + HP disembunyikan
    man('a3_m4', 3473, 3502, 420, 'offering_flowers_hiding_phone', 'fake_sweet', {s: 0.98, inDur: 8}),
    wife('a3_w4', 3473, 3544, 800, [[3473, 'hugging_self_uncomfortable'], [3502, 'standing_still']], [[3473, 'uncomfortable'], [3502, 'confused']], {s: 0.92, inDur: 8}),
    // B44 gaslighting
    man('a3_m5', 3502, 3544, 380, 'tapping_own_temple_gaslight', 'smug', {s: 0.98, inDur: 8}),
    // B45 brankas tersembunyi
    ill('a3_vault', 3546, 3622, 540, 790, 0.9, (t, _k, f) => <PhoneMock t={t} mode="vault" k={rp(f, 3565, 3605)} />, {enter: 'slide', exit: 'slideOut', glow: '#FF9F1C', glowR: 260}),
    // B46 istri mencoba membuka HP: pola + PIN + Face ID -> SALAH
    wife('a3_w5', 3622, 3693, 480, 'trying_unlock_phone', 'suspicious', {s: 0.95}),
    ill('a3_lock', 3640, 3693, 780, 780, 0.78, (t) => <PhoneMock t={t} mode="lock" />, {enter: 'pop', glow: '#4FB0FF', glowR: 260}),
    // B47 ruang terang: HP 18+ disodorkan, istri geleng tegas sambil menyilangkan tangan & mundur
    man('a3_m6', 3693, 3761, 380, 'pushing_phone_to_wife_insisting', 'smirk', {s: 0.98, halo: '#FFF0FF'}),
    wife('a3_w6', 3693, 3761, 790, 'shaking_head_refusing_arms_crossed', 'firm_refusal', {s: 0.95, halo: '#FFF0FF', dx: (f) => 60 * rp(f, 3715, 3750)}),
    // B48 ketahuan
    man('a3_m7', 3761, 3794, 330, 'frozen_caught_in_doorway', 'panicked', {s: 0.98, inDur: 6}),
    wife('a3_w7', 3761, 3834, 780, 'holding_husbands_glowing_phone', [[3761, 'hurt'], [3800, 'confused']], {s: 0.95, inDur: 6}),
    // B49 putar balik fakta
    man('a3_m8', 3794, 3834, 330, 'pointing_back_accusing', 'accusing', {s: 0.98, inDur: 6}),
    ill('a3_rev', 3800, 3834, 560, 640, 0.75, (t, _k, f) => <ReverseArrow t={t} k={rp(f, 3803, 3826)} />, {enter: 'pop', glow: '#FF3A5A', glowR: 260}),
    // B50 istri di bawah lampu interogasi + label TERLALU CURIGA, menangis
    wife('a3_w8', 3834, Z, 540, 'under_interrogation_light_confused', [[3834, 'confused'], [3880, 'crying']], {s: 0.98, halo: '#FFF0C0', exit: 'none'}),
    ill('a3_lamp', 3840, Z, 560, 560, 0.62, (t, _k, f) => <InterrogationLamp t={t} k={rp(f, 3842, 3880)} />, {enter: 'glow', exit: 'none', glow: '#FFF0B0', glowR: 260, rise: false}),
  ],
};
