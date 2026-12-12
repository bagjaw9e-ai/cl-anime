// TES GAYA 3D (langkah 4): kamar tidur malam lengkap (lampu, lantai mengkilap, sorot bulan) + karakter rebahan main HP 18+ (layar blur + sensor)
// + overlay UI (PhaseMedal, ToonBattery, KeyPointPlate, subtitle). Komposisi StyleTest = video 3 dtk (dolly A → B + ganti tone saat zoom-in
// + glitch CA); StyleStill = 3 sudut kamera (frame 0/1/2).
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Cam, CameraRig} from './three/CameraRig';
import {RoomLights, SubjectLight} from './three/Lights';
import {PostFx} from './three/PostFx';
import {lerpTone} from './three/Tone';
import {BED, BEDROOM_NIGHT, BEDROOM_REDPURPLE, Bedroom} from './three/environments/Bedroom';
import {ToonMan3D} from './three/character/ToonMan3D';
import {Phone3D} from './three/props/HandProps';
import {r3} from './three/TMesh';
import {PhaseMedal} from './overlay/PhaseMedal';
import {ToonBattery} from './overlay/ToonBattery';
import {KeyPointPlate} from './overlay/KeyPointPlate';
import {SubtitleView} from './overlay/Subtitle';
import {GlitchFx} from './overlay/GlitchFx';

// subjek: karakter rebahan (kepala di bantal), titik fokus = dada/HP
const SUBJ: [number, number, number] = [0.55, 1.05, -2.35];
const CAM_A: Cam = {pos: [4.4, 4.5, 4.6], target: [0.3, 0.95, -1.9], fov: 40};
const CAM_B: Cam = {pos: [3.9, 3.1, 1.0], target: [0.5, 1.15, -2.5], fov: 31};
const CAM_C: Cam = {pos: [1.0, 6.4, 0.0], target: [0.55, 1.0, -2.5], fov: 30};
const lerpCam = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as Cam['pos'], target: a.target.map((v, i) => v + (b.target[i] - v) * k) as Cam['target'],
  fov: a.fov + (b.fov - a.fov) * k, roll: (a.roll ?? 0) + ((b.roll ?? 0) - (a.roll ?? 0)) * k,
});

const Scene: React.FC<{f: number; cam: Cam; toneK: number; ca: number; expr: string | Array<[number, string]>}> = ({f, cam, toneK, ca, expr}) => {
  const tone = lerpTone(BEDROOM_NIGHT, BEDROOM_REDPURPLE, toneK);
  return (
    <ThreeCanvas width={1080} height={1920} shadows flat gl={{antialias: false, preserveDrawingBuffer: true}}>
      <color attach="background" args={[tone.bg]} />
      <CameraRig cam={cam} />
      <RoomLights tone={tone} target={[0, 0, -1]} span={5} />
      <SubjectLight cam={cam} p={SUBJ} />
      <Bedroom tone={tone}>
        <ToonMan3D pose={'lying_in_bed_phone_glow'} expr={expr} frame={f} position={[BED.x, 0.05, -1.85]} seed={2}
          rHand={<Phone3D position={[0.1, -0.08, 0]} rotation={r3(0, 0, 0)} glow={1} />} />
      </Bedroom>
      <PostFx tone={tone} ca={ca} focus={{p: SUBJ, range: 2.2, bokeh: 3}} />
    </ThreeCanvas>
  );
};

const Overlay: React.FC<{f: number; fo: number}> = ({f, fo}) => (
  <>
    <PhaseMedal f={fo} force={0} />
    <ToonBattery f={f} />
    <SubtitleView f={f} />
    <KeyPointPlate f={f} y={1150} />
  </>
);

export const StyleTest: React.FC = () => {
  const f = useCurrentFrame();
  // dolly A → B (frame 8-40), zoom-in kedua B → C (frame 58-80) dengan tone ganti tiap zoom-in
  const k1 = interpolate(f, [8, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const k2 = interpolate(f, [58, 80], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const cam = k2 > 0 ? lerpCam(CAM_B, CAM_C, k2) : lerpCam(CAM_A, CAM_B, k1);
  const toneK = interpolate(f, [26, 44], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) * (1 - 0.4 * k2);
  const ca = f >= 59 && f < 64 ? 1 - (f - 59) / 5 : 0;
  // subtitle & key point asli dari VO frame 0-89 (beat 1-3): key point JANGAN PERNAH 1-16, subtitle 18-56, key point MALAM HARI 59-89
  return (
    <AbsoluteFill style={{background: '#241E47'}}>
      <Scene f={f} cam={cam} toneK={toneK} ca={ca} expr={[[0, 'hooked'], [58, 'star']]} />
      <GlitchFx lf={f - 59} seed={3} />
      <Overlay f={f} fo={f} />
    </AbsoluteFill>
  );
};

export const StyleStill: React.FC = () => {
  const f = useCurrentFrame();
  // frame 3 = sudut samping untuk cek kontak badan-kasur (debug)
  const cams = [CAM_A, CAM_B, CAM_C, {pos: [5.5, 1.1, -2.0], target: [0.55, 0.85, -2.0], fov: 28, sy: 0} as Cam];
  const tk = [0, 1, 0.6][f] ?? 0;
  const ex = ['hooked', 'star', 'tempted'][f] ?? 'hooked';
  // overlay dibekukan di momen yang menampilkan semua elemen: medal sudah terbuka, subtitle ATAU key point (tidak pernah barengan)
  const bat = [300, 1650, 3000][f] ?? 0;
  return (
    <AbsoluteFill style={{background: '#241E47'}}>
      <Scene f={30 + f * 20} cam={cams[f] ?? CAM_A} toneK={tk} ca={0} expr={ex} />
      <PhaseMedal f={70} force={0} />
      <ToonBattery f={bat} />
      {f === 1 ? <KeyPointPlate f={70} y={1150} /> : <SubtitleView f={f === 0 ? 40 : 100} />}
    </AbsoluteFill>
  );
};
