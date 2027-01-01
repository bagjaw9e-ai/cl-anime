// Salinan massal (InstancedMesh): ranting, daun, rumput, bata, batu. Posisi/ukuran/warna diacak dari benih tetap, jadi sama di setiap frame.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mg, V3} from './geo';
import {SUN} from './fx';

export const rng = (seed: number) => { let s = (seed * 2654435761) | 0; return (a = 0, b = 1) => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return a + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (b - a); }; };
export type IM = {p: V3; r?: V3; q?: THREE.Quaternion; s?: V3 | number; c?: THREE.Color};
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), W = new THREE.Color('#ffffff');
export const makeInst = (g: THREE.BufferGeometry, m: THREE.Material, L: IM[], cast: boolean, recv: boolean) => {
  const o = new THREE.InstancedMesh(g, m, Math.max(1, L.length)); o.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, L.length) * 3), 3); o.count = L.length;
  L.forEach((e, i) => { if (e.q) Q.copy(e.q); else if (e.r) Q.setFromEuler(E.set(e.r[0], e.r[1], e.r[2])); else Q.identity(); const s = e.s ?? 1; typeof s === 'number' ? S.setScalar(s) : S.set(...s); o.setMatrixAt(i, M.compose(P.set(...e.p), Q, S)); o.setColorAt(i, e.c ?? W); });
  o.castShadow = cast; o.receiveShadow = recv; o.frustumCulled = false; return o;
};
const lists = new Map<string, IM[]>();
export const Inst: React.FC<{k: string; g: THREE.BufferGeometry; m: THREE.Material; f: () => IM[]; cast?: boolean; recv?: boolean}> = ({k, g, m, f, cast = false, recv = true}) => {
  const o = useMemo(() => { let L = lists.get(k); if (!L) { L = f(); lists.set(k, L); } return makeInst(g, m, L, cast, recv); }, [k, g, m]); return <primitive object={o} />;
};
export const tint = (hex: string, R: (a?: number, b?: number) => number, v = 0.16, h = 0.03) => { const c = new THREE.Color(hex), q = {h: 0, s: 0, l: 0}; c.getHSL(q); return c.setHSL((q.h + R(-h, h) + 1) % 1, Math.min(1, Math.max(0, q.s * R(1 - v, 1 + v * 0.6))), Math.min(0.95, Math.max(0.02, q.l * R(1 - v, 1 + v)))); };

// ---- bentuk daun & rumput (uv.y = jarak dari pangkal → goyangan angin)
const leafOf = (key: string, n: number, w: (v: number) => number, fold: number, droop: number) => mg('lf' + key, () => { const pos: number[] = [], uv: number[] = [], idx: number[] = []; for (let i = 0; i <= n; i++) { const v = i / n, x = w(v), y = v, z = -droop * v * v; pos.push(-x, y, z + x * fold, 0, y, z, x, y, z + x * fold); uv.push(0, v, 0.5, v, 1, v); if (i < n) { const a = i * 3; idx.push(a, a + 1, a + 3, a + 1, a + 4, a + 3, a + 1, a + 2, a + 4, a + 2, a + 5, a + 4); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; });
export const LEAF = {
  mangga: () => leafOf('mangga', 4, (v) => 0.17 * Math.pow(Math.sin(Math.min(1, v * 0.97 + 0.02) * Math.PI), 0.75), 0.45, 0.22),
  sirih: () => leafOf('sirih', 4, (v) => (v < 0.02 ? 0.12 : 0.44 * Math.pow(1 - v, 0.62) * Math.min(1, 0.55 + v * 3)), 0.35, 0.25),
  pisang: () => leafOf('pisang', 10, (v) => 0.15 * Math.pow(Math.sin(Math.min(1, v * 0.94 + 0.05) * Math.PI), 0.55), 0.55, 0.62),
  rumput: () => leafOf('rumput', 3, (v) => 0.045 * (1 - v * 0.96), 0.25, 0.42),
  pakis: () => leafOf('pakis', 8, (v) => 0.16 * (1 - v * 0.9) * (0.55 + 0.45 * Math.abs(Math.sin(v * 25))), 0.3, 0.55),
};
// bahan daun: murah (cahaya dihitung per titik), tembus cahaya dari samping, tulang daun, angin
const fmemo = new Map<string, THREE.ShaderMaterial>();
export const leafMat = (wind = 1, vein = 1) => { const k = wind + '|' + vein; let m = fmemo.get(k); if (m) return m;
  m = new THREE.ShaderMaterial({side: THREE.DoubleSide, fog: true, clipping: true, uniforms: {...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), t: SUN.t, sunD: SUN.dir, sunC: SUN.col, skyC: SUN.sky, gndC: SUN.gnd, lvl: SUN.lvl, wind: {value: wind}, vein: {value: vein}},
    vertexShader: `#include <common>\n#include <fog_pars_vertex>\n#include <clipping_planes_pars_vertex>\nuniform float t; uniform float wind; uniform vec3 sunD; uniform vec3 sunC; uniform vec3 skyC; uniform vec3 gndC; uniform vec2 lvl; varying vec3 vC; varying vec2 vU; varying float vS;
    void main(){ mat4 MM = modelMatrix * instanceMatrix; vec3 o = MM[3].xyz; vec4 w = MM * vec4(position, 1.0); float ph = o.x * 1.9 + o.z * 2.7 + o.y, L = length(MM[1].xyz), b = uv.y * uv.y * wind * L;
      w.x += (sin(t * 1.35 + ph) * 0.14 + sin(t * 2.9 + ph * 2.1) * 0.05) * b; w.z += (cos(t * 1.1 + ph * 1.3) * 0.10) * b; w.y += sin(t * 1.7 + ph) * 0.05 * b;
      vec3 N = normalize(mat3(MM) * normal); float nl = dot(N, sunD); float lit = max(nl, 0.0) * 0.75 + abs(nl) * 0.45; vec3 c = instanceColor; vC = c * (mix(gndC, skyC, 0.5 + 0.5 * N.y) * (lvl.y * 0.34 + 0.20) + sunC * lvl.x * lit); vS = pow(max(-nl, 0.0), 1.5) * lvl.x; vU = uv;
      vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;\n#include <clipping_planes_vertex>\n#include <fog_vertex>\n}`,
    fragmentShader: `#include <common>\n#include <fog_pars_fragment>\n#include <clipping_planes_pars_fragment>\nuniform float vein; varying vec3 vC; varying vec2 vU; varying float vS; void main(){\n#include <clipping_planes_fragment>\nvec3 c = vC * (0.66 + 0.46 * vU.y); float x = abs(vU.x - 0.5) * 2.0; float rib = smoothstep(0.10, 0.02, x) * 0.30 + smoothstep(0.75, 1.0, sin((vU.y * 9.0 + x * 1.6) * 6.283)) * 0.12; c *= 1.0 + rib * vein; c += vC * vec3(0.9, 1.0, 0.25) * vS * 0.35; gl_FragColor = vec4(c, 1.0);\n#include <fog_fragment>\n}`});
  fmemo.set(k, m); return m; };
