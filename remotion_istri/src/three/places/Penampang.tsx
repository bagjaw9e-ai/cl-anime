// PENAMPANG tembok: irisan samping. Kiri = sisi dapur (lapisan cat putih tipis), tengah = plester + bata retak, air toska mengalir di dalam retakan.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {G, mg, rnd} from '../geo';
import {glow, mat, PAL} from '../mats';
import {Gr, T} from '../T';
import {blotch, ctex, mul} from '../tex';
import {flowMat, wetFloor} from '../water';
import {tileTex} from '../tex';
import {NoMirror} from '../Stage';
import {floorGeo} from './House';
import {Frame, Rain, Window} from '../props/items';
import {stone} from '../surface';
import {inject} from '../fx';
import {Garden, Tuft} from '../garden';
import {wallTex} from '../tex';
import {Wall} from '../build';
import {dampTex} from '../props/extra';

const HY = 2.6, X0 = -0.16, X1 = 0.62; // tinggi irisan; muka plester kiri & sisi kanan bata
const brickSec = () => ctex('irisan', 1024, 2048, (c, w, h) => {
  c.fillStyle = '#A79F95'; c.fillRect(0, 0, w, h); const bh = 176, g = 26; let s = 5;
  for (let y = 0, r = 0; y < h; y += bh + g, r++) for (let x = r % 2 ? -260 : -20; x < w; x += 470) { s++; c.fillStyle = mul(['#A65B44', '#9A513D', '#B06650', '#8F4A3A'][s % 4], 0.92 + rnd(s) * 0.16); c.beginPath(); const X = x + g, Y = y + g / 2, W = 470 - g, H = bh; c.moveTo(X + 8, Y); for (let q = 0; q <= 10; q++) c.lineTo(X + (W * q) / 10, Y + rnd(s * 3 + q) * 7); for (let q = 0; q <= 4; q++) c.lineTo(X + W - rnd(s * 7 + q) * 7, Y + (H * q) / 4); for (let q = 10; q >= 0; q--) c.lineTo(X + (W * q) / 10, Y + H - rnd(s * 11 + q) * 7); c.closePath(); c.fill(); for (let q = 0; q < 70; q++) { c.fillStyle = q % 2 ? 'rgba(255,225,205,0.16)' : 'rgba(50,18,14,0.20)'; const rr = 3 + rnd(s * q) * 9; c.beginPath(); c.ellipse(X + rnd(s + q * 3) * W, Y + rnd(s + q * 5) * H, rr * 1.5, rr, rnd(q) * 3, 0, 7); c.fill(); } }
  for (let i = 0; i < 22; i++) blotch(c, w * (0.30 + rnd(i * 5) * 0.3), rnd(i * 9) * h, 130, '#35566A', 0.34, i * 13, 7);
});
const crackPts = () => { const L: Array<[number, number]> = []; for (let i = 0; i <= 26; i++) L.push([0.16 + Math.sin(i * 1.9) * 0.045 + (rnd(i * 7) - 0.5) * 0.09, HY - (HY * i) / 26]); return L; };
const crackW = (i: number) => 0.034 + rnd(i * 5 + 1) * 0.045;
const edgeAt = (y: number, k: 1 | -1) => { const P = crackPts(), u = ((HY - y) / HY) * 26, i = Math.max(0, Math.min(25, Math.floor(u))), f = Math.min(1, Math.max(0, u - i)); const e = (j: number) => P[j][0] + k * crackW(k > 0 ? j + 40 : j); return e(i) + (e(i + 1) - e(i)) * f; };
const crackGeo = () => mg('retakq', () => { const pos: number[] = [], uv: number[] = [], idx: number[] = []; const n = 130; for (let j = 0; j <= n; j++) { const y = (HY * j) / n, l = edgeAt(y, -1) - 0.012, r = edgeAt(y, 1) + 0.012; pos.push(l, y, 0, r, y, 0); uv.push(l * 1.1, y / 1.3, r * 1.1, y / 1.3); if (j < n) { const q = j * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; });
// bata nyata: setiap bata dipotong mengikuti tepi retakan, tepi gompal, kedalaman & warna acak; air terlihat mengalir di celahnya
const BH = 0.074, GP = 0.014, BW = 0.235;
const bricks3d = () => mg('bata3d', () => { const P: number[] = [], N: number[] = [], C: number[] = [], U: number[] = []; let s = 11; const inY = [1.62, 1.16, 0.72];
  const piece = (x0: (y: number) => number, x1: (y: number) => number, y0: number, y1: number) => { s++; if (Math.min(x1(y0) - x0(y0), x1((y0 + y1) / 2) - x0((y0 + y1) / 2), x1(y1) - x0(y1)) < 0.014) return; const m = 7, L: Array<[number, number]> = []; const j = (k: number) => (rnd(s * 13 + k) - 0.5) * 0.0042 - (rnd(s * 29 + k) > 0.9 ? 0.006 : 0);
    const wN = 6; for (let i = 0; i <= wN; i++) L.push([x0(y0) + ((x1(y0) - x0(y0)) * i) / wN, y0 - j(i)]); for (let i = 1; i <= m; i++) { const y = y0 + ((y1 - y0) * i) / m; L.push([x1(y) + j(i + 20), y]); } for (let i = 1; i <= wN; i++) L.push([x1(y1) + ((x0(y1) - x1(y1)) * i) / wN, y1 + j(i + 40)]); for (let i = 1; i < m; i++) { const y = y1 + ((y0 - y1) * i) / m; L.push([x0(y) - j(i + 60), y]); }
    const sh = new THREE.Shape(); L.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, {depth: 0.045, bevelEnabled: true, bevelSize: 0.0035, bevelThickness: 0.005, bevelSegments: 2, curveSegments: 1}); const z = -0.04 + (rnd(s * 7) - 0.5) * 0.012, c = new THREE.Color(['#FFFFFF', '#E3C2B4', '#FFE0CB', '#C9A398', '#F2D2BE'][Math.floor(rnd(s * 3) * 5)]).multiplyScalar(0.72 + rnd(s * 5) * 0.42); const a = g.getAttribute('position'), n = g.getAttribute('normal'); for (let i = 0; i < a.count; i++) { P.push(a.getX(i), a.getY(i), a.getZ(i) + z); N.push(n.getX(i), n.getY(i), n.getZ(i)); C.push(c.r, c.g, c.b); U.push((Math.abs(n.getX(i)) > 0.6 ? a.getZ(i) : a.getX(i)) / 0.3 + rnd(s) * 5, (Math.abs(n.getY(i)) > 0.6 ? a.getZ(i) : a.getY(i)) / 0.3 + rnd(s * 2) * 5); } };
  for (let r = 0; r * (BH + GP) < HY; r++) { const y0 = r * (BH + GP) + GP / 2, y1 = Math.min(HY, y0 + BH), mid = (y0 + y1) / 2; const br = inY.some((y) => Math.abs(y - 0.02 - mid) < 0.045); for (let x = X0 + 0.055 - (r % 2 ? BW * 0.55 : 0); x < X1; x += BW + GP) { const a = Math.max(x, X0 + 0.055), b2 = Math.min(x + BW, X1); if (b2 - a < 0.03) continue; const L = (y: number) => Math.min(b2, edgeAt(y, -1)), R = (y: number) => Math.max(a, edgeAt(y, 1)); if (a < edgeAt(mid, -1) && !br) piece(() => a, L, y0, y1); if (b2 > edgeAt(mid, 1)) piece(R, () => b2, y0, y1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); return g; });
// cabang retakan ke arah cat pada ketinggian y
const branchGeo = (y: number, k: number) => mg(`cab${y}|${k}`, () => { const s = new THREE.Shape(); const n = 7; const top: Array<[number, number]> = [], bot: Array<[number, number]> = []; for (let i = 0; i <= n; i++) { const t = i / n, x = 0.16 + (X0 - 0.16) * t, q = y + (rnd(i * 3 + k) - 0.5) * 0.08 - t * 0.06; top.push([x, q + 0.02 + rnd(i + k) * 0.02]); bot.push([x, q - 0.02 - rnd(i * 2 + k) * 0.02]); } top.forEach(([x, q], i) => (i ? s.lineTo(x, q) : s.moveTo(x, q))); bot.reverse().forEach(([x, q]) => s.lineTo(x, q)); const g = new THREE.ShapeGeometry(s); const a = g.getAttribute('position'), u = g.getAttribute('uv') as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) u.setXY(i, a.getY(i) * 1.4, a.getX(i) * 1.6); return g; });
// lapisan plester tipis di belakang cat, tepinya bergerigi
const plesterGeo = () => mg('plesterp', () => { const g = new THREE.BoxGeometry(0.055, HY, 0.05, 4, 90, 2), a = g.getAttribute('position') as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i); a.setXYZ(i, x + X0 + 0.0275 + (x > 0 ? (rnd(Math.round((y + 9) * 97)) - 0.5) * 0.011 : 0), y + HY / 2, z - 0.022 + (z > 0 ? (rnd(Math.round((y + 9) * 61) + Math.round(x * 900)) - 0.5) * 0.006 : 0)); } g.computeVertexNormals(); return g; });
let BM: THREE.Material | null = null; const brickMat = () => { if (BM) return BM; const sf = stone('batap', '#B0664C', {seed: 33, moss: -0.3, size: 0.3}); const m = new THREE.MeshStandardMaterial({map: sf.map, normalMap: sf.nrm, roughnessMap: sf.rgh, vertexColors: true, envMapIntensity: 0.35}); m.normalScale.setScalar(1.3); inject(m, {wx: [0.1, 0.5, 0.18]}); BM = m; return m; };
export const Penampang: React.FC<{t: number; bulge?: number; crack?: number; paint?: number; photo?: boolean; dep?: number; leak?: number}> = ({t, bulge = 0, crack = 0, photo = false, dep = 2.4, leak = 0}) => {
  const f1 = useMemo(() => flowMat({sc: [7, 1.5], sp: 0.55}), []), f2 = useMemo(() => flowMat({sc: [5, 2.2], sp: 0.22, c1: '#48B9D6', c2: '#9BE4F0'}), []); f1.uniforms.t.value = t; f2.uniforms.t.value = t;
  const pX = (y: number) => X0 - 0.012 - bulge * 0.30 * Math.exp(-Math.pow((y - 1.18) / 0.34, 2)) * (0.92 + 0.08 * Math.sin(t * 2.3)) ;
  // lapisan cat: pita mengikuti profil gembung, memanjang ke belakang
  const paintG = useMemo(() => new THREE.BufferGeometry(), []);
  { const n = 60, th = 0.034, pos: number[] = [], idx: number[] = []; const fall = (z: number) => Math.exp(-Math.pow(z / 0.62, 2)); // gembung hanya di dekat irisan
    const zs = [0, -0.12, -0.3, -0.55, -0.9, -1.4, -dep]; const at = (y: number, z: number, o: number) => { const x = X0 - 0.012 + (pX(y) - (X0 - 0.012)) * fall(z); return [x - o * th, y, z]; };
    for (let j = 0; j <= n; j++) { const y = (HY * j) / n; zs.forEach((z) => pos.push(...at(y, z, 1))); pos.push(...at(y, 0, 0)); }
    const S = zs.length + 1; for (let j = 0; j < n; j++) { for (let i = 0; i < zs.length - 1; i++) { const a = j * S + i, b = a + S; idx.push(a, b, a + 1, a + 1, b, b + 1); } const a = j * S, k = j * S + zs.length; idx.push(a, k, a + S, k, k + S, a + S); }
    paintG.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); paintG.setIndex(idx); paintG.computeVertexNormals(); }
  const pocket = useMemo(() => new THREE.BufferGeometry(), []);
  { const n = 40, pos: number[] = [], uv: number[] = [], idx: number[] = []; for (let j = 0; j <= n; j++) { const y = 0.35 + (1.75 * j) / n; pos.push(pX(y), y, 0.002, X0 + 0.01, y, 0.002); uv.push(0, y / 1.4, 0.35, y / 1.4); if (j < n) { const a = j * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } pocket.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); pocket.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); pocket.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(pos.length).map((_, i) => (i % 3 === 2 ? 1 : 0)), 3)); pocket.setIndex(idx); }
  const pm = mat('#F3F4F2', {rough: 0.62, env: 0.55, side: THREE.DoubleSide, wx: [0.05, 0, 0]}); void brickSec;
  return <group>
    {/* adukan di belakang, bata 3D di depannya, air mengalir di dalam celah */}
    <mesh geometry={G.plane(X1 - X0, HY)} position={[(X1 + X0) / 2, HY / 2, -0.030]} material={mat('#ffffff', {sf: stone('adukp', '#9F978A', {seed: 121, moss: 0.05, size: 0.5}), box: 0.5, rough: 0.72})} receiveShadow />
    <mesh geometry={bricks3d()} material={brickMat()} castShadow receiveShadow />
    <T g={G.box()} s={[X1 - X0, HY, dep]} p={[(X1 + X0) / 2, HY / 2, -dep / 2 - 0.05]} m={mat('#ffffff', {sf: stone('adukp', '#9F978A', {seed: 121, moss: 0.05, size: 0.5}), box: 0.5, rough: 0.72})} />
    <T g={plesterGeo()} m={mat('#ffffff', {sf: stone('plesp', '#D5D0C4', {seed: 123, moss: -0.4, size: 0.5}), box: 0.5, rough: 0.72})} />
    <mesh geometry={crackGeo()} position={[0, 0, -0.016]} material={f1} />{[1.62, 1.16, 0.72].map((y, i) => <mesh key={y} geometry={branchGeo(y, i * 9)} position={[0, 0, 0.0075]} material={f2} />)}
    <Tuft k="pen" fern at={[[X1 - 0.06, 0.0, 0.03], [0.34, 0, 0.04]]} seed={12} />
    {bulge > 0.01 ? <mesh geometry={pocket} material={f2} position={[0, 0, 0.002]} /> : null}
    <T g={paintG} m={pm} />
    {crack > 0.01 ? [0, 1, 2].map((i) => <T key={i} g={G.sphere(16)} s={[0.018 + i * 0.004, 0.024 + i * 0.005, 0.018]} p={[pX(1.02 - i * 0.12) - 0.045, 1.0 - i * 0.16 - ((t * 0.22 + i * 0.33) % 1) * 0.14, 0.03 - i * 0.05]} m={mat(PAL.water, {rough: 0.08, env: 1.4})} />) : null}
    {leak > 0 ? <mesh geometry={G.plane(1.15, 1.35)} position={[X0 - 0.072, 1.26, -0.72]} rotation={[0, -Math.PI / 2, 0]} material={glow('#D7DEDF', {map: dampTex(1), alpha: Math.round(leak * 20) / 20, polygonOffset: true})} renderOrder={2} /> : null}
    {photo ? <Frame p={[X0 - 0.098, 1.5, -0.62]} r={[0, -90, 0]} w={0.5} h={0.62} /> : null}
    {/* ruang di belakang: dapur berkabut di kiri, luar rumah hujan di kanan */}
    <NoMirror><mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.7, 0, -1.6]} geometry={floorGeo(3.1, 5)} material={wetFloor(tileTex('dapur', PAL.tile, [1, 1]), '#ffffff', {wet: 0.8})} receiveShadow /></NoMirror>
    <T g={G.box()} s={[6, 0.5, 4]} p={[0, -0.255, -1.99]} m={mat('#565F78', {rough: 0.9})} cast={false} />
    <Wall p={[-1.9, 1.175, -4.02]} s={[3.6, 2.35, 0.1]} tex={wallTex('dapur')} /><Window p={[-1.0, 1.55, -3.95]} w={0.9} h={1.0} t={t} />
    <Garden k="pen" rect={[-3.4, 0.62, -4.1, 0.3]} seed={53} trees={9} bushes={16} grass={2600} y={-0.02} clear={[[-4, 0.5, -0.5, 6], [0.3, 3, 0.6, 6]]} ground={false} />
    <Rain box={[[0.8, 0, -3], [2.8, 3.2, 0]]} n={120} t={t} a={0.5} />
  </group>;
};
