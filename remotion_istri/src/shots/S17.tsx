// 17 · LORONG: air rembesan melebar ke kamera, memantulkan cahaya kuning celah pintu kamar (komposisi referensi detik 35).
import React from 'react';
import {Lorong} from '../three/places/Lorong';
import {ShotFn, L_LORONG, mix} from './types';
export const S17: ShotFn = ({t, u}) => ({
  cam: {p: [0.02, 0.98, mix(0.95, 0.8, u)], at: [0.02, 0.52, -6.6], fov: 50, sy: -230}, light: {...L_LORONG, pts: [{p: [0.36, 0.95, -5.2], c: '#FFB64F', i: 1.5, d: 4.4}, {p: [0.7, 1.2, -2.2], c: '#FFC774', i: 1.0, d: 2.6}]}, look: {near: 3.2, far: 15, vig: 0.32},
  node: <Lorong t={t} ajar={-17} water={{p: [0.05, 0.012, mix(-0.62, -0.5, u)], s: [2.3, mix(5.0, 5.5, u)], grow: 1}} />,
});
