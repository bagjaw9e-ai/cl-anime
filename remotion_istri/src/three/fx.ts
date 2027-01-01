// Kabut atmosfer + cahaya samping berpola jendela + cuaca (variasi warna, debu, lumut) yang disuntikkan ke shader bawaan three.
import * as THREE from 'three';
import {ctex} from './tex';
import {rnd} from './geo';
import {waterNoise} from './tex';

// ---- kabut: menebal secara eksponensial menurut jarak sebenarnya + kabut tanah yang mengendap di bawah
const C = THREE.ShaderChunk as unknown as Record<string, string>;
C.fog_pars_vertex = '#ifdef USE_FOG\nvarying vec3 vFw;\n#endif\n';
C.fog_vertex = '#ifdef USE_FOG\nvFw = mvPosition.xyz * mat3(viewMatrix);\n#endif\n'; // vektor kamera → titik, di ruang dunia
C.fog_pars_fragment = `#ifdef USE_FOG
uniform vec3 fogColor; varying vec3 vFw; uniform float fogNear; uniform float fogFar;
float fogAmt() {
  float d = length(vFw), k = max(0.0, d - fogNear * 0.72) / max(0.001, fogFar - fogNear * 0.72);
  float f = 1.0 - exp(-pow(k, 1.5) * 1.95);
  float y0 = max(0.0, cameraPosition.y), y1 = max(0.0, cameraPosition.y + vFw.y), dy = y1 - y0; const float B = 2.3;
  float avg = abs(dy) < 0.02 ? exp(-B * y0) : (exp(-B * y0) - exp(-B * y1)) / (B * dy);
  float g = 1.0 - exp(-avg * max(0.0, d - fogNear * 0.85) * 0.42 * (6.0 / max(3.0, fogFar)));
  return 1.0 - (1.0 - f) * (1.0 - g * 0.72);
}
#endif
`;
C.fog_fragment = '#ifdef USE_FOG\ngl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogAmt());\n#endif\n';

// ---- pola jendela + bayangan daun yang diproyeksikan cahaya samping ke tembok & lantai (bukan ke tokoh)
// R = jendela (1 = tembus cahaya), G = daun (1 = tembus cahaya)
const cookieTex = () => ctex('kuki', 512, 512, (c, w, h) => {
  c.fillStyle = '#00FF00'; c.fillRect(0, 0, w, h); const id = c.getImageData(0, 0, w, h);
  const R = document.createElement('canvas'), L = document.createElement('canvas'); R.width = L.width = w; R.height = L.height = h; const r = R.getContext('2d')!, l = L.getContext('2d')!;
  r.fillStyle = '#000'; r.fillRect(0, 0, w, h); r.filter = 'blur(5px)'; r.fillStyle = '#fff';
  for (let k = 0; k < 2; k++) { const X = 40 + k * 226, W = 206, Y = 66, H = 380; for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) r.fillRect(X + i * (W / 2 + 4), Y + j * (H / 4 + 1), W / 2 - 8, H / 4 - 11); }
  l.fillStyle = '#fff'; l.fillRect(0, 0, w, h); l.fillStyle = '#000'; l.strokeStyle = '#000'; l.filter = 'blur(3.5px)';
  const branch = (x: number, y: number, a: number, len: number, sd: number) => { l.lineWidth = 5; l.beginPath(); l.moveTo(x, y); const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len; l.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + 14, y + Math.sin(a) * len * 0.5, ex, ey); l.stroke(); for (let i = 1; i < 15; i++) { const t = i / 15, px = x + (ex - x) * t, py = y + (ey - y) * t; const q = a + (i % 2 ? 1 : -1) * (0.7 + rnd(sd + i) * 0.6), R2 = 24 + rnd(sd + i * 3) * 22; l.save(); l.translate(px + Math.cos(q) * R2 * 0.7, py + Math.sin(q) * R2 * 0.7); l.rotate(q); l.beginPath(); l.ellipse(0, 0, R2 * 0.72, R2 * 0.27, 0, 0, 7); l.fill(); l.restore(); } };
  branch(-10, 40, 0.42, 300, 3); branch(w + 10, 90, 2.75, 260, 21); branch(-10, 250, 0.12, 170, 41); branch(w + 6, h - 60, 3.5, 190, 67); branch(w * 0.42, -10, 1.3, 150, 83);
  const a = r.getImageData(0, 0, w, h).data, b = l.getImageData(0, 0, w, h).data; for (let i = 0; i < a.length; i += 4) { id.data[i] = a[i]; id.data[i + 1] = b[i]; id.data[i + 2] = 0; id.data[i + 3] = 255; } c.putImageData(id, 0, 0);
}, {data: true});
// seragam bersama: diisi Stage tiap frame
export const SUN = {dir: {value: new THREE.Vector3(-0.8, 0.5, 0.3)}, col: {value: new THREE.Color('#FFE2B4')}, sky: {value: new THREE.Color('#DCE6EE')}, gnd: {value: new THREE.Color('#77809A')}, t: {value: 0}, lvl: {value: new THREE.Vector2(1, 1)}};
export const COOK = {tex: {value: null as THREE.Texture | null}, r: {value: new THREE.Vector3(1, 0, 0)}, u: {value: new THREE.Vector3(0, 1, 0)}, at: {value: new THREE.Vector3()}, s: {value: 4}, k: {value: 0}};
export const cookUniforms = () => { COOK.tex.value = COOK.tex.value ?? cookieTex(); return {ckT: COOK.tex, ckR: COOK.r, ckU: COOK.u, ckA: COOK.at, ckS: COOK.s, ckK: COOK.k, ckt: SUN.t}; };
export const COOK_GLSL = `uniform sampler2D ckT; uniform vec3 ckR; uniform vec3 ckU; uniform vec3 ckA; uniform float ckS; uniform float ckK; uniform float ckt;
float cookie(vec3 wp) { if (ckK <= 0.0) return 1.0; vec3 q = wp - ckA; vec2 c = vec2(dot(q, ckR), dot(q, ckU)) / ckS + 0.5; vec2 e = smoothstep(vec2(0.0), vec2(0.02), c) * smoothstep(vec2(0.0), vec2(0.02), 1.0 - c);
  float a = texture2D(ckT, c).r, b = texture2D(ckT, c + vec2(sin(ckt * 0.9 + c.y * 5.0), cos(ckt * 0.7 + c.x * 4.0)) * 0.006).g; return mix(1.0, a * mix(0.25, 1.0, b) * e.x * e.y, ckK); }`;
