// Satu rig untuk semua tokoh. Koordinat lokal tokoh: +Z = arah hadap, L = tangan kiri tokoh (+X), R = kanan (-X). Lengan & kaki IK dua ruas.
import React, {useMemo, useRef} from 'react';
import * as THREE from 'three';
import {clamp, G, ik2, limbCurve, lerp, mg, rad, rnd, sdBox, sdCap, sdEll, sdfMesh, smin, tubeGeo, v3, V3} from '../geo';
import {glow, hull, mat, PAL} from '../mats';
import {T} from '../T';
import {bodyGeo, bodyTex, COST, pantTex, sleeveTex, Who} from './costumes';
import {AZ, drawFace, EL, FaceState, makeFaceTex} from './face';
import {facePatch, hairGeo, hairTex, HairStyle, paperBand, paperHat} from './hair';
import {fingerPts, handGeo, HandPose} from './hands';
import {newsTex} from '../tex';

export type Arm = {to?: V3; w?: boolean; b?: boolean; pole?: V3; f?: V3; n?: V3; pose?: HandPose};
export type Leg = {to?: V3; pole?: V3; yaw?: number; pitch?: number};
export type Pose = {root?: V3; lean?: V3; head?: V3; L?: Arm; R?: Arm; lL?: Leg; lR?: Leg};
export type RigProps = {who: Who; p?: V3; yaw?: number; pose?: Pose; face?: FaceState; t?: number; talk?: number; live?: number; holdL?: React.ReactNode; holdR?: React.ReactNode; fine?: boolean; faceW?: number; ol?: number; ghost?: number; scale?: number; noHead?: boolean; blink?: boolean; ring?: boolean};

// kedip deterministik: tiap ±2,2–4 dtk
export const blinkAt = (t: number, seed: number) => { let x = rnd(seed) * 2 + 0.4; for (let i = 0; i < 80; i++) { if (t < x - 0.1) return 0; if (t < x + 0.12) return clamp(1 - Math.abs(t - x) / 0.09); x += 2.2 + rnd(seed + i * 7 + 1) * 1.9; } return 0; };

const FOOT = {
  sandal: () => sdfMesh('kaki', (x, y, z) => { let d = sdCap(x, y, z, [0, 0.01, 0], [0, -0.035, 0.004], 0.026, 0.03); d = smin(d, sdEll(x, y, z, [0, -0.045, 0.045], [0.04, 0.026, 0.078]), 0.03); for (let i = 0; i < 5; i++) d = smin(d, sdEll(x, y, z, [-0.026 + i * 0.0135, -0.053, 0.112 - Math.abs(i - 1.2) * 0.006], [0.0085, 0.0095, 0.015]), 0.004); return Math.max(d, -(y + 0.066)); }, [-0.07, -0.08, -0.06], [0.07, 0.05, 0.15], 0.005),
  kaus: () => sdfMesh('kaus', (x, y, z) => { let d = sdCap(x, y, z, [0, 0.03, 0], [0, -0.03, 0.002], 0.034, 0.036); d = smin(d, sdEll(x, y, z, [0, -0.043, 0.045], [0.043, 0.031, 0.085]), 0.03); return Math.max(d, -(y + 0.07)); }, [-0.07, -0.085, -0.06], [0.07, 0.08, 0.15], 0.005),
  sepatu: () => sdfMesh('sepatu', (x, y, z) => { let d = sdCap(x, y, z, [0, 0.012, -0.004], [0, -0.03, 0], 0.036, 0.04); d = smin(d, sdEll(x, y, z, [0, -0.04, 0.05], [0.046, 0.034, 0.088]), 0.03); return Math.max(d, -(y + 0.062)); }, [-0.07, -0.08, -0.06], [0.07, 0.06, 0.16], 0.005),
  sol: () => sdfMesh('sol', (x, y, z) => { const w = 0.043 + 0.006 * Math.sin((z + 0.03) * 18); return sdBox(x * (0.046 / w), y, z, [0, -0.066, 0.045], [0.046, 0.0085, 0.092], 0.0085) ; }, [-0.07, -0.085, -0.06], [0.07, -0.045, 0.15], 0.005),
  tali: () => sdfMesh('tali', (x, y, z) => { const o = sdEll(x, y, z, [0, -0.043, 0.062], [0.0475, 0.034, 0.08]); return Math.max(o, Math.abs(z - 0.07) - 0.026, -(y + 0.066)); }, [-0.07, -0.085, 0.02], [0.07, 0.01, 0.12], 0.0045),
};
const Foot: React.FC<{who: Who; ol: number}> = ({who, ol}) => {
  if (who === 'arga') return <group><T g={FOOT.sandal()} c={PAL.skin} ol={ol} /><T g={FOOT.sol()} c="#3E4760" ol={ol} /><T g={FOOT.tali()} c="#55607C" ol={ol * 0.7} /></group>;
  if (who === 'nisa') return <group><T g={FOOT.kaus()} c="#F1E6E6" ol={ol} /><T g={FOOT.sol()} c="#C98DA3" ol={ol} /><T g={FOOT.tali()} c="#DDA3B8" ol={ol * 0.7} /></group>;
  if (who === 'bimo') return <group><T g={FOOT.kaus()} c="#EAE6DB" ol={ol} /><T g={G.torus(0.0355, 0.0045, 24)} c="#E0AD1A" p={[0, 0.012, 0]} r={[90, 0, 0]} /></group>;
  return <group><T g={FOOT.sepatu()} m={mat('#5A4030', {rough: 0.45})} ol={ol} /><T g={FOOT.sol()} c="#2E2622" ol={ol} /><T g={G.sphere(12)} c="#EFEDE4" p={[0.012, -0.013, 0.085]} s={[0.012, 0.005, 0.014]} /><T g={G.sphere(12)} c="#EFEDE4" p={[-0.018, -0.018, 0.1]} s={[0.007, 0.004, 0.007]} /></group>;
};

