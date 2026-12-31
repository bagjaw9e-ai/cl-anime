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
import {dampTex} from '../props/extra';

const HY = 2.6, X0 = -0.16, X1 = 0.62; // tinggi irisan; muka plester kiri & sisi kanan bata
const brickSec = () => ctex('irisan', 1024, 2048, (c, w, h) => {
  c.fillStyle = '#A79F95'; c.fillRect(0, 0, w, h); const bh = 176, g = 26; let s = 5;
  for (let y = 0, r = 0; y < h; y += bh + g, r++) for (let x = r % 2 ? -260 : -20; x < w; x += 470) { s++; c.fillStyle = mul(['#A65B44', '#9A513D', '#B06650', '#8F4A3A'][s % 4], 0.92 + rnd(s) * 0.16); c.beginPath(); const X = x + g, Y = y + g / 2, W = 470 - g, H = bh; c.moveTo(X + 8, Y); for (let q = 0; q <= 10; q++) c.lineTo(X + (W * q) / 10, Y + rnd(s * 3 + q) * 7); for (let q = 0; q <= 4; q++) c.lineTo(X + W - rnd(s * 7 + q) * 7, Y + (H * q) / 4); for (let q = 10; q >= 0; q--) c.lineTo(X + (W * q) / 10, Y + H - rnd(s * 11 + q) * 7); c.closePath(); c.fill(); for (let q = 0; q < 70; q++) { c.fillStyle = q % 2 ? 'rgba(255,225,205,0.16)' : 'rgba(50,18,14,0.20)'; const rr = 3 + rnd(s * q) * 9; c.beginPath(); c.ellipse(X + rnd(s + q * 3) * W, Y + rnd(s + q * 5) * H, rr * 1.5, rr, rnd(q) * 3, 0, 7); c.fill(); } }
  for (let i = 0; i < 22; i++) blotch(c, w * (0.30 + rnd(i * 5) * 0.3), rnd(i * 9) * h, 130, '#35566A', 0.34, i * 13, 7);
});
const crackPts = () => { const L: Array<[number, number]> = []; for (let i = 0; i <= 26; i++) L.push([0.16 + Math.sin(i * 1.9) * 0.045 + (rnd(i * 7) - 0.5) * 0.09, HY - (HY * i) / 26]); return L; };
const crackGeo = () => mg('retak', () => { const P = crackPts(), s = new THREE.Shape(); const w = (i: number) => 0.034 + rnd(i * 5 + 1) * 0.045; P.forEach(([x, y], i) => (i ? s.lineTo(x - w(i), y) : s.moveTo(x - w(i), y))); [...P].reverse().forEach(([x, y], k) => s.lineTo(x + w(P.length - 1 - k + 40), y)); s.closePath(); const g = new THREE.ShapeGeometry(s); const a = g.getAttribute('position'), u = g.getAttribute('uv') as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) u.setXY(i, a.getX(i) * 1.1, a.getY(i) / 1.3); return g; });
// cabang retakan ke arah cat pada ketinggian y
const branchGeo = (y: number, k: number) => mg(`cab${y}|${k}`, () => { const s = new THREE.Shape(); const n = 7; const top: Array<[number, number]> = [], bot: Array<[number, number]> = []; for (let i = 0; i <= n; i++) { const t = i / n, x = 0.16 + (X0 - 0.16) * t, q = y + (rnd(i * 3 + k) - 0.5) * 0.08 - t * 0.06; top.push([x, q + 0.02 + rnd(i + k) * 0.02]); bot.push([x, q - 0.02 - rnd(i * 2 + k) * 0.02]); } top.forEach(([x, q], i) => (i ? s.lineTo(x, q) : s.moveTo(x, q))); bot.reverse().forEach(([x, q]) => s.lineTo(x, q)); const g = new THREE.ShapeGeometry(s); const a = g.getAttribute('position'), u = g.getAttribute('uv') as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) u.setXY(i, a.getY(i) * 1.4, a.getX(i) * 1.6); return g; });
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
  const pm = mat('#F3F4F2', {rough: 0.62, env: 0.55, side: THREE.DoubleSide});
  return <group>
    <mesh geometry={G.plane(X1 - X0, HY)} position={[(X1 + X0) / 2, HY / 2, 0]} material={mat('#ffffff', {map: brickSec(), rough: 0.9})} receiveShadow />
    <T g={G.box()} s={[X1 - X0, HY, dep]} p={[(X1 + X0) / 2, HY / 2, -dep / 2 - 0.004]} c="#A9A198" />
    <mesh geometry={G.plane(0.055, HY)} position={[X0 + 0.028, HY / 2, 0.0012]} material={mat('#CFCBC2', {rough: 0.95})} />
    <mesh geometry={crackGeo()} position={[0, 0, 0.003]} material={f1} />{[1.62, 1.16, 0.72].map((y, i) => <mesh key={y} geometry={branchGeo(y, i * 9)} position={[0, 0, 0.0036]} material={f2} />)}
    {bulge > 0.01 ? <mesh geometry={pocket} material={f2} position={[0, 0, 0.002]} /> : null}
    <T g={paintG} m={pm} />
    {crack > 0.01 ? [0, 1, 2].map((i) => <T key={i} g={G.sphere(16)} s={[0.018 + i * 0.004, 0.024 + i * 0.005, 0.018]} p={[pX(1.02 - i * 0.12) - 0.045, 1.0 - i * 0.16 - ((t * 0.22 + i * 0.33) % 1) * 0.14, 0.03 - i * 0.05]} m={mat(PAL.water, {rough: 0.08, env: 1.4})} />) : null}
    {leak > 0 ? <mesh geometry={G.plane(1.15, 1.35)} position={[X0 - 0.072, 1.26, -0.72]} rotation={[0, -Math.PI / 2, 0]} material={glow('#D7DEDF', {map: dampTex(1), alpha: Math.round(leak * 20) / 20, polygonOffset: true})} renderOrder={2} /> : null}
    {photo ? <Frame p={[X0 - 0.098, 1.5, -0.62]} r={[0, -90, 0]} w={0.5} h={0.62} /> : null}
    {/* ruang di belakang: dapur berkabut di kiri, luar rumah hujan di kanan */}
    <NoMirror><mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.7, 0, -1.6]} geometry={floorGeo(3.1, 5)} material={wetFloor(tileTex('dapur', PAL.tile, [1, 1]), '#ffffff', {wet: 0.8})} receiveShadow /></NoMirror>
    <T g={G.box()} s={[6, 0.5, 4]} p={[0, -0.255, -1.99]} m={mat('#565F78', {rough: 0.9})} cast={false} />
    <T g={G.plane(5, 4)} p={[-2.2, 2, -4]} c="#AEBBC1" cast={false} /><Window p={[-1.0, 1.75, -3.95]} w={0.9} h={1.0} t={t} />
    <Rain box={[[0.8, 0, -3], [2.8, 3.2, 0]]} n={120} t={t} a={0.5} />
    <Gr p={[1.9, 0, -1.6]}><T g={G.sphere(20)} s={[0.9, 0.6, 0.8]} m={mat('#5E8A5F', {rough: 0.9})} cast={false} /></Gr>
  </group>;
};
