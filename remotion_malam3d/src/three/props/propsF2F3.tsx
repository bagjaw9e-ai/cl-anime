// Props FASE 2 + FASE 3 (semua BARU): setang motor + knalpot + asap pink "DOPAMIN", jantung-drum + stik + angka BPM, saklar industri besar
// "SIMPATIK", papan suhu tubuh (siluet berpakaian, jam 23.00), keran "MELATONIN" + tetesan, sinar biru tebal; panel tombol PROLAKTIN/OKSITOSIN,
// kasur hologram (scanline), layar monitor "NATURAL" ✗, dua kasur banding (TELER vs BERKUALITAS + 5 bintang), otak lari maraton bernomor dada,
// roda jam matahari-bulan.
import React from 'react';
import * as THREE from 'three';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {unlit} from '../toon';
import {canvasTex, rr} from './HandProps';
import {FONT} from '../../fonts';
import {Brain3D, SignBoard, Sparks3D, STAR5, V3, cl, eback, eo, rnd} from './common';
import {labelTex} from './propsHookF1';

// ---------- FASE 2 ----------
// setang motor di tiang pendek: twist = derajat putar grip kanan
export const Handlebar3D: React.FC<{p?: V3; r?: V3; s?: number; twist?: number; t?: number}> = ({p, r, s = 1, twist = 0, t = 0}) => {
  const vib = Math.sin(t * 60) * 0.004 * cl(twist / 40);
  return (
    <group position={p} rotation={r} scale={s}>
      {/* roda depan + garpu + spakbor: biar kebaca sebagai motor */}
      <group position={[0, 0.36, 0.12]} rotation={[0, Math.PI / 2, 0]}>
        <TMesh geo={G.torus(0.28, 24)} color={'#2A2340'} outline={2.5} scale={[0.28, 0.28, 0.42]} />
        <TMesh geo={G.cyl(20)} color={'#C8CCD8'} outline={1.5} rotation={[Math.PI / 2, 0, 0]} scale={[0.17, 0.05, 0.17]} />
        {[0, 45, 90, 135].map((a) => <TMesh key={a} geo={G.box()} color={'#9AA0B8'} outline={0} rotation={[0, 0, deg(a)]} scale={[0.34, 0.012, 0.012]} />)}
      </group>
      <TMesh geo={G.rbox(0.3, 2)} color={'#E9645E'} outline={2} position={[0, 0.63, 0.14]} rotation={[deg(-8), 0, 0]} scale={[0.16, 0.05, 0.42]} />
      {[-1, 1].map((sd) => <TMesh key={'f' + sd} geo={G.cyl(10)} color={'#B7BDD0'} outline={2} position={[sd * 0.09, 0.62, 0.06]} rotation={[deg(-12), 0, 0]} scale={[0.028, 0.66, 0.028]} />)}
      <group position={[vib, 0.95, 0]}>
        {/* lampu depan + speedometer */}
        <TMesh geo={G.sphere(16)} color={'#E9645E'} outline={2.5} position={[0, -0.05, 0.1]} scale={[0.16, 0.13, 0.14]} />
        <TMesh geo={G.circle(20)} color={'#FFF4C8'} emissive={'#FFE08A'} emissiveIntensity={0.8} outline={0} position={[0, -0.05, 0.24]} scale={0.09} />
        <TMesh geo={G.cyl(18)} color={'#2A2340'} outline={2} position={[0, 0.1, 0]} rotation={[deg(-60), 0, 0]} scale={[0.09, 0.04, 0.09]} />
        <mesh position={[0, 0.12, 0.02]} rotation={[deg(30), 0, 0]} geometry={G.circle(20)} scale={0.075} material={unlit('#F7EEDC')} />
        <TMesh geo={G.box()} color={'#E3263A'} outline={0} position={[0.02, 0.125, 0.03]} rotation={[deg(30), 0, deg(-30 - cl(twist / 60) * 100)]} scale={[0.06, 0.008, 0.004]} />
        {/* stang */}
        <TMesh geo={G.cyl(10)} color={'#C8CCD8'} outline={2} rotation={[0, 0, Math.PI / 2]} scale={[0.025, 0.9, 0.025]} />
        {[-1, 1].map((sd) => (
          <group key={sd} position={[sd * 0.5, 0, 0]} rotation={[sd > 0 ? deg(-twist) : 0, 0, 0]}>
            <TMesh geo={G.cyl(12)} color={'#2A2340'} outline={2.5} rotation={[0, 0, Math.PI / 2]} scale={[0.04, 0.2, 0.04]} />
            {[-0.06, 0, 0.06].map((x) => <TMesh key={x} geo={G.torus(0.25, 12)} color={'#3B3358'} outline={0} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={0.042} />)}
          </group>
        ))}
        {[-1, 1].map((sd) => (
          <group key={'m' + sd} position={[sd * 0.32, 0.02, -0.02]}>
            <TMesh geo={G.cyl(6)} color={'#C8CCD8'} outline={1.5} position={[0, 0.12, 0]} rotation={[0, 0, deg(sd * -15)]} scale={[0.012, 0.25, 0.012]} />
            <TMesh geo={G.cyl(16)} color={'#7FD3E8'} outline={2} position={[sd * 0.04, 0.26, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.07, 0.02, 0.05]} />
          </group>
        ))}
      </group>
    </group>
  );
};
// knalpot + semburan asap pink berlabel DOPAMIN (k = 0..1 kekuatan, t detik)
export const ExhaustDopamine3D: React.FC<{p?: V3; r?: V3; s?: number; k?: number; t?: number}> = ({p, r, s = 1, k = 1, t = 0}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={G.cyl(14, 0.8, 1)} color={'#C8CCD8'} outline={2.5} rotation={[0, 0, Math.PI / 2]} scale={[0.09, 0.7, 0.09]} />
    <TMesh geo={G.torus(0.3, 16)} color={'#9AA0B8'} outline={2} position={[0.35, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={0.08} />
    {Array.from({length: 9}, (_, i) => {
      const q = (t * 1.4 + i / 9) % 1;
      const sc = (0.08 + q * 0.32) * k;
      return <TMesh key={i} geo={G.sphere(12)} color={i % 3 ? '#FF8AC8' : '#FFB3DC'} outline={2} position={[0.4 + q * 1.4, Math.sin(q * 5 + i) * 0.12 + q * 0.25, (rnd(i) - 0.5) * 0.3 * q]} scale={sc} opacity={1 - q * 0.5} />;
    })}
    {k > 0.3 ? <SignBoard text={'DOPAMIN'} w={0.8} h={0.24} bg={'#FF4FA0'} fg={'#FFFFFF'} frame={'#FFFFFF'} p={[1.1, 0.45, 0.2]} s={eback(cl((k - 0.3) / 0.4))} /> : null}
  </group>
);
// jantung-drum: badan drum berbentuk hati + 2 stik memukul (hit = fase 0..1 per pukulan), angka BPM
const heartGeo = () => G.custom('heartDrum', () => {
  const sh = new THREE.Shape();
  sh.moveTo(0, -1); sh.bezierCurveTo(0.6, -0.45, 1.15, -0.1, 1.0, 0.42); sh.bezierCurveTo(0.9, 0.9, 0.3, 1.0, 0, 0.55);
  sh.bezierCurveTo(-0.3, 1.0, -0.9, 0.9, -1.0, 0.42); sh.bezierCurveTo(-1.15, -0.1, -0.6, -0.45, 0, -1);
  const g = new THREE.ExtrudeGeometry(sh, {depth: 0.7, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 2, curveSegments: 18}); g.center(); return g;
});
export const HeartDrum3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; bpm?: number; showBpm?: number}> = ({p, r, s = 1, t = 0, bpm = 72, showBpm = 1}) => {
  const ph = (t * bpm / 60) % 1, side = Math.floor(t * bpm / 60) % 2;
  const pulse = 1 + 0.07 * Math.exp(-ph * 8);
  return (
    <group position={p} rotation={r} scale={s}>
      <group position={[0, 0.55, 0]} rotation={[deg(-70), 0, 0]} scale={[0.42 * pulse, 0.42 * pulse, 0.42]}>
        <TMesh geo={heartGeo()} color={'#E9465E'} outline={4} />
        <TMesh geo={heartGeo()} color={'#FFD6DE'} outline={2} position={[0, 0.02, 0.44]} scale={[0.84, 0.84, 0.1]} />
        {[-0.75, 0, 0.75].map((x) => <TMesh key={x} geo={G.cyl(8)} color={'#F2C65A'} outline={1.5} position={[x, x === 0 ? -0.85 : 0.2, 0.1]} rotation={[Math.PI / 2, 0, 0]} scale={[0.05, 0.9, 0.05]} />)}
      </group>
      {[0, 1].map((i) => {
        const hit = side === i ? Math.exp(-ph * 6) : 0;
        return (
          <group key={i} position={[(i ? 0.3 : -0.3), 1.0, 0.2]} rotation={[deg(-30 - 55 * (1 - hit) + 20), 0, deg(i ? -15 : 15)]}>
            <TMesh geo={G.cyl(8, 0.6, 1)} color={'#F7E2B8'} outline={2} position={[0, -0.25, 0]} scale={[0.025, 0.5, 0.025]} />
            <TMesh geo={G.sphere(10)} color={'#F7E2B8'} outline={2} position={[0, -0.5, 0]} scale={0.035} />
          </group>
        );
      })}
      {showBpm > 0 ? <SignBoard text={String(Math.round(bpm))} w={0.5} h={0.3} bg={'#1B1530'} fg={'#FF5A7A'} frame={'#E8C14E'} p={[0.75, 0.9, 0]} size={80} s={showBpm} /> : null}
    </group>
  );
};
// saklar industri besar di dinding (tuas batang berputar OFF → ON), lampu indikator + plat "SIMPATIK"
export const SympSwitch3D: React.FC<{p?: V3; r?: V3; s?: number; on?: number}> = ({p, r, s = 1, on = 0}) => {
  const a = -45 + 90 * eo(cl(on));
  return (
    <group position={p} rotation={r} scale={s}>
      <TMesh geo={G.rbox(0.04, 2)} color={'#F2C65A'} outline={2.5} scale={[0.7, 0.9, 0.06]} />
      <TMesh geo={G.rbox(0.04, 2)} color={'#3B2A5C'} outline={1.5} position={[0, 0.02, 0.035]} scale={[0.6, 0.66, 0.02]} />
      <mesh position={[0, 0.39, 0.036]} geometry={G.plane()} scale={[0.56, 0.12, 1]}><meshBasicMaterial map={labelTex('SIMPATIK', '#3B2A5C')} transparent toneMapped={false} /></mesh>
      <mesh position={[-0.2, 0.2, 0.047]} geometry={G.plane()} scale={[0.18, 0.06, 1]}><meshBasicMaterial map={labelTex('OFF', '#FFFFFF')} transparent toneMapped={false} /></mesh>
      <mesh position={[0.2, 0.2, 0.047]} geometry={G.plane()} scale={[0.18, 0.06, 1]}><meshBasicMaterial map={labelTex('ON', '#7FF29A')} transparent toneMapped={false} /></mesh>
      <TMesh geo={G.cyl(20)} color={'#C8CCD8'} outline={2} position={[0, -0.02, 0.06]} rotation={[Math.PI / 2, 0, 0]} scale={[0.12, 0.04, 0.12]} />
      <group position={[0, -0.02, 0.1]} rotation={[0, 0, deg(-a)]}>
        <TMesh geo={G.rbox(0.3, 2)} color={'#E3263A'} outline={2.5} position={[0, 0.12, 0]} scale={[0.07, 0.34, 0.06]} />
      </group>
      <TMesh geo={G.sphere(12)} color={on > 0.5 ? '#7FF29A' : '#3A5A48'} emissive={on > 0.5 ? '#3AF27A' : '#000000'} emissiveIntensity={1} outline={1.5} position={[0, -0.33, 0.05]} scale={0.04} />
    </group>
  );
};
// papan suhu tubuh: siluet orang berpakaian + jam 23.00; cool = 0..1 (biru naik dari kaki) tapi tertahan → warna diatur pemanggil
const bodyTex = (cool: number) => canvasTex('bodyT' + Math.round(cool * 20), 256, 384, (c, w, h) => {
  c.fillStyle = '#F7EEDC'; c.fillRect(0, 0, w, h);
  // satu path gabungan (rr() memanggil beginPath sendiri, jadi pakai roundRect sebagai sub-path)
  const draw = () => {
    c.beginPath(); c.arc(w / 2, 70, 38, 0, Math.PI * 2); c.closePath();
    c.roundRect(w / 2 - 62, 115, 124, 140, 30); c.roundRect(w / 2 - 92, 120, 30, 120, 14); c.roundRect(w / 2 + 62, 120, 30, 120, 14);
    c.roundRect(w / 2 - 55, 245, 50, 120, 16); c.roundRect(w / 2 + 5, 245, 50, 120, 16);
  };
  c.save(); draw(); c.clip();
  const lvl = h - cool * (h - 20);
  c.fillStyle = '#F0505E'; c.fillRect(0, 0, w, lvl); c.fillStyle = '#5EA8E9'; c.fillRect(0, lvl, w, h - lvl);
  c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(w / 2 - 62, 150, 124, 8); // garis kaos
  c.restore(); c.strokeStyle = '#2A1B3D'; c.lineWidth = 6; draw(); c.stroke();
});
export const BodyTempBoard3D: React.FC<{p?: V3; r?: V3; s?: number; cool?: number}> = ({p, r, s = 1, cool = 0}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={G.rbox(0.03, 2)} color={'#7A63C2'} outline={2.5} scale={[0.9, 1.15, 0.05]} />
    <mesh position={[-0.08, -0.04, 0.03]} geometry={G.plane()} scale={[0.6, 0.9, 1]}><meshBasicMaterial map={bodyTex(cl(cool))} toneMapped={false} /></mesh>
    <SignBoard text={'23.00'} w={0.3} h={0.14} bg={'#1B1530'} fg={'#7FD3FF'} frame={'#E8C14E'} p={[0.27, 0.43, 0.04]} size={70} />
  </group>
);
// keran MELATONIN di dinding: flow 0..1 (tetesan biru bercahaya), handle berputar menutup bila closed
export const MelatoninTap3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; flow?: number; closed?: number}> = ({p, r, s = 1, t = 0, flow = 1, closed = 0}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={G.cyl(16)} color={'#C8CCD8'} outline={2} position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]} scale={[0.12, 0.04, 0.12]} />
    <TMesh geo={G.cyl(14)} color={'#C8CCD8'} outline={2.5} position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]} scale={[0.06, 0.36, 0.06]} />
    <TMesh geo={G.cyl(14)} color={'#C8CCD8'} outline={2.5} position={[0, -0.1, 0.36]} scale={[0.055, 0.22, 0.055]} />
    <group position={[0, 0.12, 0.22]} rotation={[0, deg(closed * 270), 0]}>
      <TMesh geo={G.cyl(8)} color={'#5EA8E9'} outline={2} position={[0, 0.04, 0]} scale={[0.02, 0.08, 0.02]} />
      <TMesh geo={G.box()} color={'#5EA8E9'} outline={2} position={[0, 0.09, 0]} scale={[0.24, 0.035, 0.035]} />
      <TMesh geo={G.box()} color={'#5EA8E9'} outline={2} position={[0, 0.09, 0]} scale={[0.035, 0.035, 0.24]} />
    </group>
    <SignBoard text={'MELATONIN'} w={0.62} h={0.16} bg={'#2B3A78'} fg={'#9FE4FF'} frame={'#C8CCD8'} p={[0, 0.34, 0.03]} size={64} />
    {flow > 0 ? [0, 1, 2].map((i) => {
      const k = (t * 1.2 + i / 3) % 1;
      return <TMesh key={i} geo={G.sphere(12)} color={'#7FD3FF'} emissive={'#5AB8FF'} emissiveIntensity={0.7} outline={1.5} position={[0, -0.24 - k * 0.7, 0.36]} scale={[0.035 * flow, 0.05 * flow, 0.035 * flow]} />;
    }) : null}
    {flow > 0 ? <pointLight position={[0, -0.5, 0.45]} color={'#7FD3FF'} intensity={0.8 * flow} distance={1.4} /> : null}
  </group>
);
// sinar biru tebal (inti putih + selubung biru additive) dari a ke b, k = panjang 0..1
export const BlueBeam3D: React.FC<{a: V3; b: V3; k?: number; width?: number}> = ({a, b, k = 1, width = 0.12}) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const end = va.clone().lerp(vb, cl(k)), mid = va.clone().add(end).multiplyScalar(0.5), len = va.distanceTo(end);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  if (len < 0.01) return null;
  return (
    <group position={mid.toArray() as V3} rotation={[e.x, e.y, e.z]}>
      <mesh geometry={G.cyl(16)} scale={[width * 0.35, len, width * 0.35]} material={unlit('#E8F6FF')} />
      <mesh geometry={G.cyl(16)} scale={[width, len, width]} material={unlit('#4AA8FF', {transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending})} />
      <mesh geometry={G.cyl(16)} scale={[width * 1.8, len, width * 1.8]} material={unlit('#2A6AFF', {transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending})} />
      <pointLight position={[0, len / 2, 0]} color={'#6AB8FF'} intensity={1.5} distance={2} />
    </group>
  );
};

