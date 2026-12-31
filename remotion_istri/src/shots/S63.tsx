// 63 · RUANG TAMU: HP di meja layar ke atas, di antara dua cangkir teh baru. Kamera mundur; Bimo & Pak Dedi (bawa semen penambal) mengintip dari dapur.
import React from 'react';
import {House} from '../three/places/House';
import {Rig} from '../three/character/Rig';
import {sit} from '../three/character/poses';
import {Bucket, Phone, Pillow, TeaCup, Blob} from '../three/props/items';
import {G} from '../three/geo';
import {mat} from '../three/mats';
import {T} from '../three/T';
import {ShotFn, L_TAMU, mix, ease} from './types';
export const S63: ShotFn = ({t, u, talk}) => {
  const k = ease(u);
  return {cam: {p: [mix(0.02, 0.04, k), mix(1.98, 2.2, k), mix(-6.85, -7.35, k)], at: [0.0, mix(0.6, 0.74, k), -3.35], fov: 46, sy: 95}, light: L_TAMU, look: {near: 5.2, far: 16}, node: <>
    <House t={t} front back={false} stain={1} ladder={null} table={false} rain={false} counter={false} />
    <Rig who="nisa" p={[0.47, 0, -3.56]} yaw={186} t={t} talk={talk} face={{e: 'serius', gaze: [0.35, -0.05]}} pose={sit(0.36, {head: [3, 24, 2], foot: 0.32, L: {to: [0.05, 0.43, 0.27], f: [-0.75, -0.2, 0.6], n: [0, -1, 0], pose: 'relax'}, R: {to: [-0.1, 0.42, 0.27], f: [0.6, -0.2, 0.7], n: [0, -1, 0], pose: 'relax'}})} />
    <Rig who="arga" p={[-0.49, 0, -3.56]} yaw={172} t={t} face={{e: 'jujur', gaze: [-0.3, -0.35]}} pose={sit(0.36, {lean: [7, 0, 0], head: [8, -14, -2], foot: 0.33, knee: 0.35, L: {to: [0.17, 0.455, 0.34], f: [-0.35, -0.35, 0.85], n: [0, -1, -0.3], pose: 'relax', pole: [1, 0, -0.2]}, R: {to: [-0.17, 0.455, 0.34], f: [0.35, -0.35, 0.85], n: [0, -1, -0.3], pose: 'relax', pole: [-1, 0, -0.2]}})} />
    <Pillow p={[0.93, 0.5, -3.42]} r={[-14, 200, 14]} c="#E0AD1A" s={0.85} />
    <Phone p={[0.0, 0.341, -4.5]} r={[-90, 0, 180 + 8]} s={1.35} screen="kosong" ei={1.2} /><Blob p={[0, 0.331, -4.5]} s={[0.2, 0.32]} a={0.4} />
    <TeaCup p={[0.27, 0.331, -4.44]} r={[0, 150, 0]} s={1.25} steam={1} t={t} /><TeaCup p={[-0.27, 0.331, -4.46]} r={[0, 40, 0]} s={1.25} steam={1} t={t + 1.3} />
    <Rig who="bimo" p={[0.42, 0, -1.22]} yaw={190} t={t} face={{e: 'lega', gaze: [0, -0.1]}} pose={{lean: [6, 0, 9], head: [2, -6, 8], R: {to: [-0.13, 0.86, 0.3], f: [-0.1, 1, 0], n: [-0.5, 0, 1], pose: 'relax'}}} />
    <Rig who="dedi" p={[-0.14, 0, -1.4]} yaw={180} t={t} face={{e: 'senang'}} pose={{lean: [4, 0, -5], head: [0, 6, -6], L: {to: [0.17, 0.66, 0.33], f: [-0.3, 0.1, 0.9], n: [-0.8, 0.1, -0.2], pose: 'hold'}, R: {to: [-0.13, 0.68, 0.34], f: [0.3, 0.1, 0.9], n: [0.8, 0.1, -0.2], pose: 'hold'}}} />
    <group position={[-0.16, 0.58, -1.8]} rotation={[0, Math.PI, 0]} scale={0.86}><Bucket c="#5E6B84" /><T g={G.sphere(24)} s={[0.13, 0.055, 0.13]} p={[0, 0.235, 0]} m={mat('#A7ABAC', {rough: 0.95})} /><T g={G.rbox(0.1, 0.006, 0.13, 0.002)} p={[0.05, 0.31, 0.02]} r={[52, 24, 0]} m={mat('#C3CAD0', {metal: 0.5, rough: 0.3, env: 1})} /></group>
  </>};
};
