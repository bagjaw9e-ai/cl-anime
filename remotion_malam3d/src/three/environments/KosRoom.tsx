// KAMAR KOS SEMPIT MALAM (FASE 2): kasur single di dinding belakang, kipas angin berdiri, meja kecil + kursi + lampu meja di dinding kanan,
// jendela kecil + tirai, poster, rak dinding, tas ransel, strip LED di tepi atas dinding (lightsOn → kamar terang), lantai keramik mengkilap.
// Tone ungu gelap + glow HP.
import React from 'react';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {Tone, withTone} from '../Tone';
import {brickTex, tileTex} from '../tex';
import {Chair, CitySky, Frame, LedStrip, OLR, Panel, RoomFloor, Table, WallX, WallZ, WindowFrame} from './kit';

export const KOS = {half: 2.4};
export const KOS_BED = {x: -1.05, z: -1.85, top: 0.55, len: 2.1, w: 1.0}; // kasur single sepanjang sumbu x
export const KOS_FAN: [number, number, number] = [0.55, 0, -1.85];
export const KOS_WALLP: [number, number, number] = [1.4, 1.65, -2.27]; // titik dinding kosong (saklar SIMPATIK / keran / papan)
export const KOS_NIGHT: Tone = {
  key: {color: '#8E86D8', intensity: 0.85, pos: [5, 6, 4]},
  hemi: {sky: '#4C3F86', ground: '#1C1630', intensity: 0.95},
  amb: {color: '#3E3270', intensity: 0.32},
  rim: {color: '#FF8ACB', intensity: 1.2, pos: [-3, 3, 3]},
  bg: '#150F2A',
  grade: {bright: 0, contrast: 0.08, hue: 0, sat: 0.02},
  tint: {color: '#C79BFF', amount: 0.1},
  bloom: 0.6, practical: 0.5, beam: 0.2,
};
export const KOS_LIT = withTone(KOS_NIGHT, {key: {color: '#FFF1D6', intensity: 1.6}, hemi: {sky: '#B8B0F0', ground: '#4A4278', intensity: 1.3}, amb: {intensity: 0.5},
  rim: {color: '#FFE2B8', intensity: 1.0}, grade: {contrast: 0.06, bright: 0.04}, tint: {color: '#FFF0E0', amount: 0.04}, practical: 1.4});
export const KOS_SIREN = withTone(KOS_LIT, {key: {color: '#FFD36B'}, rim: {color: '#FFB020', intensity: 1.5}, grade: {contrast: 0.2}, tint: {color: '#FFC86B', amount: 0.14}});
export const KOS_BLUE = withTone(KOS_NIGHT, {key: {color: '#8FD8FF', intensity: 1.4}, hemi: {sky: '#5A7AD8'}, rim: {color: '#6FD0FF', intensity: 1.5},
  grade: {contrast: 0.14}, tint: {color: '#8FC8FF', amount: 0.16}});

