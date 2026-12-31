// 42 · DAPUR: Bimo jongkok menyentuh noda basah di cat baru, Arga membungkuk di belakangnya (komposisi referensi detik 78-80).
import React from 'react';
import {House} from '../three/places/House';
import {Rig} from '../three/character/Rig';
import {crouch, kneeHand} from '../three/character/poses';
import {Mug} from '../three/props/items';
import {ShotFn, L_DAPUR, mix} from './types';
export const S42: ShotFn = ({t, u, s, talk}) => ({
  cam: {p: [mix(0.52, 0.58, u), 1.06, mix(2.85, 2.7, u)], at: [0.63, 0.76, -1.2], fov: 45, sy: -30}, light: {...L_DAPUR, pts: [{p: [0.02, 1.75, 0.1], c: '#FFB95A', i: 1.15, d: 4.2}, L_DAPUR.pts![1]]}, look: {near: 4.2, far: 16}, node: <>
    <House t={t} stain={1} ladder={null} tableP={[-1.15, 0, -0.35]} rain={false} lamp={-1} />
    {[-1.3, -1.02, -0.82].map((x, i) => <Mug key={x} p={[x, 0.56, -0.35 + (i % 2) * 0.16]} t={t + i} c={['#E0AD1A', '#EDEFEE', '#5CC3DC'][i]} />)}
    <Rig who="arga" p={[0.0, 0, -0.98]} yaw={26} t={t} face={{e: 'cemas', gaze: [0.5, -0.65]}} pose={{lean: [15, 0, -4], head: [9, 12, -4], L: {to: [0.2, 0.47, 0.2], f: [-0.1, -0.7, 0.6], n: [0, -0.5, -0.9], pose: 'relax'}, R: {to: [-0.2, 0.47, 0.17], f: [0.1, -0.7, 0.6], n: [0, -0.5, -0.9], pose: 'relax'}, lL: {to: [0.12, 0.075, 0.02]}, lR: {to: [-0.12, 0.075, -0.05]}}} />
    <Rig who="bimo" p={[0.68, 0, -0.78]} yaw={-6} t={t} talk={talk} face={{e: 'cemas', gaze: [0.1, 0.12]}} ring pose={crouch({head: [-16, -8, 4], lean: [12, 0, 0], L: {to: [1.12, 0.62 + Math.sin(s * 5) * 0.012, -1.545], w: true, f: [0.25, 0.8, -0.45], n: [0.1, -0.35, -1], pose: 'flat', pole: [1, 0.2, 0.2]}, R: kneeHand(-1, 0.37, 0.27)})} />
  </>,
});
