// ATAP GEDUNG / HELIPAD MATAHARI TERBIT (FASE 6): pelat atap luas dengan lingkaran helipad + huruf H, tembok pembatas + pagar besi, tangki air,
// tiang antena dengan lampu merah, rumah tangga (pintu atap), kota low-poly JAUH DI BAWAH, matahari terbit + awan low-poly, langit oranye-pink.
import React from 'react';
import * as THREE from 'three';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {Tone, withTone} from '../Tone';
import {brickTex, tileTex} from '../tex';
import {canvasTex} from '../props/HandProps';
import {CitySky, Door, OLR, Panel, Plant, RoomFloor} from './kit';
import {unlit} from '../toon';

export const ROOF = {half: 5};
export const PAD: [number, number, number] = [0.4, 0, -0.6];
export const ROOF_DAWN: Tone = {
  key: {color: '#FFB27A', intensity: 1.9, pos: [-8, 3.8, -12]},
  hemi: {sky: '#FFB8C8', ground: '#6A4C7A', intensity: 1.2},
  amb: {color: '#F0A0B8', intensity: 0.42},
  rim: {color: '#FFD08A', intensity: 1.4, pos: [-6, 3, -6]},
  bg: '#F7A88E',
  grade: {bright: 0.03, contrast: 0.04, hue: 0, sat: 0.04},
  tint: {color: '#FFC0A8', amount: 0.08},
  bloom: 0.6, practical: 0.5, beam: 0.4,
};
export const ROOF_GOLD = withTone(ROOF_DAWN, {key: {color: '#FFD06A', intensity: 2.1}, rim: {color: '#FFE08A', intensity: 1.6}, grade: {contrast: 0.12},
  tint: {color: '#FFD890', amount: 0.12}});
export const ROOF_ROSE = withTone(ROOF_DAWN, {key: {color: '#FF9AB0'}, hemi: {sky: '#FFA8D0'}, grade: {contrast: 0.1}, tint: {color: '#FFB0C8', amount: 0.12}});