const LFB = C.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= cookie(vWP);');
// wx = [variasi warna antar benda, debu/noda di bagian bawah, lumut di sisi atas & dekat tanah]; box = UV otomatis dari ukuran nyata (meter per ulangan)
export type Wx = [number, number, number];
const NZ = {value: null as THREE.Texture | null};
export const inject = (m: THREE.Material, o: {wx?: Wx; box?: number; rot?: boolean; extra?: (s: THREE.WebGLProgramParametersWithUniforms) => void; key?: string}) => {
  const wx = new THREE.Vector3(...(o.wx ?? [0, 0, 0])); m.defines = {...(m.defines ?? {}), ...(o.box ? {BOXUV: 1} : {}), ...(o.rot ? {BOXROT: 1} : {})};
  m.onBeforeCompile = (s) => {
    NZ.value = NZ.value ?? waterNoise(); Object.assign(s.uniforms, cookUniforms(), {uWx: {value: wx}, wxN: NZ, uBox: {value: 1 / (o.box || 1)}});
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; varying float vId; uniform float uBox;`)
      .replace('#include <uv_vertex>', `#include <uv_vertex>
      { mat4 MM = modelMatrix;
      #ifdef USE_INSTANCING
      MM = modelMatrix * instanceMatrix;
      #endif
      vId = fract(sin(dot(MM[3].xyz, vec3(12.9898, 78.233, 37.719))) * 437.585);
      #ifdef BOXUV
      vec3 sc = vec3(length(MM[0].xyz), length(MM[1].xyz), length(MM[2].xyz)), P = position * sc, an = abs(normal); vec2 bu = an.y > max(an.x, an.z) ? P.xz : (an.x > an.z ? P.zy : P.xy);
      #ifdef BOXROT
      bu = bu.yx;
      #endif
      bu = bu * uBox + vec2(vId * 7.31, vId * 3.77);
      #ifdef USE_MAP
      vMapUv = bu;
      #endif
      #ifdef USE_NORMALMAP
      vNormalMapUv = bu;
      #endif
      #ifdef USE_ROUGHNESSMAP
      vRoughnessMapUv = bu;
      #endif
      #endif
      }`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      { vec4 wq = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
      wq = instanceMatrix * wq;
      #endif
      vWP = (modelMatrix * wq).xyz; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; varying float vId; uniform vec3 uWx; uniform sampler2D wxN;\n${COOK_GLSL}`)
      .replace('#include <lights_physical_fragment>', `
      if (uWx.x + uWx.y + uWx.z > 0.0) {
        vec3 wn = texture2D(wxN, vWP.xz * 0.43 + vWP.y * vec2(0.37, 0.61)).rgb, w2 = texture2D(wxN, vWP.zx * 2.7 + vWP.y * vec2(2.1, 1.7)).rgb; vec3 up = inverseTransformDirection(normal, viewMatrix);
        diffuseColor.rgb *= 1.0 + (vId - 0.5) * uWx.x * vec3(1.0, 0.86, 0.66) + (wn.r - 0.5) * uWx.x * 0.9;
        float dirt = smoothstep(0.34, 0.0, vWP.y + (wn.g - 0.5) * 0.5) * uWx.y + smoothstep(0.56, 0.74, wn.b) * uWx.y * 0.55; diffuseColor.rgb *= mix(vec3(1.0), vec3(0.60, 0.58, 0.52), clamp(dirt, 0.0, 1.0)); roughnessFactor = mix(roughnessFactor, 0.95, clamp(dirt, 0.0, 1.0) * 0.6);
        float ms = smoothstep(0.50, 0.78, wn.g * 0.55 + w2.r * 0.25 + up.y * 0.16 + smoothstep(0.5, 0.0, vWP.y) * 0.16 + (uWx.z - 0.5) * 0.36) * step(0.001, uWx.z);
        vec3 mc = mix(vec3(0.095, 0.145, 0.045), vec3(0.24, 0.31, 0.085), w2.g) * (0.75 + w2.b * 0.5); diffuseColor.rgb = mix(diffuseColor.rgb, mc, ms); roughnessFactor = mix(roughnessFactor, 1.0, ms); normal = normalize(normal + (viewMatrix * vec4((w2 - 0.5) * ms * 1.1, 0.0)).xyz);
      }
      #include <lights_physical_fragment>`)
      .replace('#include <lights_fragment_begin>', LFB);
    o.extra?.(s);
  };
  m.customProgramCacheKey = () => 'wx' + (o.key ?? '');
  return m;
};
