// Properti (tanpa garis tepi). Satuan ± meter versi boneka (tokoh ±1,5).
import React, {useMemo, useRef} from 'react';
import * as THREE from 'three';
import {clamp, G, lerp, mg, rad, rnd, tubeGeo, V3} from '../geo';
import {glow, mat, PAL} from '../mats';
import {Gr, T} from '../T';
import {grain, stone, weave, wood, worn} from '../surface';
import {brass, Panel} from '../build';
import {Inst, leafMat, LEAF, rng, tint} from '../inst';
import {blotch, ctex, Ctx, fabricTex, mul, radial, rr, woodTex} from '../tex';

// ---- layar: kartu buram, warna abstrak, ikon generik
const drawCards = (c: Ctx, w: number, h: number, cols: number, rows: number, seed: number, cast?: boolean) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#2B3E66'); g.addColorStop(1, '#4A6C9C'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const P = ['#F08A6B', '#7FC7D9', '#F2C572', '#B79AD9', '#8FCBA0', '#EC9DB4', '#9DB6E8']; const gp = w * 0.026, cw = (w - gp * (cols + 1)) / cols, ch = (h * 0.86 - gp * (rows + 1)) / rows;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = gp + i * (cw + gp), y = h * 0.12 + gp + j * (ch + gp), k = seed + j * 7 + i * 3; c.save(); rr(c, x, y, cw, ch, w * 0.018); c.clip(); c.fillStyle = P[Math.floor(rnd(k) * 7)]; c.fillRect(x, y, cw, ch);
    for (let q = 0; q < 4; q++) blotch(c, x + rnd(k + q) * cw, y + rnd(k + q * 5) * ch, cw * 0.55, P[Math.floor(rnd(k + q * 11 + 2) * 7)], 0.55, k + q * 31, 5);
    c.fillStyle = 'rgba(255,255,255,0.28)'; c.fillRect(x, y + ch * 0.82, cw, ch * 0.18); c.restore();
  }
  c.fillStyle = 'rgba(255,255,255,0.75)'; rr(c, w * 0.03, h * 0.035, w * 0.3, h * 0.045, h * 0.02); c.fill();
  if (cast) { // ikon sambungan layar
    const s = h * 0.40, x = w / 2 - s * 0.72, y = h * 0.34; c.save(); c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 30; rr(c, x - s * 0.28, y - s * 0.24, s * 2.0, s * 1.36, s * 0.16); c.fillStyle = 'rgba(24,34,60,0.90)'; c.fill(); c.restore();
    c.strokeStyle = '#FFFFFF'; c.lineWidth = s * 0.085; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x + s * 0.02, y + s * 0.3); c.lineTo(x + s * 0.02, y); c.lineTo(x + s * 1.42, y); c.lineTo(x + s * 1.42, y + s * 0.9); c.lineTo(x + s * 0.86, y + s * 0.9); c.stroke();
    [0.2, 0.42, 0.64].forEach((r) => { c.beginPath(); c.arc(x + s * 0.02, y + s * 0.9, s * r, -Math.PI / 2, 0); c.stroke(); }); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(x + s * 0.05, y + s * 0.87, s * 0.07, 0, 7); c.fill();
  }
};
export type Screen = 'kartu' | 'sampah' | 'mati' | 'kosong';
export const phoneTex = (s: Screen) => ctex('ph' + s, 360, 720, (c, w, h) => {
  if (s === 'mati') { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#2A3347'); g.addColorStop(0.5, '#141A28'); g.addColorStop(1, '#1D2536'); c.fillStyle = g; c.fillRect(0, 0, w, h); return; }
  if (s === 'kosong') { c.fillStyle = '#E9EEF2'; c.fillRect(0, 0, w, h); c.fillStyle = '#C9D3DC'; for (let i = 0; i < 6; i++) { rr(c, 34, 120 + i * 88, w - 68, 62, 18); c.fill(); } return; }
  drawCards(c, w, h, 2, 4, 11);
  if (s === 'sampah') {
    c.fillStyle = 'rgba(20,26,44,0.55)'; c.fillRect(0, 0, w, h); c.fillStyle = '#F4F1EA'; c.beginPath(); c.arc(w / 2, h * 0.52, 104, 0, 7); c.fill(); c.strokeStyle = PAL.maroon; c.lineWidth = 13; c.lineCap = 'round'; c.lineJoin = 'round';
    const x = w / 2, y = h * 0.52; c.beginPath(); c.moveTo(x - 48, y - 34); c.lineTo(x + 48, y - 34); c.moveTo(x - 16, y - 50); c.lineTo(x + 16, y - 50); c.moveTo(x - 36, y - 32); c.lineTo(x - 28, y + 54); c.lineTo(x + 28, y + 54); c.lineTo(x + 36, y - 32); c.moveTo(x - 11, y - 10); c.lineTo(x - 8, y + 32); c.moveTo(x + 11, y - 10); c.lineTo(x + 8, y + 32); c.stroke();
  }
});
// HP casing marun; layar menghadap +Z; pusat di (0,0,0); tinggi .165
export const Phone: React.FC<{p?: V3; r?: V3; s?: number; screen?: Screen; map?: THREE.Texture; ei?: number}> = ({p, r, s = 1, screen = 'kartu', map, ei}) => (
  <Gr p={p} r={r} s={s}>
    <T g={G.rbox(0.088, 0.17, 0.0135, 0.0065, 4)} m={mat(PAL.maroon, {rough: 0.32, coat: 0.7, env: 0.9})} />
    <T g={G.rbox(0.08, 0.162, 0.004, 0.002, 2)} p={[0, 0, 0.0058]} m={mat('#141823', {rough: 0.25})} />
    <mesh geometry={G.plane(0.074, 0.154)} position={[0, 0, 0.0081]} material={glow('#ffffff', {map: map ?? phoneTex(screen), k: ei ?? (screen === 'mati' ? 0.9 : 1.12)})} />
    <T g={G.rbox(0.03, 0.034, 0.004, 0.0019, 2)} p={[0.021, 0.056, -0.0082]} m={mat('#7E1D2D', {rough: 0.4})} />
    {[[0.028, 0.063], [0.014, 0.063], [0.028, 0.049]].map(([x, y], i) => <T key={i} g={G.cyl(0.0048, 0.0048, 0.003, 18)} p={[x, y, -0.0105]} r={[90, 0, 0]} m={mat('#1A2030', {rough: 0.15, env: 1.4})} />)}
    <T g={G.rbox(0.03, 0.006, 0.001, 0.0004, 1)} p={[-0.012, -0.05, -0.0071]} m={mat('#E9C7CC', {rough: 0.5})} />
  </Gr>
);
// ---- uap (sprite lembut naik); t beku → uap diam
export const Steam: React.FC<{p: V3; t: number; s?: number; n?: number; a?: number}> = ({p, t, s = 1, n = 7, a = 0.34}) => {
  const tx = radial('uap', [[0, 'rgba(255,255,255,0.75)'], [0.5, 'rgba(255,255,255,0.28)'], [1, 'rgba(255,255,255,0)']]);
  return <group position={p}>{Array.from({length: n}, (_, i) => { const k = (t * 0.42 + i / n + rnd(i) * 0.1) % 1; const al = Math.sin(k * Math.PI) * a; return <sprite key={i} position={[(Math.sin(k * 5 + i * 2.1) * 0.022 + (rnd(i * 3) - 0.5) * 0.02) * s, k * 0.24 * s, (rnd(i * 5) - 0.5) * 0.02 * s]} scale={(0.045 + k * 0.085) * s}><spriteMaterial map={tx} transparent opacity={al} depthWrite={false} /></sprite>; })}</group>;
};
export const TeaCup: React.FC<{p?: V3; r?: V3; s?: number; full?: number; tea?: string; steam?: number; t?: number; c?: string}> = ({p, r, s = 1, full = 0.85, tea = '#A65A24', steam = 0, t = 0, c = '#F1EEE6'}) => (
  <Gr p={p} r={r} s={s}>
    <T g={G.lathe('saucer', [[0, 0.004], [0.04, 0.004], [0.075, 0.016], [0.078, 0.019], [0.04, 0.009], [0, 0.009]])} m={mat(c, {rough: 0.28, env: 0.9, side: THREE.DoubleSide})} />
    <T g={G.lathe('cupq', [[0, 0.012], [0.024, 0.012], [0.03, 0.018], [0.042, 0.04], [0.049, 0.075], [0.05, 0.082], [0.046, 0.081], [0.039, 0.042], [0.024, 0.021], [0, 0.02]])} m={mat(c, {rough: 0.25, env: 0.9, side: THREE.DoubleSide})} />
    <T g={G.torus(0.05, 0.0022, 40)} p={[0, 0.076, 0]} r={[90, 0, 0]} c="#5CC3DC" />
    <T g={G.torus(0.02, 0.0055, 24, Math.PI * 1.25)} p={[0.058, 0.05, 0]} r={[0, 0, -112]} m={mat(c, {rough: 0.25})} />
    <T g={G.circle(lerp(0.034, 0.0445, full))} p={[0, lerp(0.025, 0.074, full), 0]} r={[-90, 0, 0]} m={mat(tea, {rough: 0.08, env: 1.2})} />
    {steam ? <Steam p={[0, 0.09, 0]} t={t} a={0.34 * steam} /> : null}
  </Gr>
);
export const Mug: React.FC<{p?: V3; r?: V3; t?: number; c?: string; steam?: number}> = ({p, r, t = 0, c = '#E0AD1A', steam = 1}) => (
  <Gr p={p} r={r}><T g={G.lathe('mug', [[0, 0.002], [0.036, 0.002], [0.04, 0.008], [0.041, 0.09], [0.038, 0.092], [0.036, 0.012], [0, 0.01]])} m={mat(c, {rough: 0.35, env: 0.8, side: THREE.DoubleSide})} />
    <T g={G.torus(0.022, 0.006, 22, Math.PI * 1.1)} p={[0.043, 0.048, 0]} r={[0, 0, -99]} m={mat(c, {rough: 0.35})} /><T g={G.circle(0.036)} p={[0, 0.08, 0]} r={[-90, 0, 0]} m={mat('#3B2216', {rough: 0.1, env: 1.1})} />
    {steam ? <Steam p={[0, 0.1, 0]} t={t} a={0.3 * steam} /> : null}</Gr>
);
// ---- alat cat
export const PaintCan: React.FC<{p?: V3; r?: V3; c?: string; s?: number; open?: boolean}> = ({p, r, c = '#F3F2EC', s = 1, open = true}) => (
  <Gr p={p} r={r} s={s}><T g={G.cyl(0.088, 0.086, 0.18, 36, true)} p={[0, 0.09, 0]} m={mat('#ffffff', {sf: worn('kaleng', '#AEB6BE', {rust: 0.45, ro: 0.32, seed: 99}), rough: 0.66, metal: 0.5, env: 1, side: THREE.DoubleSide})} />{[0.022, 0.148].map((y) => <T key={y} g={G.torus(0.0885, 0.0028, 36)} p={[0, y, 0]} r={[90, 0, 0]} m={mat('#C3CAD0', {rough: 0.3, metal: 0.6, env: 1})} cast={false} />)}{open ? [[0.9, 0.05], [1.35, 0.085], [1.9, 0.035], [4.1, 0.06], [5.2, 0.03]].map(([an, L], i) => <Gr key={i} r={[0, (an * 180) / Math.PI, 0]}><T g={G.cap(0.007 + (i % 2) * 0.003, L, 8)} p={[0, 0.172 - L / 2, 0.0905]} s={[1, 1, 0.45]} m={mat(c, {rough: 0.3})} cast={false} /></Gr>) : null}<T g={G.circle(0.086)} p={[0, 0.002, 0]} r={[90, 0, 0]} c="#8E969E" />
    <T g={G.cyl(0.0895, 0.0895, 0.105, 36, true)} p={[0, 0.085, 0]} m={mat(PAL.water, {rough: 0.6})} /><T g={G.cyl(0.0902, 0.0902, 0.04, 36, true)} p={[0, 0.085, 0]} m={mat('#F4F2EA', {rough: 0.6})} />
    <T g={G.torus(0.088, 0.0055, 36)} p={[0, 0.18, 0]} r={[90, 0, 0]} m={mat('#C3CAD0', {rough: 0.3, metal: 0.6, env: 1})} />
    {open ? <T g={G.circle(0.084)} p={[0, 0.158, 0]} r={[-90, 0, 0]} m={mat(c, {rough: 0.25})} /> : <T g={G.cyl(0.084, 0.084, 0.008)} p={[0, 0.18, 0]} m={mat('#C3CAD0', {rough: 0.35, metal: 0.5})} />}
    {open ? <T g={G.rbox(0.02, 0.085, 0.006, 0.003)} p={[0.03, 0.135, 0.0895]} m={mat(c, {rough: 0.3})} /> : null}
    <T g={G.torus(0.092, 0.0028, 30, Math.PI)} p={[0, 0.15, 0]} r={[62, 0, 180]} m={mat('#8E969E', {metal: 0.6, rough: 0.35})} /></Gr>
);
// kuas: gagang sepanjang +Y, bulu di atas
export const Brush: React.FC<{p?: V3; r?: V3; s?: number}> = ({p, r, s = 1}) => (
  <Gr p={p} r={r} s={s}><T g={G.lathe('gagang', [[0, -0.09], [0.008, -0.088], [0.012, -0.05], [0.009, 0], [0.014, 0.04], [0, 0.045]])} m={mat('#B9793F', {map: null, rough: 0.5})} /><T g={G.rbox(0.056, 0.032, 0.022, 0.004)} p={[0, 0.056, 0]} m={mat('#B7BEC5', {metal: 0.6, rough: 0.3, env: 1})} />
    <T g={G.rbox(0.053, 0.05, 0.019, 0.007)} p={[0, 0.093, 0]} m={mat('#5B4632', {rough: 0.9})} /><T g={G.rbox(0.056, 0.03, 0.022, 0.01)} p={[0, 0.112, 0]} m={mat('#F6F5F0', {rough: 0.25, env: 0.8})} /><T g={G.sphere(16)} p={[0.012, 0.13, 0]} s={[0.012, 0.013, 0.01]} m={mat('#F6F5F0', {rough: 0.25})} /></Gr>
);
export const Ladder: React.FC<{p?: V3; r?: V3; h?: number}> = ({p, r, h = 1.35}) => {
  const m = mat('#ffffff', {sf: wood('tangga', '#CF9C48', {seed: 97, worn: 0.9}), box: 0.6, rot: true, rough: 0.6, wx: [0.12, 0.3, 0]}), al = mat('#ffffff', {sf: worn('alum', '#C9CFD4', {ro: 0.34, scr: 0.9, seed: 98}), box: 0.3, metal: 0.5, rough: 0.6, env: 1}); const cat = mat('#F2F1EA', {rough: 0.5});
  const side = (z: number, rr2: number, st: boolean) => <Gr p={[0, h, 0]} r={[rr2, 0, 0]}><Gr p={[0, -h / 2, z]}>{[-1, 1].map((k) => <React.Fragment key={k}><T g={G.rbox(0.032, h * 1.03, 0.05, 0.007)} p={[k * 0.19, 0, 0]} m={m} /><T g={G.rbox(0.038, 0.035, 0.056, 0.008)} p={[k * 0.19, -h * 0.505, 0]} m={mat('#2F3644', {rough: 0.8})} />{[0, 1, 2, 3].map((i) => <T key={i} g={G.cyl(0.006, 0.006, 0.004, 10)} p={[k * 0.2065, -h * 0.38 + i * h * 0.23, 0]} r={[0, 0, 90]} m={al} cast={false} />)}</React.Fragment>)}{[0, 1, 2, 3].map((i) => st ? <Gr key={i} p={[0, -h * 0.38 + i * h * 0.23, 0]} r={[-rr2, 0, 0]}><T g={G.rbox(0.352, 0.018, 0.09, 0.004)} m={al} />{[-0.03, -0.015, 0, 0.015, 0.03].map((q) => <T key={q} g={G.rbox(0.345, 0.004, 0.006, 0.0015, 1)} p={[0, 0.010, q]} m={al} cast={false} />)}<T g={G.rbox(0.352, 0.03, 0.006, 0.002, 1)} p={[0, -0.01, 0.045]} m={al} cast={false} />{i % 2 ? <T g={G.sphere(12)} s={[0.022, 0.002, 0.014]} p={[0.07 - i * 0.05, 0.0125, 0.01]} m={cat} cast={false} /> : null}</Gr> : <T key={i} g={G.cyl(0.011, 0.011, 0.37, 10)} p={[0, -h * 0.38 + i * h * 0.23, 0]} r={[0, 0, 90]} m={al} />)}</Gr></Gr>;
  return <Gr p={p} r={r}>{side(0, -13, true)}{side(0, 13, false)}<T g={G.rbox(0.42, 0.03, 0.12, 0.010)} p={[0, h, 0]} m={mat('#ffffff', {sf: wood('tangga', '#CF9C48', {seed: 97, worn: 0.9}), box: 0.6, rough: 0.6})} />{[-1, 1].map((k) => <T key={k} g={G.cyl(0.010, 0.010, 0.05, 12)} r={[0, 0, 90]} p={[k * 0.2, h - 0.03, 0]} m={al} />)}<T g={G.cyl(0.0025, 0.0025, h * 0.36, 6)} r={[90, 0, 0]} p={[0.19, h * 0.42, 0]} m={al} cast={false} /></Gr>;
};
export const Bucket: React.FC<{p?: V3; r?: V3; c: string; label?: THREE.Texture; fill?: number; s?: number}> = ({p, r, c, label, fill = 0, s = 1}) => (
  <Gr p={p} r={r} s={s}><T g={G.latheHard('ember', [[0, 0], [0.105, 0], [0.108, 0.004], [0.145, 0.25], [0.155, 0.252], [0.156, 0.268], [0.142, 0.268], [0.139, 0.25], [0.102, 0.012], [0, 0.012]], 48)} m={mat(c, {rough: 0.38, env: 0.8, side: THREE.DoubleSide})} />
    {fill > 0.01 ? <T g={G.circle(lerp(0.104, 0.14, fill), 48)} p={[0, lerp(0.014, 0.255, fill), 0]} r={[-90, 0, 0]} m={mat('#8ED9E8', {rough: 0.06, env: 1.3})} /> : null}
    {[0.205, 0.222].map((y) => <T key={y} g={G.torus(0.1395 + (y - 0.205) * 0.16, 0.0032, 44)} p={[0, y, 0]} r={[90, 0, 0]} m={mat(c, {rough: 0.38, env: 0.8})} cast={false} />)}{[-1, 1].map((k) => <T key={k} g={G.cyl(0.011, 0.011, 0.014, 14)} p={[k * 0.15, 0.238, 0]} r={[0, 0, 90]} m={mat(c, {rough: 0.4})} />)}<T g={G.torus(0.152, 0.0032, 40, Math.PI)} p={[0, 0.238, 0]} r={[-62, 0, 0]} m={mat('#AEB6BE', {metal: 0.6, rough: 0.35, env: 1})} /><T g={G.cap(0.008, 0.055)} p={[0, 0.238 + 0.152 * Math.cos((62 * Math.PI) / 180), -0.152 * Math.sin((62 * Math.PI) / 180)]} r={[0, 0, 90]} m={mat('#F1EDE2', {rough: 0.5})} />
    {label ? <mesh geometry={G.cyl(0.1405, 0.1195, 0.12, 48, true)} position={[0, 0.142, 0]} material={mat('#ffffff', {map: label, alphaTest: 0.4, rough: 0.5})} /> : null}</Gr>
);
export const Plant: React.FC<{p?: V3; s?: number; t?: number; pot?: string; kind?: 'monstera' | 'lidah'}> = ({p, s = 1, t = 0, pot = '#D9CDB8', kind = 'monstera'}) => {
  const leaf = mg('daunq' + kind, () => { const mo = kind === 'monstera', w = mo ? 0.1 : 0.032, L = mo ? 0.24 : 0.42; const g = new THREE.PlaneGeometry(1, 1, 12, 20); const q = g.getAttribute('position') as THREE.BufferAttribute; for (let i = 0; i < q.count; i++) { const u = q.getX(i) * 2, v = q.getY(i) + 0.5; let W = Math.pow(Math.sin(Math.min(1, v * 0.96 + 0.04) * Math.PI), 0.7) * w * (1 + (1 - v) * 0.5); if (mo && Math.abs(u) > 0.55) W *= 1 - 0.30 * Math.pow(Math.max(0, Math.sin(v * 26)), 3); const rib = mo ? 0.006 * Math.sin(v * 52 + Math.abs(u) * 5) * Math.abs(u) : 0.002 * Math.sin(u * 9); q.setXYZ(i, u * W, v * L, -Math.abs(u) * 0.22 * W + (mo ? -v * v * 0.12 : Math.sin(v * 9) * 0.006) + rib); } g.computeVertexNormals(); return g; });
  const lt = ctex('urat' + kind, 128, 256, (c, w, h) => { const mo = kind === 'monstera'; const g = c.createLinearGradient(0, h, 0, 0); g.addColorStop(0, mo ? '#2F6E36' : '#3E6B45'); g.addColorStop(1, mo ? '#4F9A48' : '#6F9A5C'); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { c.fillStyle = rnd(i) > 0.5 ? 'rgba(200,230,140,0.07)' : 'rgba(10,40,20,0.09)'; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 3 + rnd(i * 7) * 9, 3); } if (mo) { c.strokeStyle = 'rgba(190,220,150,0.65)'; c.lineWidth = 4; c.beginPath(); c.moveTo(w / 2, h); c.lineTo(w / 2, 0); c.stroke(); c.lineWidth = 1.6; for (let i = 0; i < 13; i++) { const y = h - i * 20; [-1, 1].forEach((k) => { c.beginPath(); c.moveTo(w / 2, y); c.quadraticCurveTo(w / 2 + k * 30, y - 12, w / 2 + k * 64, y - 32); c.stroke(); }); } } else { c.fillStyle = 'rgba(224,214,130,0.85)'; c.fillRect(0, 0, 12, h); c.fillRect(w - 12, 0, 12, h); for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(20,50,34,0.35)'; c.beginPath(); c.ellipse(w / 2, rnd(i) * h, w * 0.42, 3 + rnd(i * 3) * 4, (rnd(i * 5) - 0.5) * 0.4, 0, 7); c.fill(); } } });
  const m = ['#ffffff', '#E9F7C9', '#CFE3D2'].map((c) => mat(c, {map: lt, rough: 0.42, side: THREE.DoubleSide, env: 0.8})); const mo = kind === 'monstera';
  const pm = mat('#ffffff', {sf: stone('pot' + pot, pot, {seed: 95, moss: 0.02, size: 0.35}), rough: 0.66, side: THREE.DoubleSide, wx: [0.06, 0.25, 0.28]});
  return <Gr p={p} s={s}><T g={G.latheHard('potq', [[0, 0], [0.070, 0], [0.074, 0.006], [0.080, 0.03], [0.084, 0.033], [0.084, 0.040], [0.082, 0.043], [0.096, 0.115], [0.100, 0.118], [0.100, 0.126], [0.098, 0.129], [0.105, 0.160], [0.116, 0.163], [0.118, 0.170], [0.118, 0.186], [0.114, 0.190], [0.100, 0.190], [0.096, 0.184], [0.092, 0.15], [0, 0.15]], 44)} m={pm} /><T g={G.latheHard('tatakan', [[0, 0], [0.098, 0], [0.112, 0.016], [0.106, 0.016], [0.094, 0.006], [0, 0.006]], 40)} m={pm} />
    <Inst k="tanahpot" g={G.sphere(8)} m={mat('#ffffff', {rough: 0.95})} f={() => { const R = rng(71), O = []; for (let i = 0; i < 90; i++) { const a = R(0, 6.283), d = Math.sqrt(R()) * 0.088, q = R(0.006, 0.014); O.push({p: [Math.cos(a) * d, 0.155 + R(-0.004, 0.006), Math.sin(a) * d] as V3, r: [R(0, 3), R(0, 3), 0] as V3, s: [q, q * 0.7, q] as V3, c: tint(R() > 0.9 ? '#B9B2A4' : '#4B382C', R, 0.3, 0.02)}); } return O; }} /><T g={G.circle(0.094)} p={[0, 0.152, 0]} r={[-90, 0, 0]} c="#3E2E24" />
    {Array.from({length: mo ? 17 : 14}, (_, i) => { const a = i * 137.5, k = rnd(i * 3 + 2); const til = mo ? 14 + k * 54 : 3 + k * 17; const h0 = mo ? 0.09 + k * 0.17 + (i > 10 ? 0.05 : 0) : 0, sc = mo ? 0.72 + rnd(i * 7) * 0.42 : 0.7 + rnd(i * 7) * 0.45; return <Gr key={i} p={[0, 0.15, 0]} r={[0, a, 0]}><Gr r={[til + Math.sin(t * 1.2 + i) * 1.4, 0, 0]}>{h0 ? <T g={G.cyl(0.0045, 0.006, h0, 8)} p={[0, h0 / 2, 0]} m={mat('#5C8A4A', {rough: 0.6})} /> : null}<T g={leaf} p={[0, h0 * 0.98, 0]} r={[8, 0, mo ? 0 : rnd(i) * 30 - 15]} s={sc} m={m[i % 3]} /></Gr></Gr>; })}</Gr>;
};
// ---- tas ransel Bimo & koper Nisa
export const Backpack: React.FC<{p?: V3; r?: V3; s?: number}> = ({p, r, s = 1}) => { const a = mat('#ffffff', {sf: weave('ransel', '#6E7B4A', {n: 36, seed: 21}), box: 0.16, rough: 0.82}), b = mat('#ffffff', {sf: weave('ransel2', '#59653B', {n: 36, seed: 22}), box: 0.16, rough: 0.82}), st = mat('#3A3F2C', {rough: 0.7});
  return <Gr p={p} r={r} s={s}><T g={G.rbox(0.36, 0.5, 0.2, 0.085, 5)} p={[0, 0.25, 0]} m={a} /><T g={G.rbox(0.28, 0.24, 0.1, 0.045, 4)} p={[0, 0.16, 0.115]} m={b} /><T g={G.rbox(0.33, 0.15, 0.22, 0.06, 4)} p={[0, 0.45, 0.012]} m={b} /><T g={G.cyl(0.062, 0.062, 0.4, 24)} p={[0, 0.555, 0]} r={[0, 0, 90]} m={mat('#E0AD1A', {rough: 0.8})} />
    {[-0.09, 0.09].map((x) => <React.Fragment key={x}><T g={G.rbox(0.025, 0.3, 0.012, 0.005)} p={[x, 0.33, 0.128]} m={st} /><T g={G.torus(0.064, 0.008, 24)} p={[x * 1.2, 0.555, 0]} r={[0, 90, 0]} m={st} /></React.Fragment>)}<T g={G.torus(0.035, 0.009, 20, Math.PI)} p={[0, 0.5, -0.06]} m={st} /></Gr>; };
export const Suitcase: React.FC<{p?: V3; r?: V3; s?: number; zip?: number; handle?: number}> = ({p, r, s = 1, zip = 1, handle = 0.1}) => {
  const W = 0.46, H = 0.62, D = 0.25; const b = mat(PAL.suitcase, {sf: grain(), ns: 0.8, box: 0.12, rough: 0.36, coat: 0.35, env: 0.75}), dk = mat('#1E3F8C', {rough: 0.5}), k = mat('#23283A', {rough: 0.45}), cr = mat('#C9CFD6', {metal: 0.7, rough: 0.25, env: 1.2});
  return <Gr p={p} r={r} s={s}><Gr p={[0, 0.055, 0]}>
    <T g={G.rbox(W, H, D, 0.055, 5)} p={[0, H / 2, 0]} m={b} />
    {[-0.16, -0.08, 0, 0.08, 0.16].map((x) => [1, -1].map((z) => <T key={x + '|' + z} g={G.rbox(0.026, H * 0.86, 0.016, 0.0078, 3)} p={[x, H / 2, (D / 2 + 0.003) * z]} m={b} />))}
    <T g={G.rbox(W + 0.008, H + 0.008, 0.024, 0.05, 4)} p={[0, H / 2, 0]} m={dk} />{/* jalur resleting */}
    <T g={G.rbox(W + 0.012, H + 0.012, 0.007, 0.05, 4)} p={[0, H / 2, 0]} m={mat('#C9B071', {metal: 0.5, rough: 0.35, env: 1})} />
    <T g={G.rbox(0.03, 0.05, 0.02, 0.008)} p={[W / 2 + 0.008, lerp(0.08, H * 0.8, zip), 0]} m={cr} /><T g={G.rbox(0.012, 0.06, 0.008, 0.003)} p={[W / 2 + 0.016, lerp(0.08, H * 0.8, zip) - 0.045, 0]} m={cr} />
    {[-0.09, 0.09].map((x) => <T key={x} g={G.cyl(0.0085, 0.0085, handle + 0.06, 14)} p={[x, H + handle / 2, -D * 0.28]} m={cr} />)}<T g={G.rbox(0.22, 0.035, 0.034, 0.015)} p={[0, H + handle + 0.03, -D * 0.28]} m={k} />
    <T g={G.torus(0.055, 0.0105, 24, Math.PI)} p={[0, H + 0.004, 0.03]} m={k} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <group key={i}><T g={G.sphere(14)} s={[0.022, 0.024, 0.022]} p={[x * (W / 2 - 0.06), -0.004, z * (D / 2 - 0.05)]} m={k} /><T g={G.cyl(0.026, 0.026, 0.02, 20)} r={[0, 0, 90]} p={[x * (W / 2 - 0.06), -0.029, z * (D / 2 - 0.05)]} m={k} /></group>)}
    <T g={G.rbox(0.075, 0.045, 0.004, 0.002)} p={[-0.0, H * 0.8, D / 2 + 0.013]} m={mat('#F1EDE2', {rough: 0.6})} />
  </Gr></Gr>;
};
// ---- perabot
// bantalan: kotak membulat yang digembungkan + lekuk kancing + kerut halus
const cushion = (w: number, h: number, d: number, seed: number, tuft = false) => mg(`jok${w.toFixed(3)}|${h}|${d}|${seed}|${tuft}`, () => { const g = new THREE.BoxGeometry(w, h, d, 34, 14, 22), a = g.getAttribute('position') as THREE.BufferAttribute, u = g.getAttribute('uv') as THREE.BufferAttribute, N = g.getAttribute('normal'); const W = w / 2, H = h / 2, D = d / 2, R = Math.min(w, h, d) * 0.36;
  for (let i = 0; i < a.count; i++) { let x = a.getX(i), y = a.getY(i), z = a.getZ(i); const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)); u.setXY(i, (nx > 0.5 ? z : x) / 0.4 + seed, (ny > 0.5 ? z : y) / 0.4); const cx = Math.max(-W + R, Math.min(W - R, x)), cy = Math.max(-H + R, Math.min(H - R, y)), cz = Math.max(-D + R, Math.min(D - R, z)); const dx = x - cx, dy = y - cy, dz = z - cz, L = Math.hypot(dx, dy, dz) || 1; if (L > 0) { x = cx + (dx / L) * Math.min(L, R); y = cy + (dy / L) * Math.min(L, R); z = cz + (dz / L) * Math.min(L, R); }
    const e = (1 - (x / W) ** 2) * (1 - (z / D) ** 2), f = (1 - (x / W) ** 2) * (1 - (y / H) ** 2); y += Math.sign(y) * e * 0.018; z += Math.sign(z) * f * 0.018; const wr = Math.sin(x * 21 + seed * 3 + z * 9) * Math.sin(z * 17 + seed) * 0.0035; y += wr; z += Math.sin(x * 27 + seed * 5 + y * 13) * 0.003;
    if (tuft && z > 0) for (const bx of [-0.25, 0.25]) for (const by of [-0.13, 0.18]) { const q = Math.hypot(x - bx * w, y - by * h); z -= 0.030 * Math.exp(-Math.pow(q / 0.030, 2)) + 0.012 * Math.exp(-Math.pow(q / 0.085, 2)); } a.setXYZ(i, x, y, z); } g.computeVertexNormals();
  // jahit normal antar sisi kotak (titik sudut kembar)
  const n = g.getAttribute('normal') as THREE.BufferAttribute, M = new Map<string, number[]>(); for (let i = 0; i < a.count; i++) { const k = `${a.getX(i).toFixed(4)}|${a.getY(i).toFixed(4)}|${a.getZ(i).toFixed(4)}`; const l = M.get(k); if (l) l.push(i); else M.set(k, [i]); } M.forEach((l) => { if (l.length < 2) return; let X = 0, Y = 0, Z = 0; l.forEach((i) => { X += n.getX(i); Y += n.getY(i); Z += n.getZ(i); }); const q = Math.hypot(X, Y, Z) || 1; l.forEach((i) => n.setXYZ(i, X / q, Y / q, Z / q)); }); return g; });
