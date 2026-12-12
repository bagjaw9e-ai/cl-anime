// ToonMan3D — karakter pria 3D toon (gaya & proporsi referensi, identitas kita):
// kepala bola besar ±45 % tinggi badan (kulit langsat terang) + decal wajah canvas, rambut hitam belah samping bervolume (mesh shell),
// badan kapsul/kacang pendek dengan hoodie NAVY #1F2747 (kerah tudung, resleting, tali, saku kanguru), lengan kapsul tipis + tangan bulat,
// kaki ramping panjang (celana navy) + sepatu putih kecil, gelang manik kayu di pergelangan tangan KANAN, outline hitam tebal, bayangan elips.
// Semua gerak dihitung dari frame (tanpa useFrame): pose track + gerak sekunder (bounce, napas, kedip, lirik, miring kepala).
import React from 'react';
import * as THREE from 'three';
import {ParametricGeometry} from 'three-stdlib';
import {useCurrentFrame} from 'remotion';
import {G} from '../geo';
import {hullGeo, outlineMat} from '../outline';
import {TMesh, deg} from '../TMesh';
import {toon, unlit} from '../toon';
import {FACE_PHI, FACE_TH, FACE_TH0, faceTexture, EXPRESSIONS} from './expressions';
import {FullPose, PoseTrack, V3, poseAt} from './poses';

export const C = {
  skin: '#F8E3CB', hoodie: '#1F2747', hoodieDark: '#161B33', zip: '#4A5683', pocket: '#2A3462', string: '#ECE8F4', pants: '#222A4A', shoe: '#F6F4FA',
  sole: '#B9B4CC', hair: '#1E1C28', hair2: '#26232F', hairHi: '#A29EC4', bead: '#8A5A33', beadDark: '#5E3A1E', ink: '#140F1C',
};
// dimensi rig (satuan dunia; tinggi total ±2,0)
export const RIG = {hipY: 0.82, thigh: 0.37, shin: 0.37, legR: 0.03, hipX: 0.085, shY: 0.4, shX: 0.205, upper: 0.2, fore: 0.19, armR: 0.038,
  handR: 0.058, neckY: 0.5, headY: 0.4, headR: 0.44};
const OL = 5;  // tebal outline karakter (px @1920)
const OLH = 6; // outline kepala

const limb = (r: number, L: number) => G.custom(`limb${r}|${L}`, () => { const g = new THREE.CapsuleGeometry(r, L, 4, 10); g.translate(0, -L / 2, 0); return g; });
const BODY = [[0, -0.1], [0.13, -0.097], [0.2, -0.075], [0.238, -0.03], [0.252, 0.05], [0.246, 0.15], [0.226, 0.26], [0.205, 0.35], [0.19, 0.43],
  [0.165, 0.49], [0.11, 0.525], [0.0, 0.535]] as Array<[number, number]>;

