// Material vinil matte + garis tepi (inverted hull, tebal konstan dalam piksel kanvas 1920).
import * as THREE from 'three';
import {inject, Wx} from './fx';
import type {Surf} from './surface';

export const PAL = {
  haze: '#B3BDBE', navy: '#4F5A73', tile: '#6F7286', cream: '#F2E8D9', blush: '#EE9C8C', maroon: '#B32B3F', suitcase: '#2F6BD8', yellow: '#E0AD1A', leaf: '#4C9A3F', water: '#5CC3DC',
  chevron: '#FF8F4A', skin: '#5A3A2C', ink: '#14171F', white: '#EDEFEE',
};
type O = {rough?: number; metal?: number; map?: THREE.Texture | null; bump?: THREE.Texture | null; bumpScale?: number; emissive?: string; ei?: number; emissiveMap?: THREE.Texture | null; alpha?: number; alphaMap?: THREE.Texture | null; alphaTest?: number; side?: THREE.Side; env?: number; coat?: number; depthWrite?: boolean; key?: string; fog?: boolean; flat?: boolean;
  sf?: Surf; ns?: number; box?: number; rot?: boolean; wx?: Wx; rep?: number}; // sf = warna+normal+kekasaran prosedural, ns = kekuatan timbul, box = meter per ulangan (UV otomatis), wx = cuaca
const cache = new Map<string, THREE.Material>();
let uid = 0; const ids = new WeakMap<object, number>();
const idOf = (t?: object | null) => { if (!t) return 0; let i = ids.get(t); if (!i) { i = ++uid; ids.set(t, i); } return i; };
export const mat = (color: string, o: O = {}): THREE.Material => {
  const k = [color, o.rough, o.metal, idOf(o.map), idOf(o.bump), o.bumpScale, o.emissive, o.ei, idOf(o.emissiveMap), o.alpha, idOf(o.alphaMap), o.alphaTest, o.side, o.env, o.coat, o.depthWrite, o.key, o.fog, o.flat, idOf(o.sf?.map), o.ns, o.box, o.rot, o.wx?.join(), o.rep].join('|');
  let m = cache.get(k);
  if (!m) {
    const p: THREE.MeshPhysicalMaterialParameters = {
      color, roughness: o.sf ? (o.rough ?? 0.72) / 0.72 : o.rough ?? 0.72, metalness: o.metal ?? 0, map: o.map ?? o.sf?.map ?? null, normalMap: o.sf?.nrm ?? null, roughnessMap: o.sf?.rgh ?? null, bumpMap: o.bump ?? null, bumpScale: o.bumpScale ?? 1, emissive: o.emissive ?? '#000000', emissiveIntensity: o.ei ?? 1,
      emissiveMap: o.emissiveMap ?? null, transparent: (o.alpha !== undefined && o.alpha < 1) || (!!o.alphaMap && !o.alphaTest), opacity: o.alpha ?? 1, alphaMap: o.alphaMap ?? null, alphaTest: o.alphaTest ?? 0,
      side: o.side ?? THREE.FrontSide, envMapIntensity: o.env ?? 0.5, depthWrite: o.depthWrite ?? true, fog: o.fog ?? true, flatShading: o.flat ?? false,
    };
    m = o.coat ? new THREE.MeshPhysicalMaterial({...p, clearcoat: o.coat, clearcoatRoughness: 0.28}) : new THREE.MeshStandardMaterial(p);
    if (o.sf) (m as THREE.MeshStandardMaterial).normalScale.setScalar(o.ns ?? 1); if (o.sf && o.rep) { const q = m as THREE.MeshStandardMaterial; (['map', 'normalMap', 'roughnessMap'] as const).forEach((t) => { const x = q[t]!.clone(); x.repeat.setScalar(o.rep!); x.needsUpdate = true; q[t] = x; }); }
    if (o.wx || o.box) inject(m, {wx: o.wx, box: o.box, rot: o.rot});
    cache.set(k, m);
  }
  return m;
};
// tanpa cahaya (layar, glow, chevron)
export const glow = (color: string, o: {map?: THREE.Texture | null; alpha?: number; add?: boolean; side?: THREE.Side; depthWrite?: boolean; fog?: boolean; k?: number; transparent?: boolean; polygonOffset?: boolean} = {}) => {
  const k = ['g', color, idOf(o.map), o.alpha, o.add, o.side, o.depthWrite, o.fog, o.k, o.transparent, o.polygonOffset].join('|');
  let m = cache.get(k);
  if (!m) {
    const c = new THREE.Color(color); if (o.k) c.multiplyScalar(o.k);
    m = new THREE.MeshBasicMaterial({color: c, map: o.map ?? null, transparent: o.transparent ?? (o.alpha !== undefined || !!o.add), opacity: o.alpha ?? 1, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, side: o.side ?? THREE.FrontSide,
      depthWrite: o.depthWrite ?? !(o.alpha !== undefined || o.add), fog: o.fog ?? !o.add, polygonOffset: o.polygonOffset ?? false, polygonOffsetFactor: -2, polygonOffsetUnits: -2});
    cache.set(k, m);
  }
  return m;
};

export const SIZE = new THREE.Vector2(1080, 1920);
const vert = `
uniform float th; uniform vec2 size; varying vec2 vUv2;
#include <common>
#include <fog_pars_vertex>
void main() {
  vUv2 = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vec4 cp = projectionMatrix * mvPosition;
  vec3 vn = normalize(normalMatrix * normal);
  vec2 n = (projectionMatrix * vec4(vn, 0.0)).xy * vec2(size.x / size.y, 1.0);
  float l = length(n);
  vec2 dir = l > 1e-6 ? n / l : vec2(0.0);
  float px = th * size.y / 1920.0 * clamp(6.5 / max(cp.w, 0.001), 0.35, 1.0);
  cp.xy += dir * px / size * cp.w * 2.0;
  gl_Position = cp;
  #include <fog_vertex>
}`;
const frag = `
uniform vec3 color; uniform float opacity; varying vec2 vUv2;
#ifdef USE_CUT
uniform sampler2D cut; uniform float cutTest;
#endif
#include <common>
#include <fog_pars_fragment>
void main() {
  #ifdef USE_CUT
  if (texture2D(cut, vUv2).a < cutTest) discard;
  #endif
  gl_FragColor = vec4(color, opacity);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
export const hull = (th = 3.6, color: string = PAL.ink, opacity = 1, cut?: THREE.Texture | null) => {
  const k = ['h', th, color, opacity, idOf(cut)].join('|');
  let m = cache.get(k);
  if (!m) {
    const u = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {th: {value: th}, color: {value: new THREE.Color(color)}, opacity: {value: opacity}, cutTest: {value: 0.5}}]);
    u.size = {value: SIZE}; if (cut) u.cut = {value: cut};
    m = new THREE.ShaderMaterial({uniforms: u, vertexShader: vert, fragmentShader: frag, side: THREE.BackSide, fog: true, transparent: opacity < 1, defines: cut ? {USE_CUT: 1} : {}});
    cache.set(k, m);
  }
  return m;
};