export const Sofa: React.FC<{p?: V3; r?: V3; w?: number}> = ({p, r, w = 1.75}) => {
  const sf = weave('sofa', PAL.maroon, {n: 44}), a = mat('#ffffff', {sf, rough: 0.74, env: 0.55, wx: [0.05, 0.3, 0]}), b = mat('#FFEFF0', {sf, rough: 0.74, env: 0.55, wx: [0.10, 0, 0]}), pipe = mat('#8E1F31', {rough: 0.7, env: 0.5}), wd = mat('#ffffff', {sf: wood('kakisofa', '#5B3A28', {seed: 93}), box: 0.3, rough: 0.55}); const cw = w / 2 - 0.13;
  const seam = (k: string, pts: V3[], rr2 = 0.0055) => <T g={mg('lis' + k, () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), 40, rr2, 7))} m={pipe} cast={false} />;
  return <Gr p={p} r={r}><T g={cushion(w, 0.2, 0.7, 1)} p={[0, 0.17, 0]} m={a} /><T g={cushion(w, 0.62, 0.2, 2)} p={[0, 0.46, -0.3]} m={a} />{seam('punggung' + w, [[-w / 2 + 0.08, 0.735, -0.222], [-w / 4, 0.752, -0.216], [w / 4, 0.752, -0.216], [w / 2 - 0.08, 0.735, -0.222]])}{seam('punggungb' + w, [[-w / 2 + 0.08, 0.735, -0.378], [-w / 4, 0.752, -0.384], [w / 4, 0.752, -0.384], [w / 2 - 0.08, 0.735, -0.378]])}
    {[-1, 1].map((k) => <React.Fragment key={k}><T g={cushion(0.2, 0.44, 0.74, 3 + k)} p={[k * (w / 2 - 0.02), 0.3, 0.02]} m={a} />{seam('lengan' + w + k, [[k * (w / 2 - 0.02) - 0.072, 0.16, 0.388], [k * (w / 2 - 0.02) - 0.074, 0.43, 0.386], [k * (w / 2 - 0.02) - 0.03, 0.512, 0.378], [k * (w / 2 - 0.02) + 0.03, 0.512, 0.378], [k * (w / 2 - 0.02) + 0.074, 0.43, 0.386], [k * (w / 2 - 0.02) + 0.072, 0.16, 0.388]])}</React.Fragment>)}
    {[-1, 1].map((k) => <React.Fragment key={k}><T g={cushion(cw, 0.13, 0.56, 7 + k)} p={[k * (w / 4 - 0.055), 0.3, 0.08]} m={b} />{seam('dudukan' + w + k, [[k * (w / 4 - 0.055) - cw / 2 + 0.03, 0.335, 0.352], [k * (w / 4 - 0.055), 0.34, 0.366], [k * (w / 4 - 0.055) + cw / 2 - 0.03, 0.335, 0.352]], 0.0045)}<Gr p={[k * (w / 4 - 0.055), 0.53, -0.17]} r={[-9, 0, 0]}><T g={cushion(cw - 0.01, 0.36, 0.15, 11 + k, true)} m={b} />{[-0.25, 0.25].map((x) => [-0.13, 0.18].map((y) => <T key={x + '|' + y} g={G.sphere(12)} s={[0.011, 0.011, 0.006]} p={[x * (cw - 0.01), y * 0.36, 0.055]} m={pipe} cast={false} />))}</Gr></React.Fragment>)}
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <T key={i} g={G.lathe('kakisofa', [[0, 0], [0.018, 0], [0.022, 0.015], [0.026, 0.05], [0.034, 0.08], [0, 0.08]])} p={[x * (w / 2 - 0.06), 0, z * 0.28]} m={wd} />)}</Gr>;
};
export const Pillow: React.FC<{p?: V3; r?: V3; c?: string; s?: number}> = ({p, r, c = '#E0AD1A', s = 1}) => { const g = mg('bantal', () => { const q = new THREE.SphereGeometry(1, 32, 24); const a = q.getAttribute('position') as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i); const f = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.48); const X = f(x), Y = f(y); const e = 1 - 0.13 * (1 - Math.max(Math.abs(X), Math.abs(Y))) ; a.setXYZ(i, X * 0.17 * e, Y * 0.17 * e, z * 0.075); } q.computeVertexNormals(); return q; }); return <Gr p={p} r={r} s={s}><T g={g} m={mat('#ffffff', {sf: weave('btl' + c, c, {n: 40, seed: 17}), rough: 0.8, rep: 3})} />{[[0.145, 0.145], [-0.145, 0.145], [0.145, -0.145], [-0.145, -0.145]].map(([x, y], i) => <T key={i} g={G.sphere(8)} s={[0.007, 0.007, 0.006]} p={[x, y, 0]} m={mat(mulHex(c, 0.72), {rough: 0.9})} cast={false} />)}</Gr>; };
const mulHex = (c: string, k: number) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
export const TV: React.FC<{p?: V3; r?: V3; on?: number; w?: number; map?: THREE.Texture}> = ({p, r, on = 0, w = 1.55, map}) => { const h = w * 0.58; const tx = map ?? ctex('tv', 1024, 594, (c, W, H) => drawCards(c, W, H, 4, 2, 41, true));
  return <Gr p={p} r={r}><T g={G.rbox(w + 0.05, h + 0.05, 0.05, 0.018)} m={mat('#1B2030', {rough: 0.35})} /><mesh geometry={G.plane(w, h)} position={[0, 0, 0.0262]} material={on > 0 ? glow('#ffffff', {map: tx, k: 1.15 * on, fog: false}) : mat('#10141F', {rough: 0.42, env: 1.0})} />{on > 0 ? <mesh geometry={G.plane(w * 1.7, h * 2)} position={[0, 0, -0.02]} material={glow('#6FA8E8', {map: radial('tvg', [[0, 'rgba(255,255,255,0.8)'], [0.45, 'rgba(255,255,255,0.22)'], [1, 'rgba(0,0,0,0)']]), add: true, alpha: 0.5 * on})} /> : null}<T g={G.rbox(0.05, 0.006, 0.01, 0.002)} p={[0, -h / 2 - 0.013, 0.026]} m={mat(on > 0 ? '#5CC3DC' : '#B32B3F', {emissive: on > 0 ? '#5CC3DC' : '#B32B3F', ei: 0.8})} /></Gr>; };
