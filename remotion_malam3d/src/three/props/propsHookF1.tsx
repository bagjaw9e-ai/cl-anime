// Props HOOK/ONE SHOT + FASE 1 (semua BARU): gelas susu hangat beruap, buku, papan "ALASAN: BIAR NGANTUK" + stempel merah, perangkap tikus
// raksasa ber-umpan HP 18+, mesin reaksi berantai (bola → jungkat-jungkit → sendok → lonceng), papan timeline "KLIMAKS" + percikan,
// bantal sobek + kapuk + per mencuat, sosok HP penyusup bertopeng + tang potong, kabel lampu putus + percikan.
import React from 'react';
import * as THREE from 'three';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {unlit} from '../toon';
import {canvasTex, Phone3D, rr, tex18} from './HandProps';
import {FONT} from '../../fonts';
import {MiniFace, SignBoard, Sparks3D, Steam3D, V3, cl, eback, eo, rnd} from './common';

// ---------- ONE SHOT ----------
export const MilkGlass3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; steam?: number}> = ({p, r, s = 1, t = 0, steam = 1}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={G.cyl(20)} color={'#F2C65A'} outline={2} position={[0, 0.01, 0]} scale={[0.12, 0.02, 0.12]} />
    <TMesh geo={G.cyl(20, 1, 0.85)} color={'#E8F0FF'} outline={2.5} opacity={0.55} position={[0, 0.12, 0]} scale={[0.07, 0.22, 0.07]} />
    <TMesh geo={G.cyl(20, 1, 0.86)} color={'#FFF8EC'} outline={0} position={[0, 0.1, 0]} scale={[0.062, 0.17, 0.062]} />
    {steam > 0 ? <Steam3D t={t} p={[0, 0.24, 0]} n={3} height={0.35} spread={0.03} size={0.025} opacity={0.7 * steam} /> : null}
  </group>
);
export const Book3D: React.FC<{p?: V3; r?: V3; s?: number; color?: string}> = ({p, r, s = 1, color = '#5EA8E9'}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={G.rbox(0.03, 2)} color={color} outline={2} scale={[0.24, 0.05, 0.32]} />
    <TMesh geo={G.box()} color={'#FFF8EC'} outline={0} position={[0.006, 0, 0]} scale={[0.225, 0.036, 0.3]} />
    <TMesh geo={G.box()} color={'#F2C65A'} outline={0} position={[-0.121, 0, 0]} scale={[0.004, 0.052, 0.3]} />
  </group>
);
// papan alasan melayang + stempel merah (stamp: 0 = belum, 0..0.5 turun, 0.5 = menghantam, >0.5 naik; mark muncul setelah 0.5)
export const ReasonBoard3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; stamp?: number}> = ({p, r, s = 1, t = 0, stamp = 0}) => {
  const hit = stamp >= 0.5, shake = hit && stamp < 0.62 ? Math.sin(stamp * 160) * 0.03 * (1 - (stamp - 0.5) / 0.12) : 0;
  const sy = stamp <= 0 ? 1.2 : stamp < 0.5 ? 1.2 - 1.1 * (stamp / 0.5) ** 2 : 0.1 + 1.1 * eo((stamp - 0.5) / 0.5);
  const mk = hit ? eback(cl((stamp - 0.5) / 0.12)) : 0;
  return (
    <group position={p} rotation={r} scale={s}>
      <group position={[shake, Math.sin(t * 2) * 0.03, 0]} rotation={[0, 0, Math.sin(t * 1.4) * 0.03]}>
        <SignBoard text={'ALASAN:\nBIAR NGANTUK\n '} w={1.3} h={0.92} bg={'#F7EEDC'} fg={'#3B2A5C'} size={68} frame={'#7A5AC0'} />
        {mk > 0 ? (
          <group position={[0.2, -0.27, 0.045]} rotation={[0, 0, deg(-8)]} scale={mk * 0.9}>
            <mesh geometry={G.plane()} scale={[0.86, 0.34, 1]}><meshBasicMaterial map={stampTex()} transparent toneMapped={false} /></mesh>
          </group>
        ) : null}
      </group>
      {stamp > 0 && stamp < 1 ? (
        <group position={[0.2, -0.27 + 0.05, 0.16 + sy * 0.5]} rotation={[deg(-90), 0, deg(-8)]}>
          <TMesh geo={G.rbox(0.03, 2)} color={'#E3263A'} outline={3} scale={[0.5, 0.12, 0.2]} />
          <TMesh geo={G.cyl(12)} color={'#8C5A3C'} outline={3} position={[0, 0.16, 0]} scale={[0.04, 0.22, 0.04]} />
          <TMesh geo={G.sphere(14)} color={'#8C5A3C'} outline={3} position={[0, 0.3, 0]} scale={[0.09, 0.07, 0.09]} />
        </group>
      ) : null}
      <Sparks3D k={hit ? (stamp - 0.5) / 0.3 : 0} p={[0.2, -0.27, 0.1]} r={0.6} color={'#FF5A6A'} />
    </group>
  );
};
const stampTex = () => canvasTex('stampSalah', 344, 136, (c, w, h) => {
  c.strokeStyle = '#E3263A'; c.lineWidth = 12; rr(c, 8, 8, w - 16, h - 16, 16); c.stroke();
  c.fillStyle = '#E3263A'; c.font = `800 80px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SALAH', w / 2, h / 2 + 4);
  c.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(0,0,0,${0.3 + rnd(i) * 0.5})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 3 + rnd(i) * 6, 2 + rnd(i * 5) * 4); }
});

// ---------- FASE 1 ----------
// perangkap tikus raksasa: snap 0..1 (palang per berputar 180° menutup), umpan HP 18+ di pelat pemicu
export const Mousetrap3D: React.FC<{p?: V3; r?: V3; s?: number; snap?: number}> = ({p, r, s = 1, snap = 0}) => {
  // snap 0 = terkokang (palang rebah di kiri), snap → palang menghantam ke kanan (ke umpan HP)
  const a = snap <= 0 ? 180 : 180 * (1 - eo(cl(snap / 0.3)));
  const bounce = snap > 0.3 ? Math.sin((snap - 0.3) * 30) * 0.04 * (1 - cl((snap - 0.3) / 0.4)) : 0;
  return (
    <group position={p} rotation={r} scale={s}>
      <group position={[0, bounce, 0]}>
        <TMesh geo={G.rbox(0.03, 2)} color={'#E0B07E'} outline={3} position={[0, 0.04, 0]} scale={[1.4, 0.08, 0.7]} />
        {[-0.5, -0.2, 0.15, 0.45].map((x) => <TMesh key={x} geo={G.box()} color={'#C9965F'} outline={0} position={[x, 0.081, 0]} scale={[0.01, 0.002, 0.66]} />)}
        <TMesh geo={G.rbox(0.03, 2)} color={'#C8CCD8'} outline={2} position={[0.38, 0.09, 0]} scale={[0.36, 0.02, 0.3]} />
        <Phone3D position={[0.38, 0.11, 0]} rotation={[deg(-90), 0, deg(90)]} scale={1.6} glow={1} light={false} />
        {/* gulungan per di tengah */}
        {[-0.22, 0.22].map((z) => <TMesh key={z} geo={G.torus(0.3, 16)} color={'#9AA0B8'} outline={1.5} position={[0, 0.1, z]} rotation={[0, Math.PI / 2, 0]} scale={0.05} />)}
        {/* palang per (berputar di sumbu z dari sisi kanan ke kiri) */}
        <group position={[0, 0.12, 0]} rotation={[0, 0, deg(-a)]}>
          <TMesh geo={G.cyl(8)} color={'#B7BDD0'} outline={2} position={[0.33, 0, 0.3]} rotation={[0, 0, Math.PI / 2]} scale={[0.018, 0.66, 0.018]} />
          <TMesh geo={G.cyl(8)} color={'#B7BDD0'} outline={2} position={[0.33, 0, -0.3]} rotation={[0, 0, Math.PI / 2]} scale={[0.018, 0.66, 0.018]} />
          <TMesh geo={G.cyl(8)} color={'#B7BDD0'} outline={2} position={[0.66, 0, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.018, 0.62, 0.018]} />
        </group>
        <TMesh geo={G.cyl(6)} color={'#B7BDD0'} outline={1.5} position={[-0.3, 0.09, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.012, 0.5, 0.012]} />
      </group>
      <Sparks3D k={snap > 0.28 ? (snap - 0.28) / 0.4 : 0} p={[0.5, 0.2, 0]} r={0.55} color={'#FFFFFF'} />
    </group>
  );
};
// mesin reaksi berantai (tahap menyala bergantian): k = 0..1
export const ChainMachine3D: React.FC<{p?: V3; r?: V3; s?: number; k?: number}> = ({p, r, s = 1, k = 0}) => {
  const ballK = cl(k / 0.3), lever = cl((k - 0.3) / 0.12), spoon = cl((k - 0.42) / 0.2), bell = cl((k - 0.62) / 0.38);
  const on = (x: number) => (x > 0 && x < 1 ? 1 : x >= 1 ? 0.35 : 0);
  const glow = (x: number) => <mesh geometry={G.sphere(12)} scale={0.14} material={unlit('#FFD36B', {transparent: true, opacity: 0.45 * on(x), depthWrite: false, blending: THREE.AdditiveBlending})} />;
  const bx = -0.75 + ballK * 0.55, by = 0.62 - ballK * 0.42;
  return (
    <group position={p} rotation={r} scale={s}>
      <TMesh geo={G.rbox(0.03, 2)} color={'#7A63C2'} outline={2.5} position={[0, 0.02, 0]} scale={[2.0, 0.04, 0.5]} />
      {/* 1 jalur miring + bola */}
      <group position={[-0.47, 0.42, 0]} rotation={[0, 0, deg(-37)]}>
        <TMesh geo={G.box()} color={'#F2C65A'} outline={2} scale={[0.7, 0.03, 0.14]} />
        {[-1, 1].map((sd) => <TMesh key={sd} geo={G.box()} color={'#E8B23E'} outline={1.5} position={[0, 0.03, sd * 0.07]} scale={[0.7, 0.04, 0.015]} />)}
      </group>
      <TMesh geo={G.cyl(8)} color={'#5E4470'} outline={1.5} position={[-0.75, 0.32, 0]} scale={[0.025, 0.6, 0.025]} />
      <TMesh geo={G.cyl(8)} color={'#5E4470'} outline={1.5} position={[-0.2, 0.12, 0]} scale={[0.025, 0.2, 0.025]} />
      <group position={[ballK < 1 ? bx : -0.12 - lever * 0.04, ballK < 1 ? by + 0.08 : 0.24 - lever * 0.04, 0]}>
        <TMesh geo={G.sphere(16)} color={'#E9645E'} outline={2.5} scale={0.07} />{glow(ballK)}
      </group>
      {/* 2 jungkat-jungkit */}
      <TMesh geo={G.cone(3)} color={'#5E4470'} outline={1.5} position={[0.05, 0.1, 0]} scale={[0.08, 0.12, 0.08]} />
      <group position={[0.05, 0.17, 0]} rotation={[0, 0, deg(12 - lever * 26)]}>
        <TMesh geo={G.box()} color={'#7FD3C0'} outline={2} scale={[0.5, 0.03, 0.12]} />{glow(lever)}
      </group>
      {/* 3 sendok terangkat */}
      <group position={[0.3, 0.2 + spoon * 0.25, 0]} rotation={[0, 0, deg(spoon * 60)]}>
        <TMesh geo={G.cyl(8)} color={'#D8D4E6'} outline={1.5} rotation={[0, 0, Math.PI / 2]} scale={[0.015, 0.3, 0.015]} />
        <TMesh geo={G.sphere(12)} color={'#D8D4E6'} outline={2} position={[0.17, 0.01, 0]} scale={[0.07, 0.025, 0.05]} />{glow(spoon)}
      </group>
      {/* 4 lonceng */}
      <TMesh geo={G.cyl(8)} color={'#5E4470'} outline={1.5} position={[0.78, 0.4, 0]} scale={[0.025, 0.76, 0.025]} />
      <TMesh geo={G.cyl(8)} color={'#5E4470'} outline={1.5} position={[0.7, 0.78, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.02, 0.2, 0.02]} />
      <group position={[0.62, 0.76, 0]} rotation={[0, 0, Math.sin(bell * 30) * 0.4 * (1 - bell)]}>
        <TMesh geo={G.cyl(18, 0.45, 1)} color={'#F2C65A'} outline={2.5} position={[0, -0.12, 0]} scale={[0.12, 0.18, 0.12]} />
        <TMesh geo={G.sphere(8)} color={'#C9A13A'} outline={1} position={[0, -0.22, 0]} scale={0.03} />
        <group position={[0, -0.12, 0]}>{glow(bell)}</group>
      </group>
      <Sparks3D k={bell > 0 && bell < 0.6 ? bell / 0.6 : 0} p={[0.62, 0.62, 0]} r={0.35} />
    </group>
  );
};
// papan timeline di easel: bar + penanda "KLIMAKS" di kanan; percikan reaksi sudah menyala di AWAL bar (spark = 0..1 berulang)
export const TimelineBoard3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; spark?: number}> = ({p, r, s = 1, t = 0, spark = 1}) => (
  <group position={p} rotation={r} scale={s}>
    {[-0.5, 0.5].map((x) => <TMesh key={x} geo={G.cyl(8)} color={'#8C5A3C'} outline={1.5} position={[x, 0.65, 0.12]} rotation={[deg(-8), 0, deg(-x * 12)]} scale={[0.025, 1.3, 0.025]} />)}
    <group position={[0, 0.95, 0]}>
      <TMesh geo={G.rbox(0.03, 2)} color={'#F7EEDC'} outline={2.5} scale={[1.5, 0.7, 0.05]} />
      <TMesh geo={G.rbox(0.2, 2)} color={'#D8D0EE'} outline={1.5} position={[0, -0.08, 0.03]} scale={[1.3, 0.08, 0.02]} />
      <TMesh geo={G.rbox(0.2, 2)} color={'#FF8A5A'} emissive={'#FF6A3A'} emissiveIntensity={0.3 * spark} outline={0} position={[-0.52, -0.08, 0.035]} scale={[0.26, 0.07, 0.02]} />
      <TMesh geo={G.cyl(10)} color={'#E3263A'} outline={1.5} position={[0.62, 0.02, 0.04]} scale={[0.015, 0.22, 0.015]} />
      <mesh position={[0.45, 0.2, 0.03]} geometry={G.plane()} scale={[0.5, 0.14, 1]}><meshBasicMaterial map={labelTex('KLIMAKS', '#E3263A')} transparent toneMapped={false} /></mesh>
      <Sparks3D k={((t * 1.6) % 1)} p={[-0.52, -0.08, 0.06]} r={0.2} size={0.035} n={7} />
      <Sparks3D k={((t * 1.6 + 0.5) % 1)} p={[-0.4, -0.08, 0.06]} r={0.16} size={0.03} n={6} seed={2} />
    </group>
  </group>
);
export const labelTex = (text: string, color: string) => canvasTex('lbl' + text + color, 320, 90, (c, w, h) => {
  c.font = `800 62px ${FONT}`; const fs = Math.min(62, Math.floor(62 * (w - 16) / c.measureText(text).width)); // auto-fit lebar
  c.fillStyle = color; c.font = `800 ${fs}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h / 2 + 3);
});
// bantal sofa sobek: tear 0..1 (sobekan melebar), kapuk beterbangan, per mencuat (spring 0..1)
const springGeo = () => G.custom('springCoil', () => {
  const pts: THREE.Vector3[] = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2 * 5; pts.push(new THREE.Vector3(Math.cos(a) * 0.5, i / 120 * 3, Math.sin(a) * 0.5)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.09, 6, false);
});
export const TornCushion3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; tear?: number; spring?: number}> = ({p, r, s = 1, t = 0, tear = 1, spring = 1}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={G.rbox(0.2, 3)} color={'#F2C65A'} outline={3} position={[0, 0.12, 0]} scale={[0.62, 0.22, 0.5]} />
    <TMesh geo={G.box()} color={'#3B2A5C'} outline={0} position={[0.05, 0.232, 0]} rotation={[0, deg(20), 0]} scale={[0.36 * tear, 0.004, 0.05 * tear]} />
    {Array.from({length: 4}, (_, i) => <TMesh key={i} geo={G.sphere(8)} color={'#FFFFFF'} outline={1.5} position={[-0.08 + i * 0.07, 0.25, (i % 2 ? 0.02 : -0.02)]} scale={0.04 * tear} />)}
    {tear > 0.2 ? Array.from({length: 14}, (_, i) => {
      const k = (t * 0.5 + rnd(i)) % 1;
      return <TMesh key={'k' + i} geo={G.sphere(8)} color={'#FFFFFF'} outline={1.2} position={[(rnd(i * 3) - 0.5) * 0.9 * k + 0.05, 0.25 + k * 0.9 - k * k * 0.4, (rnd(i * 5) - 0.5) * 0.7 * k]}
        scale={0.035 * (1 - k * 0.4)} />;
    }) : null}
    <group position={[0.12, 0.2, 0.08]} rotation={[deg(-10), 0, deg(-14)]} scale={[0.09, 0.09 * (0.3 + spring * 1.0), 0.09]}>
      <TMesh geo={springGeo()} color={'#B7BDD0'} outline={2} />
    </group>
  </group>
);
// sosok HP penyusup (badan HP, kaki-tangan kecil, topeng maling) + tang potong; cut 0..1 (tang menutup)
export const PhoneIntruder3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; cut?: number; walk?: number}> = ({p, r, s = 1, t = 0, cut = 0, walk = 0}) => {
  const st = Math.sin(t * 10) * walk;
  const jaw = cut > 0 && cut < 0.4 ? cut / 0.4 : cut >= 0.4 ? 1 : 0;
  return (
    <group position={p} rotation={r} scale={s}>
      <group position={[0, 0.2 + Math.abs(st) * 0.02, 0]} rotation={[0, 0, st * 0.05]}>
        <TMesh geo={G.rbox(0.12, 3)} color={'#2A2340'} outline={3} position={[0, 0.2, 0]} scale={[0.26, 0.42, 0.06]} />
        <mesh position={[0, 0.2, 0.031]} geometry={G.plane()} scale={[0.22, 0.36, 1]}><meshBasicMaterial map={tex18(1)} toneMapped={false} /></mesh>
        {/* topeng maling */}
        <TMesh geo={G.rbox(0.3, 2)} color={'#15101F'} outline={2} position={[0, 0.27, 0.04]} scale={[0.27, 0.08, 0.02]} />
        <MiniFace p={[0, 0.25, 0.055]} s={0.55} mood={'sly'} look={-0.6} />
        {/* tangan kanan pegang tang */}
        <TMesh geo={G.cap(8)} color={'#2A2340'} outline={2} position={[-0.17, 0.18, 0.04]} rotation={[0, 0, deg(-60)]} scale={[0.025, 0.05, 0.025]} />
        <group position={[-0.25, 0.14, 0.08]} rotation={[0, 0, deg(20)]}>
          {[-1, 1].map((sd) => (
            <group key={sd} rotation={[0, 0, deg(sd * (14 - jaw * 12))]}>
              <TMesh geo={G.rbox(0.3, 2)} color={'#E3263A'} outline={2} position={[0.03, sd * 0.02, 0]} scale={[0.1, 0.025, 0.025]} />
              <TMesh geo={G.box()} color={'#B7BDD0'} outline={1.5} position={[-0.08, sd * 0.012, 0]} scale={[0.09, 0.02, 0.02]} />
            </group>
          ))}
        </group>
        <TMesh geo={G.cap(8)} color={'#2A2340'} outline={2} position={[0.16, 0.16, 0]} rotation={[0, 0, deg(30)]} scale={[0.025, 0.05, 0.025]} />
      </group>
      {[-1, 1].map((sd) => <TMesh key={sd} geo={G.cap(8)} color={'#2A2340'} outline={2} position={[sd * 0.07, 0.1, 0]} rotation={[deg(sd * st * 30), 0, 0]} scale={[0.028, 0.05, 0.028]} />)}
    </group>
  );
};
// kabel putus + percikan (cut 0..1)
export const CableSnap3D: React.FC<{p?: V3; r?: V3; s?: number; cut?: number; len?: number}> = ({p, r, s = 1, cut = 0, len = 1.2}) => {
  const gap = cut > 0.4 ? 0.05 + 0.06 * eo((cut - 0.4) / 0.3) : 0;
  return (
    <group position={p} rotation={r} scale={s}>
      {[-1, 1].map((sd) => (
        <group key={sd} position={[sd * (len / 4 + gap), 0, 0]} rotation={[0, 0, gap > 0 ? deg(sd * 8) : 0]}>
          <TMesh geo={G.cyl(8)} color={'#2A2340'} outline={1.5} rotation={[0, 0, Math.PI / 2]} scale={[0.02, len / 2, 0.02]} />
          {gap > 0 ? <TMesh geo={G.cyl(6)} color={'#E8B23E'} outline={1} position={[-sd * len / 4, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.012, 0.05, 0.012]} /> : null}
        </group>
      ))}
      <Sparks3D k={cut > 0.4 ? (cut - 0.4) / 0.5 : 0} r={0.25} size={0.035} color={'#FFE45A'} />
    </group>
  );
};
