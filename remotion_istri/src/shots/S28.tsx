// 28 · Dari atas koper: chevron menyala satu per satu di lantai menuju pintu depan (komposisi referensi detik 55).
import React from 'react';
import {Kamar} from '../three/places/Kamar';
import {Lorong} from '../three/places/Lorong';
import {Rig} from '../three/character/Rig';
import {sit} from '../three/character/poses';
import {Blob, Chevrons, Mist, Suitcase} from '../three/props/items';
import {ShotFn, L_KAMAR, mix} from './types';
import {Gr} from '../three/T';
export const S28: ShotFn = ({t, u, s}) => {
  const n = 13, on = (i: number) => (s - 0.15 - i * 0.12) / 0.1;
  return {cam: {p: [mix(-3.3, -3.15, u), 2.72, 1.12], at: [0.9, 0.35, 0.42], fov: 47, roll: 1}, light: {...L_KAMAR, key: {...L_KAMAR.key!, at: [1.2, 0.4, 0.3], span: 5}, pts: [L_KAMAR.pts![0], {p: [4.6, 1.6, 0.8], c: '#DDE8F2', i: 2.0, d: 4}]}, look: {near: 4.4, far: 15}, node: <>
    <Kamar t={t} left={false} rain={false} wet={0.75} />
    <Gr p={[5.0, 0, 0.8]} r={[0, 90, 0]}><Lorong t={t} len={2.94} cupboard={false} kitchen={false} endWall={false} front={74} decor={false} /></Gr>
    <Rig who="nisa" p={[0.44, 0, -0.42]} yaw={74} t={t} pose={sit(0.42, {head: [16, 0, 0], foot: 0.26})} face={{e: 'sedih'}} />
    <Suitcase p={[-1.12, 0, 0.62]} r={[0, 80, 0]} handle={0.2} s={1.12} /><Blob p={[-1.12, 0, 0.62]} s={[0.75, 0.95]} a={0.55} />
    <Chevrons n={n} w={0.33} on={on} pts={[[-0.72, 0.012, 0.64], [0.2, 0.012, 0.76], [2, 0.012, 0.8], [4.6, 0.012, 0.8]]} />
    <Mist p={[4.2, 0.4, 0.8]} s={2.4} a={0.3} />
  </>};
};