export const StandingFan: React.FC<{p: [number, number, number]; r?: [number, number, number]; spin?: number}> = ({p, r, spin = 0}) => (
  <group position={p} rotation={r}>
    <TMesh geo={G.cyl(18)} color={'#F3EEF9'} outline={OLR} position={[0, 0.04, 0]} scale={[0.26, 0.08, 0.26]} />
    <TMesh geo={G.cyl(10)} color={'#E3DCF0'} outline={1.2} position={[0, 0.6, 0]} scale={[0.03, 1.1, 0.03]} />
    <group position={[0, 1.2, 0.02]}>
      <TMesh geo={G.sphere(12)} color={'#F3EEF9'} outline={OLR} position={[0, 0, -0.1]} scale={[0.1, 0.1, 0.14]} />
      <TMesh geo={G.torus(0.04, 32)} color={'#7FD3E8'} outline={1.5} position={[0, 0, 0.05]} scale={[0.36, 0.36, 0.36]} />
      <group position={[0, 0, 0.04]} rotation={[0, 0, deg(spin)]}>
        {[0, 120, 240].map((a) => (
          <TMesh key={a} geo={G.sphere(10)} color={'#7FD3E8'} outline={1.2} rotation={[0, 0, deg(a)]} position={[Math.cos(deg(a + 90)) * 0.17, Math.sin(deg(a + 90)) * 0.17, 0]} scale={[0.09, 0.15, 0.02]} />
        ))}
        <TMesh geo={G.sphere(10)} color={'#F3EEF9'} outline={1.2} scale={[0.05, 0.05, 0.04]} />
      </group>
      {[-0.3, -0.15, 0, 0.15, 0.3].map((x) => <TMesh key={x} geo={G.cyl(6)} color={'#E3DCF0'} outline={0} position={[x, 0, 0.09]} scale={[0.006, 0.66 * Math.sqrt(1 - (x / 0.36) ** 2), 0.006]} />)}
    </group>
  </group>
);
export const KosRoom: React.FC<{tone: Tone; lightsOn?: number; deskLamp?: number; fanSpin?: number; children?: React.ReactNode}> = ({tone, lightsOn = 0, deskLamp = 1, fanSpin = 0, children}) => {
  const wall = brickTex('#7466B8', 'kosWall', 1, 1, 0.0);
  const floor = tileTex('#D9CFEA', 'kosFloor', 4, 4, 'rgba(80,60,130,0.45)');
  const P = tone.practical, H = 3.2, h = KOS.half;
  return (
    <group>
      <CitySky sky={[[0, '#0E0A24'], [0.6, '#221B52'], [1, '#4E3A86']]} skyKey="kos" stars={40} center={[0, 0, -3]} radius={20} facade={'#241F48'} lit={'#FFC98A'} seed={5} litRatio={0.25} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} geometry={G.plane()} scale={[80, 80, 1]}><meshToonMaterial color={'#221C44'} /></mesh>
      <RoomFloor w={h * 2} d={h * 2} map={floor} slab={'#3A2F66'} mirror={0.75} mix={2.0} />
      <WallX z={-h} x0={-h} x1={h} h={H} holes={[[0.2, 1.3, 1.5, 2.5]]} map={wall} base={'#3B2F66'} />
      <WindowFrame x0={0.2} x1={1.3} y0={1.5} y1={2.5} z={-h + 0.05} curtain={'#E58AA8'} open={1.2} />
      <WallZ x={h} z0={-h} z1={h} h={H} map={wall} side={-1} base={'#3B2F66'} />
      {/* strip LED di tepi atas dinding */}
      <LedStrip a={[-h, H - 0.12, -h + 0.12]} b={[h, H - 0.12, -h + 0.12]} color={'#FFF1D6'} on={lightsOn} />
      <LedStrip a={[h - 0.12, H - 0.12, -h]} b={[h - 0.12, H - 0.12, h]} color={'#FFF1D6'} on={lightsOn} />
      {lightsOn > 0.01 ? <pointLight position={[0, 2.8, -0.6]} color={'#FFF1D6'} intensity={4 * lightsOn} distance={7} decay={1.4} /> : null}
      {/* poster + rak dinding */}
      <Frame p={[-1.3, 2.25, -h + 0.13]} w={0.7} h={0.95} art={'night'} frame={'#F3EEF9'} />
      <Frame p={[-0.4, 2.45, -h + 0.13]} w={0.5} h={0.5} art={'sunset'} frame={'#F3EEF9'} />
      <group position={[h - 0.13, 2.1, 0.6]} rotation={[0, -Math.PI / 2, 0]}>
        <Panel p={[0, 0, 0.1]} s={[1.1, 0.05, 0.24]} color={'#D9A877'} ol={1.2} />
        {[-0.4, -0.25, -0.12].map((x, i) => <Panel key={x} p={[x, 0.15, 0.1]} s={[0.1, 0.26, 0.18]} color={['#F2C65A', '#5EA8E9', '#E9645E'][i]} ol={1} />)}
        <TMesh geo={G.cyl(12)} color={'#7FD3C0'} outline={1.2} position={[0.3, 0.1, 0.1]} scale={[0.07, 0.16, 0.07]} />
      </group>
      {/* kasur single */}
      <group position={[KOS_BED.x, 0, KOS_BED.z]}>
        <Panel p={[0, 0.14, 0]} s={[KOS_BED.len + 0.06, 0.28, KOS_BED.w + 0.06]} color={'#5E4470'} />
        <TMesh geo={G.rbox(0.08, 3)} color={'#F1ECF8'} outline={OLR} position={[0, 0.41, 0]} scale={[KOS_BED.len, 0.28, KOS_BED.w]} />
        <TMesh geo={G.rbox(0.12, 3)} color={'#FFFFFF'} outline={OLR} position={[-KOS_BED.len / 2 + 0.3, 0.6, -0.05]} scale={[0.42, 0.16, 0.7]} />
        <TMesh geo={G.rbox(0.06, 3)} color={'#7FD3C0'} outline={OLR} position={[0.45, 0.58, 0.02]} rotation={[0, deg(4), deg(-3)]} scale={[1.0, 0.09, KOS_BED.w + 0.04]} />
      </group>
      <StandingFan p={KOS_FAN} r={[0, deg(15), 0]} spin={fanSpin} />
      {/* meja kecil + kursi + lampu meja di dinding kanan */}
      <Table p={[h - 0.45, 0, -0.9]} w={0.7} d={1.2} h={0.74} top={'#E8D3B8'} />
      <Chair p={[h - 1.05, 0, -0.9]} r={[0, Math.PI / 2, 0]} color={'#F59AB8'} />
      <group position={[h - 0.5, 0.74, -1.3]}>
        <TMesh geo={G.cyl(12)} color={'#3B3358'} outline={1.2} position={[0, 0.02, 0]} scale={[0.1, 0.04, 0.1]} />
        <TMesh geo={G.cyl(8)} color={'#3B3358'} outline={1.2} position={[0, 0.2, 0]} rotation={[0, 0, deg(-15)]} scale={[0.02, 0.36, 0.02]} />
        <TMesh geo={G.cone(16)} color={'#FFE7B8'} emissive={'#FFC46B'} emissiveIntensity={deskLamp * 0.8} outline={OLR} position={[-0.08, 0.4, 0]} rotation={[0, 0, deg(40)]} scale={[0.12, 0.16, 0.12]} />
        {deskLamp > 0.01 ? <pointLight position={[-0.15, 0.3, 0]} color={'#FFC27A'} intensity={1.4 * deskLamp * P} distance={2.6} decay={1.8} /> : null}
      </group>
      {/* ransel di lantai */}
      <group position={[h - 0.6, 0, 0.6]} rotation={[0, deg(-30), 0]}>
        <TMesh geo={G.rbox(0.2, 3)} color={'#E9645E'} outline={OLR} position={[0, 0.25, 0]} scale={[0.4, 0.5, 0.22]} />
        <TMesh geo={G.rbox(0.2, 3)} color={'#C84B4B'} outline={1.2} position={[0, 0.18, 0.12]} scale={[0.3, 0.22, 0.06]} />
      </group>
      {children}
    </group>
  );
};
