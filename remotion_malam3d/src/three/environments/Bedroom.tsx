// KAMAR TIDUR MALAM (HOOK beat 3 + ONE SHOT): ruangan cutaway (dinding belakang + kiri, tanpa atap), lantai parket MENGKILAP,
// dinding lavender bata halus + dinding krem, jendela dengan bulan purnama & kota malam low-poly, sorot cahaya bulan, kasur + selimut ungu,
// nakas + lampu tidur hangat, karpet merah bergaris emas, rak buku, pot tanaman, pintu + saklar lampu, lampu dinding (bisa dimatikan).
import React from 'react';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {Tone, withTone} from '../Tone';
import {brickTex, rugTex, woodTex} from '../tex';
import {ReflectiveFloor} from '../ReflectiveFloor';
import {Bookshelf, CitySky, Door, LightBeam, LightPool, LightSwitch, OLR, Panel, Plant, WallX, WallZ, WindowFrame} from './kit';

export const BED = {x: 0.55, z: -1.95, top: 0.63, len: 2.9, w: 1.7}; // kasur: pusat x,z, tinggi kasur, panjang (z), lebar (x)
export const NAKAS = {x: -0.75, z: -2.95, top: 0.62};
export const SWITCH_P: [number, number, number] = [-3.38, 1.55, 0.55];

export const BEDROOM_NIGHT: Tone = {
  key: {color: '#BCC8FF', intensity: 1.5, pos: [4, 7, -9]},
  hemi: {sky: '#8C82D4', ground: '#3A3462', intensity: 1.25},
  amb: {color: '#6A5DB2', intensity: 0.45},
  rim: {color: '#D8C2FF', intensity: 1.1, pos: [-5, 3, -4]},
  bg: '#2A2452',
  grade: {bright: 0.03, contrast: 0.02, hue: 0, sat: -0.06},
  tint: {color: '#C4BCFF', amount: 0.06},
  bloom: 0.5, practical: 1, beam: 0.32,
};
// tone tiap zoom-in di kamar yang sama: ungu-biru → magenta-lavender, kontras naik (one shot)
export const BEDROOM_REDPURPLE = withTone(BEDROOM_NIGHT, {
  key: {color: '#EEB0F0', intensity: 1.35}, hemi: {sky: '#9070CC', ground: '#3A2450'}, amb: {color: '#784C9C'},
  rim: {color: '#F59AE0', intensity: 1.4}, grade: {contrast: 0.12, sat: 0.02, bright: 0.0}, tint: {color: '#E4B6F4', amount: 0.1}, bg: '#361E4E',
});

