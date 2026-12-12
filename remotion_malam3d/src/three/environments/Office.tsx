// KANTOR OPEN SPACE PAGI (FASE 4): jendela besar ke kota pagi + sorot cahaya matahari, 2x2 meja kerja dengan monitor & kursi, partisi
// kubikel kain lavender, pintu masuk di dinding kiri, dispenser air, papan tulis, tanaman. Tone peach-krem pagi ala referensi.
import React from 'react';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {Tone, withTone} from '../Tone';
import {brickTex, woodTex} from '../tex';
import {Chair, CitySky, Door, LightBeam, LightPool, OLR, Panel, Plant, RoomFloor, Table, WallX, WallZ} from './kit';
import {unlit} from '../toon';

export const OFF = {half: 4};
export const OFF_DOOR: [number, number, number] = [-3.92, 0, 2.2];
export const DESKS: Array<[number, number, number]> = [[-1.2, 0, -1.6], [1.6, 0, -1.6], [-1.2, 0, 0.9], [1.6, 0, 0.9]]; // pusat meja (kursi di +z)
export const CUBICLE_P: [number, number, number] = [0.2, 0, -0.35]; // partisi tengah (bersandar)
export const OFFICE_MORNING: Tone = {
  key: {color: '#FFD9A8', intensity: 2.0, pos: [6, 6, -9]},
  hemi: {sky: '#FFE9D6', ground: '#B79FC8', intensity: 1.2},
  amb: {color: '#F2D6E8', intensity: 0.45},
  rim: {color: '#FFC9A0', intensity: 0.8, pos: [-5, 3, 4]},
  bg: '#F4C9A8',
  grade: {bright: 0.04, contrast: 0.02, hue: 0, sat: -0.02},
  tint: {color: '#FFE2C4', amount: 0.06},
  bloom: 0.5, practical: 0.6, beam: 0.45,
};
export const OFFICE_WARM = withTone(OFFICE_MORNING, {key: {color: '#FFC490', intensity: 2.1}, grade: {contrast: 0.14, sat: 0.04}, tint: {color: '#FFC79A', amount: 0.12}});
export const OFFICE_FOG = withTone(OFFICE_MORNING, {grade: {contrast: -0.1, sat: -0.25, bright: 0.02}, tint: {color: '#D8D4E8', amount: 0.15}, key: {intensity: 1.5}});

