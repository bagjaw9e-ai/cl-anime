// Pantulan lantai (kamera cermin → RT bermipmap) dan air tergenang ala referensi detik 35: riak cincin, tepi busa, warna toska.
import * as THREE from 'three';
import {waterNoise} from './tex';

export const MIRROR = {tex: {value: null as THREE.Texture | null}, depth: {value: null as THREE.Texture | null}, m: {value: new THREE.Matrix4()}, inv: {value: new THREE.Matrix4()}, on: {value: 0}, hide: new Set<THREE.Object3D>()};
const NOISE = {value: null as THREE.Texture | null};
const reflGLSL = `
uniform sampler2D rTex; uniform sampler2D rDep; uniform mat4 rMat; uniform mat4 rInv; uniform float rOn; uniform sampler2D rNoise;
vec3 reflAt(vec3 wp, float rough, vec2 wob) {
  vec4 q = rMat * vec4(wp, 1.0); vec2 u = q.xy / q.w + wob;
  float dz = texture2D(rDep, u).x;
  vec4 w = rInv * vec4(u * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0); float h = dz > 0.9999 ? 2.5 : clamp(w.y / w.w, 0.0, 2.5);
  float B = rough * (0.0025 + 0.020 * h);           // makin tinggi bendanya, makin buram pantulannya
  vec3 s = vec3(0.0); float tw = 0.0;
  float lod = clamp(log2(B * 900.0 * 0.55 + 1.0), 0.0, 5.0);
  for (int i = 0; i < 9; i++) { float o = float(i) / 4.0 - 1.0; float k = exp(-o * o * 1.6); float jx = fract(sin(float(i) * 12.9) * 437.5) - 0.5;
    s += min(textureLod(rTex, u + vec2(jx * B * 0.55, o * B), lod).rgb, vec3(3.0)) * k; tw += k; }
  return s / tw;
}`;
export const reflUniforms = () => { NOISE.value = NOISE.value ?? waterNoise(); return {rTex: MIRROR.tex, rDep: MIRROR.depth, rMat: MIRROR.m, rInv: MIRROR.inv, rOn: MIRROR.on, rNoise: NOISE}; };
// lantai basah: MeshStandard + pantulan buram. wet = kekuatan 0..1, rough = keburaman
const fcache = new Map<string, THREE.MeshStandardMaterial>();
export const wetFloor = (map: THREE.Texture | null, color: string, o: {wet?: number; rough?: number; patch?: number; tint?: string} = {}) => {
  const key = [map?.uuid, color, o.wet, o.rough, o.patch, o.tint].join('|');
  let m = fcache.get(key); if (m) return m;
  m = new THREE.MeshStandardMaterial({color, map, roughness: 0.55, envMapIntensity: 0.55});
  const wet = o.wet ?? 0.75, ro = o.rough ?? 1, pt = o.patch ?? 0.45; const tint = new THREE.Color(o.tint ?? '#E4E9F2');
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, reflUniforms(), {uWet: {value: wet}, uRough: {value: ro}, uPatch: {value: pt}, uTint: {value: tint}});
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(position, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uWet; uniform float uRough; uniform float uPatch; uniform vec3 uTint;\n${reflGLSL}`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
      if (rOn > 0.5) {
        vec3 V = normalize(cameraPosition - vWP); float ct = clamp(V.y, 0.0, 1.0);
        vec3 n1 = texture2D(rNoise, vWP.xz * 0.33).rgb - 0.5, n2 = texture2D(rNoise, vWP.xz * 1.9 + 0.37).rgb - 0.5;
        vec2 wob = (n1.xy * 0.010 + n2.xy * 0.006) * mix(0.6, 1.4, 1.0 - ct);
        vec3 rf = reflAt(vWP, uRough, wob);
        float pud = mix(1.0, smoothstep(-0.16, 0.14, n1.z + n2.z * 0.22), uPatch);
        float fr = mix(0.30, 1.0, pow(1.0 - ct, 2.2)) * uWet * pud;
        gl_FragColor.rgb = mix(gl_FragColor.rgb * mix(1.0, 0.86, pud * uWet), rf * uTint, clamp(fr, 0.0, 0.92));
      }`);
  };
  m.customProgramCacheKey = () => 'wet'; // seragam: nilai lewat uniform
  fcache.set(key, m); return m;
};
// genangan: posisi mesh datar; bentuk = superelips bergelombang di uv; t = detik
export const puddleMat = () => { const m = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, fog: true,
  uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {t: {value: 0}, c1: {value: new THREE.Color('#3E7F98')}, c2: {value: new THREE.Color('#8FB9BF')}, grow: {value: 1}, seed: {value: 0}, warm: {value: new THREE.Color('#FFC266')}, wp: {value: new THREE.Vector4(0, 0, 0, 0)}, edge: {value: 0.0}, dens: {value: 2.2}, refl: {value: 0.45}, alpha: {value: 0.94}}]),
  vertexShader: `varying vec2 vU; varying vec3 vWP;\n#include <common>\n#include <fog_pars_vertex>\nvoid main(){ vU = uv; vec4 w = modelMatrix * vec4(position,1.0); vWP = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}`,
  fragmentShader: `varying vec2 vU; varying vec3 vWP; uniform float t; uniform vec3 c1; uniform vec3 c2; uniform float grow; uniform float seed; uniform float dens; uniform float refl; uniform float alpha;
  #include <common>\n#include <fog_pars_fragment>\n${reflGLSL}
  float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float rings(vec2 p, float sc, float sp, float sd){ vec2 q = p * sc; vec2 id = floor(q); float a = 0.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = id + vec2(float(x), float(y)); float r0 = h21(c + sd); float ph = fract(t * sp * (0.7 + r0 * 0.6) + r0 * 7.0); float ep = floor(t * sp * (0.7 + r0 * 0.6) + r0 * 7.0);
      vec2 o = vec2(h21(c + ep * 3.1 + sd), h21(c * 1.7 + ep * 5.3 + sd)); float d = length(q - c - o); float R = ph * (0.35 + 0.55 * h21(c + 9.0)); float w = 0.045 + 0.03 * ph;
      a += smoothstep(w, 0.0, abs(d - R)) * (1.0 - ph) * 0.8 + smoothstep(w * 0.8, 0.0, abs(d - R * 0.55)) * (1.0 - ph) * 0.35; }
    return a; }
  void main(){
    vec2 p = vU * 2.0 - 1.0; float an = atan(p.y, p.x); vec3 nn = texture2D(rNoise, vWP.xz * 0.42 + seed).rgb;
    float wv = 0.045 * sin(an * 5.0 + seed) + 0.03 * sin(an * 11.0 + seed * 2.0 + t * 0.5) + (nn.x - 0.5) * 0.20;
    float sd = pow(pow(abs(p.x), 3.0) + pow(abs(p.y), 3.0), 1.0 / 3.0); float R = grow * (0.86 + wv);
    float e = R - sd; if (e < 0.0) discard;
    float foam = smoothstep(0.030, 0.008, e) ; float inner = smoothstep(0.0, 0.32, e);
    vec3 V = normalize(cameraPosition - vWP); float ct = clamp(V.y, 0.0, 1.0);
    vec3 n2 = texture2D(rNoise, vWP.xz * 1.3 + vec2(t * 0.04, -t * 0.03)).rgb - 0.5;
    vec3 rf = reflAt(vWP, 0.8, n2.xy * 0.022);
    vec3 col = mix(c2, c1, clamp(inner * 0.75 + (nn.y - 0.5) * 0.5, 0.0, 1.0));
    col = mix(col, rf, clamp(refl * mix(0.35, 1.25, pow(1.0 - ct, 2.0)), 0.0, 0.85) * rOn);
    float r = rings(vWP.xz, dens, 0.55, 1.0) + rings(vWP.xz + 3.3, dens * 2.1, 0.8, 5.0) * 0.6;
    col = mix(col, vec3(0.86, 0.93, 0.93), clamp(r, 0.0, 1.0) * 0.55);
    col = mix(col, vec3(0.92, 0.95, 0.94), foam * 0.9);
    gl_FragColor = vec4(col, alpha * smoothstep(0.0, 0.008, e));
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`,
}); Object.assign(m.uniforms, reflUniforms()); return m; };
// air mengalir (selokan/penampang): garis putih memanjang yang bergerak
export const flowMat = (o: {c1?: string; c2?: string; sc?: [number, number]; sp?: number; alpha?: number} = {}) => new THREE.ShaderMaterial({
  transparent: (o.alpha ?? 1) < 1, fog: true,
  uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {t: {value: 0}, c1: {value: new THREE.Color(o.c1 ?? '#3FB2D2')}, c2: {value: new THREE.Color(o.c2 ?? '#7FD8E8')}, sc: {value: new THREE.Vector2(...(o.sc ?? [5, 1.2]))}, sp: {value: o.sp ?? 0.9}, alpha: {value: o.alpha ?? 1}}]),
  vertexShader: `varying vec2 vU;\n#include <common>\n#include <fog_pars_vertex>\nvoid main(){ vU = uv; vec4 mvPosition = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}`,
  fragmentShader: `varying vec2 vU; uniform float t; uniform vec3 c1; uniform vec3 c2; uniform vec2 sc; uniform float sp; uniform float alpha;
  #include <common>\n#include <fog_pars_fragment>
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), f.x), f.y); }
  void main(){ vec2 u = vU * sc; u.y += t * sp; float a = n(u * vec2(1.6, 1.0) + n(u * 1.3) * 1.2); float b = n(u * vec2(5.0, 1.7) + a * 2.0 + vec2(0.0, t * sp * 0.6));
    vec3 col = mix(c1, c2, a); col = mix(col, vec3(0.95, 0.99, 1.0), smoothstep(0.70, 0.80, b) * 0.85); gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`,
});
