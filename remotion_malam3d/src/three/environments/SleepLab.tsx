// SLEEP LAB MALAM (FASE 3): kasur pasien dengan pagar & sandaran bisa naik, monitor di tiang beroda, meja konsol dengan panel di dinding kiri,
// jendela observasi gelap, panel akustik, strip LED teal, kabel dari kasur ke konsol, lampu baca redup. Tone lavender-teal.
import React from 'react';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {Tone, withTone} from '../Tone';
import {brickTex, tileTex} from '../tex';
import {Chair, LedStrip, OLR, Panel, Plant, RoomFloor, WallX, WallZ} from './kit';
import {unlit} from '../toon';

export const LAB = {half: 3.4};
export const LAB_BED = {x: 0.5, z: -1.7, top: 0.72, len: 2.3, w: 1.05}; // kasur pasien sepanjang z (kepala di -z)
export const LAB_MONITOR: [number, number, number] = [1.75, 0, -2.5];
export const LAB_CONSOLE: [number, number, number] = [-2.95, 0, -1.2];
export const LAB_WHEEL_P: [number, number, number] = [1.9, 2.55, -3.27];
export const LAB_NIGHT: Tone = {
  key: {color: '#B9F0F0', intensity: 1.05, pos: [-4, 7, 5]},
  hemi: {sky: '#A79BE0', ground: '#2D3A55', intensity: 1.05},
  amb: {color: '#6C79B8', intensity: 0.36},
  rim: {color: '#7FF2E4', intensity: 1.2, pos: [4, 3, -4]},
  bg: '#1C2240',
  grade: {bright: 0.02, contrast: 0.05, hue: 0, sat: -0.03},
  tint: {color: '#B8E8F0', amount: 0.07},
  bloom: 0.55, practical: 1, beam: 0.3,
};
export const LAB_ZOOM = withTone(LAB_NIGHT, {rim: {color: '#D89BFF', intensity: 1.4}, key: {color: '#D8C8FF'}, grade: {contrast: 0.16}, tint: {color: '#D8A8FF', amount: 0.12}});
export const LAB_TEAL = withTone(LAB_NIGHT, {key: {color: '#8FF0E0', intensity: 1.2}, grade: {contrast: 0.14, sat: 0.05}, tint: {color: '#8FE8E0', amount: 0.13}});

