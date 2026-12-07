// HOOK (beat 1-4, frame 0-164): QUICK CUT 4 panggung mini (0,6-1,5 dtk), frame 0 sudah bergerak, snap zoom + overshoot, SFX rapat.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceHookCorner, PlaceHookJar, PlaceHookStudy, PlaceHookWall, TONES_TH} from '../places/Stages';
import {act, ill, man} from '../characterTrack';
import {UninstallMock} from '../assets/thCards';
import {ShatterIcon18} from '../illustrations/thIll';
import {B, W} from './common';

// B1 "Apa yang terjadi pada otak": wajah menempel ke toples otak menyala
export const HOOK1: SectionDef = {
  id: 'hook1', from: 0, to: B(2), tones: TONES_TH.hookJar, spot: '#FFD23F',
  place: (tone, f) => <PlaceHookJar tone={tone} t={f} />,
  cams: [
    {f: 0, x: 540, y: 900, z: 1.0},
    {f: 1, x: 560, y: 860, z: 1.4, dur: 12, ease: 'snap'},
    {f: 18, x: 580, y: 850, z: 1.5, dur: 26, ease: 'lin'},
  ],
  els: [man('h1m', 0, B(2), 400, 'staring_at_brain_jar', 'curious', {enter: 'none', look: () => ({x: 1, y: 0.1})})],
};
// B2 "kalau lo berhenti onani": kotak tisu dilempar ala basket ke tong sampah, kamera whip mengikuti lemparan
export const HOOK2: SectionDef = {
  id: 'hook2', from: B(2), to: B(3), tones: TONES_TH.hookCorner, spot: '#FFD23F',
  place: (tone, f) => <PlaceHookCorner tone={tone} t={f} />,
  cams: [
    {f: B(2), x: 400, y: 880, z: 1.15},
    {f: B(2) + 1, x: 440, y: 880, z: 1.2, dur: 14, ease: 'snap'},
    {f: B(2, 20), x: 560, y: 960, z: 1.18, dur: 12, ease: 'snap'},
  ],
  els: [man('h2m', B(2), B(3), 300, 'tossing_tissue_box_in_bin', 'determined', {enter: 'none', k: act(B(2, 4), B(2, 34))})],
};
// B3 "dan nonton bokep": HP "Hapus aplikasi?" ditekan, ikon 18+ (blur) pecah
export const HOOK3: SectionDef = {
  id: 'hook3', from: B(3), to: B(4), tones: TONES_TH.hookStudy, spot: '#FF6FAE',
  place: (tone, f) => <PlaceHookStudy tone={tone} t={f} />,
  cams: [
    {f: B(3), x: 560, y: 880, z: 1.05},
    {f: B(3) + 1, x: 640, y: 860, z: 1.25, dur: 10, ease: 'snap'},
  ],
  els: [
    man('h3m', B(3), B(4), 380, 'tapping_uninstall', 'determined', {enter: 'none'}),
    ill('h3ph', B(3), B(4), 790, 880, 0.72, (_t, k) => <UninstallMock t={_t} k={0.25 + k * 0.6} />, {enter: 'pop', inDur: 7}),
    ill('h3sh', B(3, 14), B(4), 790, 620, 0.9, (t, k) => <ShatterIcon18 t={t} k={0.3 + k * 0.6} />, {enter: 'pop', inDur: 5, reflect: false}),
  ],
};
// B4 "selama 30 hari?": menulis 0/30 di whiteboard mini + melirik kamera, snap zoom + shake saat "30"
export const HOOK4: SectionDef = {
  id: 'hook4', from: B(4), to: B(5), tones: TONES_TH.hookWall, spot: '#FFD23F',
  place: (tone, f) => <PlaceHookWall tone={tone} t={f} />,
  cams: [
    {f: B(4), x: 500, y: 860, z: 1.05},
    {f: B(4) + 1, x: 470, y: 820, z: 1.35, dur: 10, ease: 'snap'},
    {f: W(4, '30'), x: 460, y: 800, z: 1.48, dur: 8, ease: 'snap'},
  ],
  shakes: [[W(4, '30'), 10, 12]],
  els: [man('h4m', B(4), B(5) + 14, 640, 'writing_on_mini_whiteboard', 'determined', {enter: 'none', k: act(B(4, 2), W(4, '30') + 6),
    look: (f) => (f > W(4, 'hari') ? {x: 0, y: 0} : {x: -1, y: -0.2})})],
};