export const Pendant: React.FC<{p: V3; drop?: number; on?: number; c?: string}> = ({p, drop = 0.6, on = 1, c = '#E0AD1A'}) => (
  <Gr p={p}><T g={G.cyl(0.005, 0.005, drop, 8)} p={[0, drop / 2 + 0.1, 0]} c="#2A3040" cast={false} /><T g={G.lathe('kap', [[0.018, 0.13], [0.03, 0.125], [0.05, 0.095], [0.12, 0.03], [0.155, -0.02], [0.158, -0.03], [0.15, -0.028], [0.115, 0.022], [0.045, 0.085], [0.0, 0.1]])} m={mat(c, {rough: 0.4, env: 0.8, side: THREE.DoubleSide, emissive: '#5A3A00', ei: 0.5 * on})} cast={false} />
    <T g={G.cyl(0.017, 0.021, 0.035, 18)} p={[0, 0.145, 0]} m={brass()} cast={false} /><T g={G.torus(0.1565, 0.0042, 48)} p={[0, -0.028, 0]} r={[90, 0, 0]} m={mat('#B98812', {rough: 0.4, env: 0.9})} cast={false} /><T g={G.torus(0.052, 0.003, 32)} p={[0, 0.095, 0]} r={[90, 0, 0]} m={mat('#B98812', {rough: 0.4, env: 0.9})} cast={false} />
    <T g={G.sphere(20)} s={0.045} p={[0, 0.0, 0]} m={glow('#FFE3A6', {k: 1.7 * on + 0.2})} cast={false} />{on ? <Halo p={[0, -0.01, 0]} s={0.95} a={0.4 * on} /> : null}</Gr>
);
export const Halo: React.FC<{p: V3; s?: number; a?: number; c?: string}> = ({p, s = 0.6, a = 0.5, c = '#FFCF7E'}) => <sprite position={p} scale={s}><spriteMaterial map={radial('halo', [[0, 'rgba(255,255,255,0.9)'], [0.22, 'rgba(255,255,255,0.35)'], [0.6, 'rgba(255,255,255,0.08)'], [1, 'rgba(0,0,0,0)']])} color={c} transparent opacity={a} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} /></sprite>;
const LEG = (h: number) => G.latheHard('kakimeja' + h.toFixed(3), [[0, 0], [0.017, 0], [0.020, 0.012], [0.017, 0.03], [0.021, h * 0.30], [0.026, h * 0.52], [0.022, h * 0.60], [0.030, h * 0.625], [0.030, h * 0.655], [0.021, h * 0.675], [0.027, h * 0.72], [0.027, h * 0.74], [0, h * 0.74]], 20);
export const Table: React.FC<{p?: V3; r?: V3; w?: number; d?: number; h?: number; c?: string}> = ({p, r, w = 0.95, d = 0.62, h = 0.56, c = '#C08D5C'}) => { const sf = wood('mj' + c, c, {seed: 91, worn: 0.45}), m = mat('#ffffff', {sf, box: 0.75, rough: 0.50, env: 0.6, wx: [0.30, 0.15, 0]}), mv = mat('#ffffff', {sf, box: 0.75, rot: true, rough: 0.55, env: 0.55, wx: [0.14, 0.4, 0]}); const n = Math.max(4, Math.round(d / 0.125)), pw = d / n, ew = 0.07;
  return <Gr p={p} r={r}>{Array.from({length: n}, (_, i) => <T key={i} g={G.rbox(w - ew * 2 - 0.003, 0.036 - (i % 3) * 0.0006, pw - 0.0028, 0.006, 3)} p={[0, h - 0.018, -d / 2 + (i + 0.5) * pw]} m={m} />)}{[-1, 1].map((k) => <React.Fragment key={k}><T g={G.rbox(ew, 0.037, d, 0.008, 3)} p={[k * (w / 2 - ew / 2), h - 0.0185, 0]} m={mv} />{[-0.3, 0, 0.3].map((z) => <T key={z} g={G.cyl(0.006, 0.006, 0.003, 12)} p={[k * (w / 2 - ew / 2), h + 0.0004, z * d]} m={mat('#6E4428', {rough: 0.7})} cast={false} />)}</React.Fragment>)}
    {[1, -1].map((z) => <T key={z} g={G.rbox(w - 0.14, 0.066, 0.022, 0.005)} p={[0, h - 0.071, z * (d / 2 - 0.07)]} m={m} />)}{[1, -1].map((x) => <T key={x} g={G.rbox(0.022, 0.066, d - 0.14, 0.005)} p={[x * (w / 2 - 0.07), h - 0.071, 0]} m={mv} />)}
    <T g={G.rbox(0.24, 0.046, 0.014, 0.004)} p={[0, h - 0.071, d / 2 - 0.056]} m={mat('#F2E2CF', {sf, box: 0.75, rough: 0.5, env: 0.6})} /><T g={G.sphere(14)} s={0.010} p={[0, h - 0.071, d / 2 - 0.042]} m={brass()} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <React.Fragment key={i}><T g={LEG(h)} p={[x * (w / 2 - 0.07), 0, z * (d / 2 - 0.07)]} m={mv} /><T g={G.rbox(0.056, h * 0.26, 0.056, 0.006)} p={[x * (w / 2 - 0.07), h - 0.037 - h * 0.13, z * (d / 2 - 0.07)]} m={mv} /></React.Fragment>)}
    {h > 0.45 ? <>{[1, -1].map((x) => <T key={x} g={G.cyl(0.010, 0.010, d - 0.16, 12)} p={[x * (w / 2 - 0.07), h * 0.27, 0]} r={[90, 0, 0]} m={m} />)}<T g={G.cyl(0.010, 0.010, w - 0.14, 12)} p={[0, h * 0.27, 0]} r={[0, 0, 90]} m={m} /></> : null}</Gr>; };
