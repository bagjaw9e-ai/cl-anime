// Props FASE 4-6 (semua BARU): baut copot + retakan "krek", kabut di atas kepala, layar loading berputar, layar aplikasi tidur (DURASI 8 JAM,
// SKOR KUALITAS menghitung turun), papan "DENIAL" goyang, amigdala almond bermuka, layar aplikasi otomasi "MODE TIDUR" (jalan pintas),
// gelembung pikiran berisi layar 18+ blur, tombol RESET raksasa, chip "LINK DI BIO", gelombang emas, panel progres RESET, otak santai di
// kursi pantai mini, halaman agenda "23.00 – WAJIB" (sensor) + coretan spidol.
import React from 'react';
import * as THREE from 'three';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {unlit} from '../toon';
import {canvasTex, draw18, Phone3D, rr, tex18} from './HandProps';
import {FONT} from '../../fonts';
import {Brain3D, MiniFace, SignBoard, Sparks3D, V3, cl, eback, eo, rnd} from './common';

// ---------- FASE 4 ----------
export const Bolt3D: React.FC<{p?: V3; r?: V3; s?: number; spin?: number}> = ({p, r, s = 1, spin = 0}) => (
  <group position={p} rotation={r} scale={s}>
    <group rotation={[deg(spin), deg(spin * 0.7), 0]}>
      <TMesh geo={G.cyl(6)} color={'#C8CCD8'} outline={2.5} position={[0, 0.05, 0]} scale={[0.07, 0.04, 0.07]} />
      <TMesh geo={G.cyl(10)} color={'#B7BDD0'} outline={2} position={[0, -0.04, 0]} scale={[0.03, 0.14, 0.03]} />
      {[-0.08, -0.05, -0.02, 0.01].map((y) => <TMesh key={y} geo={G.torus(0.25, 10)} color={'#9AA0B8'} outline={0} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} scale={0.03} />)}
    </group>
  </group>
);
// garis retak "krek" (zigzag 3D tipis, k = 0..1 muncul + pudar)
export const CrackFx3D: React.FC<{p?: V3; r?: V3; s?: number; k?: number}> = ({p, r, s = 1, k = 0}) => {
  if (k <= 0 || k >= 1) return null;
  const sc = eback(cl(k / 0.3)) * (k > 0.7 ? 1 - (k - 0.7) / 0.3 : 1);
  return (
    <group position={p} rotation={r} scale={s * sc}>
      {[0, 60, 130, 200, 280].map((a, i) => (
        <group key={a} rotation={[0, 0, deg(a)]}>
          <TMesh geo={G.box()} color={'#FFFFFF'} outline={2} position={[0.1, 0, 0]} rotation={[0, 0, deg(i % 2 ? 15 : -15)]} scale={[0.1, 0.018, 0.01]} />
          <TMesh geo={G.box()} color={'#FFFFFF'} outline={2} position={[0.19, 0.02 * (i % 2 ? 1 : -1), 0]} rotation={[0, 0, deg(i % 2 ? -25 : 25)]} scale={[0.07, 0.015, 0.01]} />
        </group>
      ))}
    </group>
  );
};
// kabut tebal di atas kepala (gumpalan abu-lavender berputar), d = 0..1 kepadatan
export const FogCloud3D: React.FC<{p?: V3; s?: number; t?: number; d?: number}> = ({p, s = 1, t = 0, d = 1}) => (
  <group position={p} scale={s * (0.6 + 0.4 * d)}>
    {Array.from({length: 11}, (_, i) => {
      const a = (i / 11) * Math.PI * 2 + t * 0.6 * (i % 2 ? 1 : -1), rr2 = 0.25 + (i % 3) * 0.12;
      return <TMesh key={i} geo={G.sphere(12)} color={i % 3 ? '#C9C4DC' : '#E3E0EE'} outline={2} position={[Math.cos(a) * rr2, Math.sin(t * 1.5 + i) * 0.05 + (i % 2) * 0.1, Math.sin(a) * rr2 * 0.7]}
        scale={0.18 + (i % 4) * 0.04} opacity={0.6 + 0.4 * d} />;
    })}
  </group>
);
// layar loading (ikon cincin berputar) — dipakai di monitor kantor
export const LoadingFace: React.FC<{t: number; w?: number; h?: number}> = ({t, w = 0.84, h = 0.46}) => {
  const ring = canvasTex('loadRing', 128, 128, (c, cw) => { for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; c.fillStyle = `rgba(94,74,154,${0.15 + i / 12})`; c.beginPath(); c.arc(cw / 2 + Math.cos(a) * 44, cw / 2 + Math.sin(a) * 44, 9, 0, Math.PI * 2); c.fill(); } });
  return (
    <group>
      <mesh geometry={G.plane()} scale={[w, h, 1]} material={unlit('#EEF2FA')} />
      <mesh position={[0, 0, 0.002]} rotation={[0, 0, -Math.floor(t * 10) * (Math.PI * 2 / 10)]} geometry={G.plane()} scale={[h * 0.55, h * 0.55, 1]}>
        <meshBasicMaterial map={ring} transparent toneMapped={false} />
      </mesh>
    </group>
  );
};
// layar aplikasi tidur (score dihitung turun oleh pemanggil)
export const sleepAppTex = (score: number) => canvasTex('sleepApp' + score, 300, 600, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2B2560'); g.addColorStop(1, '#4A3A8A'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#FFF4D6'; c.beginPath(); c.arc(w / 2, 70, 30, 0, Math.PI * 2); c.fill(); c.fillStyle = '#2B2560'; c.beginPath(); c.arc(w / 2 + 14, 62, 26, 0, Math.PI * 2); c.fill();
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#B9B0FF'; c.font = `800 26px ${FONT}`; c.fillText('DURASI', w / 2, 140);
  c.fillStyle = '#FFFFFF'; c.font = `800 62px ${FONT}`; c.fillText('8 JAM', w / 2, 190);
  rr(c, 24, 250, w - 48, 300, 24); c.fillStyle = 'rgba(255,255,255,0.1)'; c.fill();
  c.fillStyle = '#B9B0FF'; c.font = `800 24px ${FONT}`; c.fillText('SKOR KUALITAS', w / 2, 290);
  const col = score > 60 ? '#7FF29A' : score > 35 ? '#FFC23D' : '#FF4A5A';
  c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 18; c.beginPath(); c.arc(w / 2, 420, 90, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = col; c.lineCap = 'round'; c.beginPath(); c.arc(w / 2, 420, 90, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * score / 100); c.stroke();
  c.fillStyle = col; c.font = `800 72px ${FONT}`; c.fillText(String(score), w / 2, 410); c.fillStyle = '#FFFFFF'; c.font = `800 24px ${FONT}`; c.fillText('/100', w / 2, 460);
});
// HP besar melayang (layar tekstur custom)
export const BigPhone3D: React.FC<{p?: V3; r?: V3; s?: number; tex: THREE.Texture; t?: number}> = ({p, r, s = 1, tex, t = 0}) => (
  <group position={[p?.[0] ?? 0, (p?.[1] ?? 0) + Math.sin(t * 2) * 0.02, p?.[2] ?? 0]} rotation={r} scale={s}>
    <Phone3D screen={tex} glow={1.1} scale={5} light={false} />
  </group>
);

