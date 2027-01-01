// Panggung: ThreeCanvas + kamera deterministik + cahaya + kabut + pipeline (cermin lantai → adegan HDR MSAA → bloom → grade/vignette).
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {ThreeCanvas} from '@remotion/three';
import {useFrame, useThree} from '@react-three/fiber';
import {useVideoConfig} from 'remotion';
import {PAL, SIZE} from './mats';
import {COOK, COOK_GLSL, cookUniforms, SUN} from './fx';
import {MIRROR} from './water';
import {waterNoise} from './tex';
import {rad, V3} from './geo';

export type Cam = {p: V3; at: V3; fov?: number; roll?: number; sx?: number; sy?: number; near?: number}; // sx/sy = geser gambar (px kanvas 1080x1920)
export type Light = {key?: {p: V3; c?: string; i?: number; at?: V3; span?: number; raw?: boolean; cookie?: number; cs?: number}; hemi?: {sky?: string; ground?: string; i?: number}; amb?: number; env?: number; pts?: Array<{p: V3; c?: string; i: number; d?: number; decay?: number; shadow?: boolean}>};
export type Look = {fog?: string; near?: number; far?: number; bg?: string; expo?: number; sat?: number; contrast?: number; vig?: number; bloom?: number; tint?: string; lift?: number; dof?: {d: number; r: number; k?: number}; ghost?: number; rays?: number; grain?: number}; // rays = tebal berkas cahaya; dof: fokus di jarak d, buram penuh di d±r

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); const qs = new THREE.Scene(); qs.add(quad); quad.frustumCulled = false; const qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsv = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const envScene = () => {
  const s = new THREE.Scene();
  const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 24), new THREE.ShaderMaterial({side: THREE.BackSide, vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'varying vec3 d; void main(){ float y = normalize(d).y; vec3 a = vec3(0.80,0.88,0.93), b = vec3(0.42,0.49,0.53), c = vec3(0.10,0.13,0.20); vec3 k = y > 0.0 ? mix(b, a, pow(y, 0.6)) : mix(b, c, pow(-y, 0.5)); gl_FragColor = vec4(k, 1.0); }'}));
  s.add(dome);
  const box = (x: number, y: number, z: number, w: number, h: number, c: string, i: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide})); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(-3, 6, 4, 4, 2.4, '#FFF4E2', 7); box(5, 3, 2, 1.4, 4, '#DDEBFF', 3.2); box(0, 5, -6, 6, 1.2, '#E9F2FF', 2.4);
  return s;
};
// langit berkabut: layar penuh di belakang semuanya, warna cakrawala = warna kabut supaya benda jauh benar-benar larut
const skyMat = new THREE.ShaderMaterial({depthTest: false, depthWrite: false, fog: false, uniforms: {hz: {value: new THREE.Color()}, sd: SUN.dir, sc: SUN.col, t: SUN.t},
  vertexShader: 'varying vec3 d; void main(){ gl_Position = vec4(position.xy, 0.9999, 1.0); vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); d = (v.xyz / v.w) * mat3(viewMatrix); }',
  fragmentShader: `varying vec3 d; uniform vec3 hz; uniform vec3 sd; uniform vec3 sc; uniform float t;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), f.x), f.y); }
  void main(){ vec3 D = normalize(d); float y = max(D.y, 0.0); vec3 c = mix(hz, hz * vec3(0.50, 0.60, 0.74), smoothstep(0.02, 0.75, y)); vec2 q = D.xz / (y + 0.35) * 1.6 + t * 0.012; float cl = n(q) * 0.55 + n(q * 2.3) * 0.3 + n(q * 5.1) * 0.15; c *= 1.0 + (cl - 0.5) * 0.34 * smoothstep(0.03, 0.35, y); float s = max(dot(D, sd), 0.0); c += sc * (pow(s, 5.0) * 0.16 + pow(s, 30.0) * 0.14); gl_FragColor = vec4(c, 1.0); }`});
