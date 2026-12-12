// RENDERER UTAMA: 1 ThreeCanvas (ruangan 3D aktif per bagian) + PostFx (bloom tipis, CA, grading, DOF; TANPA vignette)
// + overlay 2D (glitch, flash, sparkle, medali fase, baterai, subtitle, poin penting) di kanvas 1080x1920 yang diskalakan.
// Main = 1080x1920 final; Animatic = 540x960 (+VO saja); BeatStills = cek framing per beat (frame global dari daftar).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CameraRig} from './three/CameraRig';
import {RoomLights, SubjectLight} from './three/Lights';
import {PostFx} from './three/PostFx';
import {GlitchFx} from './overlay/GlitchFx';
import {SparkleBurst} from './overlay/SparkleBurst';
import {PhaseMedal} from './overlay/PhaseMedal';
import {ToonBattery} from './overlay/ToonBattery';
import {SubtitleView} from './overlay/Subtitle';
import {KeyPointPlate} from './overlay/KeyPointPlate';
import {keyPointAt} from './subtitles';
import {fxAt} from './transitions';
import {SectionDef} from './scenes/common';
import {HOOK} from './scenes/hook';
import {ONE} from './scenes/oneShot';
import {F1} from './scenes/fase1';
import {F2} from './scenes/fase2';
import {F3} from './scenes/fase3';
import {F4} from './scenes/fase4';
import {F5} from './scenes/fase5';
import {F6} from './scenes/fase6';

export const SECTIONS: SectionDef[] = [HOOK, ONE, F1, F2, F3, F4, F5, F6];
// posisi plat poin penting per beat (y pusat, kanvas 1920) — default 1180, digeser bila menutupi subjek
const KEY_Y: Record<number, number> = {5: 1420, 11: 1420, 30: 1450, 31: 1450, 33: 1450, 36: 1420, 38: 1450, 39: 1450, 42: 1450};

export const FrameView: React.FC<{f: number}> = ({f}) => {
  const {width, height} = useVideoConfig();
  const sec = SECTIONS.find((s) => f >= s.from && f < s.to) ?? SECTIONS[SECTIONS.length - 1];
  const fr = sec.render(f);
  const fx = fxAt(f);
  const sc = width / 1080;
  const kp = keyPointAt(f);
  return (
    <AbsoluteFill style={{background: fr.tone.bg}}>
      <AbsoluteFill style={{filter: fx.blur > 0.3 ? `blur(${(fx.blur * sc).toFixed(2)}px)` : undefined}}>
        <ThreeCanvas width={width} height={height} shadows flat gl={{antialias: false, preserveDrawingBuffer: true}}>
          <color attach="background" args={[fr.tone.bg]} />
          <CameraRig cam={fr.cam} />
          <RoomLights tone={fr.tone} target={fr.lightTarget ?? [0, 0, -1]} span={fr.span ?? 6} />
          {fr.subjLight !== 0 ? <SubjectLight cam={fr.cam} p={fr.subj} intensity={1.6 * (fr.subjLight ?? 1)} rimIntensity={1.6 * (fr.subjLight ?? 1)} /> : null}
          {fr.content}
          <PostFx tone={fr.tone} ca={fx.ca} flash={fx.tint === '#FFFFFF' ? fx.flash : 0} focus={fr.focus ?? undefined} />
        </ThreeCanvas>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: '0 0', overflow: 'hidden'}}>
        {fx.flash > 0.01 ? <div style={{position: 'absolute', inset: 0, background: fx.tint, opacity: fx.flash * (fx.tint === '#FFFFFF' ? 0.5 : 0.35), mixBlendMode: 'screen'}} /> : null}
        <GlitchFx lf={fx.glitch} seed={f % 7} />
        {fx.sparkle >= 0 ? <SparkleBurst lf={fx.sparkle} cx={540} cy={800} radius={420} n={14} dur={24} seed={5} size={30} /> : null}
        <PhaseMedal f={f} />
        <ToonBattery f={f} />
        <SubtitleView f={f} />
        <KeyPointPlate f={f} y={kp ? KEY_Y[kp.beat] ?? 1180 : 1180} />
      </div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => <FrameView f={useCurrentFrame()} />;
export const Animatic: React.FC = () => (
  <>
    <FrameView f={useCurrentFrame()} />
    <Audio src={staticFile('voiceover.m4a')} />
  </>
);
// cek framing: frame komposisi ke-i → frame global STILLS[i] (env STILLS="f1,f2,...")
export const STILL_FRAMES: number[] = (typeof process !== 'undefined' && process.env.REMOTION_STILLS ? process.env.REMOTION_STILLS : '0')
  .split(',').map((x) => parseInt(x, 10));
export const BeatStills: React.FC = () => {
  const i = useCurrentFrame();
  return <FrameView f={STILL_FRAMES[i] ?? 0} />;
};
