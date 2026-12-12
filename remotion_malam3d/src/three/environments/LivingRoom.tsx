// RUANG TENGAH APARTEMEN MALAM (FASE 1): dinding kaca besar ke kota malam, sofa lavender menghadap TV MATI di dinding kiri (layar memantulkan
// ruangan/wajah via reflector), meja kopi, karpet, lampu berdiri hangat di belakang sofa (kabel ke stopkontak), jam digital di dinding,
// lemari rendah + vas, tanaman sudut. Tone ungu-biru malam + lampu kuning hangat.
import React from 'react';
import * as THREE from 'three';
import {MeshReflectorMaterial} from '@react-three/drei';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {Tone, withTone} from '../Tone';
import {brickTex, woodTex} from '../tex';
import {CitySky, LightPool, OLR, Outlet, Panel, Plant, ReflectWall, RoomFloor, Rug, Table, WallX, WallZ} from './kit';
import {canvasTex, rr} from '../props/HandProps';
import {FONT} from '../../fonts';

export const SOFA = {x: 0.7, z: -0.5, seat: 0.48}; // sofa menghadap -x (ke TV)
export const TV = {x: -3.42, y: 1.45, z: -0.5, w: 2.0, h: 1.15};
export const COFFEE: [number, number, number] = [-1.15, 0, -0.5];
export const FLOOR_LAMP: [number, number, number] = [1.55, 0, -1.85];
export const CLOCK_P: [number, number, number] = [-3.5, 2.45, -0.5]; // jam digital di dinding TV (di atas TV)
export const LIVING_NIGHT: Tone = {
  key: {color: '#AFC0FF', intensity: 1.25, pos: [3, 7, -8]},
  hemi: {sky: '#7A70C8', ground: '#2B2550', intensity: 1.1},
  amb: {color: '#5D52A6', intensity: 0.4},
  rim: {color: '#FFD49A', intensity: 1.0, pos: [4, 3, 3]},
  bg: '#1E1A40',
  grade: {bright: 0.02, contrast: 0.04, hue: 0, sat: 0},
  tint: {color: '#BDB4FF', amount: 0.06},
  bloom: 0.5, practical: 1, beam: 0.3,
};
export const LIVING_AMBER = withTone(LIVING_NIGHT, {key: {color: '#FFC98A', intensity: 1.2}, rim: {color: '#FFB86A', intensity: 1.3}, grade: {contrast: 0.12},
  tint: {color: '#FFC9A0', amount: 0.1}});
export const LIVING_MAGENTA = withTone(LIVING_NIGHT, {key: {color: '#E59AE8'}, hemi: {sky: '#8A5AB8', ground: '#2E1A44'}, rim: {color: '#FF8FD0', intensity: 1.3},
  grade: {contrast: 0.18, sat: 0.04}, tint: {color: '#E8A6F0', amount: 0.12}, bg: '#2A1640'});

