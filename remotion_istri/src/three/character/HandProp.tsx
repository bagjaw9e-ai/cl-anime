// Tangan lepas (POV & macro): pergelangan di p, jari ke arah f, telapak menghadap n, lengan bawah dari titik `from`.
import React, {useRef} from 'react';
import * as THREE from 'three';
import {clamp, G, lerp, tubeGeo, v3, V3} from '../geo';
import {hull, mat, PAL} from '../mats';
import {T} from '../T';
import {COST, sleeveTex, Who} from './costumes';
import {handGeo, HandPose} from './hands';
import {Ring} from './Rig';
export const HandProp: React.FC<{who: Who; p: V3; f: V3; n: V3; side?: 1 | -1; pose?: HandPose; from?: V3; sleeve?: number; s?: number; hold?: React.ReactNode; ring?: boolean; mark?: boolean; ol?: number; edge?: {c: string; th: number}}> = ({who, p, f, n, side = 1, pose = 'relax', from, sleeve, s = 1, hold, ring, mark, ol = 3.6, edge}) => {
  const ga = useRef(new THREE.BufferGeometry()).current, gs = useRef(new THREE.BufferGeometry()).current; const C = COST[who];
  const sk = who === 'nisa' ? '#6B4736' : who === 'bimo' ? '#5F3E30' : PAL.skin, skm = mat(sk, {rough: 0.6});
  const y = v3(f).normalize(), z = v3(n); z.addScaledVector(y, -z.dot(y)).normalize(); const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z));
  const W = v3(p), F = from ? v3(from) : W.clone().addScaledVector(y, -0.3 * s); const sl = sleeve ?? (C.sleeve > 0.55 ? (C.sleeve - 0.5) * 2 : 0);
  const cv = new THREE.CatmullRomCurve3([F, F.clone().lerp(W, 0.5).addScaledVector(y, -0.02 * s), W.clone().addScaledVector(y, -0.035 * s), W]);
  tubeGeo(cv, {seg: 18, rad: 16, from: Math.max(0, sl - 0.1), to: 1, capEnd: true, r: (x) => lerp(0.0285, 0.0232, x) * s}, ga);
  if (sl > 0) tubeGeo(cv, {seg: 16, rad: 18, from: 0, to: sl, r: (x) => C.sleeveR * s * lerp(0.92, 0.72, x / sl) * (1 + 0.04 * Math.sin(x * 40) * clamp(x * 4)), repV: 1.2}, gs);
  const cp = cv.getPoint(sl), ct = cv.getTangent(clamp(sl, 0.01, 1)).normalize();
  return <group>
    <T g={ga} m={skm} ol={ol * 0.9} />{sl > 0 ? <><T g={gs} m={mat('#ffffff', {map: sleeveTex(who), rough: 0.84})} ol={ol} /><group position={cp} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), ct)}><T g={G.torus(1, 0.16, 28)} s={C.sleeveR * 0.72 * s} c={C.shirtC} ol={ol * 0.7} /></group></> : null}
    <group position={W} quaternion={q} scale={s}><group scale={[side === 1 ? -1.12 : 1.12, 1.12, 1.12]}><mesh geometry={handGeo(pose, true)} material={skm} castShadow receiveShadow />{edge ? <mesh geometry={handGeo(pose, true)} material={hull(edge.th, edge.c)} renderOrder={-1} /> : null}<mesh geometry={handGeo(pose, true)} material={hull(ol)} />{ring ? <Ring pose={pose} mark={mark} /> : null}</group>{hold}</group>
  </group>;
};