export const PatientBed: React.FC<{p: [number, number, number]; r?: [number, number, number]; back?: number; sheet?: string; blanket?: string}> = ({p, r, back = 25, sheet = '#F4F2FA', blanket = '#9ED8E8'}) => (
  <group position={p} rotation={r}>
    {/* rangka + roda */}
    <Panel p={[0, 0.4, 0]} s={[LAB_BED.w, 0.12, LAB_BED.len]} color={'#DDE3F0'} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => (
      <group key={i} position={[x * (LAB_BED.w / 2 - 0.08), 0, z * (LAB_BED.len / 2 - 0.12)]}>
        <TMesh geo={G.cyl(8)} color={'#B7BDD0'} outline={1.2} position={[0, 0.22, 0]} scale={[0.03, 0.36, 0.03]} />
        <TMesh geo={G.sphere(10)} color={'#3B3358'} outline={1.2} position={[0, 0.06, 0]} scale={0.06} />
      </group>
    ))}
    {/* kasur: bagian kaki datar + bagian kepala bisa naik */}
    <TMesh geo={G.rbox(0.08, 3)} color={sheet} outline={OLR} position={[0, 0.58, 0.35]} scale={[LAB_BED.w - 0.04, 0.24, LAB_BED.len * 0.62]} />
    <group position={[0, 0.5, -LAB_BED.len * 0.5 + LAB_BED.len * 0.38]} rotation={[deg(back), 0, 0]}>
      <TMesh geo={G.rbox(0.08, 3)} color={sheet} outline={OLR} position={[0, 0.08, -LAB_BED.len * 0.19]} scale={[LAB_BED.w - 0.04, 0.24, LAB_BED.len * 0.38]} />
      <TMesh geo={G.rbox(0.12, 3)} color={'#FFFFFF'} outline={OLR} position={[0, 0.25, -LAB_BED.len * 0.27]} scale={[0.7, 0.14, 0.36]} />
    </group>
    <TMesh geo={G.rbox(0.06, 3)} color={blanket} outline={OLR} position={[0, 0.72, 0.55]} scale={[LAB_BED.w + 0.02, 0.07, 1.05]} />
    {/* pagar samping + papan kaki */}
    {[-1, 1].map((sd) => (
      <group key={sd} position={[sd * (LAB_BED.w / 2 + 0.03), 0.78, 0.1]}>
        <TMesh geo={G.cyl(8)} color={'#B7BDD0'} outline={1.2} rotation={[deg(90), 0, 0]} scale={[0.02, 1.1, 0.02]} />
        {[-0.45, 0, 0.45].map((z) => <TMesh key={z} geo={G.cyl(6)} color={'#B7BDD0'} outline={1} position={[0, -0.14, z]} scale={[0.015, 0.28, 0.015]} />)}
      </group>
    ))}
    <Panel p={[0, 0.72, LAB_BED.len / 2 + 0.02]} s={[LAB_BED.w + 0.06, 0.5, 0.06]} color={'#8FD0D8'} />
  </group>
);
export const Monitor: React.FC<{p: [number, number, number]; r?: [number, number, number]; screen?: React.ReactNode; h?: number}> = ({p, r, screen, h = 1.55}) => (
  <group position={p} rotation={r}>
    <TMesh geo={G.cyl(16)} color={'#3B3358'} outline={OLR} position={[0, 0.04, 0]} scale={[0.3, 0.06, 0.3]} />
    {[0, 72, 144, 216, 288].map((a) => <TMesh key={a} geo={G.sphere(8)} color={'#1E1A2E'} outline={1} position={[Math.cos(deg(a)) * 0.26, 0.04, Math.sin(deg(a)) * 0.26]} scale={0.04} />)}
    <TMesh geo={G.cyl(8)} color={'#B7BDD0'} outline={1.2} position={[0, h / 2, 0]} scale={[0.03, h, 0.03]} />
    <group position={[0, h + 0.2, 0.02]}>
      <TMesh geo={G.rbox(0.06, 2)} color={'#2A2F48'} outline={2} scale={[0.78, 0.54, 0.08]} />
      <group position={[0, 0, 0.043]}>{screen ?? <mesh geometry={G.plane()} scale={[0.7, 0.46, 1]} material={unlit('#1B3A48')} />}</group>
    </group>
  </group>
);
export const SleepLab: React.FC<{tone: Tone; bedBack?: number; monitorScreen?: React.ReactNode; children?: React.ReactNode}> = ({tone, bedBack = 25, monitorScreen, children}) => {
  const wall = brickTex('#A9A0DA', 'labWall', 1, 1, 0.0);
  const floor = tileTex('#CFE3E8', 'labFloor', 3, 3, 'rgba(70,110,130,0.35)');
  const P = tone.practical, H = 3.6, h = LAB.half;
  return (
    <group>
      <mesh scale={[60, 60, 60]} geometry={G.sphere(16)}><meshBasicMaterial color={tone.bg} side={1} toneMapped={false} /></mesh>
      <RoomFloor w={h * 2} d={h * 2} map={floor} slab={'#3A4470'} mirror={0.8} mix={2.2} />
      <WallX z={-h} x0={-h} x1={h} h={H} holes={[[-2.8, -0.6, 1.1, 2.7]]} map={wall} base={'#3A4470'} />
      {/* jendela observasi gelap */}
      <Panel p={[-1.7, 1.9, -h + 0.02]} s={[2.36, 1.76, 0.2]} color={'#E8EEF6'} />
      <mesh position={[-1.7, 1.9, -h + 0.13]} geometry={G.plane()} scale={[2.2, 1.6, 1]} material={unlit('#16243A')} />
      <mesh position={[-2.2, 2.1, -h + 0.135]} rotation={[0, 0, deg(-30)]} geometry={G.plane()} scale={[0.12, 2.0, 1]} material={unlit('#3A5A78', {transparent: true, opacity: 0.6})} />
      {/* panel akustik */}
      {[[0.9, 1.4], [1.6, 1.4], [0.9, 2.1], [2.95, 1.6]].map(([x, y], i) => <Panel key={i} p={[x, y, -h + 0.14]} s={[0.6, 0.6, 0.08]} color={i % 2 ? '#8E84CC' : '#9F96D8'} ol={1.2} />)}
      <WallZ x={-h} z0={-h} z1={h} h={H} map={wall} side={1} base={'#3A4470'} />
      {/* strip LED teal */}
      <LedStrip a={[-h, 0.25, -h + 0.13]} b={[h, 0.25, -h + 0.13]} color={'#7FF2E4'} />
      <LedStrip a={[-h + 0.13, 0.25, -h]} b={[-h + 0.13, 0.25, h]} color={'#7FF2E4'} />
      <LedStrip a={[-h, H - 0.15, -h + 0.13]} b={[h, H - 0.15, -h + 0.13]} color={'#D8C8FF'} />
      <pointLight position={[0, 0.6, -h + 0.5]} color={'#7FF2E4'} intensity={1.6 * P} distance={5} decay={1.6} />
      {/* kasur pasien + lampu baca */}
      <PatientBed p={[LAB_BED.x, 0, LAB_BED.z]} back={bedBack} />
      <group position={[LAB_BED.x - 0.7, 2.3, -h + 0.15]}>
        <Panel p={[0, 0, 0]} s={[0.1, 0.1, 0.1]} color={'#3B3358'} ol={1.2} />
        <TMesh geo={G.cyl(8)} color={'#B7BDD0'} outline={1.2} position={[0.2, 0, 0.25]} rotation={[deg(60), 0, deg(-40)]} scale={[0.02, 0.6, 0.02]} />
        <TMesh geo={G.cone(16)} color={'#FFEBC2'} emissive={'#FFD08A'} emissiveIntensity={0.7} outline={OLR} position={[0.42, -0.08, 0.5]} rotation={[deg(160), 0, 0]} scale={[0.12, 0.14, 0.12]} />
        <pointLight position={[0.45, -0.4, 0.6]} color={'#FFD8A0'} intensity={1.3 * P} distance={3} decay={1.8} />
      </group>
      <Monitor p={LAB_MONITOR} r={[0, deg(-25), 0]} screen={monitorScreen} />
      {/* kabel kasur → konsol */}
      <TMesh geo={G.cyl(6)} color={'#2A2340'} outline={0} position={[-1.2, 0.02, -1.2]} rotation={[0, 0, deg(90)]} scale={[0.015, 2.8, 0.015]} />
      {/* meja konsol + kursi */}
      <group position={LAB_CONSOLE}>
        <Panel p={[0, 0.4, 0]} s={[0.7, 0.8, 2.0]} color={'#E8EEF6'} />
        <TMesh geo={G.rbox(0.04, 2)} color={'#3B3358'} outline={OLR} position={[0.05, 0.86, 0]} rotation={[0, 0, deg(-12)]} scale={[0.5, 0.08, 1.8]} />
        {[-0.6, -0.3, 0, 0.3, 0.6].map((z, i) => <TMesh key={z} geo={G.cyl(10)} color={['#7FF2E4', '#F2C65A', '#F59AB8', '#7FF2E4', '#B9A2FF'][i]} emissive={'#7FF2E4'} emissiveIntensity={0.2} outline={1} position={[0.1, 0.92, z]} rotation={[0, 0, deg(-12)]} scale={[0.04, 0.03, 0.04]} />)}
        <TMesh geo={G.rbox(0.05, 2)} color={'#2A2F48'} outline={2} position={[-0.15, 1.35, 0.3]} rotation={[0, Math.PI / 2, 0]} scale={[0.8, 0.5, 0.06]} />
        <mesh position={[-0.11, 1.35, 0.3]} rotation={[0, Math.PI / 2, 0]} geometry={G.plane()} scale={[0.72, 0.42, 1]} material={unlit('#2B5A6A')} />
      </group>
      <Chair p={[-2.2, 0, -0.9]} r={[0, -Math.PI / 2, 0]} color={'#8FD0D8'} leg={'#3B3358'} />
      <Plant p={[2.85, 0, 2.6]} s={1.0} leaf={'#5DBB9A'} pot={'#F2F0F8'} />
      {children}
    </group>
  );
};