export const Bedroom: React.FC<{tone: Tone; wallLamp?: number; bedside?: number; children?: React.ReactNode}> = ({tone, wallLamp = 1, bedside = 1, children}) => {
  const wall = brickTex('#A497D3', 'bedBrick');
  const cream = brickTex('#E6D7C6', 'bedCream', 1, 1, 0.12);
  const P = tone.practical;
  return (
    <group>
      <CitySky sky={[[0, '#1B1640'], [0.55, '#3B2E78'], [0.85, '#7A5AA8'], [1, '#C98AB8']]} skyKey="night" stars={60} center={[0, 0, -2]} radius={28}
        facade={'#3A3466'} lit={'#FFD98A'} moon={{p: [9, 13, -24], r: 1.6, color: '#FFF4D6'}} seed={3} />
      {/* lantai luar ruangan (pelat gedung) + lantai kamar mengkilap */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} geometry={G.plane()} scale={[60, 60, 1]} receiveShadow>
        <meshToonMaterial color={'#3B3366'} />
      </mesh>
      <ReflectiveFloor size={[7.2, 7.2]} position={[0, 0.001, 0]} map={woodTex('#B98A62', 'bedWood', 3, 3)} color={'#FFFFFF'} mirror={0.8} mixStrength={2.2} blur={[160, 50]} roughness={0.6} />
      <Panel p={[0, -0.12, 0]} s={[7.4, 0.24, 7.4]} color={'#5A4C86'} />
      {/* dinding belakang dengan jendela, dinding kiri krem dengan pintu */}
      <WallX z={-3.6} x0={-3.6} x1={3.6} h={4} holes={[[1.4, 3.1, 1.3, 3.25]]} map={wall} color={'#FFFFFF'} />
      <WindowFrame x0={1.4} x1={3.1} y0={1.3} y1={3.25} z={-3.55} curtain={'#6E5AC0'} />
      <WallZ x={-3.6} z0={-3.6} z1={3.6} h={4} holes={[[1.2, 2.35, 0, 2.6]]} map={cream} color={'#FFFFFF'} side={1} />
      <Door p={[-3.52, 0, 1.775]} r={[0, Math.PI / 2, 0]} w={1.1} h={2.55} color={'#8C5A3C'} />
      <LightSwitch p={SWITCH_P} r={[0, Math.PI / 2, 0]} on={wallLamp > 0.5} />
      {/* lampu dinding (sconce) di dinding kiri */}
      <group position={[-3.42, 2.75, -1.2]}>
        <TMesh geo={G.box()} color={'#3B3358'} outline={OLR} scale={[0.06, 0.12, 0.12]} />
        <TMesh geo={G.cone(16)} color={'#FFE7B8'} emissive={'#FFC46B'} emissiveIntensity={wallLamp * 1.2} outline={OLR} position={[0.18, 0.05, 0]} rotation={[0, 0, deg(-90)]} scale={[0.16, 0.24, 0.16]} />
        {wallLamp > 0.01 ? <pointLight position={[0.5, 0, 0]} color={'#FFC27A'} intensity={2.6 * wallLamp * P} distance={6} decay={1.6} /> : null}
      </group>
      {/* poster kecil di dinding belakang */}
      <Panel p={[-1.9, 2.5, -3.47]} s={[1.0, 0.75, 0.04]} color={'#F3E6D2'} />
      <Panel p={[-1.9, 2.5, -3.44]} s={[0.8, 0.55, 0.02]} color={'#E58AA8'} ol={1} />
      <TMesh geo={G.sphere(12)} color={'#FFD36B'} outline={1} position={[-1.75, 2.58, -3.42]} scale={[0.14, 0.14, 0.02]} />
      {/* kasur */}
      <group position={[BED.x, 0, BED.z]}>
        <Panel p={[0, 0.17, 0]} s={[BED.w + 0.1, 0.34, BED.len]} color={'#6B4A3A'} />
        <TMesh geo={G.rbox(0.08, 3)} color={'#F1ECF8'} outline={OLR} position={[0, 0.48, 0]} scale={[BED.w, 0.3, BED.len - 0.08]} />
        <TMesh geo={G.rbox(0.1, 3)} color={'#D8C9EE'} outline={OLR} position={[0, 0.85, -BED.len / 2 - 0.02]} scale={[BED.w + 0.16, 1.4, 0.16]} />
        <TMesh geo={G.rbox(0.12, 3)} color={'#FFFFFF'} outline={OLR} position={[0, 0.72, -BED.len / 2 + 0.38]} scale={[1.0, 0.2, 0.5]} rotation={[deg(-8), 0, 0]} />
        <TMesh geo={G.rbox(0.06, 3)} color={'#F4AE8C'} outline={OLR} position={[0, 0.72, BED.len / 2 - 0.75]} scale={[BED.w + 0.06, 0.27, 1.42]} />
        <TMesh geo={G.rbox(0.03, 2)} color={'#F4AE8C'} outline={OLR} position={[BED.w / 2 + 0.04, 0.53, BED.len / 2 - 0.75]} scale={[0.05, 0.6, 1.42]} />
        {/* lipatan selimut (gulungan) di sisi kepala */}
        <TMesh geo={G.cyl(14)} color={'#F7BE9E'} outline={OLR} position={[0, 0.85, BED.len / 2 - 1.45]} rotation={[0, 0, Math.PI / 2]} scale={[0.1, BED.w + 0.04, 0.1]} />
        <TMesh geo={G.box()} color={'#F2C65A'} outline={0} position={[0, 0.86, BED.len / 2 - 0.2]} scale={[BED.w + 0.07, 0.012, 0.06]} />
      </group>
      {/* nakas + lampu tidur */}
      <group position={[NAKAS.x, 0, NAKAS.z]}>
        <Panel p={[0, 0.31, 0]} s={[0.62, 0.62, 0.52]} color={'#8A6248'} />
        <Panel p={[0, 0.4, 0.265]} s={[0.5, 0.2, 0.02]} color={'#7A5440'} ol={1} />
        <TMesh geo={G.sphere(8)} color={'#E8C14E'} outline={1} position={[0, 0.4, 0.285]} scale={0.025} />
        <TMesh geo={G.cyl(12)} color={'#3B3358'} outline={OLR} position={[-0.15, 0.68, -0.08]} scale={[0.07, 0.12, 0.07]} />
        <TMesh geo={G.cyl(16, 0.7, 1)} color={'#FFE7B8'} emissive={'#FFB45C'} emissiveIntensity={bedside * 0.8} outline={OLR} position={[-0.15, 0.86, -0.08]} scale={[0.17, 0.2, 0.17]} />
        {bedside > 0.01 ? <pointLight position={[-0.15, 0.95, 0.1]} color={'#FFB867'} intensity={1.6 * bedside * P} distance={3.2} decay={1.8} /> : null}
      </group>
      {/* karpet, rak buku, tanaman */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.4, 0.012, 0.6]} scale={[2.4, 1.6, 1]} geometry={G.plane()} receiveShadow>
        <meshToonMaterial map={rugTex('#C2456A', '#F2C65A', 'bed')} />
      </mesh>
      <Bookshelf p={[-3.3, 0, -2.6]} r={[0, Math.PI / 2, 0]} w={1.3} h={2.0} />
      <Plant p={[3.05, 0, -3.05]} s={1.25} />
      {/* sorot cahaya bulan dari jendela ke lantai + genangan cahaya */}
      <LightBeam from={[2.25, 2.3, -3.6]} to={[0.8, 0.02, 0.9]} width={1.9} color={'rgba(190,200,255,0.9)'} opacity={tone.beam} k="moon" />
      <LightPool p={[1.0, 0.015, 0.4]} s={[2.4, 1.6]} color={'rgba(190,205,255,0.8)'} opacity={tone.beam * 1.3} r={-28} />
      {children}
    </group>
  );
};