const padTex = () => canvasTex('helipad', 512, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.strokeStyle = '#FFE08A'; c.lineWidth = 26; c.beginPath(); c.arc(w / 2, h / 2, w * 0.43, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#FFFFFF'; c.lineWidth = 8; c.beginPath(); c.arc(w / 2, h / 2, w * 0.36, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#FFFFFF'; const s = w * 0.07;
  c.fillRect(w / 2 - s * 2.4, h / 2 - s * 3, s, s * 6); c.fillRect(w / 2 + s * 1.4, h / 2 - s * 3, s, s * 6); c.fillRect(w / 2 - s * 1.4, h / 2 - s * 0.5, s * 2.8, s);
});
const Cloud: React.FC<{p: [number, number, number]; s?: number; color?: string}> = ({p, s = 1, color = '#FFD9E0'}) => (
  <group position={p} scale={s}>
    {[[0, 0, 0, 1], [1.1, -0.2, 0.2, 0.75], [-1.0, -0.25, 0, 0.7], [0.4, 0.45, -0.2, 0.65]].map(([x, y, z, r], i) => (
      <mesh key={i} position={[x, y, z]} scale={r} geometry={G.sphere(8)} material={unlit(color)} />
    ))}
  </group>
);
export const Rooftop: React.FC<{tone: Tone; sunY?: number; children?: React.ReactNode}> = ({tone, sunY = 4, children}) => {
  const slab = tileTex('#C9B2C8', 'roofSlab', 6, 6, 'rgba(90,60,100,0.3)');
  const brick = brickTex('#B88AA8', 'roofBrick', 1, 1, 0.15);
  const h = ROOF.half;
  return (
    <group>
      <CitySky sky={[[0, '#6E6CC8'], [0.45, '#F59AB8'], [0.75, '#FFB27A'], [1, '#FFE2A8']]} skyKey="dawn" center={[0, -26, -2]} radius={40} facade={'#8E6E9A'} lit={'#FFE8B0'}
        moon={{p: [-22, sunY, -48], r: 4.2, color: '#FFE9A8'}} seed={21} litRatio={0.25} skyY={10} skyH={120} />
      {/* kota kedua (lebih dekat, di bawah atap) */}
      <CitySky sky={[[0, '#6E6CC8'], [1, '#FFE2A8']]} skyKey="dawnNear" center={[2, -22, 4]} radius={22} facade={'#A07A9E'} lit={'#FFE0A8'} seed={9} litRatio={0.2} noSky />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -30, 0]} geometry={G.plane()} scale={[200, 200, 1]} material={unlit('#B98AA8')} />
      {/* gedung (badan) di bawah pelat atap */}
      <Panel p={[0, -6.2, 0]} s={[h * 2 + 0.4, 12, h * 2 + 0.4]} map={brick} unit={3} />
      <RoomFloor w={h * 2} d={h * 2} map={slab} slab={'#8E6E9A'} mirror={0.7} mix={1.8} />
      <mesh position={[PAD[0], 0.006, PAD[2]]} rotation={[-Math.PI / 2, 0, 0]} geometry={G.plane()} scale={[5, 5, 1]}>
        <meshBasicMaterial map={padTex()} transparent toneMapped={false} depthWrite={false} />
      </mesh>
      {/* tembok pembatas + pagar */}
      {[[0, -h, h * 2, 0], [-h, 0, h * 2, 1]].map(([x, z, len, rot], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, rot ? Math.PI / 2 : 0, 0]}>
          <Panel p={[0, 0.3, 0]} s={[len + 0.2, 0.6, 0.22]} map={brick} unit={1.5} />
          <TMesh geo={G.cyl(8)} color={'#E8C14E'} outline={1.2} position={[0, 1.15, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.03, len, 0.03]} />
          {Array.from({length: Math.round(len / 0.8) + 1}, (_, k) => <TMesh key={k} geo={G.cyl(6)} color={'#E8C14E'} outline={1} position={[-len / 2 + k * 0.8, 0.88, 0]} scale={[0.02, 0.55, 0.02]} />)}
        </group>
      ))}
      {/* rumah tangga (pintu atap) */}
      <group position={[-3.6, 0, -3.4]}>
        <Panel p={[0, 1.4, 0]} s={[2.2, 2.8, 2.0]} map={brick} unit={1.5} />
        <Panel p={[0, 2.85, 0]} s={[2.4, 0.12, 2.2]} color={'#6E5A8A'} />
        <Door p={[0.4, 0, 1.03]} w={0.9} h={2.2} color={'#6E5AC0'} />
      </group>
      {/* tangki air + antena */}
      <group position={[3.6, 0, -3.7]}>
        {[[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].map(([x, z], i) => <TMesh key={i} geo={G.cyl(6)} color={'#8E6E9A'} outline={1} position={[x, 0.5, z]} scale={[0.04, 1.0, 0.04]} />)}
        <TMesh geo={G.cyl(20)} color={'#7FB8D8'} outline={OLR} position={[0, 1.6, 0]} scale={[0.75, 1.2, 0.75]} />
        <TMesh geo={G.cone(20)} color={'#6A9EC0'} outline={OLR} position={[0, 2.4, 0]} scale={[0.8, 0.35, 0.8]} />
      </group>
      <group position={[4.3, 0, -1.6]}>
        <TMesh geo={G.cyl(8)} color={'#D8D4E6'} outline={1.2} position={[0, 2.0, 0]} scale={[0.04, 4.0, 0.04]} />
        {[1.4, 2.4, 3.3].map((y) => <TMesh key={y} geo={G.cyl(6)} color={'#D8D4E6'} outline={1} position={[0, y, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.02, 0.6 - y * 0.08, 0.02]} />)}
        <TMesh geo={G.sphere(10)} color={'#FF4A5A'} emissive={'#FF2A40'} emissiveIntensity={1.2} outline={1.2} position={[0, 4.05, 0]} scale={0.08} />
      </group>
      <Plant p={[-4.3, 0, 1.5]} s={1.2} />
      <Plant p={[-4.3, 0, 3.0]} s={1.0} leaf={'#4FA874'} />
      {/* awan low-poly */}
      <Cloud p={[-14, 8, -36]} s={3.2} />
      <Cloud p={[12, 12, -40]} s={4} color={'#FFE6D8'} />
      <Cloud p={[-30, 14, -20]} s={3.5} color={'#F5C8E0'} />
      {children}
    </group>
  );
};
