// OUTLINE inverted hull: mesh duplikat sisi belakang yang digeser di clip-space sepanjang normal (tebal konstan dalam piksel,
// satuan = piksel pada kanvas tinggi 1920 → otomatis menyesuaikan resolusi animatic). Normal diperhalus (creased) sekali per geometri.
import * as THREE from 'three';
import {toCreasedNormals} from 'three-stdlib';
import {fixNormals} from './geo';

const vert = `
uniform float thickness;
uniform vec2 size;
void main() {
  vec4 clipPosition = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vec4 clipNormal = projectionMatrix * modelViewMatrix * vec4(normal, 0.0);
  vec2 n = clipNormal.xy;
  float l = length(n);
  vec2 dir = l > 1e-6 ? n / l : vec2(0.0);
  float px = thickness * size.y / 1920.0;
  clipPosition.xy += dir * px / size * clipPosition.w * 2.0;
  gl_Position = clipPosition;
}`;
const frag = `
uniform vec3 color;
uniform float opacity;
void main() { gl_FragColor = vec4(color, opacity); }`;

const mats = new Map<string, THREE.ShaderMaterial>();
export const SIZE = new THREE.Vector2(1080, 1920); // di-set oleh <OutlineSize/> sesuai drawing buffer
export const outlineMat = (thickness: number, color = '#1A1226', opacity = 1) => {
  const k = thickness + '|' + color + '|' + opacity;
  let m = mats.get(k);
  if (!m) {
    m = new THREE.ShaderMaterial({
      uniforms: {thickness: {value: thickness}, color: {value: new THREE.Color(color)}, opacity: {value: opacity}, size: {value: SIZE}},
      vertexShader: vert, fragmentShader: frag, side: THREE.BackSide, transparent: opacity < 1,
    });
    mats.set(k, m);
  }
  return m;
};
const creased = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>();
export const hullGeo = (g: THREE.BufferGeometry) => {
  let h = creased.get(g);
  if (!h) { h = toCreasedNormals(g, Math.PI); fixNormals(h); creased.set(g, h); }
  return h;
};
