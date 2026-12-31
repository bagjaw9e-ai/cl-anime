// Lembar cek: tokoh & tangan (bukan bagian video)
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage, NoMirror} from './three/Stage';
import {Rig} from './three/character/Rig';
import {G} from './three/geo';
import {wetFloor} from './three/water';
import {tileTex} from './three/tex';
import {EXPR, Expr} from './three/character/face';
import {HANDS, handGeo, HandPose} from './three/character/hands';
import {T} from './three/T';
import {mat, PAL} from './three/mats';
import {Who} from './three/character/costumes';
import {Penampang} from './three/places/Penampang';
import {Backpack, Bucket, Ladder, PaintCan, Plant, Suitcase} from './three/props/items';

export const CharSheet: React.FC = () => {
  const f = useCurrentFrame(); const yaw = [0, 35, 90, 180][f % 4]; const t = 1.2;
  const W: Who[] = ['arga', 'nisa', 'bimo', 'dedi']; const E: Expr[] = ['senang', 'serius', 'cemas', 'nyengir'];
  return <AbsoluteFill><Stage cam={{p: [0, 1.05, 7.2], at: [0, 0.72, 0], fov: 18}} light={{key: {p: [2.2, 4, 4.5], span: 3}}}>
    <NoMirror><T g={G.plane(30, 30)} r={[-90, 0, 0]} m={wetFloor(tileTex('s', PAL.tile, [15, 15]), '#ffffff')} cast={false} /></NoMirror>
    {W.map((w, i) => <Rig key={w} who={w} p={[-1.1 + i * 0.74, 0, 0]} yaw={yaw} t={t} face={{e: E[i]}} />)}
  </Stage></AbsoluteFill>;
};
export const FaceSheet: React.FC = () => {
  const K = Object.keys(EXPR) as Expr[]; const W: Who[] = ['arga', 'nisa', 'bimo', 'dedi']; const f = useCurrentFrame();
  return <AbsoluteFill><Stage mirror={null} cam={{p: [0, 0, 9], at: [0, 0, 0], fov: 22}} light={{key: {p: [2, 4, 5], span: 4}}}>
    {K.map((e, i) => <Rig key={e} who={W[f % 4]} t={1.2} p={[-1.35 + (i % 4) * 0.9, 0.1 - Math.floor(i / 4) * 1.15, 0]} yaw={i % 4 === 3 ? 25 : 0} face={{e}} blink={false} />)}
  </Stage></AbsoluteFill>;
};
export const HandSheet: React.FC = () => {
  const K = Object.keys(HANDS) as HandPose[];
  return <AbsoluteFill><Stage mirror={null} cam={{p: [0, 0, 2.2], at: [0, 0, 0], fov: 24}} light={{key: {p: [1, 3, 4], span: 1}}}>
    {K.map((e, i) => { const x = -0.33 + (i % 4) * 0.22, y = 0.17 - Math.floor(i / 4) * 0.25; return <group key={e}><T g={handGeo(e, true)} p={[x, y, 0]} r={[0, -20, 0]} m={mat(PAL.skin, {rough: 0.6})} ol={3} /></group>; })}
  </Stage></AbsoluteFill>;
};
export const CutSheet: React.FC = () => {
  const f = useCurrentFrame(); const P = [{bulge: 0.15, crack: 0}, {bulge: 1, crack: 0.55, leak: 0.5}, {bulge: 0.25, crack: 0.2, photo: true, leak: 0.3}][f % 3];
  return <AbsoluteFill><Stage cam={{p: [-1.35, 1.28, 3.0], at: [0.06, 1.18, 0], fov: 38}} light={{key: {p: [-2.4, 3.4, 3.4], span: 3}}} look={{near: 5, far: 14}}><Penampang t={1.4} {...P} /></Stage></AbsoluteFill>;
};
export const PropSheet: React.FC = () => <AbsoluteFill><Stage cam={{p: [0, 1.5, 4.6], at: [0, 0.3, 0], fov: 30}} light={{key: {p: [2.2, 4, 4.5], span: 3}}}>
  <NoMirror><T g={G.plane(30, 30)} r={[-90, 0, 0]} m={wetFloor(tileTex('s', PAL.tile, [15, 15]), '#ffffff')} cast={false} /></NoMirror>
  <Backpack p={[-1.2, 0, 0]} /><Suitcase p={[-0.6, 0, 0]} /><Bucket p={[0, 0, 0]} c="#EDEFEE" /><PaintCan p={[0.45, 0, 0]} /><Plant p={[0.95, 0, 0]} /><Ladder p={[1.5, 0, -0.4]} />
</Stage></AbsoluteFill>;