const useTube = () => useRef<THREE.BufferGeometry>(new THREE.BufferGeometry()).current;
const Q = (Y: THREE.Vector3, Z: THREE.Vector3) => { const y = Y.clone().normalize(); const z = Z.clone().addScaledVector(y, -Z.dot(y)); if (z.lengthSq() < 1e-5) z.set(0.01, 0, 1).addScaledVector(y, -y.z); z.normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z)); };

export const Rig: React.FC<RigProps> = ({who, p = [0, 0, 0], yaw = 0, pose = {}, face = {e: 'netral'}, t = 0, talk = 0, live = 1, holdL, holdR, fine, faceW, ol = 3.6, ghost, scale = 1, noHead, blink = true, ring}) => {
  const C = COST[who], seed = {arga: 3, nisa: 17, bimo: 29, dedi: 41}[who];
  const sk = who === 'nisa' ? '#6B4736' : who === 'bimo' ? '#5F3E30' : PAL.skin;
  const gm = (c: string, m?: THREE.Material) => (ghost !== undefined ? ghostMat(ghost, c) : m ?? mat(c));
  // napas & goyang halus
  const br = Math.sin(t * 2.1 + seed) * 0.5 + 0.5, sway = Math.sin(t * 0.9 + seed * 1.7), sw2 = Math.sin(t * 1.37 + seed * 0.6);
  const root = v3(pose.root ?? [0, C.legL - 0.015, 0]);
  const lean = pose.lean ?? [0, 0, 0];
  const M = new THREE.Matrix4().compose(root, new THREE.Quaternion().setFromEuler(new THREE.Euler(rad(lean[0] + sw2 * 0.5 * live), rad(lean[1]), rad(lean[2] + sway * 0.6 * live), 'YXZ')), new THREE.Vector3(1, 1, 1));
  const toLocal = useMemo(() => new THREE.Matrix4(), []);
  toLocal.compose(v3(p), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rad(yaw), 0)), new THREE.Vector3(scale, scale, scale)).invert();
  const dirLocal = (d: V3, w?: boolean) => { const v = v3(d); return w ? v.applyAxisAngle(new THREE.Vector3(0, 1, 0), -rad(yaw)) : v; };

  const gAL = useTube(), gAR = useTube(), gFL = useTube(), gFR = useTube(), gLL = useTube(), gLR = useTube(), gSL = useTube(), gSR = useTube();
  const k = C.bodyH / 0.55, U = 0.205 * k, Lw = 0.2 * k;
  const arm = (side: 1 | -1, a: Arm | undefined, gs: THREE.BufferGeometry, gf: THREE.BufferGeometry) => {
    const S = new THREE.Vector3(side * C.shoulder, C.bodyH * 0.735, 0).applyMatrix4(M);
    let to: THREE.Vector3;
    if (a?.to) { to = v3(a.to); if (a.w) to.applyMatrix4(toLocal); else if (a.b) to.applyMatrix4(M); } else to = S.clone().add(new THREE.Vector3(side * (0.062 + 0.004 * sway * live), -(U + Lw) * 0.95, 0.035 + 0.006 * sw2 * live));
    const pole = a?.pole ? dirLocal(a.pole, a.w) : new THREE.Vector3(side * 0.75, -0.35, -0.75);
    const {mid, end} = ik2(S, to, U, Lw, pole);
    const cv = limbCurve(S, mid, end, 0.5); const sl = C.sleeve;
    const wob = (x: number) => 1 + 0.035 * Math.sin(x * 38 + seed) * clamp(x * 4) ;
    tubeGeo(cv, {seg: 30, rad: 18, from: 0, to: sl, capStart: true, r: (x) => lerp(C.sleeveR, C.sleeveR * (sl > 0.8 ? 0.7 : 0.86), x / sl) * wob(x), repV: 1.6, ref: new THREE.Vector3(0, 0, 1)}, gs);
    tubeGeo(cv, {seg: 22, rad: 14, from: sl - 0.08, to: 1, capEnd: true, r: (x) => lerp(0.0265, 0.0215, x)}, gf);
    const cp = cv.getPoint(sl), ct = cv.getTangent(sl).normalize();
    const fd = a?.f ? dirLocal(a.f, a.w) : cv.getTangent(1).normalize();
    const pn = a?.n ? dirLocal(a.n, a.w) : new THREE.Vector3(-side, 0, 0.35);
    return {cp, cq: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), ct), end, hq: Q(fd, pn), pose: a?.pose ?? ('relax' as HandPose), cr: C.sleeveR * (sl > 0.8 ? 0.7 : 0.86)};
  };
  const aL = arm(1, pose.L, gSL, gAL), aR = arm(-1, pose.R, gSR, gAR);
  const leg = (side: 1 | -1, l: Leg | undefined, gp: THREE.BufferGeometry, ga: THREE.BufferGeometry) => {
    const H = new THREE.Vector3(side * C.bodyR * 0.42, C.bodyH * 0.1, 0).applyMatrix4(M);
    const to = l?.to ? v3(l.to) : new THREE.Vector3(side * C.bodyR * 0.44, 0.075, 0.01);
    const kk = ((C.legL - 0.09 + C.bodyH * 0.1) * 1.012) / 2; const {mid, end} = ik2(H, to, kk, kk * 0.98, l?.pole ? v3(l.pole) : new THREE.Vector3(side * 0.12, 0, 1));
    const cv = limbCurve(H, mid, end, 0.42); const r0 = C.bodyR * 0.385;
    tubeGeo(cv, {seg: 26, rad: 20, from: 0, to: 0.93, capStart: true, r: (x) => lerp(r0, 0.05, Math.pow(x / 0.93, 0.7)), repV: 1}, gp);
    tubeGeo(cv, {seg: 6, rad: 12, from: 0.86, to: 1, r: () => 0.027}, ga);
    const cp = cv.getPoint(0.93), ct = cv.getTangent(0.93).normalize();
    return {end, yaw: l?.yaw ?? side * 9, pitch: l?.pitch ?? 0, cp, cq: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), ct)};
  };
  const lL = leg(1, pose.lL, gLL, gFL), lR = leg(-1, pose.lR, gLR, gFR);

  // wajah
  const fx = useMemo(() => makeFaceTex(faceW ?? 1024), [faceW]);
  const fs: FaceState = {...face, blink: Math.max(face.blink ?? 0, blink ? blinkAt(t, seed) : 0), talk: talk || face.talk || 0};
  const key = JSON.stringify(fs, (_, v) => (typeof v === 'number' ? Math.round(v * 200) / 200 : v)) + who;
  if (fx.key !== key) { drawFace(fx.ctx, fx.cv.width, fx.cv.height, fs, C.face); fx.t.needsUpdate = true; fx.key = key; }
  const faceMat = useMemo(() => new THREE.MeshStandardMaterial({map: fx.t, transparent: true, roughness: 0.68, envMapIntensity: 0.4, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1}), [fx]);
  if (ghost !== undefined) faceMat.opacity = Math.min(1, ghost * 1.9);
  const hd = pose.head ?? [0, 0, 0];
  const headQ = new THREE.Euler(rad(hd[0] + sw2 * 0.9 * live - talk * 1.6), rad(hd[1] + sway * 1.1 * live), rad(hd[2] + Math.sin(t * 0.7 + seed) * 1.1 * live), 'YXZ');
  const R = C.headR, by = 1 + 0.007 * br * live;
  const hol = ghost !== undefined ? 0 : ol;
  const hr = (st: HairStyle) => { const tx = hairTex(st); return <T g={hairGeo(st)} m={ghost !== undefined ? ghostHair(tx, ghost) : mat('#ffffff', {map: tx, alphaTest: 0.5, rough: st === 'jenggot' || st === 'dedi' ? 0.85 : 0.42, env: 0.7, side: THREE.DoubleSide})} ol={hol} hm={hull(ol * 0.95, PAL.ink, 1, tx)} s={R} />; };
  const bm = gm('#ffffff', mat('#ffffff', {map: bodyTex(who), rough: 0.82}));
  const slm = gm(C.shirtC, mat('#ffffff', {map: sleeveTex(who), rough: 0.84})), pm = gm(C.pantC, mat('#ffffff', {map: pantTex(who), rough: 0.84})), skm = gm(sk, mat(sk, {rough: 0.6}));
  const Hand = (h: typeof aL, side: 1 | -1, hold?: React.ReactNode) => (
    <group position={h.end} quaternion={h.hq}>
      <group scale={[side === 1 ? -1.12 : 1.12, 1.12, 1.12]}>
        <mesh geometry={handGeo(h.pose, fine)} material={skm} castShadow receiveShadow />
        {hol ? <mesh geometry={handGeo(h.pose, fine)} material={hull(ol * 0.8)} /> : null}
        {side === -1 && (who === 'arga' || who === 'nisa') ? <Ring pose={h.pose} /> : null}
        {side === -1 && who === 'bimo' && ring ? <Ring pose={h.pose} mark /> : null}
      </group>
      {hold}
    </group>
  );
  return (
    <group position={p} rotation={[0, rad(yaw), 0]} scale={scale}>
      <group matrixAutoUpdate={false} matrix={M}>
        <group scale={[1 + 0.008 * br * live, by, 1 + 0.012 * br * live]}><T g={bodyGeo(C.bodyR, C.bodyH, C.dz)} m={bm} ol={hol} /></group>
        {noHead ? null : (
          <group position={[0, C.bodyH * 0.975 * by, 0]} rotation={headQ}>
            <group position={[0, R * 0.9, 0]} scale={[1.03, 0.985, 1]}>
              <T g={mg('kepala', () => new THREE.SphereGeometry(1, 56, 40))} m={gm(PAL.cream, mat('#F1E2CC', {rough: 0.7, env: 0.32, emissive: '#E9C9A0', ei: 0.07}))} ol={hol} s={R} />
              <mesh geometry={facePatch(AZ, EL)} material={faceMat} scale={R} renderOrder={2} receiveShadow />
              {hr(who)}
              {who === 'nisa' ? <Pony R={R} ol={hol} t={t} ghost={ghost} /> : null}
              {who === 'dedi' ? <>{hr('jenggot')}<group position={[0, R * 0.5, 0]} rotation={[rad(-7), 0, rad(3)]} scale={[R * 0.985, R * 0.95, R * 0.985]}>
                <T g={paperHat()} m={mat('#ffffff', {map: newsTex(), side: THREE.DoubleSide, rough: 0.9})} ol={hol} hm={hull(ol)} /><T g={paperBand()} m={mat('#F4F0E6', {map: newsTex(), side: THREE.DoubleSide, rough: 0.9})} ol={hol} /></group></> : null}
            </group>
          </group>)}
      </group>
      {[[gSL, slm], [gSR, slm], [gLL, pm], [gLR, pm]].map(([g, m], i) => <T key={i} g={g as THREE.BufferGeometry} m={m as THREE.Material} ol={hol} />)}
      {[gAL, gAR, gFL, gFR].map((g, i) => <T key={i} g={g} m={i > 1 && who !== 'arga' ? gm(who === 'dedi' ? '#3B2F2A' : '#EAE6DB') : skm} ol={hol * 0.8} />)}
      {[aL, aR].map((h, i) => <group key={i} position={h.cp} quaternion={h.cq}><T g={G.torus(h.cr, 0.0085, 24)} m={gm(C.shirtC)} ol={hol * 0.7} /></group>)}
      {[lL, lR].map((h, i) => <group key={i} position={h.cp} quaternion={h.cq}><T g={G.torus(0.049, 0.0062, 24)} m={gm(C.cuffC)} ol={hol * 0.7} /></group>)}
      {Hand(aL, 1, holdL)}{Hand(aR, -1, holdR)}
      {ghost === undefined ? [lL, lR].map((l, i) => <group key={i} position={l.end} rotation={[rad(l.pitch), rad(l.yaw), 0, 'YXZ']}><Foot who={who} ol={hol} /></group>) : null}
    </group>
  );
};
const gcache = new Map<string, THREE.Material>();
const ghostMat = (a: number, c: string) => { const k = a.toFixed(2) + c; let m = gcache.get(k); if (!m) { m = new THREE.MeshStandardMaterial({color: new THREE.Color(c).lerp(new THREE.Color('#BFE3EA'), 0.35), transparent: true, opacity: a, roughness: 0.3, depthWrite: false}); gcache.set(k, m); } return m; };
const ghostHair = (tx: THREE.Texture, a: number) => { const k = 'h' + a.toFixed(2) + tx.uuid; let m = gcache.get(k); if (!m) { m = new THREE.MeshStandardMaterial({map: tx, transparent: true, opacity: a, roughness: 0.4, depthWrite: false}); gcache.set(k, m); } return m; };