// foto pernikahan: dua boneka polos, tanpa kemiripan siapa pun
export const photoTex = () => ctex('foto', 420, 520, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#CBD9D6'); g.addColorStop(1, '#E9DCC8'); c.fillStyle = g; c.fillRect(0, 0, w, h); blotch(c, w * 0.5, h * 0.75, 170, '#8DB38B', 0.35, 5);
  const P = (x: number, col: string, hair: string, lady: boolean) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, h * 0.86, lady ? 88 : 96, 150, 0, 0, 7); c.fill(); if (lady) { c.fillStyle = hair; c.beginPath(); c.ellipse(x, h * 0.44, 86, 92, 0, 0, 7); c.fill(); } c.fillStyle = PAL.cream; c.beginPath(); c.arc(x, h * 0.46, 76, 0, 7); c.fill(); c.fillStyle = hair; c.beginPath(); c.arc(x, h * 0.44, 78, Math.PI * 1.03, Math.PI * 1.97); c.fill(); c.strokeStyle = '#17161C'; c.lineWidth = 5; c.lineCap = 'round'; [-1, 1].forEach((k) => { c.beginPath(); c.arc(x + k * 26, h * 0.475, 9, Math.PI, 0); c.stroke(); }); c.beginPath(); c.arc(x, h * 0.505, 14, 0.2, Math.PI - 0.2); c.stroke(); };
  P(w * 0.33, '#3F4A66', '#211C20', false); P(w * 0.67, '#F3EDE4', '#3B2822', true);
});
export const Frame: React.FC<{p?: V3; r?: V3; w?: number; h?: number; map?: THREE.Texture; c?: string}> = ({p, r, w = 0.3, h = 0.37, map, c = '#A87843'}) => { const fm = mat('#ffffff', {sf: wood('bkn' + c, c, {seed: 101}), box: 0.35, rough: 0.5}), fv = mat('#ffffff', {sf: wood('bkn' + c, c, {seed: 101}), box: 0.35, rot: true, rough: 0.5}); return <Gr p={p} r={r}><T g={G.rbox(w + 0.02, h + 0.02, 0.016, 0.004)} c="#3A2C22" />{[-1, 1].map((k) => <React.Fragment key={k}><T g={G.rbox(0.030, h + 0.056, 0.026, 0.007)} p={[k * (w / 2 + 0.013), 0, 0.002]} m={fv} /><T g={G.rbox(w + 0.056, 0.030, 0.026, 0.007)} p={[0, k * (h / 2 + 0.013), 0.002]} m={fm} /><T g={G.rbox(0.007, h + 0.004, 0.006, 0.002, 1)} p={[k * (w / 2 - 0.001), 0, 0.0135]} m={brass()} cast={false} /><T g={G.rbox(w + 0.004, 0.007, 0.006, 0.002, 1)} p={[0, k * (h / 2 - 0.001), 0.0135]} m={brass()} cast={false} /></React.Fragment>)}<T g={G.plane(w, h)} p={[0, 0, 0.0115]} m={mat('#ffffff', {map: map ?? photoTex(), rough: 0.35, env: 0.7})} /></Gr>; };
export const absTex = (k: number) => ctex('abs' + k, 256, 320, (c, w, h) => { const P = [['#E0AD1A', '#4F5A73', '#EDEFEE'], ['#5CC3DC', '#F2E8D9', '#4F5A73'], ['#8FB79A', '#E9DDC4', '#5E6B84']][k % 3]; c.fillStyle = P[2]; c.fillRect(0, 0, w, h); c.fillStyle = P[0]; c.beginPath(); c.arc(w * 0.62, h * 0.36, 62, 0, 7); c.fill(); c.fillStyle = P[1]; c.beginPath(); c.moveTo(0, h); c.lineTo(0, h * 0.7); c.quadraticCurveTo(w * 0.4, h * 0.45, w, h * 0.76); c.lineTo(w, h); c.fill(); });

