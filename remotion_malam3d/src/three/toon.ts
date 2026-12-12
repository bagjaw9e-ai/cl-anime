// Material toon ala referensi: MeshToonMaterial + gradient map 4 tingkat (bayangan bertingkat lembut), cache per warna.
import * as THREE from 'three';

const mkGrad = (levels: number[]) => {
  const data = new Uint8Array(levels.map((v) => Math.round(v * 255)));
  const t = new THREE.DataTexture(data, levels.length, 1, THREE.RedFormat);
  t.minFilter = THREE.NearestFilter; t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
  return t;
};
// 4 tingkat: bayangan dalam / bayangan / mid / terang
export const GRAD4 = mkGrad([0.38, 0.6, 0.82, 1.0]);
// versi lembut (kulit/wajah): bayangan tidak terlalu gelap supaya decal wajah tetap bersih
export const GRAD_SOFT = mkGrad([0.62, 0.78, 0.92, 1.0]);

type ToonOpts = {soft?: boolean; emissive?: string; emissiveIntensity?: number; transparent?: boolean; opacity?: number; side?: THREE.Side; depthWrite?: boolean};
const cache = new Map<string, THREE.Material>();
export const toon = (color: string, o: ToonOpts = {}) => {
  const k = 't|' + color + '|' + JSON.stringify(o);
  let m = cache.get(k);
  if (!m) {
    m = new THREE.MeshToonMaterial({
      color, gradientMap: o.soft ? GRAD_SOFT : GRAD4, emissive: o.emissive ?? '#000000', emissiveIntensity: o.emissiveIntensity ?? 1,
      transparent: o.transparent ?? false, opacity: o.opacity ?? 1, side: o.side ?? THREE.FrontSide, depthWrite: o.depthWrite ?? true,
    });
    cache.set(k, m);
  }
  return m;
};
// material tanpa cahaya (layar menyala, decal, glow)
export const unlit = (color: string, o: {transparent?: boolean; opacity?: number; blending?: THREE.Blending; side?: THREE.Side; depthWrite?: boolean; toneMapped?: boolean} = {}) => {
  const k = 'u|' + color + '|' + JSON.stringify(o);
  let m = cache.get(k);
  if (!m) {
    m = new THREE.MeshBasicMaterial({color, transparent: o.transparent ?? false, opacity: o.opacity ?? 1, blending: o.blending ?? THREE.NormalBlending,
      side: o.side ?? THREE.FrontSide, depthWrite: o.depthWrite ?? true, toneMapped: o.toneMapped ?? false});
    cache.set(k, m);
  }
  return m;
};