// RAMBUT = cap (shell parametris menutup kepala, garis rambut tinggi di depan) + SWOOP poni tebal yang menyapu dari BELAHAN di sisi kiri
// karakter ke pelipis kanan (bervolume, ujung bergerigi) + garis kilau tipis. Belahan terlihat dari tepi swoop yang ber-outline.
const smooth = (e0: number, e1: number, x: number) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
const capR = (th: number) => RIG.headR * (1.03 + 0.04 * Math.cos(Math.min(th, Math.PI / 2)) ** 2);
const capLine = (a: number) => {
  const side = 93 + 44 * smooth(1.45, 3.14, Math.abs(a));
  const front = 60 + 2.5 * (0.5 + 0.5 * Math.cos(a * 14));
  const w = Math.exp(-((a / 1.1) ** 2));
  return deg(side * (1 - w) + front * w);
};
const sph = (p: THREE.Vector3, r: number, phi: number, th: number) => p.set(-r * Math.cos(phi) * Math.sin(th), r * Math.cos(th), r * Math.sin(phi) * Math.sin(th));
const hairGeo = () => G.custom('hairCap', () => new ParametricGeometry((u: number, v: number, p: THREE.Vector3) => {
  const phi = u * Math.PI * 2; let a = phi - Math.PI / 2; if (a > Math.PI) a -= Math.PI * 2;
  const th = v * capLine(a);
  sph(p, capR(th), phi, th);
}, 72, 14));
// swoop: u = sepanjang sapuan (a dari +0.62 di belahan → −1.3 pelipis kanan), v = dari ubun-ubun → ujung poni
const A0 = 0.62, A1 = -1.3;
const swoopLine = (a: number) => deg(66 + 10 * smooth(0.6, -1.3, a) + 3.5 * Math.cos((a - A0) * 13));
const swoopPt = (u: number, v: number, p: THREE.Vector3, lift = 0, wave = true) => {
  const a = A0 + (A1 - A0) * u, phi = a + Math.PI / 2;
  const th0 = deg(6 + 10 * u), th1 = wave ? swoopLine(a) : deg(66 + 10 * smooth(0.6, -1.3, a)), th = th0 + (th1 - th0) * v;
  const taper = Math.min(1, u * 7) * Math.min(1, (1 - u) * 2.5);
  const bulge = (0.03 + 0.05 * Math.sin(v * Math.PI) ** 0.8) * taper * (1 - 0.6 * v ** 3);
  return sph(p, capR(th) + 0.004 + bulge + lift, phi, th);
};
// garis belahan (kulit kepala tipis) di sisi kiri karakter, dari ubun-ubun ke garis rambut
const partGeo = () => G.custom('hairPart', () => {
  const a = A0 + 0.035, phi = a + Math.PI / 2;
  const pts = Array.from({length: 10}, (_, i) => { const th = deg(10 + i * 5.2); return sph(new THREE.Vector3(), capR(th) + 0.002, phi, th); });
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.0075, 6, false);
});
const swoopGeo = () => G.custom('hairSwoop', () => new ParametricGeometry((u: number, v: number, p: THREE.Vector3) => swoopPt(u, v, p), 40, 12));
const shineGeo = () => G.custom('hairShine', () => {
  const pts = Array.from({length: 12}, (_, i) => swoopPt(0.16 + (i / 11) * 0.36, 0.33, new THREE.Vector3(), 0.005, false));
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.012, 6, false);
});
const faceGeo = () => G.custom('faceSeg', () => new THREE.SphereGeometry(RIG.headR * 1.004, 40, 32, Math.PI / 2 - FACE_PHI / 2, FACE_PHI, FACE_TH0, FACE_TH));
// gelang manik kayu (9 manik) mengelilingi pergelangan
const BEADS = Array.from({length: 9}, (_, i) => (i / 9) * Math.PI * 2);

const blobTex = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t || typeof document === 'undefined') return t;
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const c = cv.getContext('2d')!; const g = c.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, 'rgba(46,30,72,0.62)'); g.addColorStop(0.6, 'rgba(46,30,72,0.3)'); g.addColorStop(1, 'rgba(46,30,72,0)');
    c.fillStyle = g; c.fillRect(0, 0, 128, 128); t = new THREE.CanvasTexture(cv); return t;
  };
})();

const rot = (v: V3, mirror = false): [number, number, number] => mirror ? [deg(v[0]), -deg(v[1]), -deg(v[2])] : [deg(v[0]), deg(v[1]), deg(v[2])];

