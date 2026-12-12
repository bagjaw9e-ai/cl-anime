// Cahaya ruangan dari TONE: directional hangat/bulan + bayangan lembut (shadow map 1024, PCFSoft), hemisphere lavender, ambient, rim light.
import React from 'react';
import {Tone} from './Tone';
import {Cam} from './CameraRig';

export const RoomLights: React.FC<{tone: Tone; target?: [number, number, number]; span?: number; shadowSize?: number}> = ({tone, target = [0, 0, 0], span = 6, shadowSize = 1024}) => (
  <>
    <hemisphereLight args={[tone.hemi.sky, tone.hemi.ground, tone.hemi.intensity]} />
    <ambientLight color={tone.amb.color} intensity={tone.amb.intensity} />
    <directionalLight position={[target[0] + tone.key.pos[0], target[1] + tone.key.pos[1], target[2] + tone.key.pos[2]]} intensity={tone.key.intensity} color={tone.key.color}
      castShadow shadow-mapSize-width={shadowSize} shadow-mapSize-height={shadowSize} shadow-camera-left={-span} shadow-camera-right={span}
      shadow-camera-top={span} shadow-camera-bottom={-span} shadow-camera-near={0.5} shadow-camera-far={60} shadow-bias={-0.0005} shadow-normalBias={0.03}
      shadow-radius={5} target-position={target} />
    <directionalLight position={[target[0] + tone.rim.pos[0], target[1] + tone.rim.pos[1], target[2] + tone.rim.pos[2]]} intensity={tone.rim.intensity} color={tone.rim.color}
      target-position={target} />
  </>
);

// LAMPU SUBJEK (fill + rim kecil yang ikut kamera): wajah & baju navy tetap terbaca di ruangan gelap, fokus lewat cahaya (tanpa vignette).
export const SubjectLight: React.FC<{cam: Cam; p: [number, number, number]; color?: string; intensity?: number; rim?: string; rimIntensity?: number}> = ({
  cam, p, color = '#FFE6C4', intensity = 1.6, rim = '#CDB8FF', rimIntensity = 1.6}) => {
  const d = [cam.pos[0] - p[0], cam.pos[1] - p[1], cam.pos[2] - p[2]];
  const L = Math.hypot(d[0], d[1], d[2]) || 1;
  const n = d.map((v) => v / L);
  const fill: [number, number, number] = [p[0] + n[0] * 1.5 + n[2] * 0.5, p[1] + n[1] * 1.5 + 0.6, p[2] + n[2] * 1.5 - n[0] * 0.5];
  const back: [number, number, number] = [p[0] - n[0] * 1.3 - n[2] * 0.4, p[1] + 1.0, p[2] - n[2] * 1.3 + n[0] * 0.4];
  return (
    <>
      <pointLight position={fill} color={color} intensity={intensity} distance={4.2} decay={1.4} />
      <pointLight position={back} color={rim} intensity={rimIntensity} distance={3.2} decay={1.4} />
    </>
  );
};