const sky = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyMat); m.frustumCulled = false; m.renderOrder = -1000; return m; };
// arah cahaya kunci SELALU dari samping kamera (seperti matahari rendah): azimut nominal tempat dipertahankan, tapi dijepit 62°-112° dari arah kamera, tinggi 24°-34°
export const sideKey = (k: {p: V3; raw?: boolean}, cam: Cam): V3 => {
  const l = Math.hypot(...k.p) || 1; if (k.raw) return [k.p[0] / l, k.p[1] / l, k.p[2] / l];
  const az0 = Math.atan2(cam.p[0] - cam.at[0], cam.p[2] - cam.at[2]), az = Math.atan2(k.p[0], k.p[2]); let d = az - az0; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
  const A = (d >= 0 ? 1 : -1) * Math.min(rad(112), Math.max(rad(62), Math.abs(d))) + az0, el = Math.min(rad(34), Math.max(rad(24), Math.atan2(k.p[1], Math.hypot(k.p[0], k.p[2]))));
  return [Math.sin(A) * Math.cos(el), Math.sin(el), Math.cos(A) * Math.cos(el)];
};
const envCache = new WeakMap<THREE.WebGLRenderer, THREE.Texture>();

const Pipeline: React.FC<{cam: Cam; look: Look; mirror: number | null; env: number; frame: number}> = ({cam, look, mirror, env, frame}) => {
  const {gl, scene, camera, size} = useThree();
  const R = useMemo(() => {
    gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap; gl.toneMapping = THREE.NoToneMapping; gl.autoClear = true;
    const v = new THREE.Vector2(); gl.getDrawingBufferSize(v); const W = v.x, H = v.y;
    const o = {type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter} as const;
    const main = new THREE.WebGLRenderTarget(W, H, {...o, samples: 4, depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType)});
    const d1 = new THREE.WebGLRenderTarget(W >> 2, H >> 2, o), d2 = new THREE.WebGLRenderTarget(W >> 2, H >> 2, o);
    const mw = Math.round(W * 0.5), mh = Math.round(H * 0.5);
    const mir = new THREE.WebGLRenderTarget(mw, mh, {...o, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthTexture: new THREE.DepthTexture(mw, mh)});
    const b1 = new THREE.WebGLRenderTarget(W >> 2, H >> 2, o), b2 = new THREE.WebGLRenderTarget(W >> 2, H >> 2, o);
    const v1 = new THREE.WebGLRenderTarget(W >> 2, H >> 2, o), v2 = new THREE.WebGLRenderTarget(W >> 2, H >> 2, o);
    // berkas cahaya: melangkah dari kamera ke permukaan, menjumlah debu/kabut yang kena cahaya lewat pola jendela
    const vol = new THREE.ShaderMaterial({vertexShader: fsv, uniforms: {...cookUniforms(), dep: {value: main.depthTexture}, iv: {value: new THREE.Matrix4()}, cp: {value: new THREE.Vector3()}, wn: {value: waterNoise()}},
      fragmentShader: `varying vec2 u; uniform sampler2D dep; uniform mat4 iv; uniform vec3 cp; uniform sampler2D wn; ${COOK_GLSL}
      void main(){ vec4 w = iv * vec4(u * 2.0 - 1.0, texture2D(dep, u).x * 2.0 - 1.0, 1.0); vec3 D = w.xyz / w.w - cp; float L = length(D); D /= L; L = min(L, 12.0); float j = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))), s = 0.0;
        for (int i = 0; i < 18; i++) { vec3 q = cp + D * ((float(i) + j) / 18.0 * L); float dn = 0.55 + 0.9 * texture2D(wn, q.xz * 0.16 + vec2(q.y * 0.21 + ckt * 0.012, ckt * 0.008)).r; s += cookie(q) * dn * exp(-max(q.y, 0.0) * 0.22); } gl_FragColor = vec4(vec3(s * L / 18.0), 1.0); }`});
    const bright = new THREE.ShaderMaterial({vertexShader: fsv, uniforms: {a: {value: main.texture}}, fragmentShader: 'varying vec2 u; uniform sampler2D a; void main(){ vec3 c = min(texture2D(a, u).rgb, vec3(6.0)); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(0.92, 1.5, l), 1.0); }'});
    const blur = new THREE.ShaderMaterial({vertexShader: fsv, uniforms: {a: {value: b1.texture}, d: {value: new THREE.Vector2()}}, fragmentShader: 'varying vec2 u; uniform sampler2D a; uniform vec2 d; void main(){ vec3 s = vec3(0.0); float w = 0.0; for (int i = -7; i <= 7; i++) { float k = exp(-float(i*i) / 22.0); s += texture2D(a, u + d * float(i)).rgb * k; w += k; } gl_FragColor = vec4(s / w, 1.0); }'});
    // warna akhir ala film: eksposur → keseimbangan → kurva per kanal (kaki & bahu berbeda) → bayangan toska-navy, terang hangat → halasi → butiran halus → vignette
    const grade = new THREE.ShaderMaterial({vertexShader: fsv, uniforms: {a: {value: main.texture}, b: {value: b1.texture}, bl: {value: 0.5}, ex: {value: 1}, sat: {value: 1}, con: {value: 1}, vig: {value: 0.25}, tint: {value: new THREE.Color('#fff')}, lift: {value: 0}, dep: {value: main.depthTexture}, db: {value: d1.texture}, dof: {value: new THREE.Vector4(1, 1, 0, 0)}, nf: {value: new THREE.Vector2(0.1, 60)}, gh: {value: null as THREE.Texture | null}, ga: {value: 0}, vl: {value: v1.texture}, va: {value: 0}, sc: SUN.col, gr: {value: 0.02}, sd: {value: 0}},
      fragmentShader: `varying vec2 u; uniform sampler2D dep; uniform sampler2D db; uniform vec4 dof; uniform vec2 nf; uniform sampler2D a; uniform sampler2D b; uniform float bl; uniform float ex; uniform float sat; uniform float con; uniform float vig; uniform vec3 tint; uniform float lift; uniform sampler2D vl; uniform float va; uniform vec3 sc; uniform float gr; uniform float sd;
      vec3 toS(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      uniform sampler2D gh; uniform float ga;
      void main(){ vec3 c = texture2D(a, u).rgb; if (ga > 0.0) { vec4 q = texture2D(gh, u); c = mix(c, q.rgb / max(q.a, 0.001) * vec3(0.94, 1.03, 1.07) + vec3(0.02, 0.05, 0.06), q.a * ga); } if (dof.z > 0.0) { float z = texture2D(dep, u).x * 2.0 - 1.0; float dd = 2.0 * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); float q = smoothstep(0.12, 1.0, abs(dd - dof.x) / dof.y); c = mix(c, texture2D(db, u).rgb, q * dof.z); }
        float v0 = texture2D(vl, u).r * va; c = c * (1.0 - min(v0 * 0.35, 0.30)) + sc * v0;
        vec3 B = texture2D(b, u).rgb; c += B * bl + vec3(B.r * 0.9 + B.g * 0.35, B.g * 0.22, B.b * 0.05) * bl * 0.34;   // mekar + halasi jingga di tepi lampu
        c *= ex * tint;
        c = mix(c, 0.60 + 0.40 * (1.0 - exp(-(c - 0.60) / 0.40)), step(0.60, c));
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), cs = mx > 0.001 ? (mx - mn) / mx : 0.0; c = max(mix(vec3(l), c, sat * (1.0 + 0.20 * (1.0 - cs)) * mix(1.0, 0.90, smoothstep(0.65, 1.0, l))), 0.0);
        c = toS(c); c = mix(c, c * c * (3.0 - 2.0 * c), con); float m = dot(c, vec3(0.299, 0.587, 0.114));
        c.r = pow(c.r, 1.035); c.b = mix(c.b, pow(c.b, 0.94) * 0.965 + 0.012, 0.8);                                             // kurva kanal merah & biru dipisah
        c += vec3(-0.016, 0.006, 0.026) * pow(1.0 - m, 2.2); c *= mix(vec3(1.0), vec3(1.030, 1.004, 0.945), smoothstep(0.42, 0.95, m));   // split-tone
        c = c * (1.0 - lift) + lift * vec3(0.66, 0.74, 0.80);
        vec2 q = (u - 0.5) * vec2(0.92, 1.0); float v = smoothstep(0.34, 0.80, length(q)); c *= 1.0 - v * vig * vec3(1.0, 0.95, 0.86);
        float g = h(floor(gl_FragCoord.xy / 1.5) + sd * 17.0) + h(floor(gl_FragCoord.xy / 1.5) + sd * 31.0 + 7.0) - 1.0; c += g * gr * (0.35 + 0.65 * (1.0 - abs(m * 2.0 - 1.0)));
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }`});
    return {main, mir, b1, b2, d1, d2, v1, v2, vol, bright, blur, grade, W, H, vc: new THREE.PerspectiveCamera(), mirror: null as number | null, gh: null as THREE.WebGLRenderTarget | null, ghostA: 0};
  }, [gl, size.width, size.height]);
  if (!envCache.has(gl)) { const pg = new THREE.PMREMGenerator(gl); envCache.set(gl, pg.fromScene(envScene(), 0.035).texture); }
  scene.environment = envCache.get(gl)!; scene.environmentIntensity = env;
  // kamera
  const c = camera as THREE.PerspectiveCamera; c.position.set(...cam.p); c.fov = cam.fov ?? 30; c.near = (cam.near ?? 0.14) * +(process.env.REMOTION_NEAR ?? 1); c.far = 60; c.aspect = size.width / size.height;
  const dir = new THREE.Vector3(...cam.at).sub(c.position).normalize(); c.up.set(0, 1, 0).applyAxisAngle(dir, rad(cam.roll ?? 0)); c.lookAt(...cam.at);
  const ox = -((cam.sx ?? 0) * size.width) / 1080, oy = -((cam.sy ?? 0) * size.height) / 1920;
  if (ox || oy) c.setViewOffset(size.width, size.height, ox, oy, size.width, size.height); else c.clearViewOffset();
  c.updateProjectionMatrix(); c.updateMatrixWorld();
  SIZE.set(R.W, R.H); R.mirror = mirror; R.ghostA = look.ghost ?? 0;
  const g = R.grade.uniforms; g.bl.value = look.bloom ?? 0.45; g.ex.value = look.expo ?? 1; g.sat.value = look.sat ?? 1.06; g.con.value = look.contrast ?? 0.22; g.vig.value = look.vig ?? 0.3; g.tint.value.set(look.tint ?? '#ffffff'); g.lift.value = look.lift ?? 0.02; g.nf.value.set(c.near, c.far); g.dof.value.set(look.dof?.d ?? 1, look.dof?.r ?? 1, look.dof ? look.dof.k ?? 1 : 0, 0); const dof = !!look.dof; g.gr.value = look.grain ?? 0.016; g.sd.value = frame % 997; const rays = COOK.k.value > 0 ? (look.rays ?? 1) * 0.020 : 0; g.va.value = rays;
  skyMat.uniforms.hz.value.set(look.bg ?? look.fog ?? PAL.haze);
  useFrame(() => {
    const pass = (m: THREE.Material, t: THREE.WebGLRenderTarget | null) => { quad.material = m; gl.setRenderTarget(t); gl.render(qs, qc); };
    gl.shadowMap.autoUpdate = true;
    const mir = R.mirror;
    if (mir !== null) {
      const vc = R.vc;
      const mp = c.position.clone(); mp.y = 2 * mir - mp.y; const f = new THREE.Vector3(0, 0, -1).applyQuaternion(c.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion);
      vc.position.copy(mp); vc.up.set(up.x, -up.y, up.z); vc.lookAt(mp.x + f.x, mp.y - f.y, mp.z + f.z); vc.updateMatrixWorld();
      vc.projectionMatrix.copy(c.projectionMatrix); vc.projectionMatrix.elements[8] *= -1; // sumbu X gambar cermin terbalik → geseran lensa ikut dibalik
      vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert(); vc.matrixWorldInverse.copy(vc.matrixWorld).invert();
      const vp = new THREE.Matrix4().multiplyMatrices(vc.projectionMatrix, vc.matrixWorldInverse);
      MIRROR.inv.value.copy(vp).invert(); MIRROR.m.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(vp);
      gl.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -(mir - 0.004))];
      const vis: Array<[THREE.Object3D, boolean]> = []; MIRROR.hide.forEach((o) => { vis.push([o, o.visible]); o.visible = false; });
      MIRROR.on.value = 0; MIRROR.tex.value = null; MIRROR.depth.value = null;
      gl.setRenderTarget(R.mir); gl.clear(); gl.render(scene, vc);
      gl.clippingPlanes = []; vis.forEach(([o, b]) => { o.visible = b; });
      MIRROR.tex.value = R.mir.texture; MIRROR.depth.value = R.mir.depthTexture; MIRROR.on.value = 1; gl.shadowMap.autoUpdate = false;
    } else MIRROR.on.value = 0;
    gl.setRenderTarget(R.main); gl.clear(); gl.render(scene, c);
    // tokoh transparan: digambar pejal di lapisan 1 lalu ditumpuk dengan alpha (tidak ada bagian dalam yang tembus)
    R.grade.uniforms.ga.value = R.ghostA;
    if (R.ghostA > 0) { if (!R.gh) R.gh = new THREE.WebGLRenderTarget(R.W, R.H, {type: THREE.HalfFloatType, samples: 4}); const bg = scene.background; scene.background = null; gl.shadowMap.autoUpdate = false; scene.traverse((o) => { if ((o as THREE.Light).isLight) o.layers.enable(1); }); c.layers.set(1); const ca = gl.getClearAlpha(); gl.setClearAlpha(0); gl.setRenderTarget(R.gh); gl.clear(); gl.render(scene, c); gl.setClearAlpha(ca); c.layers.set(0); scene.background = bg; R.grade.uniforms.gh.value = R.gh.texture; }
    gl.shadowMap.autoUpdate = true;
    if (dof) { let src: THREE.Texture = R.main.texture; [1.1, 2.0].forEach((k) => { R.blur.uniforms.a.value = src; R.blur.uniforms.d.value.set(k / R.d1.width, 0); pass(R.blur, R.d2); R.blur.uniforms.a.value = R.d2.texture; R.blur.uniforms.d.value.set(0, k / R.d1.height); pass(R.blur, R.d1); src = R.d1.texture; }); }
    if (rays > 0) { const vp = new THREE.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); R.vol.uniforms.iv.value.copy(vp).invert(); R.vol.uniforms.cp.value.copy(c.position); pass(R.vol, R.v1); R.blur.uniforms.a.value = R.v1.texture; R.blur.uniforms.d.value.set(0.9 / R.v1.width, 0); pass(R.blur, R.v2); R.blur.uniforms.a.value = R.v2.texture; R.blur.uniforms.d.value.set(0, 0.9 / R.v1.height); pass(R.blur, R.v1); }
    pass(R.bright, R.b1);
    R.blur.uniforms.a.value = R.b1.texture; R.blur.uniforms.d.value.set(2.2 / R.b1.width, 0); pass(R.blur, R.b2);
    R.blur.uniforms.a.value = R.b2.texture; R.blur.uniforms.d.value.set(0, 2.2 / R.b1.height); pass(R.blur, R.b1);
    pass(R.grade, null);
  }, 1);
  return null;
};
// lantai/genangan pemantul mendaftar di sini supaya tidak ikut tergambar di pas cermin
export const NoMirror: React.FC<{children: React.ReactNode}> = ({children}) => <group ref={(o) => { if (o) MIRROR.hide.add(o); }}>{children}</group>;