const Hand: React.FC<{shape: string; children?: React.ReactNode; bracelet?: boolean}> = ({shape, children, bracelet}) => (
  <group>
    {bracelet ? BEADS.map((a, i) => (
      <TMesh key={i} geo={G.sphere(10)} color={i % 2 ? C.bead : C.beadDark} outline={2} position={[Math.cos(a) * 0.047, 0.035, Math.sin(a) * 0.047]} scale={0.022} />
    )) : null}
    {shape === 'flat'
      ? <TMesh geo={G.sphere(16)} color={C.skin} outline={OL} position={[0, -0.05, 0]} scale={[0.062, 0.074, 0.036]} />
      : <TMesh geo={G.sphere(16)} color={C.skin} outline={OL} position={[0, -0.045, 0]} scale={RIG.handR} />}
    {shape === 'point' ? (
      // telunjuk di tepi depan kepalan + ibu jari menyamping (jelas terbaca "telunjuk", bukan isyarat lain)
      <>
        <TMesh geo={limb(0.018, 0.065)} color={C.skin} outline={4} position={[0, -0.075, 0.03]} rotation={[deg(-12), 0, 0]} />
        <TMesh geo={limb(0.017, 0.03)} color={C.skin} outline={4} position={[0, -0.04, 0.045]} rotation={[deg(-75), 0, 0]} />
      </>
    ) : null}
    <group position={[0, -0.05, 0]}>{children}</group>
  </group>
);

const Arm: React.FC<{p: FullPose; side: 1 | -1; item?: React.ReactNode}> = ({p, side, item}) => {
  const L = side === 1;
  return (
    <group position={[side * RIG.shX, RIG.shY, 0]} rotation={rot(L ? p.lSh : p.rSh, !L)}>
      <TMesh geo={limb(RIG.armR + 0.004, RIG.upper)} color={C.hoodie} outline={OL} />
      <group position={[0, -RIG.upper, 0]} rotation={rot(L ? p.lEl : p.rEl, !L)}>
        <TMesh geo={limb(RIG.armR, RIG.fore)} color={C.hoodie} outline={OL} />
        <TMesh geo={G.torus(0.35, 16)} color={C.hoodieDark} outline={2} position={[0, -RIG.fore + 0.01, 0]} rotation={[Math.PI / 2, 0, 0]} scale={0.04} />
        <group position={[0, -RIG.fore, 0]} rotation={rot(L ? p.lWr : p.rWr, !L)}>
          <Hand shape={L ? p.lHand : p.rHand} bracelet={!L}>{item}</Hand>
        </group>
      </group>
    </group>
  );
};

const Leg: React.FC<{p: FullPose; side: 1 | -1}> = ({p, side}) => {
  const L = side === 1;
  return (
    <group position={[side * RIG.hipX, -0.02, 0]} rotation={rot(L ? p.lHip : p.rHip, !L)}>
      <TMesh geo={limb(RIG.legR + 0.004, RIG.thigh)} color={C.pants} outline={OL} />
      <group position={[0, -RIG.thigh, 0]} rotation={rot(L ? p.lKnee : p.rKnee, !L)}>
        <TMesh geo={limb(RIG.legR, RIG.shin)} color={C.pants} outline={OL} />
        <group position={[0, -RIG.shin, 0]} rotation={rot(L ? p.lAnk : p.rAnk, !L)}>
          <TMesh geo={G.sphere(16)} color={C.shoe} outline={OL} position={[0, -0.018, 0.035]} scale={[0.068, 0.045, 0.105]} />
          <TMesh geo={G.cyl(16)} color={C.sole} outline={0} position={[0, -0.05, 0.035]} scale={[0.064, 0.012, 0.1]} />
        </group>
      </group>
    </group>
  );
};

export type ManProps = {
  pose: PoseTrack; expr?: string | Array<[number, string]>; talk?: number; look?: [number, number]; frame?: number;
  position?: [number, number, number]; rotY?: number; scale?: number;
  rHand?: React.ReactNode; lHand?: React.ReactNode; head?: React.ReactNode; back?: React.ReactNode;
  messyHair?: boolean; sweat?: boolean; shadow?: number; seed?: number; blinkOff?: boolean;
};

