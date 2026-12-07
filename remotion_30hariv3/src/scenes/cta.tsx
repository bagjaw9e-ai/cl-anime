// CTA (beat 28-29): PANGGUNG MINIMAL GELAP, spotlight amber, lantai reflektif. Kartu fisik PMO SAVIOR menyala di tangan (pose),
// chip "LINK DI BIO" melayang (sebelum label poin penting muncul -> tidak dobel), lalu panel kabel berbentuk kepala dicolok ulang.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceCta, TONES_TH} from '../places/Stages';
import {HZ} from '../places/Places';
import {act, ill, man} from '../characterTrack';
import {LinkBioChip} from '../assets/thCards';
import {HeadPatchPanelTh, SpotlightTh} from '../illustrations/thIll';
import {B, W, prog, sm} from './common';

const S = B(28), E = B(30);
export const CTA: SectionDef = {
  id: 'cta', from: S, to: E, tones: TONES_TH.cta, spot: '#FFB23F', dim: 0.6,
  place: (tone, f) => <PlaceCta tone={tone} t={f} />,
  cams: [
    {f: S, x: 540, y: 820, z: 0.9},
    {f: S + 14, x: 540, y: 860, z: 1.18, dur: 20},
    {f: W(28, 'link') - 6, x: 540, y: 840, z: 1.32, dur: 20},
    // B29 tilt ke panel kabel
    {f: B(29), x: 560, y: 900, z: 1.0, r: -3, dur: 10},
    {f: B(29, 8), x: 620, y: 860, z: 1.2, r: 2, dur: 16},
    {f: B(29, 70), x: 640, y: 840, z: 1.32, r: 0, dur: 40},
  ],
  els: [
    ill('spot', S, E, 540, 330, 1, (t, _k, f) => <SpotlightTh t={t} on={sm(prog(f, S + 2, S + 12))} h={920} w={620} />, {enter: 'none', exit: 'none', reflect: false, layer: 0}),
    man('m28', S, B(29), 540, 'holding_glowing_card_spotlight', 'confident', {halo: '#FFB23F', inDur: 10}),
    ill('lnk28', S + 18, W(28, 'link') - 3, 540, 520, 0.85, (t, k) => <LinkBioChip t={t} k={Math.min(1, k * 4)} />, {enter: 'pop', inDur: 8, outDur: 6, reflect: false}),
    man('m29', B(29), E, 360, 'replugging_patch_cables', 'focused', {halo: '#FFB23F', inDur: 8}),
    ill('panel29', B(29), E, 760, HZ, 0.78, (t, _k, f) => <HeadPatchPanelTh t={t} k={prog(f, B(29, 6), E - 10)} />, {enter: 'glow', inDur: 10, reflect: true}),
  ],
};
void act;
