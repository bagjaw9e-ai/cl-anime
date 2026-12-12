// Props genggam 3D toon (BARU): HP (layar blur + sensor + badge 18+ / mati / tekstur custom), kotak tisu (dikepit), spidol merah besar,
// buku agenda, lampu sirene kepala, kunci putar mainan (punggung). Semua outline + toon, animasi dari parameter frame.
import React from 'react';
import * as THREE from 'three';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {unlit} from '../toon';
import {FONT} from '../../fonts';

const texCache = new Map<string, THREE.CanvasTexture>();
export const canvasTex = (key: string, w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) => {
  let t = texCache.get(key);
  if (t) return t;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d')!, w, h);
  t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  texCache.set(key, t);
  return t;
};
export const rr = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
};
// konten 18+ = HANYA blur warna + sensor bar + badge "18+" (aman TikTok/IG)
export const draw18 = (c: CanvasRenderingContext2D, w: number, h: number, seed = 0) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FF7AC0'); g.addColorStop(1, '#B23C8C');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.filter = `blur(${Math.round(w * 0.07)}px)`;
  for (let i = 0; i < 7; i++) {
    c.fillStyle = ['#FFD0E4', '#FF4FA0', '#FFB38A', '#E86BFF'][(i + seed) % 4];
    c.beginPath(); c.ellipse(w * (0.2 + ((i * 37 + seed * 13) % 60) / 100), h * (0.15 + ((i * 53) % 70) / 100), w * 0.22, h * 0.13, 0, 0, Math.PI * 2); c.fill();
  }
  c.filter = 'none';
  c.fillStyle = '#0B0812'; c.fillRect(0, h * 0.42, w, h * 0.13);
  const R = w * 0.17; c.fillStyle = '#E8253F'; c.beginPath(); c.arc(w * 0.76, h * 0.17, R, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#FFFFFF'; c.lineWidth = R * 0.14; c.stroke();
  c.fillStyle = '#FFFFFF'; c.font = `800 ${Math.round(R * 0.95)}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('18+', w * 0.76, h * 0.17 + R * 0.05);
};
export const tex18 = (seed = 0) => canvasTex('ph18' + (seed ? seed : ''), 200, 400, (c, w, h) => draw18(c, w, h, seed));
export type Screen = '18+' | 'off' | THREE.Texture;
export const Phone3D: React.FC<{screen?: Screen; glow?: number; position?: [number, number, number]; rotation?: [number, number, number]; scale?: number; light?: boolean}> = ({
  screen = '18+', glow = 1, position, rotation, scale = 1, light = true}) => {
  const tex = screen === 'off' ? null : screen === '18+' ? tex18() : screen;
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <TMesh geo={G.rbox(0.18, 2)} color={'#2A2340'} outline={3} scale={[0.09, 0.18, 0.016]} />
      <mesh position={[0, 0, 0.0085]} geometry={G.plane()} scale={[0.078, 0.162, 1]}>
        {tex ? <meshBasicMaterial map={tex} toneMapped={false} color={new THREE.Color(glow, glow, glow)} /> : <meshBasicMaterial color={'#0E0B16'} />}
      </mesh>
      {tex && light ? <pointLight position={[0, 0, 0.3]} intensity={0.35 * glow} distance={1.1} color={screen === '18+' ? '#FF7AC8' : '#9FD8FF'} /> : null}
    </group>
  );
};
export const TissueBox3D: React.FC<{position?: [number, number, number]; rotation?: [number, number, number]; scale?: number}> = ({position, rotation, scale = 1}) => (
  <group position={position} rotation={rotation} scale={scale}>
    <TMesh geo={G.rbox(0.1, 2)} color={'#7FD3E8'} outline={3} scale={[0.22, 0.13, 0.13]} />
    <TMesh geo={G.box()} color={'#F2B7D2'} outline={0} position={[0, 0, 0.066]} scale={[0.16, 0.07, 0.002]} />
    <TMesh geo={G.sphere(10)} color={'#FFFFFF'} outline={2} position={[0, 0.09, 0]} scale={[0.05, 0.05, 0.035]} />
    <TMesh geo={G.cone(6)} color={'#FFFFFF'} outline={2} position={[0.01, 0.13, 0]} rotation={[0, 0, deg(-14)]} scale={[0.04, 0.07, 0.03]} />
  </group>
);
export const Marker3D: React.FC<{position?: [number, number, number]; rotation?: [number, number, number]; scale?: number}> = ({position, rotation, scale = 1}) => (
  <group position={position} rotation={rotation} scale={scale}>
    <TMesh geo={G.cyl(12)} color={'#F2F0F6'} outline={3} scale={[0.026, 0.2, 0.026]} />
    <TMesh geo={G.cyl(12)} color={'#E3263A'} outline={3} position={[0, 0.115, 0]} scale={[0.028, 0.05, 0.028]} />
    <TMesh geo={G.cone(12)} color={'#E3263A'} outline={3} position={[0, -0.12, 0]} rotation={[Math.PI, 0, 0]} scale={[0.02, 0.05, 0.02]} />
    <TMesh geo={G.box()} color={'#E3263A'} outline={0} position={[0, 0, 0.026]} scale={[0.02, 0.1, 0.002]} />
  </group>
);
export const Planner3D: React.FC<{position?: [number, number, number]; rotation?: [number, number, number]; scale?: number; page?: THREE.Texture}> = ({position, rotation, scale = 1, page}) => (
  <group position={position} rotation={rotation} scale={scale}>
    <TMesh geo={G.rbox(0.05, 2)} color={'#4B3A7A'} outline={3} scale={[0.36, 0.26, 0.03]} />
    <mesh position={[0, 0, 0.0165]} geometry={G.plane()} scale={[0.33, 0.235, 1]}>
      <meshToonMaterial color={'#FFF8EC'} map={page ?? null} />
    </mesh>
    <TMesh geo={G.cyl(8)} color={'#D8B24A'} outline={2} rotation={[0, 0, Math.PI / 2]} position={[0, 0.0, 0.02]} scale={[0.008, 0.02, 0.008]} />
  </group>
);
// lampu sirene kuning di kepala: kubah berputar + sapuan cahaya (spin = derajat)
export const Siren3D: React.FC<{spin?: number; on?: boolean; scale?: number}> = ({spin = 0, on = true, scale = 1}) => (
  <group scale={scale}>
    <TMesh geo={G.cyl(20)} color={'#3B2A5C'} outline={3} position={[0, 0.03, 0]} scale={[0.17, 0.06, 0.17]} />
    <TMesh geo={G.sphere(20)} color={'#FFC93A'} emissive={on ? '#FFB000' : '#000000'} emissiveIntensity={on ? 0.22 : 0} outline={4} position={[0, 0.12, 0]} scale={[0.13, 0.15, 0.13]} />
    {/* rusuk kubah biar bentuk sirene kebaca */}
    {[0.07, 0.16].map((y) => <TMesh key={y} geo={G.torus(0.12, 28)} color={'#C9851E'} outline={1.5} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} scale={y < 0.1 ? 0.13 : 0.112} />)}
    <TMesh geo={G.cyl(10)} color={'#C9851E'} outline={2} position={[0, 0.275, 0]} scale={[0.03, 0.03, 0.03]} />
    <group rotation={[0, deg(spin), 0]} position={[0, 0.13, 0]}>
      <TMesh geo={G.box()} color={'#FFFFFF'} emissive={'#FFF2B0'} outline={0} position={[0.07, 0, 0]} scale={[0.04, 0.09, 0.07]} />
      {on ? (
        <mesh position={[0.9, 0, 0]} rotation={[0, 0, -Math.PI / 2]} geometry={G.cone(16)} scale={[0.32, 1.7, 0.32]}>
          <meshBasicMaterial color={'#FFD34A'} transparent opacity={0.22} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
      ) : null}
      {on ? <pointLight position={[1.0, 0.1, 0]} intensity={1.0} distance={3} color={'#FFC23D'} /> : null}
    </group>
  </group>
);
// kunci putar mainan (wind-up key) di punggung: turn = derajat putaran
export const WindKey3D: React.FC<{turn?: number; scale?: number}> = ({turn = 0, scale = 1}) => (
  <group scale={scale} rotation={[-Math.PI / 2, 0, 0]}>
    <TMesh geo={G.cyl(12)} color={'#C9A13A'} outline={3} position={[0, 0.08, 0]} scale={[0.025, 0.16, 0.025]} />
    <group position={[0, 0.17, 0]} rotation={[0, deg(turn), 0]}>
      {[-1, 1].map((sd) => (
        <TMesh key={sd} geo={G.torus(0.32, 20)} color={'#E8C14E'} outline={4} position={[sd * 0.09, 0.03, 0]} rotation={[0, 0, 0]} scale={[0.075, 0.075, 0.09]} />
      ))}
      <TMesh geo={G.sphere(10)} color={'#E8C14E'} outline={3} scale={0.035} />
    </group>
  </group>
);
// cahaya layar HP ke wajah (glow ungu-pink)
export const ScreenGlow: React.FC<{color?: string; intensity?: number; position?: [number, number, number]}> = ({color = '#FF7AC8', intensity = 1, position}) => (
  <mesh position={position} geometry={G.circle(24)} material={unlit(color, {transparent: true, opacity: 0.18 * intensity, blending: THREE.AdditiveBlending, depthWrite: false})} />
);
