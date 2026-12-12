// Kit bangun ruangan cutaway low-poly: dinding (dengan lubang jendela/pintu), plint, tutup dinding, jendela + tirai, pintu, saklar,
// sorot cahaya volumetrik palsu, langit + kota low-poly di luar, pot tanaman, rak buku. Outline ruangan tipis (1.5-2 px).
import React from 'react';
import * as THREE from 'three';
import {G} from '../geo';
import {TMesh, deg} from '../TMesh';
import {toon, unlit} from '../toon';
import {beamTex, facadeTex, radialTex, rugTex, skyTex} from '../tex';
import {ReflectiveFloor} from '../ReflectiveFloor';
import {canvasTex} from '../props/HandProps';

export const OLR = 1.6; // outline ruangan (tipis)
type V3 = [number, number, number];

// panel dinding kotak bertekstur (toon) + outline tipis
// box dengan UV proporsional ukuran (tekstur bata/kayu tidak melar): 1 ulangan tekstur = `unit` satuan dunia
export const boxUV = (w: number, h: number, d: number, unit = 2) => G.custom(`boxuv${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}|${unit}`, () => {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv as THREE.BufferAttribute;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) {
    const i = f * 4 + v; uv.setXY(i, uv.getX(i) * dims[f][0] / unit, uv.getY(i) * dims[f][1] / unit);
  }
  return g;
});
export const Panel: React.FC<{p: V3; s: V3; color?: string; map?: THREE.Texture; r?: V3; ol?: number; unit?: number}> = ({p, s, color = '#ffffff', map, r, ol = OLR, unit = 2}) => (
  map
    ? <TMesh geo={boxUV(s[0], s[1], s[2], unit)} mat={texToon(map, color)} outline={ol} position={p} rotation={r} />
    : <TMesh geo={G.box()} color={color} outline={ol} position={p} scale={s} rotation={r} />
);
const tmCache = new Map<string, THREE.Material>();
export const texToon = (map: THREE.Texture, color = '#ffffff') => {
  const k = map.uuid + color;
  let m = tmCache.get(k);
  if (!m) { m = toon(color).clone(); (m as THREE.MeshToonMaterial).map = map; tmCache.set(k, m); }
  return m;
};
// dinding sepanjang sumbu x (di z tetap) dengan lubang-lubang [x0,x1,y0,y1]
export const WallX: React.FC<{z: number; x0: number; x1: number; h: number; t?: number; holes?: Array<[number, number, number, number]>; map?: THREE.Texture; color?: string; base?: string}> = ({
  z, x0, x1, h, t = 0.2, holes = [], map, color = '#ffffff', base = '#3B3358'}) => {
  const parts: Array<[number, number, number, number]> = [];
  let cx = x0;
  const hs = [...holes].sort((a, b) => a[0] - b[0]);
  for (const [hx0, hx1, hy0, hy1] of hs) {
    if (hx0 > cx) parts.push([cx, hx0, 0, h]);
    if (hy0 > 0) parts.push([hx0, hx1, 0, hy0]);
    if (hy1 < h) parts.push([hx0, hx1, hy1, h]);
    cx = hx1;
  }
  if (cx < x1) parts.push([cx, x1, 0, h]);
  return (
    <group>
      {parts.map(([a, b, c, d], i) => <Panel key={i} p={[(a + b) / 2, (c + d) / 2, z]} s={[b - a, d - c, t]} map={map} color={color} />)}
      {/* plint ungu tua */}
      {parts.filter((q) => q[2] === 0).map(([a, b], i) => <Panel key={'b' + i} p={[(a + b) / 2, 0.09, z + t / 2 + 0.02]} s={[b - a, 0.18, 0.04]} color={base} ol={1} />)}
    </group>
  );
};
// dinding sepanjang sumbu z (di x tetap) — diputar 90°
export const WallZ: React.FC<{x: number; z0: number; z1: number; h: number; t?: number; holes?: Array<[number, number, number, number]>; map?: THREE.Texture; color?: string; base?: string; side?: 1 | -1}> = ({
  x, z0, z1, h, t = 0.2, holes = [], map, color, base, side = 1}) => (
  <group position={[x, 0, 0]} rotation={[0, side * Math.PI / 2, 0]}>
    <WallX z={0} x0={side === 1 ? -z1 : z0} x1={side === 1 ? -z0 : z1} h={h} t={t} map={map} color={color} base={base}
      holes={holes.map(([a, b, c, d]) => (side === 1 ? [-b, -a, c, d] : [a, b, c, d]) as [number, number, number, number])} />
  </group>
);
// bingkai jendela (di dinding x-plane) + kaca tipis + tirai
export const WindowFrame: React.FC<{x0: number; x1: number; y0: number; y1: number; z: number; color?: string; curtain?: string; open?: number}> = ({
  x0, x1, y0, y1, z, color = '#F3EEF9', curtain = '#6A57B5', open = 1}) => {
  const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, f = 0.08;
  return (
    <group>
      <Panel p={[cx, y1 + f / 2, z]} s={[w + f * 2, f, 0.26]} color={color} />
      <Panel p={[cx, y0 - f / 2, z + 0.05]} s={[w + f * 2 + 0.1, f, 0.36]} color={color} />
      <Panel p={[x0 - f / 2, cy, z]} s={[f, h, 0.26]} color={color} />
      <Panel p={[x1 + f / 2, cy, z]} s={[f, h, 0.26]} color={color} />
      <Panel p={[cx, cy, z]} s={[0.05, h, 0.12]} color={color} />
      <Panel p={[cx, cy, z]} s={[w, 0.05, 0.12]} color={color} />
      <mesh position={[cx, cy, z - 0.02]} geometry={G.plane()} scale={[w, h, 1]} material={unlit('#BFD3FF', {transparent: true, opacity: 0.08, depthWrite: false})} />
      {/* tirai dua sisi (gelombang kain = deretan kapsul) */}
      {[-1, 1].map((sd) => (
        <group key={sd} position={[sd === -1 ? x0 - 0.12 + (1 - open) * w * 0.25 : x1 + 0.12 - (1 - open) * w * 0.25, cy + 0.12, z + 0.22]}>
          {[0, 1, 2].map((i) => (
            <TMesh key={i} geo={G.cap(10)} color={curtain} outline={OLR} position={[sd * (i * 0.1 - 0.1), 0, 0]} scale={[0.07, (h + 0.5) / 3, 0.06]} />
          ))}
        </group>
      ))}
      <TMesh geo={G.cyl(8)} color={'#C9A13A'} outline={OLR} position={[cx, y1 + 0.2, z + 0.22]} rotation={[0, 0, Math.PI / 2]} scale={[0.025, w + 0.8, 0.025]} />
    </group>
  );
};
export const Door: React.FC<{p: V3; w?: number; h?: number; color?: string; r?: V3; open?: number}> = ({p, w = 1.1, h = 2.6, color = '#8A5537', r, open = 0}) => (
  <group position={p} rotation={r}>
    <Panel p={[0, h / 2 + 0.04, 0]} s={[w + 0.16, h + 0.08, 0.06]} color={'#EFE8F6'} />
    <group position={[-w / 2, 0, 0.06]} rotation={[0, deg(-open * 80), 0]}>
      <Panel p={[w / 2, h / 2, 0]} s={[w, h, 0.07]} color={color} />
      <Panel p={[w / 2, h * 0.7, 0.04]} s={[w * 0.7, h * 0.32, 0.01]} color={new THREE.Color(color).multiplyScalar(0.85).getStyle()} ol={1} />
      <Panel p={[w / 2, h * 0.3, 0.04]} s={[w * 0.7, h * 0.32, 0.01]} color={new THREE.Color(color).multiplyScalar(0.85).getStyle()} ol={1} />
      <TMesh geo={G.sphere(10)} color={'#E8C14E'} outline={1.5} position={[w - 0.12, h * 0.48, 0.07]} scale={0.045} />
    </group>
  </group>
);
// saklar lampu di dinding (on = tuas ke atas)
export const LightSwitch: React.FC<{p: V3; r?: V3; on?: boolean; s?: number}> = ({p, r, on = true, s = 1}) => (
  <group position={p} rotation={r} scale={s}>
    <Panel p={[0, 0, 0]} s={[0.16, 0.24, 0.03]} color={'#F7F3FC'} />
    <TMesh geo={G.rbox(0.2)} color={'#E3DCF0'} outline={1.5} position={[0, on ? 0.03 : -0.03, 0.025]} rotation={[deg(on ? -18 : 18), 0, 0]} scale={[0.07, 0.1, 0.03]} />
  </group>
);
// sorot cahaya volumetrik palsu: bidang transparan additive bergradasi dari sumber (atas) ke lantai
export const LightBeam: React.FC<{from: V3; to: V3; width: number; color: string; opacity: number; k?: string}> = ({from, to, width, color, opacity, k = 'b'}) => {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
  const mid = a.clone().add(b).multiplyScalar(0.5), len = a.distanceTo(b);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), b.clone().sub(a).normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  const tex = beamTex(color, k + color);
  if (opacity <= 0.001) return null;
  return (
    <group position={mid.toArray() as V3} rotation={[e.x, e.y, e.z]}>
      {[0, 60, 120].map((ry) => (
        <mesh key={ry} rotation={[0, deg(ry), 0]} scale={[width, len, 1]} geometry={G.plane()} renderOrder={5}>
          <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};
// genangan cahaya di lantai (bentuk jendela) / glow lembut
export const LightPool: React.FC<{p: V3; s: [number, number]; color: string; opacity: number; r?: number}> = ({p, s, color, opacity, r = 0}) => (
  <mesh position={p} rotation={[-Math.PI / 2, 0, deg(r)]} scale={[s[0], s[1], 1]} geometry={G.plane()} renderOrder={3}>
    <meshBasicMaterial map={radialTex(color, 'rgba(0,0,0,0)', color)} transparent opacity={opacity} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
  </mesh>
);
// langit + kota low-poly di luar ruangan (gedung kotak dengan jendela menyala) + bulan/matahari
export const CitySky: React.FC<{sky: Array<[number, string]>; skyKey: string; stars?: number; center?: V3; radius?: number; facade?: string; lit?: string;
  moon?: {p: V3; r: number; color: string}; seed?: number; litRatio?: number; skyY?: number; skyH?: number; noSky?: boolean; arc?: [number, number]}> = ({sky, skyKey, stars = 0, center = [0, 0, 0],
  radius = 26, facade = '#3A3463', lit = '#FFD98A', moon, seed = 1, litRatio = 0.35, skyY, skyH = 40, noSky, arc = [-0.95, 0.95]}) => {
  const tex = skyTex(sky, skyKey, stars);
  const fac = facadeTex(facade, lit, skyKey + seed, litRatio);
  const blds = Array.from({length: 26}, (_, i) => {
    const a = Math.PI * (arc[0] + (i / 25) * (arc[1] - arc[0])) + Math.sin(i * 7.3 + seed) * 0.05;
    const r = radius * (0.55 + ((i * 37 + seed * 11) % 10) / 30);
    const h = 4 + ((i * 53 + seed * 7) % 13);
    const w = 1.6 + ((i * 29) % 7) * 0.35;
    return {x: center[0] + Math.sin(a) * r, z: center[2] - Math.cos(a) * r, h, w, rot: a};
  });
  const facMat = texToon(fac, '#FFFFFF');
  return (
    <group>
      {noSky ? null : (
        <mesh position={[center[0], skyY ?? center[1] + 10, center[2]]} scale={[radius * 1.6, skyH, radius * 1.6]} geometry={G.cyl(32)} renderOrder={-1}>
          <meshBasicMaterial map={tex} side={THREE.BackSide} toneMapped={false} depthWrite={false} />
        </mesh>
      )}
      {blds.map((b, i) => (
        <group key={i} position={[b.x, center[1] + b.h / 2 - 3, b.z]} rotation={[0, -b.rot, 0]}>
          <mesh geometry={G.box()} scale={[b.w, b.h, b.w]} material={facMat} />
        </group>
      ))}
      {moon ? (
        <group position={moon.p}>
          <mesh geometry={G.circle(32)} scale={moon.r} material={unlit(moon.color)} />
          <mesh geometry={G.circle(32)} scale={moon.r * 3.2} position={[0, 0, -0.1]}>
            <meshBasicMaterial map={radialTex('rgba(255,255,255,0.55)', 'rgba(255,255,255,0)', 'moonglow')} color={moon.color} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
          </mesh>
        </group>
      ) : null}
    </group>
  );
};
export const Plant: React.FC<{p: V3; s?: number; leaf?: string; pot?: string}> = ({p, s = 1, leaf = '#5DBB7A', pot = '#D98B5F'}) => (
  <group position={p} scale={s}>
    <TMesh geo={G.cyl(14, 1, 0.78)} color={pot} outline={OLR} position={[0, 0.2, 0]} scale={[0.22, 0.4, 0.22]} />
    {[[0, 0.62, 0, 0.24], [0.13, 0.55, 0.06, 0.17], [-0.12, 0.57, -0.05, 0.18], [0.02, 0.78, -0.04, 0.16]].map(([x, y, z, r], i) => (
      <TMesh key={i} geo={G.sphere(12)} color={leaf} outline={OLR} position={[x, y, z]} scale={r} />
    ))}
  </group>
);
export const Bookshelf: React.FC<{p: V3; r?: V3; w?: number; h?: number; wood?: string}> = ({p, r, w = 1.2, h = 2.0, wood = '#7A5A8C'}) => {
  const cols = ['#E9645E', '#F2C65A', '#5EA8E9', '#7FD3A1', '#E98ACD', '#F0EEF8', '#9A86E0'];
  return (
    <group position={p} rotation={r}>
      <Panel p={[0, h / 2, 0]} s={[w, h, 0.36]} color={wood} />
      {[0.3, 0.8, 1.3].map((y, si) => (
        <group key={si}>
          <Panel p={[0, y + 0.42, 0.04]} s={[w - 0.1, 0.04, 0.32]} color={'#5E4470'} ol={1} />
          {Array.from({length: 7}, (_, i) => (
            <Panel key={i} p={[-w / 2 + 0.14 + i * 0.13, y + 0.2 + 0.03 * ((i + si) % 2), 0.08]} s={[0.1, 0.34 + 0.05 * ((i * 3 + si) % 3), 0.24]}
              color={cols[(i + si * 3) % cols.length]} ol={1} r={[0, 0, i === 6 ? deg(-14) : 0]} />
          ))}
        </group>
      ))}
    </group>
  );
};

// ---------- tambahan kit (langkah 5) ----------
// lantai ruangan mengkilap + pelat tepi (ketebalan lantai terlihat di cutaway)
export const RoomFloor: React.FC<{w: number; d: number; map?: THREE.Texture; color?: string; slab?: string; mirror?: number; mix?: number; blur?: [number, number];
  rough?: number; c?: V3}> = ({w, d, map, color = '#FFFFFF', slab = '#4E4380', mirror = 0.75, mix = 2.0, blur = [180, 60], rough = 0.6, c = [0, 0, 0]}) => (
  <group position={c}>
    <ReflectiveFloor size={[w, d]} position={[0, 0.001, 0]} map={map} color={color} mirror={mirror} mixStrength={mix} blur={blur} roughness={rough} />
    <Panel p={[0, -0.12, 0]} s={[w + 0.2, 0.24, d + 0.2]} color={slab} />
  </group>
);
// lukisan/poster berbingkai: art = gambar canvas sederhana (tanpa teks)
export const Frame: React.FC<{p: V3; r?: V3; w: number; h: number; art: string; frame?: string}> = ({p, r, w, h, art, frame = '#F2C65A'}) => {
  const tex = canvasTex('art' + art, 256, Math.round(256 * h / w), (c, cw, ch) => drawArt(c, cw, ch, art));
  return (
    <group position={p} rotation={r}>
      <Panel p={[0, 0, 0]} s={[w + 0.1, h + 0.1, 0.05]} color={frame} ol={1.2} />
      <mesh position={[0, 0, 0.027]} geometry={G.plane()} scale={[w, h, 1]}><meshToonMaterial map={tex} /></mesh>
    </group>
  );
};
const drawArt = (c: CanvasRenderingContext2D, w: number, h: number, art: string) => {
  const bgs: Record<string, [string, string]> = {sunset: ['#FFB58A', '#B76FC4'], sea: ['#8ED3F0', '#3E6FB8'], hills: ['#FFE6B8', '#8FCB8A'], dusk: ['#6E5AC0', '#F59AB8'],
    mint: ['#D8F5EC', '#7FC7B8'], peach: ['#FFE2CC', '#F2A98C'], night: ['#2B2560', '#6A5AC0']};
  const [a, b] = bgs[art] ?? bgs.sunset;
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = 'rgba(255,248,230,0.9)'; c.beginPath(); c.arc(w * 0.68, h * 0.38, w * 0.13, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(40,24,70,0.35)'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.3, h * 0.58); c.lineTo(w * 0.55, h * 0.8); c.lineTo(w * 0.8, h * 0.55); c.lineTo(w, h * 0.75); c.lineTo(w, h); c.fill();
};
// lampu dinding (sconce) + cahaya titik
export const Sconce: React.FC<{p: V3; r?: V3; on?: number; color?: string; intensity?: number; practical?: number}> = ({p, r, on = 1, color = '#FFC27A', intensity = 2.2, practical = 1}) => (
  <group position={p} rotation={r}>
    <Panel p={[0, 0, 0]} s={[0.12, 0.2, 0.05]} color={'#3B3358'} ol={1.2} />
    <TMesh geo={G.cyl(14, 0.6, 1)} color={'#FFE7B8'} emissive={'#FFC46B'} emissiveIntensity={on * 0.9} outline={OLR} position={[0, 0.06, 0.12]} scale={[0.11, 0.18, 0.11]} />
    {on > 0.01 ? <pointLight position={[0, 0.1, 0.45]} color={color} intensity={intensity * on * practical} distance={4} decay={1.7} /> : null}
  </group>
);
// strip LED (bar menyala) dari a ke b
export const LedStrip: React.FC<{a: V3; b: V3; color: string; on?: number; thick?: number}> = ({a, b, color, on = 1, thick = 0.035}) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5), len = va.distanceTo(vb);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), vb.clone().sub(va).normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  return <mesh position={mid.toArray() as V3} rotation={[e.x, e.y, e.z]} scale={[len, thick, thick]} geometry={G.box()}
    material={unlit(new THREE.Color(color).multiplyScalar(0.25 + 0.75 * on).getStyle())} />;
};
export const Rug: React.FC<{p: V3; s: [number, number]; base: string; border: string; r?: number}> = ({p, s, base, border, r = 0}) => (
  <mesh rotation={[-Math.PI / 2, 0, deg(r)]} position={p} scale={[s[0], s[1], 1]} geometry={G.plane()} receiveShadow>
    <meshToonMaterial map={rugTex(base, border, 'k' + base)} />
  </mesh>
);
// stopkontak dinding
export const Outlet: React.FC<{p: V3; r?: V3}> = ({p, r}) => (
  <group position={p} rotation={r}>
    <Panel p={[0, 0, 0]} s={[0.14, 0.14, 0.025]} color={'#F3EEF9'} ol={1.2} />
    {[-1, 1].map((s) => <TMesh key={s} geo={G.sphere(6)} color={'#3B3358'} outline={0} position={[s * 0.025, 0, 0.014]} scale={[0.009, 0.014, 0.004]} />)}
  </group>
);
// kursi sederhana (dudukan + sandaran + 4 kaki)
export const Chair: React.FC<{p: V3; r?: V3; color?: string; leg?: string; s?: number}> = ({p, r, color = '#F2A98C', leg = '#6B4A3A', s = 1}) => (
  <group position={p} rotation={r} scale={s}>
    <TMesh geo={G.rbox(0.1, 2)} color={color} outline={OLR} position={[0, 0.47, 0]} scale={[0.46, 0.08, 0.46]} />
    <TMesh geo={G.rbox(0.1, 2)} color={color} outline={OLR} position={[0, 0.78, -0.21]} scale={[0.46, 0.5, 0.07]} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <TMesh key={i} geo={G.cyl(8)} color={leg} outline={1.2} position={[x * 0.19, 0.22, z * 0.19]} scale={[0.025, 0.45, 0.025]} />)}
  </group>
);
// meja (top + 4 kaki)
export const Table: React.FC<{p: V3; w: number; d: number; h?: number; top?: string; leg?: string; r?: V3; round?: boolean}> = ({p, w, d, h = 0.75, top = '#D9A877', leg = '#6B4A3A', r, round}) => (
  <group position={p} rotation={r}>
    {round
      ? <TMesh geo={G.cyl(28)} color={top} outline={OLR} position={[0, h - 0.03, 0]} scale={[w / 2, 0.06, d / 2]} />
      : <TMesh geo={G.rbox(0.04, 2)} color={top} outline={OLR} position={[0, h - 0.03, 0]} scale={[w, 0.06, d]} />}
    {round
      ? <TMesh geo={G.cyl(12)} color={leg} outline={1.2} position={[0, (h - 0.06) / 2, 0]} scale={[0.05, h - 0.06, 0.05]} />
      : [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <TMesh key={i} geo={G.cyl(8)} color={leg} outline={1.2} position={[x * (w / 2 - 0.07), (h - 0.06) / 2, z * (d / 2 - 0.07)]} scale={[0.03, h - 0.06, 0.03]} />)}
    {round ? <TMesh geo={G.cyl(20)} color={leg} outline={1.2} position={[0, 0.02, 0]} scale={[0.25, 0.04, 0.25]} /> : null}
  </group>
);
// dinding "hanya-pantulan": bidang satu sisi menghadap KE DALAM ruangan di sisi yang terbuka (cutaway). Dari kamera utama (di luar) sisi
// belakangnya tidak dirender, tapi kamera pantulan (cermin/TV) melihat sisi depannya → pantulan menampilkan ruangan tertutup, bukan langit kosong.
export const ReflectWall: React.FC<{p: V3; ry: number; w: number; h: number; map?: THREE.Texture; color?: string}> = ({p, ry, w, h, map, color = '#ffffff'}) => (
  <mesh position={p} rotation={[0, ry, 0]} geometry={G.plane()} scale={[w, h, 1]}>
    <meshToonMaterial color={color} map={map ?? null} />
  </mesh>
);
