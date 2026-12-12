// DAPUR APARTEMEN TENGAH MALAM (FASE 5): kulkas putih besar di pojok kiri (pintu bisa dibuka + cahaya putih dari dalam), konter + bak cuci +
// kompor tanam + kabinet atas di dinding belakang, jendela malam, meja makan kecil + 2 kursi + BANGKU panjang (untuk rebahan), lantai
// keramik catur biru-putih mengkilap. Tone biru gelap + cahaya kulkas putih.
import React from 'react';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {Tone, withTone} from '../Tone';
import {brickTex, tileTex} from '../tex';
import {canvasTex} from '../props/HandProps';
import {Chair, CitySky, LightPool, OLR, Panel, Plant, RoomFloor, Table, WallX, WallZ, WindowFrame} from './kit';
import {unlit} from '../toon';

export const KIT = {half: 3.2};
export const FRIDGE = {x: -2.55, z: -2.6, w: 1.0, d: 0.8, h: 2.1}; // pintu menghadap +z, engsel di kiri
export const DINING: [number, number, number] = [0.9, 0, 0.2];
export const BENCH = {x: 0.9, z: 1.15, top: 0.46, len: 1.9}; // bangku panjang sepanjang x
export const KITCHEN_MIDNIGHT: Tone = {
  key: {color: '#7E9CFF', intensity: 0.85, pos: [4, 6, -6]},
  hemi: {sky: '#4250A0', ground: '#141A33', intensity: 0.95},
  amb: {color: '#33407E', intensity: 0.32},
  rim: {color: '#E8F4FF', intensity: 1.2, pos: [-4, 3, 2]},
  bg: '#10152E',
  grade: {bright: 0.01, contrast: 0.08, hue: 0, sat: 0},
  tint: {color: '#9FB6FF', amount: 0.1},
  bloom: 0.6, practical: 1, beam: 0.3,
};
export const KITCHEN_VIOLET = withTone(KITCHEN_MIDNIGHT, {key: {color: '#B49BFF'}, rim: {color: '#D9B8FF', intensity: 1.4}, grade: {contrast: 0.18}, tint: {color: '#C49BFF', amount: 0.12}});
export const KITCHEN_COLD = withTone(KITCHEN_MIDNIGHT, {key: {color: '#DDEBFF', intensity: 1.1}, rim: {color: '#FFFFFF', intensity: 1.6}, grade: {contrast: 0.14, sat: -0.05},
  tint: {color: '#D8E8FF', amount: 0.12}});