export {Window} from '../build'; // jendela: kusen rinci + kebun berparalaks
// ---- hujan dalam volume (instanced); t beku → diam
export const Rain: React.FC<{box: [V3, V3]; n?: number; t: number; len?: number; speed?: number; a?: number; w?: number; slant?: number}> = ({box, n = 220, t, len = 0.3, speed = 7, a = 0.5, w = 0.004, slant = 0.12}) => {
  const ref = useRef<THREE.InstancedMesh | null>(null); const m = useMemo(() => new THREE.InstancedMesh(G.box(), glow('#EDF3F5', {alpha: a}), n), [n, a]);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, slant)); const [lo, hi] = box, H = hi[1] - lo[1];
  for (let i = 0; i < n; i++) { const k = (rnd(i * 7 + 3) + (t * speed * (0.85 + rnd(i) * 0.3)) / H) % 1; const y = hi[1] - k * H; M.compose(new THREE.Vector3(lerp(lo[0], hi[0], rnd(i * 3 + 1)) + (y - lo[1]) * slant, y, lerp(lo[2], hi[2], rnd(i * 5 + 2))), q, new THREE.Vector3(w, len * (0.7 + rnd(i * 11) * 0.6), w)); m.setMatrixAt(i, M); }
  m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; void ref; return <primitive object={m} />;
};
// ---- chevron oranye sepanjang kurva; on(i) 0..1 = menyala
const chevGeo = () => mg('chev', () => { const s = new THREE.Shape(); s.moveTo(0, 0.5); s.lineTo(0.5, 0.12); s.lineTo(0.5, -0.32); s.lineTo(0, 0.06); s.lineTo(-0.5, -0.32); s.lineTo(-0.5, 0.12); s.closePath(); const g = new THREE.ShapeGeometry(s); g.rotateX(-Math.PI / 2); return g; });
export const Chevrons: React.FC<{pts: V3[]; n: number; w?: number; on: (i: number) => number; up?: (u: number) => V3; from?: number; to?: number; ease?: (u: number) => number; size?: (u: number) => number}> = ({pts, n, w = 0.26, on, up, from = 0, to = 1, ease, size}) => {
  const c = useMemo(() => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), [JSON.stringify(pts)]);
  return <group>{Array.from({length: n}, (_, i) => { const k = clamp(on(i)); if (k <= 0.01) return null; const u0 = n === 1 ? 0 : i / (n - 1), u = from + (to - from) * (ease ? ease(u0) : u0); const p = c.getPointAt(clamp(u)), tg = c.getTangentAt(clamp(u)).normalize(); const U = new THREE.Vector3(...(up ? up(u) : ([0, 1, 0] as V3))); const z = tg.clone().negate(), x = new THREE.Vector3().crossVectors(U, z).normalize(), y = new THREE.Vector3().crossVectors(z, x);
    const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); const s = w * (size ? size(u) : 1) * (0.7 + 0.3 * k);
    return <mesh key={i} geometry={chevGeo()} position={p} quaternion={q} scale={[s, s, s * 0.82]} material={glow(PAL.chevron, {alpha: Math.round(k * 10) / 10 * 0.97, side: THREE.DoubleSide, fog: false, k: 1.06})} renderOrder={5} />; })}</group>;
};
// bayangan kontak lembut di lantai
export const Blob: React.FC<{p: V3; s: [number, number]; a?: number; yaw?: number}> = ({p, s, a = 0.45, yaw = 0}) => <mesh geometry={G.plane(1, 1)} position={[p[0], p[1] + 0.003, p[2]]} rotation={[-Math.PI / 2, 0, rad(yaw)]} scale={[s[0], s[1], 1]} material={glow('#1E2740', {map: radial('blob', [[0, 'rgba(255,255,255,0.95)'], [0.45, 'rgba(255,255,255,0.6)'], [1, 'rgba(255,255,255,0)']]), alpha: a, polygonOffset: true})} renderOrder={1} />;
// kepul kabut (sprite besar)
export const Mist: React.FC<{p: V3; s: number; a?: number; c?: string}> = ({p, s, a = 0.4, c = '#D5DDE0'}) => <sprite position={p} scale={[s, s * 0.55, 1]}><spriteMaterial map={radial('kabut', [[0, 'rgba(255,255,255,0.8)'], [0.5, 'rgba(255,255,255,0.35)'], [1, 'rgba(255,255,255,0)']])} color={c} transparent opacity={a} depthWrite={false} fog={false} /></sprite>;
void tubeGeo; void mul; void Panel; void woodTex; void leafMat; void LEAF; void fabricTex;