// tokoh transparan; both = benda yang ikut di kedua lapisan (mis. chevron yang mengitari kepala)
export const Ghost: React.FC<{both?: boolean; children: React.ReactNode}> = ({both, children}) => { const r = useRef<THREE.Group>(null); useLayoutEffect(() => { r.current?.traverse((o) => { if (both) o.layers.enable(1); else o.layers.set(1); }); }); return <group ref={r}>{children}</group>; };

// imbangan cahaya baru: kunci samping kuat, pengisi diturunkan supaya bentuk terbaca (bayangan tetap navy, tidak hitam)
const KEY = 2.7, HEMI = 0.52, ENV = 0.66;
export const Stage: React.FC<{cam: Cam; cam0?: Cam; t?: number; frame?: number; light?: Light; look?: Look; mirror?: number | null; children: React.ReactNode}> = ({cam, cam0, t = 0, frame = 0, light = {}, look = {}, mirror = 0, children}) => {
  const {width, height} = useVideoConfig();
  const k = light.key ?? {p: [2, 5, 4] as V3}, at = k.at ?? [0, 0.6, 0], sp = k.span ?? 4, kc = k.c ?? '#FFF3E0';
  const tgt = useMemo(() => new THREE.Object3D(), []); tgt.position.set(...at); tgt.updateMatrixWorld(); const SK = useMemo(sky, []);
  const sd = sideKey(k, cam0 ?? cam), D = new THREE.Vector3(...sd), I = (k.i ?? 1.75) * KEY, hm = (light.hemi?.i ?? 1.05) * HEMI;
  SUN.dir.value.copy(D); SUN.col.value.set(kc).lerp(new THREE.Color('#FFD79A'), 0.55); SUN.sky.value.set(light.hemi?.sky ?? '#E8EEF2'); SUN.gnd.value.set(light.hemi?.ground ?? '#6B7590'); SUN.t.value = t; SUN.lvl.value.set(I / 3, hm);
  COOK.r.value.crossVectors(new THREE.Vector3(0, 1, 0), D).normalize(); COOK.u.value.crossVectors(D, COOK.r.value).normalize(); COOK.at.value.set(...at); COOK.s.value = k.cs ?? 5.2; COOK.k.value = k.cookie ?? (sp < 1.6 ? 0 : 0.74);
  return (
    <ThreeCanvas dpr={+(process.env.REMOTION_RES ?? 1)} width={width} height={height} gl={{antialias: false, preserveDrawingBuffer: true}} shadows flat linear={false}>
      <color attach="background" args={[look.bg ?? look.fog ?? PAL.haze]} />
      <fog attach="fog" args={[look.fog ?? PAL.haze, look.near ?? 3.5, look.far ?? 16]} />
      <primitive object={SK} />
      <hemisphereLight args={[light.hemi?.sky ?? '#E8EEF2', light.hemi?.ground ?? '#6B7590', hm]} />
      <ambientLight intensity={light.amb ?? 0.12} color="#DDE4EE" />
      <primitive object={tgt} />
      <directionalLight target={tgt} position={[at[0] + sd[0] * 9, at[1] + sd[1] * 9, at[2] + sd[2] * 9]} color={SUN.col.value.clone().lerp(new THREE.Color(kc), 0.45)} intensity={I} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
        shadow-camera-left={-sp} shadow-camera-right={sp} shadow-camera-top={sp} shadow-camera-bottom={-sp} shadow-camera-near={0.2} shadow-camera-far={24} shadow-bias={-0.0006} shadow-normalBias={0.02} shadow-radius={4} />
      {/* selalu 5 lampu titik supaya shader tidak dikompilasi ulang tiap ganti tempat */}
      {[0, 1, 2, 3, 4].map((i) => light.pts?.[i] ?? {p: [0, -50, 0] as V3, i: 0, d: 1, c: '#000000', decay: 1.6}).map((l, i) => <pointLight key={i} position={l.p} color={l.c ?? '#FFC774'} intensity={l.i} distance={l.d ?? 5} decay={l.decay ?? 1.6} />)}
      {children}
      <Pipeline cam={cam} look={look} mirror={mirror} env={(light.env ?? 0.55) * ENV} frame={frame} />
    </ThreeCanvas>
  );
};