// ---------- FASE 5 ----------
// papan "DENIAL" kecil di tongkat atas kepala, berayun (swing derajat)
export const DenialSign3D: React.FC<{p?: V3; s?: number; swing?: number}> = ({p, s = 1, swing = 0}) => (
  <group position={p} scale={s} rotation={[0, 0, deg(swing)]}>
    <TMesh geo={G.cyl(8)} color={'#8C5A3C'} outline={2} position={[0, 0.2, 0]} scale={[0.02, 0.4, 0.02]} />
    <SignBoard text={'DENIAL'} w={0.6} h={0.22} bg={'#E3263A'} fg={'#FFFFFF'} frame={'#FFFFFF'} p={[0, 0.48, 0]} size={70} />
  </group>
);
// amigdala: almond lucu bermuka, melayang
const almondGeo = () => G.custom('almond', () => {
  const pts: THREE.Vector2[] = []; for (let i = 0; i <= 24; i++) { const y = -1 + 2 * i / 24; pts.push(new THREE.Vector2(Math.max(0.001, Math.sqrt(1 - y * y) * (0.62 + 0.18 * y) * (y > 0.6 ? 1 - (y - 0.6) * 0.9 : 1)), y)); }
  const g = new THREE.LatheGeometry(pts, 28); g.computeVertexNormals(); return g;
});
export const Amygdala3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; mood?: 'cute' | 'sly' | 'happy'}> = ({p, r, s = 1, t = 0, mood = 'cute'}) => (
  <group position={[p?.[0] ?? 0, (p?.[1] ?? 0) + Math.sin(t * 2.2) * 0.04, p?.[2] ?? 0]} rotation={r} scale={s}>
    <group rotation={[0, 0, deg(-25 + Math.sin(t * 1.6) * 6)]}>
      <TMesh geo={almondGeo()} color={'#E0A27A'} outline={4} scale={[0.3, 0.42, 0.24]} />
      {[0.15, -0.05, -0.22].map((y, i) => <TMesh key={y} geo={G.torus(0.12, 18, Math.PI * 0.6)} color={'#B87A52'} outline={0} position={[0.02, y, 0.0]} rotation={[0, Math.PI / 2, deg(100 + i * 10)]} scale={[0.28, 0.3, 0.3]} />)}
    </group>
    <MiniFace p={[0.02, -0.02, 0.24]} s={0.9} mood={mood} look={Math.sin(t) * 0.5} />
  </group>
);
// layar aplikasi otomasi "MODE TIDUR": 3 langkah otomatis (18+ blur → kunci layar → tidur) + badge petir JALAN PINTAS; step = 0..3
export const shortcutTex = (step: number) => canvasTex('shortcut' + step, 300, 600, (c, w, h) => {
  c.fillStyle = '#1B1530'; c.fillRect(0, 0, w, h);
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#FFC23D'; c.font = `800 32px ${FONT}`; c.fillText('MODE TIDUR', w / 2, 52);
  const rows: Array<[string, (x: number, y: number) => void]> = [
    ['BUKA', (x, y) => { c.save(); c.translate(x - 34, y - 30); const cv = document.createElement('canvas'); cv.width = 68; cv.height = 60; draw18(cv.getContext('2d')!, 68, 60, 2); c.drawImage(cv, 0, 0); c.restore(); }],
    ['KUNCI LAYAR', (x, y) => { c.fillStyle = '#B9B0FF'; rr(c, x - 18, y - 6, 36, 28, 5); c.fill(); c.strokeStyle = '#B9B0FF'; c.lineWidth = 6; c.beginPath(); c.arc(x, y - 8, 12, Math.PI, 0); c.stroke(); }],
    ['TIDUR', (x, y) => { c.fillStyle = '#FFF4D6'; c.beginPath(); c.arc(x, y, 20, 0, Math.PI * 2); c.fill(); c.fillStyle = '#2B2550'; c.beginPath(); c.arc(x + 9, y - 6, 18, 0, Math.PI * 2); c.fill(); }],
  ];
  rows.forEach(([lbl, icon], i) => {
    const y = 140 + i * 120, done = step > i;
    rr(c, 20, y - 45, w - 40, 90, 18); c.fillStyle = done ? '#3B2A5C' : '#2A2240'; c.fill();
    if (done) { c.strokeStyle = '#FFC23D'; c.lineWidth = 4; c.stroke(); }
    icon(70, y); c.fillStyle = '#FFFFFF'; c.font = `800 26px ${FONT}`; c.textAlign = 'left'; c.fillText(lbl, 118, y + 2); c.textAlign = 'center';
    if (i < 2) { c.fillStyle = '#6E5AC0'; c.beginPath(); c.moveTo(w / 2 - 10, y + 50); c.lineTo(w / 2 + 10, y + 50); c.lineTo(w / 2, y + 68); c.fill(); }
  });
  rr(c, 30, 500, w - 60, 70, 35); c.fillStyle = '#FFC23D'; c.fill();
  c.fillStyle = '#2A1B3D'; c.beginPath(); [[62, 515], [48, 541], [60, 541], [52, 562], [74, 532], [62, 532], [70, 515]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.fill();
  c.font = `800 28px ${FONT}`; c.fillText('JALAN PINTAS', w / 2 + 18, 537);
});
// gelembung pikiran: awan + titik ekor, berisi layar 18+ blur yang muncul berulang (t detik)
export const ThoughtBubble3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number}> = ({p, r, s = 1, t = 0}) => {
  const n = Math.floor(t * 2.2) % 3;
  const pop = eback(cl(((t * 2.2) % 1) / 0.35));
  return (
    <group position={p} rotation={r} scale={s}>
      {[[-0.55, -0.62, 0.05], [-0.42, -0.45, 0.08]].map(([x, y, rr2], i) => <TMesh key={i} geo={G.sphere(12)} color={'#F7F3FC'} outline={2.5} position={[x, y, 0]} scale={rr2} />)}
      {[[0, 0, 0.32], [-0.3, -0.08, 0.24], [0.32, -0.06, 0.25], [-0.15, 0.2, 0.25], [0.18, 0.2, 0.26]].map(([x, y, rr2], i) => (
        <TMesh key={'c' + i} geo={G.sphere(16)} color={'#F7F3FC'} outline={3} position={[x, y, -0.05]} scale={[rr2, rr2 * 0.85, rr2 * 0.5]} />
      ))}
      {[0, 1, 2].map((i) => (
        <group key={i} position={[(i - 1) * 0.26, 0.05, 0.16]} rotation={[0, 0, deg((i - 1) * 8)]} scale={i <= n ? (i === n ? pop : 1) * 0.9 : 0.001}>
          <TMesh geo={G.rbox(0.1, 2)} color={'#2A2340'} outline={2} scale={[0.2, 0.32, 0.03]} />
          <mesh position={[0, 0, 0.016]} geometry={G.plane()} scale={[0.17, 0.28, 1]}><meshBasicMaterial map={tex18(i + 3)} toneMapped={false} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ---------- FASE 6 ----------
// tombol RESET raksasa ala game: press 0..1 (turun lalu naik), glow
export const ResetButton3D: React.FC<{p?: V3; r?: V3; s?: number; press?: number; t?: number}> = ({p, r, s = 1, press = 0, t = 0}) => {
  const d = press > 0 && press < 1 ? Math.sin(press * Math.PI) : 0;
  const gl = 0.4 + 0.25 * Math.sin(t * 4);
  return (
    <group position={p} rotation={r} scale={s}>
      <TMesh geo={G.cyl(28, 0.9, 1)} color={'#3B2A5C'} outline={3.5} position={[0, 0.35, 0]} scale={[0.75, 0.7, 0.75]} />
      <TMesh geo={G.torus(0.12, 32)} color={'#E8C14E'} outline={2.5} position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]} scale={0.66} />
      <TMesh geo={G.cyl(28)} color={'#C9A13A'} outline={2} position={[0, 0.74, 0]} scale={[0.62, 0.06, 0.62]} />
      <group position={[0, 0.78 - d * 0.12, 0]}>
        <TMesh geo={G.sphere(28)} color={'#FF3A55'} emissive={'#FF2040'} emissiveIntensity={gl + d * 0.8} outline={4} scale={[0.5, 0.3, 0.5]} />
        <mesh position={[-0.14, 0.18, 0.12]} geometry={G.sphere(10)} scale={[0.12, 0.05, 0.08]} material={unlit('#FFD0D8', {transparent: true, opacity: 0.7})} />
      </group>
      <SignBoard text={'RESET'} w={0.7} h={0.24} bg={'#2A1B3D'} fg={'#FFC23D'} p={[0, 0.38, 0.69]} r={[deg(-8), 0, 0]} size={78} />
      <pointLight position={[0, 1.2, 0.4]} color={'#FF6A7A'} intensity={1.2 + d * 2} distance={2.5} />
    </group>
  );
};
// chip "LINK DI BIO" berkilau melayang
export const LinkChip3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; k?: number}> = ({p, r, s = 1, t = 0, k = 1}) => (
  <group position={[p?.[0] ?? 0, (p?.[1] ?? 0) + Math.sin(t * 2.4) * 0.04, p?.[2] ?? 0]} rotation={[r?.[0] ?? 0, (r?.[1] ?? 0) + Math.sin(t * 1.3) * 0.2, r?.[2] ?? 0]} scale={s * eback(k)}>
    <TMesh geo={G.cap(20)} color={'#FFC23D'} outline={3.5} rotation={[0, 0, Math.PI / 2]} scale={[0.17, 0.42, 0.08]} />
    <mesh position={[0, 0, 0.082]} geometry={G.plane()} scale={[1.0, 0.28, 1]}><meshBasicMaterial map={chipTex()} transparent toneMapped={false} /></mesh>
    <Sparks3D k={(t * 0.8) % 1} r={0.7} n={6} seed={3} />
    <Sparks3D k={(t * 0.8 + 0.5) % 1} r={0.6} n={5} seed={7} color={'#FFFFFF'} />
  </group>
);
const chipTex = () => canvasTex('chipLink', 512, 144, (c, w, h) => {
  c.fillStyle = '#2A1B3D'; c.font = `800 92px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LINK DI BIO', w / 2, h / 2 + 5);
});
// gelombang cahaya emas menyebar di lantai (k = 0..1)
export const GoldWave3D: React.FC<{p?: V3; k?: number; maxR?: number}> = ({p, k = 0, maxR = 5}) => {
  if (k <= 0 || k >= 1) return null;
  const R = 0.3 + eo(k) * maxR, op = 1 - k;
  return (
    <group position={p}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} geometry={G.torus(0.04, 64)} scale={[R, R, 1]} material={unlit('#FFD36B', {transparent: true, opacity: op, depthWrite: false})} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} geometry={G.circle(48)} scale={R}
        material={unlit('#FFC23D', {transparent: true, opacity: 0.22 * op, depthWrite: false, blending: THREE.AdditiveBlending})} />
      <pointLight position={[0, 0.5, 0]} color={'#FFC23D'} intensity={3 * op} distance={R * 1.5 + 1} />
    </group>
  );
};
// panel kecil progres RESET (k = 0..1 terisi)
export const ResetProgress3D: React.FC<{p?: V3; r?: V3; s?: number; k?: number}> = ({p, r, s = 1, k = 0}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={G.rbox(0.04, 2)} color={'#3B2A5C'} outline={3} scale={[1.0, 0.42, 0.06]} />
    <mesh position={[0, 0.1, 0.035]} geometry={G.plane()} scale={[0.6, 0.14, 1]}><meshBasicMaterial map={chipTxt('RESET', '#FFC23D')} transparent toneMapped={false} /></mesh>
    <TMesh geo={G.rbox(0.3, 2)} color={'#1B1530'} outline={1.5} position={[0, -0.08, 0.035]} scale={[0.86, 0.12, 0.02]} />
    {k > 0.01 ? <TMesh geo={G.rbox(0.3, 2)} color={k < 1 ? '#FFC23D' : '#7FF29A'} emissive={'#FFB000'} emissiveIntensity={0.4} outline={0} position={[-0.42 + 0.42 * k, -0.08, 0.05]} scale={[0.84 * k, 0.09, 0.02]} /> : null}
  </group>
);
const chipTxt = (t: string, col: string) => canvasTex('ctx' + t + col, 300, 80, (c, w, h) => { c.fillStyle = col; c.font = `800 60px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, w / 2, h / 2 + 3); });
// otak santai di kursi pantai mini sambil pegang HP, mulai ketiduran (sleepy 0..1)
export const BrainLounger3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; sleepy?: number}> = ({p, r, s = 1, t = 0, sleepy = 0}) => (
  <group position={p} rotation={r} scale={s}>
    {/* kursi pantai */}
    {[-1, 1].map((sd) => (
      <group key={sd} position={[sd * 0.4, 0, 0]}>
        <TMesh geo={G.cyl(6)} color={'#D9A877'} outline={1.5} position={[0, 0.25, 0.05]} rotation={[deg(40), 0, 0]} scale={[0.02, 0.7, 0.02]} />
        <TMesh geo={G.cyl(6)} color={'#D9A877'} outline={1.5} position={[0, 0.25, -0.05]} rotation={[deg(-40), 0, 0]} scale={[0.02, 0.7, 0.02]} />
      </group>
    ))}
    <group position={[0, 0.3, 0]} rotation={[deg(-15), 0, 0]}>
      <TMesh geo={G.box()} color={'#F59AB8'} outline={2} position={[0, 0, 0.15]} scale={[0.78, 0.02, 0.55]} />
      <group position={[0, 0, -0.12]} rotation={[deg(-55), 0, 0]}>
        <TMesh geo={G.box()} color={'#F59AB8'} outline={2} position={[0, 0, -0.28]} scale={[0.78, 0.02, 0.6]} />
        {[-0.24, 0, 0.24].map((x) => <TMesh key={x} geo={G.box()} color={'#FFFFFF'} outline={0} position={[x, 0.012, -0.28]} scale={[0.1, 0.004, 0.6]} />)}
      </group>
    </group>
    <group position={[0, 0.62, -0.18]} rotation={[deg(-30), 0, deg(Math.sin(t * 0.8) * 3)]}>
      <Brain3D s={0.55} face={sleepy > 0.6 ? 'sleepy' : 'tired'} />
      <group position={[0.16, -0.12, 0.38]} rotation={[deg(-40 + sleepy * 30), deg(-10), 0]}>
        <Phone3D screen={'18+'} scale={0.9} light={false} glow={1 - sleepy * 0.4} />
      </group>
    </group>
    {sleepy > 0.3 ? <ZzZ3D p={[0.35, 1.05, 0]} t={t} /> : null}
  </group>
);
export const ZzZ3D: React.FC<{p?: V3; t?: number}> = ({p, t = 0}) => (
  <group position={p}>
    {[0, 1, 2].map((i) => {
      const k = (t * 0.6 + i / 3) % 1;
      return <mesh key={i} position={[k * 0.25, k * 0.45, 0]} geometry={G.plane()} scale={0.12 + k * 0.08}><meshBasicMaterial map={chipTxt('Z', '#FFFFFF')} transparent opacity={1 - k} toneMapped={false} /></mesh>;
    })}
  </group>
);
// halaman agenda: jadwal "23.00 – WAJIB" (sensor blur), cross = 0..1 coretan spidol merah
export const plannerTex = (cross: number) => canvasTex('plan' + Math.round(cross * 20), 512, 360, (c, w, h) => {
  c.fillStyle = '#FFF8EC'; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(110,90,192,0.25)'; c.lineWidth = 2; for (let y = 70; y < h; y += 48) { c.beginPath(); c.moveTo(30, y); c.lineTo(w - 30, y); c.stroke(); }
  c.fillStyle = '#6E5AC0'; c.font = `800 34px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('JADWAL MALAM', 36, 38);
  c.fillStyle = '#8A80B8'; c.font = `800 30px ${FONT}`; c.fillText('21.00', 36, 118); c.fillText('22.00', 36, 166);
  c.fillStyle = '#B9B0D8'; c.fillRect(150, 106, 200, 22); c.fillRect(150, 154, 160, 22);
  c.fillStyle = '#2A1B3D'; c.font = `800 40px ${FONT}`; c.fillText('23.00 – WAJIB', 36, 236);
  c.save(); c.filter = 'blur(6px)'; c.fillStyle = '#FF7AC0'; c.fillRect(330, 210, 150, 52); c.restore();
  c.fillStyle = '#0B0812'; c.fillRect(326, 222, 158, 26);
  if (cross > 0) { c.strokeStyle = '#E3263A'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(28, 250); c.lineTo(28 + (w - 56) * cross, 250 - 30 * cross); c.stroke(); }
});