// ---------- FASE 3 ----------
// konsol miring 2 tombol besar berlabel + lampu indikator kuning (pa/pb = 0..1 tekan)
export const HormoneButtons3D: React.FC<{p?: V3; r?: V3; s?: number; pa?: number; pb?: number}> = ({p, r, s = 1, pa = 0, pb = 0}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={G.rbox(0.04, 2)} color={'#E8EEF6'} outline={2.5} position={[0, 0.4, 0]} scale={[1.2, 0.8, 0.55]} />
    {/* punggung panel miring (biar tepi depan panel nggak tenggelam di badan konsol) */}
    <TMesh geo={G.rbox(0.04, 2)} color={'#E8EEF6'} outline={2.5} position={[0, 0.92, -0.2]} scale={[1.2, 0.26, 0.16]} />
    <group position={[0, 0.95, 0.02]} rotation={[deg(28), 0, 0]}>
      <TMesh geo={G.rbox(0.04, 2)} color={'#3B3358'} outline={2} scale={[1.14, 0.06, 0.6]} />
      {[[-0.28, pa, 'PROLAKTIN', '#F59AB8'], [0.28, pb, 'OKSITOSIN', '#B9A2FF']].map(([x, k, lbl, col]) => {
        const kk = k as number, pressed = kk > 0 && kk < 0.5 ? Math.sin(kk / 0.5 * Math.PI) : 0, lit = kk > 0.2;
        return (
          <group key={lbl as string} position={[x as number, 0.03, 0]}>
            <TMesh geo={G.cyl(20)} color={'#C8CCD8'} outline={1.5} position={[0, 0.02, -0.05]} scale={[0.17, 0.03, 0.17]} />
            <TMesh geo={G.sphere(20)} color={col as string} emissive={col as string} emissiveIntensity={lit ? 0.6 : 0} outline={2.5} position={[0, 0.06 - pressed * 0.04, -0.05]} scale={[0.14, 0.07, 0.14]} />
            <mesh position={[0, 0.036, 0.2]} rotation={[-Math.PI / 2, 0, 0]} geometry={G.plane()} scale={[0.5, 0.11, 1]}><meshBasicMaterial map={labelTex(lbl as string, '#FFFFFF')} transparent toneMapped={false} /></mesh>
            <TMesh geo={G.sphere(10)} color={lit ? '#FFD34A' : '#6A5A2A'} emissive={lit ? '#FFC200' : '#000000'} emissiveIntensity={1.2} outline={1.2} position={[0.2, 0.05, -0.2]} scale={0.04} />
          </group>
        );
      })}
    </group>
  </group>
);
// kasur hologram (transparan cyan bergaris scanline, berkedip); hand = tangan tembus (dipakai di scene)
const scanTex = () => {
  const t = canvasTex('scanline', 64, 64, (c, w, h) => { c.fillStyle = 'rgba(120,240,255,0.25)'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { c.fillStyle = 'rgba(200,255,255,0.85)'; c.fillRect(0, y, w, 3); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 10); return t;
};
export const HoloBed3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; glitch?: number}> = ({p, r, s = 1, t = 0, glitch = 0}) => {
  const fl = 0.75 + 0.25 * Math.sin(t * 23) * Math.sin(t * 7) - glitch * 0.3;
  const jx = glitch > 0 ? Math.sin(t * 90) * 0.05 * glitch : 0;
  const mat = (o: number) => <meshBasicMaterial map={scanTex()} color={'#8FF6FF'} transparent opacity={o * fl} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} side={THREE.DoubleSide} />;
  return (
    <group position={p} rotation={r} scale={s}>
      <group position={[jx, 0, 0]}>
        <mesh position={[0, 0.3, 0]} geometry={G.rbox(0.06, 2)} scale={[1.0, 0.45, 2.0]}>{mat(0.55)}</mesh>
        <mesh position={[0, 0.62, -0.72]} geometry={G.rbox(0.12, 2)} scale={[0.75, 0.16, 0.42]}>{mat(0.7)}</mesh>
        <mesh position={[0, 0.85, -1.0]} geometry={G.rbox(0.06, 2)} scale={[1.05, 1.0, 0.08]}>{mat(0.45)}</mesh>
        <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={G.circle(32)} scale={[0.9, 1.3, 1]}
          material={unlit('#5AF0FF', {transparent: true, opacity: 0.25, depthWrite: false, blending: THREE.AdditiveBlending})} />
        {Array.from({length: 6}, (_, i) => <mesh key={i} position={[(rnd(i) - 0.5) * 1.0, ((t * 0.5 + rnd(i * 3)) % 1) * 1.2, (rnd(i * 5) - 0.5) * 2]} geometry={G.sphere(6)} scale={0.02}
          material={unlit('#BFFBFF')} />)}
        <pointLight position={[0, 0.6, 0]} color={'#5AF0FF'} intensity={1.4 * fl} distance={2.5} />
      </group>
    </group>
  );
};
// layar monitor "NATURAL" + tanda silang merah (pakai sebagai screen di Monitor SleepLab)
export const naturalTex = (x = 1) => canvasTex('natural' + Math.round(x * 10), 448, 296, (c, w, h) => {
  c.fillStyle = '#0F2A36'; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(127,242,228,0.25)'; c.lineWidth = 2; for (let y = 20; y < h; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  c.fillStyle = '#7FF2E4'; c.font = `800 64px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NATURAL', w / 2, h * 0.32);
  rr(c, w / 2 - 60, h * 0.5, 120, 120, 16); c.strokeStyle = '#7FF2E4'; c.lineWidth = 6; c.stroke();
  if (x > 0) { c.strokeStyle = '#FF3A55'; c.lineWidth = 18; c.lineCap = 'round'; const k = Math.min(1, x * 2), k2 = Math.max(0, x * 2 - 1);
    c.beginPath(); c.moveTo(w / 2 - 50, h * 0.53); c.lineTo(w / 2 - 50 + 100 * k, h * 0.53 + 100 * k); c.stroke();
    if (k2 > 0) { c.beginPath(); c.moveTo(w / 2 + 50, h * 0.53); c.lineTo(w / 2 + 50 - 100 * k2, h * 0.53 + 100 * k2); c.stroke(); } }
});
export const ScreenPlane: React.FC<{tex: THREE.Texture; w?: number; h?: number}> = ({tex, w = 0.7, h = 0.46}) => (
  <mesh geometry={G.plane()} scale={[w, h, 1]}><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
);
// dua kasur mini berdampingan: TELER (berantakan + lampu merah) vs BERKUALITAS (rapi + 5 bintang emas), stars = 0..1 muncul bertahap
export const CompareBeds3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number; stars?: number}> = ({p, r, s = 1, t = 0, stars = 1}) => (
  <group position={p} rotation={r} scale={s}>
    <group position={[-0.75, 0, 0]}>
      <TMesh geo={G.rbox(0.05, 2)} color={'#8C5A3C'} outline={2} position={[0, 0.12, 0]} scale={[0.9, 0.24, 1.3]} />
      <TMesh geo={G.rbox(0.08, 2)} color={'#F1ECF8'} outline={2} position={[0, 0.3, 0]} scale={[0.86, 0.14, 1.26]} />
      <TMesh geo={G.rbox(0.15, 3)} color={'#E9645E'} outline={2.5} position={[0.08, 0.42, 0.15]} rotation={[deg(12), deg(25), deg(-10)]} scale={[0.7, 0.14, 0.6]} />
      <TMesh geo={G.rbox(0.15, 3)} color={'#FFFFFF'} outline={2} position={[-0.25, 0.45, -0.4]} rotation={[deg(30), deg(-40), 0]} scale={[0.4, 0.12, 0.25]} />
      <TMesh geo={G.sphere(14)} color={'#FF3A55'} emissive={'#FF2A40'} emissiveIntensity={0.9 + 0.4 * Math.sin(t * 8)} outline={2} position={[0, 1.05, -0.3]} scale={0.09} />
      <pointLight position={[0, 0.95, -0.2]} color={'#FF4A5A'} intensity={1.4} distance={1.8} />
      <SignBoard text={'TELER'} w={0.6} h={0.2} bg={'#E3263A'} fg={'#FFFFFF'} frame={'#FFFFFF'} p={[0, 0.78, 0.1]} size={70} />
    </group>
    <group position={[0.75, 0, 0]}>
      <TMesh geo={G.rbox(0.05, 2)} color={'#D9A877'} outline={2} position={[0, 0.12, 0]} scale={[0.9, 0.24, 1.3]} />
      <TMesh geo={G.rbox(0.08, 2)} color={'#F1ECF8'} outline={2} position={[0, 0.3, 0]} scale={[0.86, 0.14, 1.26]} />
      <TMesh geo={G.rbox(0.05, 3)} color={'#7FD3C0'} outline={2} position={[0, 0.39, 0.2]} scale={[0.88, 0.06, 0.82]} />
      <TMesh geo={G.rbox(0.15, 3)} color={'#FFFFFF'} outline={2} position={[0, 0.42, -0.42]} scale={[0.6, 0.12, 0.28]} />
      <SignBoard text={'BERKUALITAS'} w={0.78} h={0.2} bg={'#3B2A5C'} fg={'#FFC23D'} p={[0, 0.78, 0.1]} size={56} />
      {[0, 1, 2, 3, 4].map((i) => {
        const k = cl(stars * 5 - i);
        return k > 0 ? <TMesh key={i} geo={STAR5()} color={'#FFC93A'} emissive={'#FFB000'} emissiveIntensity={0.4} outline={2.5} position={[-0.4 + i * 0.2, 1.1 + Math.sin(t * 3 + i) * 0.03, 0]}
          rotation={[0, t * 2 + i, 0]} scale={0.075 * eback(k)} /> : null;
      })}
    </group>
  </group>
);
// otak lari maraton di tempat (kaki & tangan kapsul, nomor dada, keringat)
export const BrainRunner3D: React.FC<{p?: V3; r?: V3; s?: number; t?: number}> = ({p, r, s = 1, t = 0}) => {
  const ph = t * 12, b = Math.abs(Math.sin(ph)) * 0.05;
  return (
    <group position={p} rotation={r} scale={s}>
      <group position={[0, 0.72 + b, 0]} rotation={[deg(8), 0, Math.sin(ph) * 0.06]}>
        <Brain3D face={'tired'} sweat={1} t={t} />
        <group position={[0, -0.12, 0.6]}>
          <TMesh geo={G.rbox(0.03, 2)} color={'#FFFFFF'} outline={2} scale={[0.32, 0.2, 0.02]} />
          <mesh position={[0, 0, 0.012]} geometry={G.plane()} scale={[0.3, 0.18, 1]}><meshBasicMaterial map={labelTex('23', '#E3263A')} transparent toneMapped={false} /></mesh>
        </group>
        {[-1, 1].map((sd) => (
          <group key={sd} position={[sd * 0.5, -0.1, 0]} rotation={[deg(Math.sin(ph + (sd > 0 ? 0 : Math.PI)) * 45), 0, deg(sd * 20)]}>
            <TMesh geo={G.cap(8)} color={'#F7A6C4'} outline={2.5} position={[0, -0.12, 0]} scale={[0.04, 0.08, 0.04]} />
            <TMesh geo={G.sphere(10)} color={'#FFFFFF'} outline={2} position={[0, -0.27, 0]} scale={0.055} />
          </group>
        ))}
      </group>
      {[-1, 1].map((sd) => {
        const a = Math.sin(ph + (sd > 0 ? Math.PI : 0));
        return (
          <group key={sd} position={[sd * 0.15, 0.42 + b, 0]} rotation={[deg(a * 40), 0, 0]}>
            <TMesh geo={G.cap(8)} color={'#F7A6C4'} outline={2.5} position={[0, -0.16, 0]} scale={[0.045, 0.1, 0.045]} />
            <TMesh geo={G.rbox(0.3, 2)} color={'#FFFFFF'} outline={2.5} position={[0, -0.36, 0.06]} scale={[0.12, 0.08, 0.2]} />
          </group>
        );
      })}
    </group>
  );
};
// roda jam matahari-bulan di dinding (angle derajat, berputar kacau)
const wheelTex = () => canvasTex('sunMoonWheel', 512, 512, (c, w, h) => {
  const R = w / 2;
  c.fillStyle = '#FFD98A'; c.beginPath(); c.moveTo(R, R); c.arc(R, R, R, Math.PI, 0); c.fill();
  c.fillStyle = '#2B2560'; c.beginPath(); c.moveTo(R, R); c.arc(R, R, R, 0, Math.PI); c.fill();
  c.fillStyle = '#FF9A4A'; c.beginPath(); c.arc(R, R * 0.48, R * 0.2, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#FF9A4A'; c.lineWidth = 10; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; c.beginPath(); c.moveTo(R + Math.cos(a) * R * 0.27, R * 0.48 + Math.sin(a) * R * 0.27); c.lineTo(R + Math.cos(a) * R * 0.36, R * 0.48 + Math.sin(a) * R * 0.36); c.stroke(); }
  c.fillStyle = '#FFF4D6'; c.beginPath(); c.arc(R, R * 1.52, R * 0.2, 0, Math.PI * 2); c.fill(); c.fillStyle = '#2B2560'; c.beginPath(); c.arc(R + R * 0.09, R * 1.47, R * 0.18, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#FFFFFF'; [[0.25, 1.3], [0.7, 1.75], [1.7, 1.3], [1.4, 1.8]].forEach(([x, y]) => { c.beginPath(); c.arc(R * x, R * y, 6, 0, Math.PI * 2); c.fill(); });
  c.strokeStyle = '#2A1B3D'; c.lineWidth = 12; c.beginPath(); c.arc(R, R, R - 6, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(0, R); c.lineTo(w, R); c.stroke();
});
export const SunMoonWheel3D: React.FC<{p?: V3; r?: V3; s?: number; angle?: number}> = ({p, r, s = 1, angle = 0}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={G.cyl(40)} color={'#E8C14E'} outline={3} rotation={[Math.PI / 2, 0, 0]} scale={[0.58, 0.06, 0.58]} />
    <mesh position={[0, 0, 0.032]} rotation={[0, 0, deg(angle)]} geometry={G.circle(48)} scale={0.52}><meshToonMaterial map={wheelTex()} /></mesh>
    <TMesh geo={G.sphere(12)} color={'#C9A13A'} outline={2} position={[0, 0, 0.05]} scale={0.05} />
    <TMesh geo={G.cone(3)} color={'#E3263A'} outline={2} position={[0, 0.64, 0.03]} rotation={[0, 0, Math.PI]} scale={[0.07, 0.12, 0.03]} />
  </group>
);
