// Pantulan lantai (kamera cermin → RT bermipmap) dan air tergenang ala referensi detik 35: riak cincin, tepi busa, warna toska.
import * as THREE from 'three';
import {waterNoise} from './tex';
import {cookUniforms, COOK_GLSL, inject, SUN} from './fx';
import type {Surf} from './surface';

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
// lantai basah: batu prosedural bernormal-map + genangan di bagian rendah (pantulan tajam, permukaan air rata) + batu lembap di sela-selanya (pantulan pecah mengikuti normal map)
const fcache = new Map<string, THREE.MeshStandardMaterial>();
export const wetFloor = (map: Surf | THREE.Texture | null, color: string, o: {wet?: number; rough?: number; patch?: number; tint?: string} = {}) => {
  const sf = map && 'nrm' in map ? map : null, tx = sf ? sf.map : (map as THREE.Texture | null); const key = [tx?.uuid, color, o.wet, o.rough, o.patch, o.tint].join('|');
  let m = fcache.get(key); if (m) return m;
  m = new THREE.MeshStandardMaterial({color, map: tx, normalMap: sf?.nrm ?? null, roughnessMap: sf?.rgh ?? null, roughness: sf ? 1 : 0.55, envMapIntensity: 0.5}); m.normalScale.setScalar(1.15);
  const wet = o.wet ?? 0.75, ro = o.rough ?? 1, pt = o.patch ?? 0.45; const tint = new THREE.Color(o.tint ?? '#E4E9F2');
  inject(m, {wx: [0.16, 0, 0], key: 'wet', extra: (s) => {
    Object.assign(s.uniforms, reflUniforms(), {uWet: {value: wet}, uRough: {value: ro}, uPatch: {value: pt}, uTint: {value: tint}});
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uWet; uniform float uRough; uniform float uPatch; uniform vec3 uTint;\n${reflGLSL}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      vec3 n1 = texture2D(rNoise, vWP.xz * 0.27 + 0.11).rgb - 0.5, n2 = texture2D(rNoise, vWP.xz * 1.9 + 0.37).rgb - 0.5;
      float pl = n1.z + n2.z * 0.20 + (uWet - 0.72) * 0.22; float pud = smoothstep(0.015, 0.055, pl) * smoothstep(0.30, 0.55, uWet), rim = smoothstep(0.0, 0.018, pl) * (1.0 - smoothstep(0.03, 0.075, pl)) * smoothstep(0.30, 0.55, uWet);
      normal = normalize(mix(normal, nonPerturbedNormal, pud * 0.93));`)
      .replace('#include <lights_fragment_begin>', `{ float dk = mix(1.0, 0.70, max(pud, uWet * 0.45)); material.diffuseColor *= dk * (1.0 - rim * 0.16); material.roughness = max(0.05, mix(material.roughness * mix(1.0, 0.72, uWet), 0.09, pud)); }\n#include <lights_fragment_begin>`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
      if (rOn > 0.5) {
        vec3 V = normalize(cameraPosition - vWP); float ct = clamp(V.y, 0.0, 1.0); vec3 Nw = inverseTransformDirection(normal, viewMatrix);
        vec2 wob = Nw.xz * mix(0.085, 0.030, pud) * mix(0.5, 1.3, 1.0 - ct) + (n1.xy * 0.005 + n2.xy * 0.003);
        vec3 rf = reflAt(vWP, uRough * mix(1.35, 0.30, pud), wob);
        float cov = mix(mix(0.86, 0.50, uPatch), 1.0, pud); float fr = mix(mix(0.22, 0.36, pud), 1.0, pow(1.0 - ct, mix(2.5, 2.0, pud))) * uWet * cov;
        gl_FragColor.rgb = mix(gl_FragColor.rgb, rf * uTint, clamp(fr, 0.0, 0.92)) + rim * 0.030;
      }`);
  }});
  fcache.set(key, m); return m;
};
// genangan: posisi mesh datar; bentuk = superelips bergelombang di uv; t = detik
export const puddleMat = () => { const m = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, fog: true,
  uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {t: {value: 0}, c1: {value: new THREE.Color('#3E7F98')}, c2: {value: new THREE.Color('#8FB9BF')}, grow: {value: 1}, seed: {value: 0}, warm: {value: new THREE.Color('#FFC266')}, wp: {value: new THREE.Vector4(0, 0, 0, 0)}, edge: {value: 0.0}, dens: {value: 2.2}, refl: {value: 0.62}, alpha: {value: 0.94}}]),
  vertexShader: `varying vec2 vU; varying vec3 vWP;\n#include <common>\n#include <fog_pars_vertex>\nvoid main(){ vU = uv; vec4 w = modelMatrix * vec4(position,1.0); vWP = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}`,
  fragmentShader: `varying vec2 vU; varying vec3 vWP; uniform float t; uniform vec3 c1; uniform vec3 c2; uniform float grow; uniform float seed; uniform float dens; uniform float refl; uniform float alpha; uniform vec3 sunD; uniform vec3 sunC; uniform vec2 lvl;
  #include <common>\n#include <fog_pars_fragment>\n${reflGLSL}
${COOK_GLSL}
  float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  // riak cincin: xy = kemiringan (jadi normal map air), z = puncak gelombang
  vec3 rings(vec2 p, float sc, float sp, float sd){ vec2 q = p * sc; vec2 id = floor(q); vec3 a = vec3(0.0);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = id + vec2(float(x), float(y)); float r0 = h21(c + sd); float tt = t * sp * (0.7 + r0 * 0.6) + r0 * 7.0, ph = fract(tt), ep = floor(tt);
      vec2 o = vec2(h21(c + ep * 3.1 + sd), h21(c * 1.7 + ep * 5.3 + sd)), dv = q - c - o; float d = length(dv) + 1e-4, R = ph * (0.35 + 0.55 * h21(c + 9.0)), am = (1.0 - ph) * (1.0 - ph);
      for (int k = 0; k < 2; k++) { float w = 0.060 + 0.045 * ph, X = (d - R * (k == 0 ? 1.0 : 0.55)) / w; if (abs(X) < 1.0) { float z = 1.0 - X * X, g = k == 0 ? 1.0 : 0.5; a.xy += dv / d * (-4.0 * X * z) * am * g; a.z += z * z * am * g; } } }
    return a; }
  void main(){
    vec2 p = vU * 2.0 - 1.0; float an = atan(p.y, p.x); vec3 nn = texture2D(rNoise, vWP.xz * 0.42 + seed).rgb;
    float wv = 0.045 * sin(an * 5.0 + seed) + 0.03 * sin(an * 11.0 + seed * 2.0 + t * 0.5) + (nn.x - 0.5) * 0.20;
    float sd = pow(pow(abs(p.x), 3.0) + pow(abs(p.y), 3.0), 1.0 / 3.0); float R = grow * (0.86 + wv);
    float e = R - sd; if (e < 0.0) discard;
    float foam = smoothstep(0.030, 0.008, e), inner = smoothstep(0.0, 0.32, e), men = smoothstep(0.075, 0.02, e);
    vec3 V = normalize(cameraPosition - vWP);
    vec3 n2 = texture2D(rNoise, vWP.xz * 1.3 + vec2(t * 0.04, -t * 0.03)).rgb - 0.5, n3 = texture2D(rNoise, vWP.xz * 3.9 - vec2(t * 0.05, t * 0.04)).rgb - 0.5;
    vec3 r1 = rings(vWP.xz, dens, 0.55, 1.0), r2 = rings(vWP.xz + 3.3, dens * 2.1, 0.8, 5.0);
    vec3 N = normalize(vec3(r1.xy * 0.20 + r2.xy * 0.13 + n2.xy * 0.24 + n3.xy * 0.12, 1.0).xzy); float ct = clamp(dot(N, V), 0.0, 1.0);
    vec3 rf = reflAt(vWP, 0.16, N.xz * 0.085);
    vec3 base = mix(c2, c1, clamp(inner * 0.80 + (nn.y - 0.5) * 0.5 + 0.1, 0.0, 1.0)); base *= 0.86 + 0.34 * cookie(vWP) * lvl.x;
    float F = clamp(refl * mix(0.50, 1.55, pow(1.0 - ct, 2.2)), 0.0, 0.92) * rOn;
    vec3 col = mix(base, rf * vec3(0.94, 1.0, 1.02), F);
    col += base * (N.x * sunD.x + N.z * sunD.z) * 0.85;                       // sisi riak yang menghadap cahaya lebih terang
    float sp1 = pow(max(dot(N, normalize(V + sunD)), 0.0), 240.0); col += sunC * sp1 * 2.6 * cookie(vWP);
    col = mix(col, vec3(0.86, 0.93, 0.93), clamp(r1.z + r2.z * 0.6, 0.0, 1.0) * 0.26);
    col = mix(col, col * 0.78, men * (1.0 - foam)); col = mix(col, vec3(0.92, 0.95, 0.94), foam * 0.72);
    gl_FragColor = vec4(col, alpha * smoothstep(0.0, 0.008, e));
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`,
}); Object.assign(m.uniforms, reflUniforms(), cookUniforms(), {sunD: SUN.dir, sunC: SUN.col, lvl: SUN.lvl}); return m; };
// air mengalir (selokan/penampang): garis putih memanjang yang bergerak
export const flowMat = (o: {c1?: string; c2?: string; sc?: [number, number]; sp?: number; alpha?: number} = {}) => new THREE.ShaderMaterial({
  transparent: (o.alpha ?? 1) < 1, fog: true,
  uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {t: {value: 0}, c1: {value: new THREE.Color(o.c1 ?? '#3FB2D2')}, c2: {value: new THREE.Color(o.c2 ?? '#7FD8E8')}, sc: {value: new THREE.Vector2(...(o.sc ?? [5, 1.2]))}, sp: {value: o.sp ?? 0.9}, alpha: {value: o.alpha ?? 1}}]),
  vertexShader: `varying vec2 vU;\n#include <common>\n#include <fog_pars_vertex>\nvoid main(){ vU = uv; vec4 mvPosition = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}`,
  fragmentShader: `varying vec2 vU; uniform float t; uniform vec3 c1; uniform vec3 c2; uniform vec2 sc; uniform float sp; uniform float alpha;
  #include <common>\n#include <fog_pars_fragment>
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), f.x), f.y); }
  float ht(vec2 u){ float a = n(u * vec2(1.6, 1.0) + n(u * 1.3) * 1.2); float b = n(u * vec2(5.0, 1.7) + a * 2.0 + vec2(0.0, t * sp * 0.6)); return a * 0.55 + b * 0.45; }
  void main(){ vec2 u = vU * sc; u.y += t * sp; const float E = 0.05; float a = ht(u), dx = (ht(u + vec2(E, 0.0)) - a) / E, dy = (ht(u + vec2(0.0, E)) - a) / E; vec3 N = normalize(vec3(-dx * 0.55, -dy * 0.38, 1.0));
    float b = n(u * vec2(5.0, 1.7) + a * 2.0 + vec2(0.0, t * sp * 0.6)); vec3 L = normalize(vec3(-0.55, 0.62, 0.56)); float df = dot(N, L), sp1 = pow(max(dot(N, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 42.0);
    vec3 col = mix(c1, c2, a) * (0.50 + 0.78 * max(df, 0.0)); col += vec3(0.92, 0.98, 1.0) * sp1 * 0.85; col = mix(col, vec3(0.95, 0.99, 1.0), smoothstep(0.72, 0.84, b) * 0.55); gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`,
});