export const DeskSet: React.FC<{p: [number, number, number]; screen?: React.ReactNode; chair?: boolean; mug?: string}> = ({p, screen, chair = true, mug = '#F59AB8'}) => (
  <group position={p}>
    <Table p={[0, 0, 0]} w={1.6} d={0.8} h={0.76} top={'#F3E6D2'} leg={'#8A7AA8'} />
    <group position={[0, 0.76, -0.18]}>
      <TMesh geo={G.box()} color={'#3B3358'} outline={1.2} position={[0, 0.02, 0]} scale={[0.26, 0.03, 0.18]} />
      <TMesh geo={G.box()} color={'#3B3358'} outline={1.2} position={[0, 0.18, -0.02]} scale={[0.05, 0.3, 0.05]} />
      <TMesh geo={G.rbox(0.05, 2)} color={'#2A2F48'} outline={2} position={[0, 0.48, 0]} scale={[0.92, 0.54, 0.05]} />
      <group position={[0, 0.48, 0.027]}>{screen ?? <mesh geometry={G.plane()} scale={[0.84, 0.46, 1]} material={unlit('#BFD8F0')} />}</group>
      <TMesh geo={G.rbox(0.2, 2)} color={'#E3DCF0'} outline={1.2} position={[0, 0.02, 0.36]} scale={[0.5, 0.02, 0.16]} />
      <TMesh geo={G.cyl(12)} color={mug} outline={1.2} position={[0.55, 0.07, 0.25]} scale={[0.05, 0.12, 0.05]} />
    </group>
    {chair ? (
      <group position={[0, 0, 0.75]}>
        <TMesh geo={G.cyl(16)} color={'#3B3358'} outline={1.2} position={[0, 0.05, 0]} scale={[0.3, 0.04, 0.3]} />
        <TMesh geo={G.cyl(8)} color={'#8A7AA8'} outline={1.2} position={[0, 0.25, 0]} scale={[0.035, 0.4, 0.035]} />
        <TMesh geo={G.rbox(0.12, 2)} color={'#5E4A9A'} outline={OLR} position={[0, 0.48, 0]} scale={[0.5, 0.09, 0.48]} />
        <TMesh geo={G.rbox(0.12, 2)} color={'#5E4A9A'} outline={OLR} position={[0, 0.85, 0.22]} scale={[0.48, 0.58, 0.08]} />
      </group>
    ) : null}
  </group>
);
export const Partition: React.FC<{p: [number, number, number]; len: number; r?: [number, number, number]; h?: number}> = ({p, len, r, h = 1.25}) => (
  <group position={p} rotation={r}>
    <TMesh geo={G.rbox(0.03, 2)} color={'#B7A6EC'} outline={OLR} position={[0, h / 2, 0]} scale={[len, h, 0.07]} />
    <Panel p={[0, h + 0.02, 0]} s={[len + 0.04, 0.05, 0.1]} color={'#E3DCF0'} ol={1.2} />
  </group>
);
export const Office: React.FC<{tone: Tone; screens?: Array<React.ReactNode | undefined>; doorOpen?: number; children?: React.ReactNode}> = ({tone, screens = [], doorOpen = 0, children}) => {
  const wall = brickTex('#EBDCCF', 'offWall', 1, 1, 0.08);
  const h = OFF.half, H = 3.8;
  return (
    <group>
      <CitySky sky={[[0, '#A9C4F0'], [0.55, '#F7D2C0'], [0.85, '#FFC9A0'], [1, '#FFE6C8']]} skyKey="morning" center={[0, 0, -4]} radius={28} facade={'#C7B8DC'} lit={'#FFF4DC'}
        moon={{p: [14, 9, -26], r: 2.2, color: '#FFF1C8'}} seed={13} litRatio={0.15} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} geometry={G.plane()} scale={[90, 90, 1]}><meshToonMaterial color={'#C9B4C8'} /></mesh>
      <RoomFloor w={h * 2} d={h * 2} map={woodTex('#E2C3A2', 'offWood', 4, 4)} slab={'#8E7AA8'} mirror={0.8} mix={2.2} />
      {/* dinding belakang = jendela panjang */}
      <WallX z={-h} x0={-h} x1={h} h={H} holes={[[-3.5, 3.5, 0.6, 3.3]]} map={wall} base={'#8E7AA8'} />
      {[-3.5, -1.75, 0, 1.75, 3.5].map((x) => <Panel key={x} p={[x, 1.95, -h + 0.04]} s={[0.08, 2.7, 0.14]} color={'#F7F1EA'} ol={1.2} />)}
      <Panel p={[0, 0.6, -h + 0.1]} s={[7.1, 0.08, 0.3]} color={'#F7F1EA'} ol={1.2} />
      <mesh position={[0, 1.95, -h + 0.02]} geometry={G.plane()} scale={[7, 2.7, 1]}><meshBasicMaterial color={'#FFFFFF'} transparent opacity={0.06} depthWrite={false} /></mesh>
      <WallZ x={-h} z0={-h} z1={h} h={H} holes={[[1.65, 2.75, 0, 2.5]]} map={wall} side={1} base={'#8E7AA8'} />
      <Door p={OFF_DOOR} r={[0, Math.PI / 2, 0]} w={1.1} h={2.5} color={'#B98A62'} open={doorOpen} />
      {/* papan tulis polos + dispenser */}
      <group position={[-h + 0.13, 1.75, -1.2]} rotation={[0, Math.PI / 2, 0]}>
        <Panel p={[0, 0, 0]} s={[2.0, 1.1, 0.05]} color={'#C9CCD8'} ol={1.4} />
        <mesh position={[0, 0, 0.028]} geometry={G.plane()} scale={[1.9, 1.0, 1]}><meshToonMaterial color={'#FFFFFF'} /></mesh>
        <TMesh geo={G.box()} color={'#5EA8E9'} outline={0} position={[-0.4, 0.2, 0.03]} rotation={[0, 0, deg(8)]} scale={[0.8, 0.03, 0.005]} />
        <TMesh geo={G.box()} color={'#E9645E'} outline={0} position={[0.3, -0.15, 0.03]} rotation={[0, 0, deg(-5)]} scale={[0.6, 0.03, 0.005]} />
      </group>
      <group position={[-h + 0.45, 0, 0.4]}>
        <TMesh geo={G.rbox(0.05, 2)} color={'#F3EEF9'} outline={OLR} position={[0, 0.55, 0]} scale={[0.4, 1.1, 0.4]} />
        <TMesh geo={G.cyl(16, 0.85, 1)} color={'#9ED8F0'} outline={OLR} opacity={0.85} position={[0, 1.35, 0]} scale={[0.17, 0.5, 0.17]} />
      </group>
      {/* meja kerja + partisi kubikel */}
      {DESKS.map((d, i) => <DeskSet key={i} p={d} screen={screens[i]} mug={['#F59AB8', '#F2C65A', '#7FD3C0', '#E9645E'][i]} />)}
      <Partition p={[0.2, 0, -2.08]} len={5.0} />
      <Partition p={CUBICLE_P} len={5.0} />
      <Partition p={[0.2, 0, -0.35]} len={2.6} r={[0, Math.PI / 2, 0]} />
      <Plant p={[3.35, 0, -3.3]} s={1.3} />
      <Plant p={[-3.35, 0, -3.3]} s={1.1} leaf={'#4FA874'} />
      <Plant p={[3.4, 0, 3.2]} s={1.2} />
      {/* sorot cahaya matahari pagi */}
      <LightBeam from={[2.4, 3.1, -h]} to={[0.6, 0.02, 0.6]} width={2.2} color={'rgba(255,214,160,0.95)'} opacity={tone.beam} k="sun1" />
      <LightBeam from={[-1.2, 3.1, -h]} to={[-2.6, 0.02, 0.2]} width={1.8} color={'rgba(255,214,160,0.95)'} opacity={tone.beam * 0.8} k="sun2" />
      <LightPool p={[0.5, 0.015, 0.3]} s={[3.2, 2.2]} color={'rgba(255,214,160,0.9)'} opacity={tone.beam} r={-20} />
      {children}
    </group>
  );
};