const checker = () => canvasTex('kitChecker', 256, 256, (c, w, h) => {
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#3E4C92' : '#E9ECF8'; c.fillRect(i * w / 4, j * h / 4, w / 4, h / 4); }
});
export const Fridge: React.FC<{p: [number, number, number]; r?: [number, number, number]; open?: number; practical?: number; inside?: React.ReactNode}> = ({p, r, open = 0, practical = 1, inside}) => {
  const {w, d, h} = FRIDGE;
  return (
    <group position={p} rotation={r}>
      {/* badan kulkas (rongga dalam terang) */}
      <Panel p={[0, h / 2, -d / 2 + 0.03]} s={[w, h, 0.06]} color={'#DCE4F6'} />
      <Panel p={[-w / 2 + 0.03, h / 2, 0]} s={[0.06, h, d]} color={'#DCE4F6'} />
      <Panel p={[w / 2 - 0.03, h / 2, 0]} s={[0.06, h, d]} color={'#DCE4F6'} />
      <Panel p={[0, h - 0.03, 0]} s={[w, 0.06, d]} color={'#DCE4F6'} />
      <Panel p={[0, 0.05, 0]} s={[w, 0.1, d]} color={'#D8DCEC'} />
      <mesh position={[0, h / 2, -d / 2 + 0.065]} geometry={G.plane()} scale={[w - 0.12, h - 0.16, 1]} material={unlit(open > 0.01 ? '#CFE2FA' : '#A9B4D6')} />
      {[0.55, 1.05, 1.5].map((y) => <Panel key={y} p={[0, y, -0.02]} s={[w - 0.14, 0.025, d - 0.12]} color={'#E6F2FF'} ol={1} />)}
      <Panel p={[0, 1.36, 0.03]} s={[w - 0.14, 0.05, 0.06]} color={'#9EB2E6'} ol={1} />
      {/* isi kulkas (botol susu, kotak, buah) */}
      <TMesh geo={G.cyl(12)} color={'#FFFFFF'} outline={1.2} position={[-0.25, 0.73, -0.1]} scale={[0.07, 0.3, 0.07]} />
      <TMesh geo={G.rbox(0.05, 2)} color={'#7FD3C0'} outline={1.2} position={[0.15, 0.67, -0.1]} scale={[0.3, 0.2, 0.22]} />
      <TMesh geo={G.sphere(12)} color={'#E9645E'} outline={1.2} position={[0.2, 1.13, -0.05]} scale={0.08} />
      <TMesh geo={G.sphere(12)} color={'#F2C65A'} outline={1.2} position={[0.05, 1.12, -0.12]} scale={0.07} />
      <TMesh geo={G.rbox(0.05, 2)} color={'#F59AB8'} outline={1.2} position={[-0.2, 1.62, -0.1]} scale={[0.36, 0.18, 0.28]} />
      {inside}
      {/* pintu (engsel kiri, buka ke kiri) */}
      <group position={[-w / 2, 0, d / 2]} rotation={[0, deg(-open * 105), 0]}>
        <TMesh geo={G.rbox(0.05, 2)} color={'#E4EAF8'} outline={OLR} position={[w / 2, h / 2, 0.04]} scale={[w, h, 0.08]} />
        <Panel p={[w / 2, h * 0.68, 0.085]} s={[w - 0.06, 0.02, 0.01]} color={'#C9D0E6'} ol={0} />
        <TMesh geo={G.rbox(0.2, 2)} color={'#B9C2DE'} outline={1.2} position={[w - 0.12, h * 0.55, 0.12]} scale={[0.05, 0.5, 0.05]} />
        <TMesh geo={G.rbox(0.05, 2)} color={'#EEF0FA'} outline={1.2} position={[w / 2, 1.2, -0.06]} scale={[w - 0.2, 0.08, 0.1]} />
      </group>
      {open > 0.01 ? (
        <>
          <pointLight position={[0, 1.1, 0.75]} color={'#EAF6FF'} intensity={2.4 * open * practical} distance={5} decay={1.5} />
          <LightPool p={[0.2, 0.016 - p[1], 1.4]} s={[2.4, 3.4]} color={'rgba(220,240,255,0.95)'} opacity={0.45 * open} />
        </>
      ) : null}
    </group>
  );
};
export const Kitchen: React.FC<{tone: Tone; fridgeOpen?: number; fridgeInside?: React.ReactNode; children?: React.ReactNode}> = ({tone, fridgeOpen = 0.8, fridgeInside, children}) => {
  const wall = brickTex('#5D6AB8', 'kitWall', 1, 1, 0.0);
  const back = tileTex('#E4E8F8', 'kitSplash', 1, 1, 'rgba(70,80,150,0.4)');
  const floor = checker(); floor.wrapS = floor.wrapT = 1000; floor.repeat.set(3, 3);
  const P = tone.practical, h = KIT.half, H = 3.4;
  return (
    <group>
      <CitySky sky={[[0, '#0A0E24'], [0.6, '#1A2458'], [1, '#3E4C92']]} skyKey="kitchen" stars={60} center={[0, 0, -4]} radius={22} facade={'#1E2650'} lit={'#FFE0A0'}
        moon={{p: [6, 10, -22], r: 1.1, color: '#EAF0FF'}} seed={17} litRatio={0.2} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} geometry={G.plane()} scale={[80, 80, 1]}><meshToonMaterial color={'#1A2048'} /></mesh>
      <RoomFloor w={h * 2} d={h * 2} map={floor} slab={'#2A3268'} mirror={0.8} mix={2.0} />
      <WallX z={-h} x0={-h} x1={h} h={H} holes={[[0.4, 1.8, 1.55, 2.55]]} map={wall} base={'#2A3268'} />
      <WindowFrame x0={0.4} x1={1.8} y0={1.55} y1={2.55} z={-h + 0.05} curtain={'#7FA0E8'} open={1.3} />
      <WallZ x={-h} z0={-h} z1={h} h={H} map={wall} side={1} base={'#2A3268'} />
      {/* konter + backsplash + kabinet atas */}
      <group position={[0.6, 0, -h + 0.45]}>
        <Panel p={[0, 0.44, 0]} s={[3.6, 0.88, 0.62]} color={'#8FA6E8'} />
        {[-1.35, -0.45, 0.45, 1.35].map((x) => <Panel key={x} p={[x, 0.44, 0.32]} s={[0.84, 0.74, 0.02]} color={'#A3B6EE'} ol={1} />)}
        <Panel p={[0, 0.91, 0]} s={[3.7, 0.06, 0.68]} color={'#F3EEF9'} />
        <Panel p={[0, 1.2, -0.3]} s={[3.6, 0.55, 0.04]} map={back} unit={0.6} />
        <TMesh geo={G.rbox(0.03, 2)} color={'#B7BDD0'} outline={1.2} position={[0.6, 0.93, 0.02]} scale={[0.6, 0.02, 0.4]} />
        <TMesh geo={G.cyl(8)} color={'#D8D4E6'} outline={1.2} position={[0.6, 1.1, -0.2]} scale={[0.025, 0.3, 0.025]} />
        <TMesh geo={G.rbox(0.03, 2)} color={'#2A2340'} outline={1.2} position={[-1.0, 0.95, 0.02]} scale={[0.7, 0.02, 0.45]} />
        {[[-1.17, -0.08], [-0.83, -0.08], [-1.17, 0.12], [-0.83, 0.12]].map(([x, z], i) => <TMesh key={i} geo={G.torus(0.2, 16)} color={'#5A5470'} outline={0} position={[x, 0.97, z]} rotation={[Math.PI / 2, 0, 0]} scale={0.07} />)}
        {[-1.2, 0.0, 1.2].map((x) => <Panel key={x} p={[x, 2.25, -0.1]} s={[1.1, 0.75, 0.4]} color={'#F3EEF9'} />)}
        <TMesh geo={G.cyl(12)} color={'#F2C65A'} outline={1.2} position={[1.5, 1.0, 0.05]} scale={[0.08, 0.14, 0.08]} />
      </group>
      <Fridge p={[FRIDGE.x, 0, FRIDGE.z]} open={fridgeOpen} practical={P} inside={fridgeInside} />
      {/* meja makan + kursi + bangku panjang */}
      <Table p={DINING} w={1.6} d={0.9} h={0.76} top={'#E8D3B8'} leg={'#5E4470'} />
      <Chair p={[DINING[0] - 0.45, 0, DINING[2] - 0.75]} color={'#F2C65A'} leg={'#5E4470'} />
      <Chair p={[DINING[0] + 0.45, 0, DINING[2] - 0.75]} color={'#F2C65A'} leg={'#5E4470'} />
      <group position={[BENCH.x, 0, BENCH.z]}>
        <TMesh geo={G.rbox(0.06, 2)} color={'#D9A877'} outline={OLR} position={[0, BENCH.top - 0.04, 0]} scale={[BENCH.len, 0.08, 0.42]} />
        {[-1, 1].map((s) => <Panel key={s} p={[s * (BENCH.len / 2 - 0.15), (BENCH.top - 0.08) / 2, 0]} s={[0.08, BENCH.top - 0.08, 0.36]} color={'#6B4A3A'} ol={1.2} />)}
      </group>
      <TMesh geo={G.cyl(16, 1, 0.8)} color={'#F3EEF9'} outline={1.2} position={[DINING[0], 0.82, DINING[2]]} scale={[0.18, 0.1, 0.18]} />
      <Plant p={[2.75, 0, 2.6]} s={1.0} leaf={'#4FA8A0'} />
      {children}
    </group>
  );
};
