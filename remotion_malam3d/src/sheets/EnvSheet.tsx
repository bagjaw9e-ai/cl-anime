// LEMBAR RUANGAN (langkah 5): tiap ruangan dirender 2x: wide (tone dasar) + zoom-in (tone zoom, tempat sama). Frame 0-8 wide, 9-17 zoom.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Cam, CameraRig} from '../three/CameraRig';
import {RoomLights} from '../three/Lights';
import {PostFx} from '../three/PostFx';
import {Tone} from '../three/Tone';
import {BATH_NIGHT, BATH_ZOOM, Bathroom} from '../three/environments/Bathroom';
import {HALL_NIGHT, HALL_ZOOM, Hallway} from '../three/environments/Hallway';
import {BEDROOM_NIGHT, BEDROOM_REDPURPLE, Bedroom} from '../three/environments/Bedroom';
import {LIVING_MAGENTA, LIVING_NIGHT, LivingRoom} from '../three/environments/LivingRoom';
import {KOS_LIT, KOS_NIGHT, KosRoom} from '../three/environments/KosRoom';
import {LAB_NIGHT, LAB_ZOOM, SleepLab} from '../three/environments/SleepLab';
import {OFFICE_MORNING, OFFICE_WARM, Office} from '../three/environments/Office';
import {KITCHEN_COLD, KITCHEN_MIDNIGHT, Kitchen} from '../three/environments/Kitchen';
import {ROOF_DAWN, ROOF_GOLD, Rooftop} from '../three/environments/Rooftop';

type Room = {label: string; zoomLabel: string; tones: [Tone, Tone]; cams: [Cam, Cam]; el: (t: Tone, zoom: boolean) => React.ReactNode; target: [number, number, number]};
export const ROOMS: Room[] = [
  {label: 'Bathroom (HOOK 1)', zoomLabel: 'BATH_ZOOM', tones: [BATH_NIGHT, BATH_ZOOM], target: [0, 0, -1],
    cams: [{pos: [3.4, 3.7, 4.6], target: [-0.2, 1.1, -1.0], fov: 44}, {pos: [1.7, 1.9, 0.7], target: [0.3, 1.55, -2.3], fov: 42}],
    el: (t) => <Bathroom tone={t} />},
  {label: 'Hallway (HOOK 2)', zoomLabel: 'HALL_ZOOM', tones: [HALL_NIGHT, HALL_ZOOM], target: [0, 0, 0],
    cams: [{pos: [4.7, 2.3, 1.25], target: [-0.6, 1.0, -0.9], fov: 60}, {pos: [2.3, 1.7, 2.6], target: [3.3, 1.2, -1.4], fov: 42}],
    el: (t) => <Hallway tone={t} />},
  {label: 'Bedroom (HOOK 3 + ONE SHOT)', zoomLabel: 'BEDROOM_REDPURPLE', tones: [BEDROOM_NIGHT, BEDROOM_REDPURPLE], target: [0, 0, -1],
    cams: [{pos: [4.4, 4.5, 4.6], target: [0.3, 0.95, -1.9], fov: 40}, {pos: [3.0, 2.4, 0.6], target: [0.4, 0.9, -2.2], fov: 38}],
    el: (t) => <Bedroom tone={t} />},
  {label: 'LivingRoom (FASE 1)', zoomLabel: 'LIVING_MAGENTA', tones: [LIVING_NIGHT, LIVING_MAGENTA], target: [0, 0, -1],
    cams: [{pos: [-3.0, 4.4, 5.9], target: [-0.6, 1.0, -1.0], fov: 50}, {pos: [-1.6, 1.9, 2.3], target: [0.5, 1.0, -0.6], fov: 44}],
    el: (t) => <LivingRoom tone={t} clock={'02:30'} />},
  {label: 'KosRoom (FASE 2)', zoomLabel: 'KOS_LIT (lampu nyala)', tones: [KOS_NIGHT, KOS_LIT], target: [0, 0, -1],
    cams: [{pos: [-3.4, 3.5, 4.3], target: [0.2, 1.0, -1.0], fov: 44}, {pos: [-1.2, 2.2, 1.6], target: [-0.4, 0.9, -1.6], fov: 42}],
    el: (t, z) => <KosRoom tone={t} lightsOn={z ? 1 : 0} fanSpin={30} />},
  {label: 'SleepLab (FASE 3)', zoomLabel: 'LAB_ZOOM', tones: [LAB_NIGHT, LAB_ZOOM], target: [0, 0, -1],
    cams: [{pos: [4.3, 4.3, 4.9], target: [-0.3, 1.0, -1.2], fov: 46}, {pos: [2.6, 2.4, 1.3], target: [0.5, 0.9, -1.8], fov: 42}],
    el: (t) => <SleepLab tone={t} />},
  {label: 'Office (FASE 4)', zoomLabel: 'OFFICE_WARM', tones: [OFFICE_MORNING, OFFICE_WARM], target: [0, 0, -1],
    cams: [{pos: [5.2, 5.0, 6.2], target: [-0.2, 1.0, -0.8], fov: 48}, {pos: [2.8, 2.0, 3.0], target: [0.6, 1.0, 0.2], fov: 42}],
    el: (t) => <Office tone={t} />},
  {label: 'Kitchen (FASE 5)', zoomLabel: 'KITCHEN_COLD', tones: [KITCHEN_MIDNIGHT, KITCHEN_COLD], target: [0, 0, -1],
    cams: [{pos: [4.2, 4.0, 4.8], target: [-0.4, 1.1, -1.0], fov: 46}, {pos: [-0.4, 1.9, 1.6], target: [-2.4, 1.2, -2.4], fov: 42}],
    el: (t) => <Kitchen tone={t} />},
  {label: 'Rooftop (FASE 6)', zoomLabel: 'ROOF_GOLD', tones: [ROOF_DAWN, ROOF_GOLD], target: [0, 0, -1],
    cams: [{pos: [9.0, 13.0, 15.0], target: [0.0, -0.5, -2.0], fov: 50}, {pos: [2.8, 2.2, 3.6], target: [0.2, 0.8, -1.0], fov: 44}],
    el: (t) => <Rooftop tone={t} />},
];
export const EnvSheet: React.FC = () => {
  const f = useCurrentFrame();
  const n = ROOMS.length, zoom = f >= n, r = ROOMS[f % n];
  const tone = r.tones[zoom ? 1 : 0], cam = r.cams[zoom ? 1 : 0];
  return (
    <AbsoluteFill style={{background: tone.bg}}>
      <ThreeCanvas width={540} height={960} shadows flat gl={{antialias: false, preserveDrawingBuffer: true}}>
        <color attach="background" args={[tone.bg]} />
        <CameraRig cam={cam} />
        <RoomLights tone={tone} target={r.target} span={6} />
        {r.el(tone, zoom)}
        <PostFx tone={tone} focus={zoom ? {p: cam.target, range: 2.6, bokeh: 2.5} : undefined} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
