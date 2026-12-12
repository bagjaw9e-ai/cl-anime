// KAMAR MANDI MALAM (HOOK beat 1): ruangan kecil cutaway, keramik lavender setengah dinding + cat krem di atas, CERMIN besar berbingkai emas
// di atas wastafel (pantulan asli via MeshReflectorMaterial, karakter & ruangan ikut terpantul), lampu strip cermin hangat, bathtub + tirai,
// rak handuk, jendela buram malam, lantai keramik kotak mengkilap.
import React from 'react';
import * as THREE from 'three';
import {MeshReflectorMaterial} from '@react-three/drei';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {Tone, withTone} from '../Tone';
import {brickTex, tileTex} from '../tex';
import {unlit} from '../toon';
import {LedStrip, OLR, Panel, Plant, ReflectWall, RoomFloor, WallX, WallZ, WindowFrame} from './kit';

export const MIRROR = {x: 0.3, y0: 1.15, y1: 2.55, w: 1.6, z: -2.47}; // permukaan cermin (dinding belakang)
export const SINK_P: [number, number, number] = [0.3, 0, -2.2];
export const BATH_NIGHT: Tone = {
  key: {color: '#DCE4FF', intensity: 1.25, pos: [3, 7, 5]},
  hemi: {sky: '#B9B2E8', ground: '#4A4472', intensity: 1.15},
  amb: {color: '#8C84C8', intensity: 0.4},
  rim: {color: '#FFD6A8', intensity: 0.9, pos: [-4, 3, -3]},
  bg: '#2A2650',
  grade: {bright: 0.03, contrast: 0.04, hue: 0, sat: -0.04},
  tint: {color: '#D8D2FF', amount: 0.05},
  bloom: 0.45, practical: 1, beam: 0.25,
};
// zoom-in: dingin teal + kontras naik (tempat sama)
export const BATH_ZOOM = withTone(BATH_NIGHT, {key: {color: '#E8F6FF', intensity: 1.35}, rim: {color: '#8FE3FF', intensity: 1.3},
  grade: {contrast: 0.15, sat: 0.02}, tint: {color: '#BFE8FF', amount: 0.11}});

const MirrorGlass: React.FC<{w: number; h: number}> = ({w, h}) => (
  <mesh geometry={G.plane()} scale={[w, h, 1]}>
    <MeshReflectorMaterial mirror={1} mixStrength={2.6} resolution={512} blur={[0, 0]} mixBlur={0} color={'#DCE8FF'} roughness={1} metalness={0}
      depthScale={0} minDepthThreshold={0.9} maxDepthThreshold={1} />
  </mesh>
);

