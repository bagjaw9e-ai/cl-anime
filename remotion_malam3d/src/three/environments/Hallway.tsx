// LORONG RUMAH MALAM (HOOK beat 2): lorong panjang (sumbu x), dinding biru-ungu + wainscoting krem, 2 lampu dinding hangat, lukisan berbingkai,
// meja konsol + tanaman, karpet runner, PINTU KAMAR di ujung kanan (tujuan karakter), jendela tinggi di ujung kiri dengan cahaya bulan.
import React from 'react';
import * as THREE from 'three';
import {G} from '../geo';
import {TMesh} from '../TMesh';
import {Tone, withTone} from '../Tone';
import {brickTex, woodTex} from '../tex';
import {Door, Frame, LightBeam, LightPool, OLR, Panel, Plant, RoomFloor, Rug, Sconce, WallX, WallZ, WindowFrame, CitySky} from './kit';

export const HALL = {x0: -5, x1: 5, z0: -1.6, z1: 1.4, door: 3.4};
export const HALL_NIGHT: Tone = {
  key: {color: '#A6B6FF', intensity: 1.2, pos: [-7, 6, 4]},
  hemi: {sky: '#7468C0', ground: '#2A2450', intensity: 1.15},
  amb: {color: '#5548A0', intensity: 0.4},
  rim: {color: '#C7B2FF', intensity: 1.0, pos: [5, 3, -3]},
  bg: '#1B1636',
  grade: {bright: 0.02, contrast: 0.06, hue: 0, sat: 0},
  tint: {color: '#A9A2FF', amount: 0.08},
  bloom: 0.55, practical: 1, beam: 0.36,
};
// zoom-in: glow pink HP menguat
export const HALL_ZOOM = withTone(HALL_NIGHT, {key: {color: '#B9A2FF'}, rim: {color: '#FF9FD0', intensity: 1.4}, grade: {contrast: 0.16},
  tint: {color: '#FFA6D4', amount: 0.12}});

export const Hallway: React.FC<{tone: Tone; doorOpen?: number; children?: React.ReactNode}> = ({tone, doorOpen = 0, children}) => {
  const wall = brickTex('#7A74C6', 'hallWall', 1, 1, 0.0);
  const wain = brickTex('#EDE2D2', 'hallWain', 1, 1, 0.0);
  const P = tone.practical;
  const W = HALL.x1 - HALL.x0, D = HALL.z1 - HALL.z0, cz = (HALL.z0 + HALL.z1) / 2;
  return (
    <group>
      <CitySky sky={[[0, '#151236'], [0.6, '#2E2868'], [1, '#6A55A8']]} skyKey="hall" stars={50} center={[-4, 0, -1]} radius={22} arc={[-0.85, 0.3]} facade={'#2E2A58'} lit={'#FFD98A'}
        moon={{p: [-16, 9, 3], r: 1.2, color: '#FFF4D6'}} seed={7} litRatio={0.3} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} geometry={G.plane()} scale={[80, 80, 1]}><meshToonMaterial color={'#2E2858'} /></mesh>
      <RoomFloor w={W} d={D} c={[0, 0, cz]} map={woodTex('#9A6E52', 'hallWood', 5, 1.6)} mirror={0.8} mix={2.4} />
      {/* dinding belakang: wainscoting krem (0-1.1) + biru-ungu di atas, pintu kamar di kanan */}
      <WallX z={HALL.z0} x0={HALL.x0} x1={HALL.x1} h={1.1} holes={[[HALL.door - 0.6, HALL.door + 0.6, 0, 2.6]]} map={wain} t={0.24} />
      <WallX z={HALL.z0} x0={HALL.x0} x1={HALL.x1} h={3.4} holes={[[HALL.x0, HALL.door - 0.6, 0, 1.1], [HALL.door - 0.6, HALL.door + 0.6, 0, 2.6], [HALL.door + 0.6, HALL.x1, 0, 1.1]]} map={wall} base={'#EDE2D2'} />
      <Panel p={[0, 1.12, HALL.z0 + 0.14]} s={[W, 0.05, 0.06]} color={'#C9A13A'} ol={1} />
      <Door p={[HALL.door, 0, HALL.z0 + 0.04]} w={1.1} h={2.55} color={'#8C5A3C'} open={doorOpen} />
      {/* ujung kiri: jendela tinggi */}
      <WallZ x={HALL.x0} z0={HALL.z0} z1={HALL.z1} h={3.4} holes={[[-1.0, 0.6, 0.6, 3.0]]} map={wall} side={1} base={'#EDE2D2'} />
      <group position={[HALL.x0 + 0.05, 0, 0]} rotation={[0, Math.PI / 2, 0]}><WindowFrame x0={-0.6} x1={1.0} y0={0.6} y1={3.0} z={0} curtain={'#7E6CD0'} open={1.2} /></group>
      {/* ujung kanan tertutup */}
      <WallZ x={HALL.x1} z0={HALL.z0} z1={HALL.z1} h={3.4} map={wall} side={-1} base={'#EDE2D2'} />
      <Frame p={[HALL.x1 - 0.13, 2.0, -0.1]} r={[0, -Math.PI / 2, 0]} w={0.9} h={0.65} art={'peach'} />
      {/* lampu dinding + lukisan */}
      <Sconce p={[-2.4, 2.05, HALL.z0 + 0.12]} practical={P} />
      <Sconce p={[1.4, 2.05, HALL.z0 + 0.12]} practical={P} />
      <Frame p={[-0.5, 2.05, HALL.z0 + 0.13]} w={1.1} h={0.75} art={'dusk'} />
      <Frame p={[-3.9, 1.95, HALL.z0 + 0.13]} w={0.6} h={0.8} art={'sea'} />
      {/* meja konsol + tanaman + vas */}
      <group position={[-1.3, 0, HALL.z0 + 0.4]}>
        <Panel p={[0, 0.78, 0]} s={[1.3, 0.06, 0.42]} color={'#D9A877'} />
        {[-0.58, 0.58].map((x) => <Panel key={x} p={[x, 0.38, 0]} s={[0.06, 0.76, 0.36]} color={'#6B4A3A'} ol={1.2} />)}
        <TMesh geo={G.sphere(14)} color={'#F2C65A'} outline={OLR} position={[0.35, 0.92, 0]} scale={[0.1, 0.13, 0.1]} />
      </group>
      <Plant p={[-1.75, 0.8, HALL.z0 + 0.4]} s={0.6} />
      <Plant p={[4.5, 0, HALL.z0 + 0.45]} s={1.1} />
      <Sconce p={[4.5, 2.05, HALL.z0 + 0.12]} practical={P} intensity={1.6} />
      {/* karpet runner */}
      <Rug p={[0, 0.012, cz + 0.25]} s={[7.6, 1.15]} base={'#B6416A'} border={'#F2C65A'} />
      {/* cahaya bulan dari jendela */}
      <LightBeam from={[HALL.x0 + 0.1, 2.5, 0.0]} to={[-2.6, 0.02, 0.2]} width={1.6} color={'rgba(180,195,255,0.9)'} opacity={tone.beam} k="hallmoon" />
      <LightPool p={[-3.0, 0.015, 0.1]} s={[2.0, 1.4]} color={'rgba(185,200,255,0.8)'} opacity={tone.beam * 1.2} />
      {children}
    </group>
  );
};