export const ToonMan3D: React.FC<ManProps> = ({pose, expr = 'normal', talk = 0, look, frame, position = [0, 0, 0], rotY = 0, scale = 1,
  rHand, lHand, head, back, messyHair, sweat, shadow = 1, seed = 0, blinkOff}) => {
  const cf = useCurrentFrame();
  const f = frame ?? cf;
  const t = f / 30;
  const p = poseAt(pose, f);
  const al = p.alive;
  // ekspresi track
  let ex = typeof expr === 'string' ? expr : expr[0][1];
  if (Array.isArray(expr)) for (const [k, e] of expr) if (f >= k) ex = e;
  const exDef = EXPRESSIONS[ex] ?? EXPRESSIONS.normal;
  // kedip deterministik + kedip singkat saat ganti ekspresi (transisi 2-3 frame)
  const cyc = (f + seed * 37 + 60) % 104;
  let blink = !blinkOff && cyc < 3 ? 1 : 0;
  if (Array.isArray(expr)) for (const [k] of expr) if (k > 0 && f >= k && f < k + 2) blink = 1;
  const tex = faceTexture({expr: ex, blink, talk, look});
  // gerak sekunder
  const bounce = al * 0.014 * (0.5 + 0.5 * Math.sin(t * 5.2 + seed));
  const breath = 1 + al * 0.018 * Math.sin(t * 2.6 + seed);
  const sq = p.squash;
  const headSway: V3 = [Math.sin(t * 1.1 + seed) * 2 * al, Math.sin(t * 0.7 + seed) * 4 * al, Math.sin(t * 1.3 + seed) * 3 * al];
  const armSway = Math.sin(t * 2.4 + seed) * 2.5 * al;
  const pp: FullPose = {...p, lSh: [p.lSh[0], p.lSh[1], p.lSh[2] + armSway], rSh: [p.rSh[0], p.rSh[1], p.rSh[2] + armSway]};
  const hair = hairGeo();
  const lying = Math.abs(p.rootRot[0]) > 45 || Math.abs(p.rootRot[2]) > 45;
  const sweatK = (t * 0.9) % 1;
  const bt = blobTex();
  return (
    <group position={position} rotation={[0, deg(rotY), 0]} scale={scale}>
      {shadow > 0 && bt ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[p.root[0], 0.004, p.root[2] + (lying ? -0.5 : 0)]} scale={lying ? [1.0, 2.2, 1] : [0.85, 0.85, 1]} renderOrder={1}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={bt} transparent depthWrite={false} opacity={shadow} toneMapped={false} />
        </mesh>
      ) : null}
      <group position={[p.root[0], RIG.hipY + p.root[1] + bounce, p.root[2]]} rotation={rot(p.rootRot)}>
        <group rotation={rot(p.hips)}>
          <Leg p={pp} side={1} />
          <Leg p={pp} side={-1} />
          <group rotation={rot(p.spine)} scale={[1 + sq * 0.5, (1 - sq) * breath, 1 + sq * 0.5]}>
            {/* badan hoodie */}
            <TMesh geo={G.lathe('body', BODY, 28)} color={C.hoodie} outline={OL} />
            {/* rib bawah, saku kanguru, resleting, tali */}
            <TMesh geo={G.torus(0.12, 28)} color={C.hoodieDark} outline={2} position={[0, -0.075, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.215, 0.215, 0.18]} />
            <TMesh geo={G.sphere(20)} color={C.pocket} outline={3} position={[0, 0.07, 0.212]} scale={[0.16, 0.085, 0.045]} />
            <TMesh geo={G.box()} color={C.zip} outline={0} position={[0, 0.27, 0.224]} rotation={[deg(-8), 0, 0]} scale={[0.012, 0.36, 0.01]} />
            <TMesh geo={G.rbox(0.2)} color={'#C9CDDC'} outline={2} position={[0, 0.4, 0.205]} rotation={[deg(-14), 0, 0]} scale={[0.026, 0.045, 0.012]} />
            {[-1, 1].map((sd) => (
              <group key={sd}>
                <TMesh geo={G.cyl(8)} color={C.string} outline={2} position={[sd * 0.06, 0.38, 0.2]} rotation={[deg(-10), 0, 0]} scale={[0.008, 0.13, 0.008]} />
                <TMesh geo={G.cyl(8)} color={'#A9A4BD'} outline={2} position={[sd * 0.06, 0.305, 0.212]} rotation={[deg(-10), 0, 0]} scale={[0.012, 0.03, 0.012]} />
              </group>
            ))}
            {/* kerah tudung tebal + gumpalan tudung di belakang */}
            <TMesh geo={G.torus(0.42, 28)} color={C.hoodie} outline={OL} position={[0, 0.49, -0.01]} rotation={[Math.PI / 2 - 0.12, 0, 0]} scale={[0.17, 0.17, 0.16]} />
            <TMesh geo={G.sphere(20)} color={C.hoodie} outline={OL} position={[0, 0.46, -0.16]} scale={[0.19, 0.13, 0.1]} />
            {back ? <group position={[0, 0.2, -0.25]}>{back}</group> : null}
            <Arm p={pp} side={1} item={lHand} />
            <Arm p={pp} side={-1} item={rHand} />
            {/* leher → kepala */}
            <group position={[0, RIG.neckY, 0]} rotation={rot(p.neck)}>
              <group rotation={rot([p.head[0] + headSway[0], p.head[1] + headSway[1], p.head[2] + headSway[2]])}>
                <group position={[0, RIG.headY, 0]}>
                  <TMesh geo={G.sphere(36)} mat={toon(C.skin, {soft: true})} outline={OLH} scale={RIG.headR} />
                  <mesh geometry={faceGeo()} renderOrder={2}>
                    <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} polygonOffset polygonOffsetFactor={-2} />
                  </mesh>
                  <mesh geometry={hair} material={toon(C.hair, {side: THREE.DoubleSide})} castShadow />
                  <mesh geometry={hairGeoHull()} material={hairOutline()} />
                  <mesh geometry={swoopGeo()} material={toon(C.hair2, {side: THREE.DoubleSide})} castShadow />
                  <mesh geometry={hullGeo(swoopGeo())} material={outlineMat(4, '#0B0810')} />
                  <mesh geometry={shineGeo()} material={unlit(C.hairHi)} />
                  <mesh geometry={partGeo()} material={toon(C.skin)} />
                  {messyHair ? [[-0.2, 0.42, 0.05, 30], [0.12, 0.45, -0.08, -25], [0.0, 0.47, 0.1, 5], [0.24, 0.38, 0.12, -40]].map(([x, y, z, r], i) => (
                    <TMesh key={i} geo={G.cone(8)} color={C.hair} outline={3} position={[x, y, z]} rotation={[deg(10), 0, deg(r)]} scale={[0.045, 0.13, 0.045]} />
                  )) : null}
                  {(sweat || exDef.sweat) ? (
                    <group position={[-0.36, 0.12 - sweatK * 0.22, 0.25]} scale={1 - sweatK * 0.3}>
                      <TMesh geo={G.sphere(12)} color={'#9BDDFF'} emissive={'#4AA8E0'} emissiveIntensity={0.3} outline={3} scale={[0.035, 0.045, 0.03]} />
                      <TMesh geo={G.cone(10)} color={'#9BDDFF'} emissive={'#4AA8E0'} emissiveIntensity={0.3} outline={0} position={[0, 0.045, 0]} scale={[0.03, 0.06, 0.026]} />
                    </group>
                  ) : null}
                  {head ? <group position={[0, RIG.headR * 1.04, 0]}>{head}</group> : null}
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

// outline rambut: hull dari shell (DoubleSide perlu hull sendiri dengan BackSide)
const hairGeoHull = () => hullGeo(hairGeo());
const hairOutline = () => outlineMat(OLH, '#140F1C');