export const Ring: React.FC<{pose: HandPose; mark?: boolean}> = ({pose, mark}) => {
  const P = fingerPts(pose, 2), a = v3(P[0]), b = v3(P[1]); const c = a.clone().lerp(b, 0.56), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), b.clone().sub(a).normalize());
  return <group position={c} quaternion={q}>{mark ? <mesh geometry={G.torus(0.0098, 0.0028, 24)} material={mat('#A9826B', {rough: 0.7})} scale={[1, 1, 1.7]} /> : <T g={G.torus(0.0118, 0.0028, 28)} m={mat('#F0BE3A', {metal: 0.6, rough: 0.25, env: 1.4, emissive: '#7A5200', ei: 0.35})} />}</group>;
};
// kuncir rendah + dua helai di depan telinga
const Pony: React.FC<{R: number; ol: number; t: number; ghost?: number}> = ({R, ol, t, ghost}) => {
  const g = useTube(), a = useTube(), b = useTube(); const sw = Math.sin(t * 1.1) * 0.02;
  const c = new THREE.CatmullRomCurve3([[0, -0.36, -0.93], [0.02, -0.52, -1.14], [0.05 + sw, -0.86, -1.2], [0.05 + sw * 2, -1.2, -1.1], [0.02 + sw * 3, -1.46, -1.02]].map((x) => new THREE.Vector3(...(x as V3)).multiplyScalar(R)));
  tubeGeo(c, {seg: 26, rad: 18, r: (x) => R * (0.12 + 0.22 * Math.pow(Math.sin(Math.min(1, x * 0.92 + 0.08) * Math.PI), 0.7)) * (1 - 0.35 * x), capStart: true, capEnd: true, repU: 3, repV: 1, squash: () => 0.8}, g);
  const strand = (s: number, out: THREE.BufferGeometry) => { const k = new THREE.CatmullRomCurve3([[0.93 * s, 0.24, 0.36], [1.03 * s, -0.06, 0.32], [1.0 * s, -0.36, 0.33], [0.88 * s, -0.64, 0.38]].map((x) => new THREE.Vector3(...(x as V3)).multiplyScalar(R))); tubeGeo(k, {seg: 18, rad: 10, r: (x) => R * 0.075 * (1 - 0.72 * x), capStart: true, capEnd: true, squash: () => 0.6}, out); };
  strand(1, a); strand(-1, b);
  const m = ghost !== undefined ? ghostMat(ghost, '#3B2822') : mat('#46302A', {rough: 0.42, env: 0.7});
  return <group><T g={g} m={m} ol={ol} /><T g={a} m={m} ol={ol * 0.8} /><T g={b} m={m} ol={ol * 0.8} />
    <group position={[0.01 * R, -0.47 * R, -1.06 * R]} rotation={[rad(35), 0, 0]}><T g={G.torus(R * 0.15, R * 0.06, 24)} m={ghost !== undefined ? ghostMat(ghost, '#5CC3DC') : mat('#5CC3DC', {rough: 0.8})} ol={ol * 0.7} /></group></group>;
};
void glow;