export const Bathroom: React.FC<{tone: Tone; vanity?: number; children?: React.ReactNode}> = ({tone, vanity = 1, children}) => {
  const tiles = tileTex('#C7BDF0', 'bathWall', 1, 1, 'rgba(90,70,150,0.35)');
  const paint = brickTex('#F1E6D8', 'bathPaint', 1, 1, 0.0);
  const floor = tileTex('#EDE6F7', 'bathFloor', 5, 5, 'rgba(110,90,160,0.45)');
  const P = tone.practical;
  const H = 3.6;
  return (
    <group>
      <mesh position={[0, 0, 0]} scale={[60, 60, 60]} geometry={G.sphere(16)}><meshBasicMaterial color={tone.bg} side={THREE.BackSide} toneMapped={false} /></mesh>
      <RoomFloor w={5.2} d={5.2} map={floor} slab={'#4E4380'} mirror={0.8} mix={2.2} />
      {/* dinding belakang: keramik bawah (0-1.3) + cat atas; lubang cermin */}
      <WallX z={-2.6} x0={-2.6} x1={2.6} h={1.3} map={tiles} t={0.22} />
      <WallX z={-2.6} x0={-2.6} x1={2.6} h={H} holes={[[-2.6, 2.6, 0, 1.3]]} map={paint} t={0.2} base={'#F1E6D8'} />
      {/* dinding kiri: keramik penuh + jendela buram */}
      <WallZ x={-2.6} z0={-2.6} z1={2.6} h={H} holes={[[-1.6, -0.4, 1.7, 2.9]]} map={tiles} side={1} />
      <group position={[-2.6, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <WindowFrame x0={0.4} x1={1.6} y0={1.7} y1={2.9} z={0} curtain={'#9C8CE0'} open={1.4} />
        <mesh position={[1.0, 2.3, 0.05]} geometry={G.plane()} scale={[1.2, 1.2, 1]} material={unlit('#8FA6F0', {transparent: true, opacity: 0.85})} />
      </group>
      {/* cermin + bingkai emas + lampu strip */}
      <group position={[MIRROR.x, (MIRROR.y0 + MIRROR.y1) / 2, MIRROR.z]}>
        <Panel p={[0, 0, -0.03]} s={[MIRROR.w + 0.2, MIRROR.y1 - MIRROR.y0 + 0.2, 0.06]} color={'#E8C14E'} ol={2} />
        <group position={[0, 0, 0.005]}><MirrorGlass w={MIRROR.w} h={MIRROR.y1 - MIRROR.y0} /></group>
        <LedStrip a={[-MIRROR.w / 2, (MIRROR.y1 - MIRROR.y0) / 2 + 0.16, 0.02]} b={[MIRROR.w / 2, (MIRROR.y1 - MIRROR.y0) / 2 + 0.16, 0.02]} color={'#FFE2B0'} on={vanity} thick={0.06} />
        {vanity > 0.01 ? <pointLight position={[0, 0.9, 0.6]} color={'#FFD9A6'} intensity={2.4 * vanity * P} distance={4.5} decay={1.6} /> : null}
      </group>
      {/* wastafel + kabinet */}
      <group position={SINK_P}>
        <Panel p={[0, 0.42, 0.05]} s={[1.5, 0.84, 0.56]} color={'#8E74C8'} />
        <Panel p={[-0.37, 0.42, 0.34]} s={[0.66, 0.7, 0.02]} color={'#A48ADA'} ol={1} />
        <Panel p={[0.37, 0.42, 0.34]} s={[0.66, 0.7, 0.02]} color={'#A48ADA'} ol={1} />
        <Panel p={[0, 0.87, 0.05]} s={[1.6, 0.06, 0.62]} color={'#F7F3FC'} />
        <TMesh geo={G.cyl(24, 1, 0.8)} color={'#FFFFFF'} outline={OLR} position={[0, 0.94, 0.08]} scale={[0.3, 0.1, 0.22]} />
        <TMesh geo={G.cyl(10)} color={'#D8D4E6'} outline={1.2} position={[0, 1.06, -0.15]} scale={[0.03, 0.2, 0.03]} />
        <TMesh geo={G.cyl(10)} color={'#D8D4E6'} outline={1.2} position={[0, 1.15, -0.06]} rotation={[deg(90), 0, 0]} scale={[0.025, 0.18, 0.025]} />
        <TMesh geo={G.cyl(12, 0.8, 1)} color={'#7FD3C0'} outline={1.2} position={[0.55, 0.98, -0.05]} scale={[0.07, 0.16, 0.07]} />
        <TMesh geo={G.sphere(10)} color={'#F59AB8'} outline={1.2} position={[-0.55, 0.95, -0.05]} scale={[0.09, 0.07, 0.09]} />
      </group>
      {/* bathtub di pojok kiri belakang + tirai */}
      <group position={[-1.8, 0, -1.3]}>
        <TMesh geo={G.rbox(0.12, 3)} color={'#FFFFFF'} outline={OLR} position={[0, 0.3, 0]} scale={[1.4, 0.6, 2.4]} />
        <mesh position={[0, 0.58, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={G.plane()} scale={[1.15, 2.15, 1]} material={unlit('#9ED8F0', {transparent: true, opacity: 0.75})} />
        <TMesh geo={G.cyl(8)} color={'#C9A13A'} outline={1.2} position={[0.72, 2.35, 0]} rotation={[deg(90), 0, 0]} scale={[0.02, 2.4, 0.02]} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <TMesh key={i} geo={G.cap(10)} color={i % 2 ? '#F5B8CF' : '#FFFFFF'} outline={OLR} position={[0.72, 1.6, -0.85 + i * 0.16]} scale={[0.06, 0.33, 0.07]} />
        ))}
      </group>
      {/* rak handuk di dinding kiri */}
      <group position={[-2.48, 1.35, 1.2]} rotation={[0, Math.PI / 2, 0]}>
        <TMesh geo={G.cyl(8)} color={'#C9A13A'} outline={1.2} rotation={[0, 0, Math.PI / 2]} scale={[0.02, 0.8, 0.02]} />
        <TMesh geo={G.rbox(0.05, 2)} color={'#7FD3C0'} outline={OLR} position={[0, -0.32, 0.03]} scale={[0.6, 0.66, 0.05]} />
        <TMesh geo={G.box()} color={'#FFFFFF'} outline={0} position={[0, -0.5, 0.058]} scale={[0.6, 0.05, 0.005]} />
      </group>
      {/* sisi terbuka (depan & kanan) hanya terlihat di pantulan cermin */}
      <ReflectWall p={[0, H / 2, 2.6]} ry={Math.PI} w={5.2} h={H} map={paint} />
      <ReflectWall p={[2.6, H / 2, 0]} ry={-Math.PI / 2} w={5.2} h={H} map={tiles} />
      {/* keset + tanaman */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.3, 0.012, -1.2]} scale={[1.2, 0.7, 1]} geometry={G.plane()} receiveShadow><meshToonMaterial color={'#F5B8CF'} /></mesh>
      <Plant p={[2.05, 0, -2.1]} s={1.0} leaf={'#6CC48A'} pot={'#F2F0F8'} />
      {children}
    </group>
  );
};
