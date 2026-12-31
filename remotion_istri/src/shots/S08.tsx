// 8 · Dari atas meja dapur: chevron oranye menyala satu per satu dari HP Arga, menyeberang ruangan, berakhir di TV.
import React from 'react';
import {House} from '../three/places/House';
import {Rig} from '../three/character/Rig';
import {sit} from '../three/character/poses';
import {Chevrons, Phone, Mug} from '../three/props/items';
import {ShotFn, L_DAPUR, mix, ease} from './types';
export const S08: ShotFn = ({t, u, s, talk}) => {
  const n = 15; const on = (i: number) => (s - 0.12 - i * 0.082) / 0.09; const tv = ease((s - 0.12 - n * 0.082) / 0.14);
  return {cam: {p: [0.04, 2.13, mix(2.75, 2.6, u)], at: [0.06, 0.55, -3.0], fov: 43}, light: {...L_DAPUR, key: {...L_DAPUR.key!, at: [0, 0.6, -1.8], span: 4.8}, pts: [L_DAPUR.pts![0], {p: [0, 1.25, -5.5], c: '#8FC0F0', i: 2.2 * (0.35 + tv), d: 4.5}]}, look: {near: 6, far: 21}, node: <>
    <House t={t} tv={0.35 + 0.65 * tv} ladder={null} stain={0.2} tableP={[-0.62, 0, 0.72]} lamp={-1} rain={false} />
    <Mug p={[-0.42, 0.56, 0.62]} t={t} c="#5CC3DC" />
    <Rig who="nisa" p={[-0.34, 0, -3.5]} yaw={180} t={t} pose={sit(0.36, {head: [-2, 0, 0]})} face={{e: 'serius'}} />
    <Rig who="bimo" p={[-0.62, 0, -1.25]} yaw={104} t={t} talk={talk} face={{e: 'kaget', gaze: [0.1, -0.1]}} pose={{lean: [4, 0, 0], head: [0, -34, 0], L: {to: [0.3, 0.86, 0.44], f: [0.25, 0.2, 0.95], n: [0, -1, 0], pose: 'point', pole: [0.6, -1, 0]}, R: {to: [-0.2, 0.7, 0.3], f: [-0.2, 0.75, 0.6], n: [0.4, 0, 1], pose: 'open'}}} />
    <Rig who="arga" p={[0.86, 0, 1.05]} yaw={176} t={t} face={{e: 'kaget'}} pose={{lean: [5, 0, 0], L: {to: [0.5, 1.0, 0.33], f: [0.3, 0.5, 0.8], n: [-0.1, 0.8, -0.62], pose: 'grip', pole: [0.8, -0.9, 0]}}} holdL={<Phone p={[0, 0.088, 0.036]} screen="kartu" ei={1.25} />} />
    <Chevrons n={n} w={0.21} on={on} pts={[[0.33, 1.02, 0.42], [0.34, 0.74, -0.3], [0.38, 0.64, -1.2], [0.44, 0.8, -2.4], [0.46, 0.98, -3.4], [0.4, 1.02, -4.8], [0.3, 0.98, -6.1]]} up={() => [0, 0.82, 0.57]} size={(k) => 0.8 + 1.1 * k} />
  </>};
};