// jam digital dinding (teks canvas, ganti tiap menit tampil)
export const clockTex = (txt: string) => canvasTex('clk' + txt, 256, 96, (c, w, h) => {
  rr(c, 0, 0, w, h, 14); c.fillStyle = '#1B1530'; c.fill();
  c.fillStyle = '#FF5A7A'; c.font = `800 70px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#FF5A7A'; c.shadowBlur = 12;
  c.fillText(txt, w / 2, h / 2 + 4);
});
export const DigitalClock: React.FC<{p: [number, number, number]; r?: [number, number, number]; txt: string; s?: number; pop?: number}> = ({p, r, txt, s = 1, pop = 1}) => (
  <group position={p} rotation={r} scale={s * pop}>
    <TMesh geo={G.rbox(0.08, 2)} color={'#3B2A5C'} outline={2.4} scale={[0.86, 0.36, 0.08]} />
    <mesh position={[0, 0, 0.042]} geometry={G.plane()} scale={[0.76, 0.28, 1]}><meshBasicMaterial map={clockTex(txt)} toneMapped={false} /></mesh>
  </group>
);
const TvScreen: React.FC<{w: number; h: number; on?: THREE.Texture | null}> = ({w, h, on}) => (
  <mesh geometry={G.plane()} scale={[w, h, 1]}>
    {on ? <meshBasicMaterial map={on} toneMapped={false} /> : (
      <MeshReflectorMaterial mirror={0.85} mixStrength={1.6} resolution={512} blur={[40, 20]} mixBlur={0.3} color={'#5A5680'} roughness={0.9} metalness={0}
        depthScale={0} minDepthThreshold={0.9} maxDepthThreshold={1} />
    )}
  </mesh>
);
export const LivingRoom: React.FC<{tone: Tone; lamp?: number; lampFlicker?: number; tvOn?: THREE.Texture | null; clock?: string; clockPop?: number; cushion?: boolean; cable?: boolean;
  children?: React.ReactNode}> = ({tone, lamp = 1, lampFlicker = 1, tvOn = null, clock = '01:00', clockPop = 1, cushion = true, cable = true, children}) => {
  const wall = brickTex('#9C90D6', 'livWall', 1, 1, 0.0);
  const cream = brickTex('#E9DCCB', 'livCream', 1, 1, 0.1);
  const P = tone.practical, L = lamp * lampFlicker;
  return (
    <group>
      <CitySky sky={[[0, '#16123A'], [0.5, '#2F2870'], [0.85, '#6C4FA0'], [1, '#C07AB0']]} skyKey="living" stars={70} center={[0, 0, -4]} radius={26} facade={'#332E62'}
        lit={'#FFD98A'} moon={{p: [-8, 11, -26], r: 1.3, color: '#FFF4D6'}} seed={11} litRatio={0.4} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} geometry={G.plane()} scale={[80, 80, 1]}><meshToonMaterial color={'#2E2858'} /></mesh>
      <RoomFloor w={7.2} d={7.2} map={woodTex('#A87E5E', 'livWood', 3, 3)} mirror={0.8} mix={2.2} />
      {/* dinding belakang: bagian kiri solid (jam), kanan = dinding kaca */}
      <WallX z={-3.6} x0={-3.6} x1={3.6} h={3.8} holes={[[-0.9, 3.4, 0.25, 3.5]]} map={wall} />
      {/* rangka kaca */}
      {[-0.9, 0.53, 1.97, 3.4].map((x) => <Panel key={x} p={[x, 1.875, -3.55]} s={[0.07, 3.25, 0.12]} color={'#2E2A48'} ol={1.2} />)}
      <Panel p={[1.25, 0.25, -3.55]} s={[4.37, 0.08, 0.14]} color={'#2E2A48'} ol={1.2} />
      <Panel p={[1.25, 3.5, -3.55]} s={[4.37, 0.08, 0.14]} color={'#2E2A48'} ol={1.2} />
      <mesh position={[1.25, 1.875, -3.56]} geometry={G.plane()} scale={[4.3, 3.25, 1]}><meshBasicMaterial color={'#BFD3FF'} transparent opacity={0.07} depthWrite={false} /></mesh>
      <DigitalClock p={CLOCK_P} r={[0, Math.PI / 2, 0]} txt={clock} pop={clockPop} />
      {/* dinding kiri krem + TV */}
      <WallZ x={-3.6} z0={-3.6} z1={3.6} h={3.8} map={cream} side={1} />
      <group position={[TV.x, TV.y, TV.z]} rotation={[0, Math.PI / 2, 0]}>
        <TMesh geo={G.rbox(0.03, 2)} color={'#1E1A2E'} outline={2} scale={[TV.w + 0.12, TV.h + 0.12, 0.08]} />
        <group position={[0, 0, 0.045]}><TvScreen w={TV.w} h={TV.h} on={tvOn} /></group>
      </group>
      {/* lemari TV rendah */}
      <group position={[-3.2, 0, -0.5]}>
        <Panel p={[0, 0.27, 0]} s={[0.55, 0.54, 2.6]} color={'#D9A877'} />
        {[-0.85, 0, 0.85].map((z) => <Panel key={z} p={[0.28, 0.27, z]} s={[0.02, 0.4, 0.78]} color={'#C08F62'} ol={1} />)}
        <TMesh geo={G.cyl(14, 0.6, 1)} color={'#7FD3C0'} outline={OLR} position={[0, 0.72, 1.05]} scale={[0.1, 0.36, 0.1]} />
      </group>
      {/* sofa (menghadap -x) */}
      <group position={[SOFA.x, 0, SOFA.z]}>
        <TMesh geo={G.rbox(0.12, 3)} color={'#B7A6EC'} outline={OLR} position={[0, 0.25, 0]} scale={[1.05, 0.42, 2.5]} />
        <TMesh geo={G.rbox(0.12, 3)} color={'#C9BAF5'} outline={OLR} position={[-0.08, 0.5, 0]} scale={[0.9, 0.16, 2.2]} />
        <TMesh geo={G.rbox(0.14, 3)} color={'#A795E4'} outline={OLR} position={[0.45, 0.78, 0]} scale={[0.25, 0.8, 2.5]} />
        {[-1, 1].map((sd) => <TMesh key={sd} geo={G.rbox(0.12, 3)} color={'#A795E4'} outline={OLR} position={[0.02, 0.6, sd * 1.25]} scale={[1.05, 0.34, 0.26]} />)}
        {cushion ? <TMesh geo={G.rbox(0.2, 3)} color={'#F2C65A'} outline={OLR} position={[0.22, 0.78, 0.8]} rotation={[deg(10), 0, deg(-14)]} scale={[0.16, 0.42, 0.42]} /> : null}
        <TMesh geo={G.rbox(0.2, 3)} color={'#F59AB8'} outline={OLR} position={[0.22, 0.78, -0.85]} rotation={[deg(-8), 0, deg(-12)]} scale={[0.16, 0.4, 0.4]} />
        {[[-0.4, -1.1], [0.4, -1.1], [-0.4, 1.1], [0.4, 1.1]].map(([x, z], i) => <TMesh key={i} geo={G.cyl(8)} color={'#5E4470'} outline={1} position={[x, 0.03, z]} scale={[0.04, 0.06, 0.04]} />)}
      </group>
      {/* meja kopi + karpet */}
      <Rug p={[-0.9, 0.012, -0.5]} s={[3.0, 2.6]} base={'#D8607E'} border={'#F2C65A'} />
      <Table p={COFFEE} w={0.9} d={1.4} h={0.4} top={'#F3E6D2'} leg={'#6B4A3A'} />
      {/* lampu berdiri + kabel ke stopkontak */}
      <group position={FLOOR_LAMP}>
        <TMesh geo={G.cyl(16)} color={'#3B3358'} outline={OLR} position={[0, 0.03, 0]} scale={[0.22, 0.06, 0.22]} />
        <TMesh geo={G.cyl(8)} color={'#C9A13A'} outline={1.2} position={[0, 0.9, 0]} scale={[0.025, 1.75, 0.025]} />
        <TMesh geo={G.cyl(20, 0.62, 1)} color={'#FFEBC2'} emissive={'#FFC46B'} emissiveIntensity={L * 0.9} outline={OLR} position={[0, 1.88, 0]} scale={[0.3, 0.36, 0.3]} />
        {L > 0.01 ? <pointLight position={[0, 1.7, 0.2]} color={'#FFC27A'} intensity={3.2 * L * P} distance={5.5} decay={1.6} /> : null}
      </group>
      {cable ? <TMesh geo={G.cyl(6)} color={'#2A2340'} outline={0} position={[1.55, 0.02, -2.7]} rotation={[deg(90), 0, 0]} scale={[0.012, 1.7, 0.012]} /> : null}
      <Outlet p={[1.55, 0.3, -3.47]} />
      <TMesh geo={G.cyl(6)} color={'#2A2340'} outline={0} position={[1.55, 0.16, -3.5]} scale={[0.012, 0.3, 0.012]} />
      <LightPool p={[1.4, 0.015, -1.6]} s={[2.6, 2.6]} color={'rgba(255,200,130,0.85)'} opacity={0.35 * L} />
      <ReflectWall p={[3.6, 1.9, 0]} ry={-Math.PI / 2} w={7.2} h={3.8} map={cream} />
      <ReflectWall p={[0, 1.9, 3.6]} ry={Math.PI} w={7.2} h={3.8} map={wall} />
      <Plant p={[-3.0, 0, -3.0]} s={1.3} />
      <Plant p={[3.05, 0, 2.6]} s={1.1} leaf={'#4FA874'} pot={'#F2F0F8'} />
      {children}
    </group>
  );
};
