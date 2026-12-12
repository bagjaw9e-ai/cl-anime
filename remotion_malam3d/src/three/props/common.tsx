// Bagian bersama untuk props per beat: papan teks 3D, asap/uap, percikan, wajah kartun mini (mata + mulut 3D), otak toon.
import React from 'react';
import * as THREE from 'three';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {unlit} from '../toon';
import {signTex} from '../tex';

export type V3 = [number, number, number];
export const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const eo = (k: number) => 1 - Math.pow(1 - cl(k), 3);
export const eback = (k: number) => { const c = 1.9, x = cl(k) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// papan label (plane bertekstur teks) dengan tebal + outline
export const SignBoard: React.FC<{text: string; w: number; h: number; bg?: string; fg?: string; border?: string; p?: V3; r?: V3; s?: number; size?: number; depth?: number;
  frame?: string; px?: number}> = ({text, w, h, bg = '#3B2A5C', fg = '#FFC23D', border = '', p, r, s = 1, size, depth = 0.05, frame = '#E8C14E', px = 512}) => {
  const ph = Math.round(px * h / w);
  const tex = signTex(text, bg, fg, px, ph, size ?? Math.round(ph * 0.42), border);
  return (
    <group position={p} rotation={r} scale={s}>
      <TMesh geo={G.rbox(0.03, 2)} color={frame} outline={2.4} scale={[w + 0.06, h + 0.06, depth]} />
      <mesh position={[0, 0, depth / 2 + 0.002]} geometry={G.plane()} scale={[w, h, 1]}><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    </group>
  );
};
// uap/asap: gumpalan bola naik bergelombang + memudar (t detik)
export const Steam3D: React.FC<{t: number; n?: number; color?: string; height?: number; spread?: number; size?: number; speed?: number; p?: V3; opacity?: number}> = ({
  t, n = 3, color = '#FFFFFF', height = 0.5, spread = 0.06, size = 0.05, speed = 0.45, p, opacity = 0.75}) => (
  <group position={p}>
    {Array.from({length: n * 4}, (_, i) => {
      const w = i % n, k = ((t * speed + i / (n * 4)) % 1);
      const x = (w - (n - 1) / 2) * spread + Math.sin(k * 7 + w * 2) * spread * 0.6;
      const op = Math.sin(k * Math.PI) * opacity;
      return <mesh key={i} position={[x, k * height, Math.cos(k * 5 + w) * spread * 0.3]} scale={size * (0.6 + k * 1.1)} geometry={G.sphere(10)}
        material={unlit(color, {transparent: true, opacity: Math.round(op * 20) / 20, depthWrite: false})} />;
    })}
  </group>
);
// percikan bintang kecil 3D (emas) di sekitar titik, k = 0..1
export const Sparks3D: React.FC<{k: number; n?: number; r?: number; p?: V3; color?: string; size?: number; seed?: number}> = ({k, n = 8, r = 0.4, p, color = '#FFD36B', size = 0.05, seed = 0}) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <group position={p}>
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2 + seed, e = rnd(i + seed * 7);
        const d = r * (0.3 + 0.7 * eo(k)) * (0.7 + 0.5 * e);
        const s = size * Math.sin(k * Math.PI) * (0.7 + e * 0.6);
        return <mesh key={i} position={[Math.cos(a) * d, Math.sin(a) * d * 0.8 + 0.1 * k, Math.sin(a * 2 + e) * d * 0.4]} rotation={[0, 0, k * 3 + i]} scale={[s, s, s * 0.4]}
          geometry={G.custom('star4', starGeo)} material={unlit(i % 3 ? color : '#FFFFFF')} />;
      })}
    </group>
  );
};
const starGeo = () => {
  const sh = new THREE.Shape(); const R = 1, r = 0.3;
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? r : R; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; if (i === 0) sh.moveTo(x, y); else sh.lineTo(x, y); }
  sh.closePath();
  return new THREE.ExtrudeGeometry(sh, {depth: 0.2, bevelEnabled: false});
};
export const STAR5 = () => G.custom('star5', () => {
  const sh = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? 0.45 : 1; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; if (i === 0) sh.moveTo(x, y); else sh.lineTo(x, y); }
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, {depth: 0.35, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 1}); g.center(); return g;
});
// wajah kartun 3D mini (untuk otak/amigdala/HP penyusup): mata putih + pupil + alis + mulut
export const MiniFace: React.FC<{p?: V3; s?: number; mood?: 'happy' | 'tired' | 'panic' | 'sleepy' | 'sly' | 'cute'; look?: number; blink?: boolean}> = ({p, s = 1, mood = 'cute', look = 0, blink}) => {
  const closed = blink || mood === 'sleepy';
  return (
    <group position={p} scale={s}>
      {[-1, 1].map((sd) => (
        <group key={sd} position={[sd * 0.12, 0.04, 0]}>
          {closed
            ? <TMesh geo={G.torus(0.25, 16, Math.PI)} color={'#1A1226'} outline={0} rotation={[0, 0, Math.PI]} scale={[0.06, 0.05, 0.05]} />
            : <>
                <TMesh geo={G.sphere(14)} color={'#FFFFFF'} outline={2} scale={[0.075, mood === 'tired' ? 0.05 : 0.09, 0.04]} />
                <TMesh geo={G.sphere(10)} color={'#1A1226'} outline={0} position={[look * 0.025, mood === 'panic' ? 0.01 : -0.01, 0.03]} scale={[0.035, 0.045, 0.02]} />
                <mesh position={[look * 0.025 + 0.012, 0.012, 0.048]} geometry={G.sphere(6)} scale={0.011} material={unlit('#FFFFFF')} />
              </>}
          {mood === 'tired' || mood === 'panic' || mood === 'sly'
            ? <TMesh geo={G.box()} color={'#1A1226'} outline={0} position={[0, 0.12, 0.02]} rotation={[0, 0, deg(sd * (mood === 'panic' ? 18 : mood === 'sly' ? -14 : -10))]} scale={[0.09, 0.018, 0.02]} />
            : null}
        </group>
      ))}
      {mood === 'panic'
        ? <TMesh geo={G.sphere(12)} color={'#5A1E3A'} outline={1.5} position={[0, -0.12, 0]} scale={[0.045, 0.06, 0.02]} />
        : mood === 'tired' || mood === 'sleepy'
          ? <TMesh geo={G.torus(0.22, 16, Math.PI)} color={'#1A1226'} outline={0} position={[0, -0.13, 0]} scale={[0.05, 0.035, 0.03]} />
          : <TMesh geo={G.torus(0.22, 16, Math.PI)} color={'#1A1226'} outline={0} position={[0, -0.09, 0]} rotation={[0, 0, Math.PI]} scale={[0.06, 0.05, 0.03]} />}
      {mood === 'cute' || mood === 'happy' ? [-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.2, -0.06, -0.005]} geometry={G.circle(16)} scale={[0.04, 0.025, 1]} material={unlit('#FF8FB0', {transparent: true, opacity: 0.7})} />) : null}
    </group>
  );
};
// OTAK TOON: bola elips dengan lipatan (displacement sinus) + celah tengah, dua warna pink; area reward (bawah-tengah) bisa menyala
export const brainGeo = () => G.custom('brainToon', () => {
  const g = new THREE.SphereGeometry(1, 72, 48);
  const pos = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone();
    let r = 1 + 0.055 * Math.sin(n.x * 9 + Math.sin(n.y * 6) * 2) * Math.sin(n.y * 8 + n.z * 7) + 0.03 * Math.sin(n.z * 14 + n.y * 5);
    const fiss = Math.exp(-Math.pow(n.x / 0.09, 2)) * Math.max(0, n.y + 0.2); r -= 0.16 * fiss; // celah antar belahan (atas)
    v.multiplyScalar(r);
    v.set(v.x * 1.0, v.y * 0.78 - (v.y < -0.35 ? (v.y + 0.35) * 0.35 : 0), v.z * 1.22);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
});
export const Brain3D: React.FC<{p?: V3; r?: V3; s?: number; reward?: number; color?: string; face?: React.ComponentProps<typeof MiniFace>['mood']; sweat?: number; t?: number}> = ({
  p, r, s = 1, reward = 0, color = '#F7A6C4', face, sweat = 0, t = 0}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={brainGeo()} color={color} outline={4} scale={0.5} />
    {/* batang otak + cerebellum */}
    <TMesh geo={G.sphere(16)} color={'#E98AB0'} outline={3} position={[0, -0.33, -0.33]} scale={[0.26, 0.16, 0.2]} />
    <TMesh geo={G.cyl(12, 0.7, 1)} color={'#E98AB0'} outline={3} position={[0, -0.45, -0.18]} rotation={[deg(-20), 0, 0]} scale={[0.09, 0.26, 0.09]} />
    {reward > 0.01 ? (
      <group position={[0, -0.12, 0.2]}>
        <mesh geometry={G.sphere(16)} scale={0.11 + 0.03 * reward} material={unlit('#FFD36B')} />
        <mesh geometry={G.sphere(16)} scale={0.2 + 0.12 * reward} material={unlit('#FFD36B', {transparent: true, opacity: 0.35 * reward, depthWrite: false, blending: THREE.AdditiveBlending})} />
        <pointLight color={'#FFC23D'} intensity={1.6 * reward} distance={1.6} />
      </group>
    ) : null}
    {face ? <MiniFace p={[0, -0.02, 0.6]} s={1.15} mood={face} /> : null}
    {sweat > 0 ? [0, 1].map((i) => {
      const k = (t * 1.3 + i * 0.5) % 1;
      return <TMesh key={i} geo={G.sphere(10)} color={'#8FD8FF'} outline={1.5} position={[(i ? -0.45 : 0.47), 0.25 - k * 0.5, 0.2]} scale={[0.04, 0.06 * (1 + k * 0.3), 0.04]} opacity={1 - k * 0.6} />;
    }) : null}
  </group>
);
