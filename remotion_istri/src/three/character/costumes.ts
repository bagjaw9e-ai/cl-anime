// Desain tokoh: tekstur badan (baju + pinggang + celana dalam satu badan pir), warna lengan/kaki, rambut, proporsi.
import * as THREE from 'three';
import {ctex, Ctx, mul, rgba} from '../tex';
import {mg, rnd} from '../geo';
import {FaceStyle} from './face';

export type Who = 'arga' | 'nisa' | 'bimo' | 'dedi';
// profil badan pir (radius, tinggi) — radius 1 = lebar terlebar
const PROF: Array<[number, number]> = [[0, 0], [0.4, 0.003], [0.74, 0.045], [0.94, 0.14], [1.0, 0.265], [0.975, 0.4], [0.9, 0.54], [0.79, 0.68], [0.665, 0.81], [0.54, 0.92], [0.4, 1.0], [0, 1.0]];
export const bodyGeo = (r: number, h: number, dz: number) => mg(`body${r}|${h}|${dz}`, () => {
  const c = new THREE.CatmullRomCurve3(PROF.map(([x, y]) => new THREE.Vector3(x * r, y * h, 0)), false, 'centripetal');
  const pts = c.getSpacedPoints(44), n = 56, pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [];
  pts.forEach((p, j) => {
    const a = pts[Math.max(0, j - 1)], b = pts[Math.min(44, j + 1)], tx = b.x - a.x, ty = b.y - a.y, l = Math.hypot(tx, ty) || 1; const nr = ty / l, ny = -tx / l;
    for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI * 2 - Math.PI, s = Math.sin(t), k = Math.cos(t); pos.push(Math.max(0, p.x) * s, p.y, Math.max(0, p.x) * k * dz); const v = new THREE.Vector3(nr * s, ny, (nr * k) / dz).normalize(); nor.push(v.x, v.y, v.z); uv.push(i / n, p.y / h); }
  });
  for (let j = 0; j < 44; j++) for (let i = 0; i < n; i++) { const p = j * (n + 1) + i, q = p + n + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
});
const W = 2048, H = 1024; // u: 0.5 = depan; kanvas atas = leher
const weave = (c: Ctx, y0: number, y1: number, a = 0.07, step = 5) => { for (let y = y0; y < y1; y += step) { c.fillStyle = `rgba(0,10,40,${a})`; c.fillRect(0, y, W, step * 0.45); } for (let x = 0; x < W; x += 7) { c.fillStyle = `rgba(255,255,255,${a * 0.6})`; c.fillRect(x, y0, 2.4, y1 - y0); } };
const wav = (c: Ctx, y: number, amp: number, col: string) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y); for (let x = 0; x <= W; x += 16) c.lineTo(x, y + Math.sin((x / W) * Math.PI * 2 * 7) * amp); c.lineTo(W, H); c.fill(); };
const folds = (c: Ctx, y0: number, y1: number, col: string, n = 26, seed = 1) => { for (let i = 0; i < n; i++) { const x = rnd(seed + i) * W, L = (0.25 + rnd(seed + i * 3) * 0.4) * (y1 - y0); c.strokeStyle = rgba(col, 0.16 + rnd(seed + i * 5) * 0.16); c.lineWidth = 2 + rnd(seed + i * 7) * 3; c.beginPath(); c.moveTo(x, y1); c.quadraticCurveTo(x + 10, y1 - L * 0.5, x + (rnd(seed + i * 9) - 0.5) * 30, y1 - L); c.stroke(); } };
const pants = (c: Ctx, y: number, col: string, line = '#000000') => { const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, mul(col, 1.02)); g.addColorStop(1, mul(col, 0.86)); c.fillStyle = g; c.fillRect(0, y, W, H - y); weave(c, y, H, 0.035, 4); c.strokeStyle = rgba(line, 0.35); c.lineWidth = 4; c.beginPath(); c.moveTo(W / 2, y); c.lineTo(W / 2, H); c.stroke(); };
const collar = (c: Ctx, col: string, ln: string, drop = 150) => { c.fillStyle = col; c.strokeStyle = ln; c.lineWidth = 6; [-1, 1].forEach((k) => { c.beginPath(); c.moveTo(W / 2, 96); c.lineTo(W / 2 + k * 118, 20); c.lineTo(W / 2 + k * 190, 66); c.lineTo(W / 2 + k * 92, 96 + drop); c.closePath(); c.fill(); c.stroke(); }); };
const btn = (c: Ctx, x: number, y: number, r: number, col: string) => { c.fillStyle = col; c.strokeStyle = 'rgba(30,30,40,0.7)'; c.lineWidth = 3.5; c.beginPath(); c.ellipse(x, y, r * 0.8, r, 0, 0, 7); c.fill(); c.stroke(); };

const DRAW: Record<Who, (c: Ctx) => void> = {
  arga: (c) => { // kaus biru bergaris melintang, kerah bulat, ujung kaus di luar celana
    pants(c, 700, '#D9C08D');
    const B = '#5598E2'; c.fillStyle = B; c.fillRect(0, 0, W, 742);
    for (let y = 118; y < 700; y += 78) { c.fillStyle = '#CFE4FA'; c.fillRect(0, y, W, 17); c.fillStyle = 'rgba(20,60,130,0.22)'; c.fillRect(0, y + 17, W, 4); }
    weave(c, 0, 742, 0.075, 5); folds(c, 420, 735, '#1E4E93', 22, 4);
    c.fillStyle = mul(B, 0.8); c.fillRect(0, 714, W, 30); c.strokeStyle = 'rgba(235,245,255,0.55)'; c.setLineDash([14, 10]); c.lineWidth = 3; c.beginPath(); c.moveTo(0, 708); c.lineTo(W, 708); c.stroke(); c.setLineDash([]);
    c.fillStyle = 'rgba(30,24,20,0.34)'; c.fillRect(0, 744, W, 12);
    c.fillStyle = mul(B, 0.78); c.fillRect(0, 0, W, 66); for (let x = 0; x < W; x += 14) { c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(x, 0, 6, 62); }
  },
  bimo: (c) => { // kemeja krem kancing depan, garis kotak tipis, ikat pinggang cokelat, jeans
    pants(c, 742, '#7B9ACF', '#22345F');
    const B = '#E9DDC4'; c.fillStyle = B; c.fillRect(0, 0, W, 742);
    c.strokeStyle = 'rgba(166,134,92,0.30)'; c.lineWidth = 4; for (let x = 0; x < W; x += 92) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 742); c.stroke(); } for (let y = 40; y < 742; y += 84) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    weave(c, 0, 742, 0.045, 5); folds(c, 380, 742, '#8D7650', 26, 9);
    c.fillStyle = 'rgba(255,250,238,0.55)'; c.fillRect(W / 2 - 30, 60, 60, 682); c.strokeStyle = 'rgba(110,90,60,0.6)'; c.lineWidth = 4; [-30, 30].forEach((k) => { c.beginPath(); c.moveTo(W / 2 + k, 90); c.lineTo(W / 2 + k, 742); c.stroke(); });
    [230, 350, 470, 590, 700].forEach((y) => btn(c, W / 2, y, 13, '#7A5A3A'));
    c.strokeStyle = 'rgba(110,90,60,0.7)'; c.lineWidth = 5; c.strokeRect(W / 2 + 130, 330, 150, 150); c.beginPath(); c.moveTo(W / 2 + 130, 368); c.lineTo(W / 2 + 280, 368); c.stroke();
    collar(c, '#F1E7D2', 'rgba(110,90,60,0.8)', 110);
    c.fillStyle = '#5E3F2A'; c.fillRect(0, 740, W, 44); c.fillStyle = '#D9C98F'; c.fillRect(W / 2 - 34, 736, 68, 52); c.fillStyle = '#5E3F2A'; c.fillRect(W / 2 - 20, 750, 40, 24);
  },
  nisa: (c) => { // kardigan merah muda terbuka, dalaman krem, celana abu
    pants(c, 760, '#8C939D', '#3A4048');
    c.fillStyle = '#F4EDE2'; c.fillRect(0, 0, W, 760); weave(c, 0, 760, 0.03, 5); folds(c, 420, 760, '#A89A84', 10, 21);
    const B = '#E79AB8'; [-1, 1].forEach((k) => { // dua sisi kardigan
      c.save(); c.beginPath(); c.moveTo(W / 2 + k * 118, 0); c.quadraticCurveTo(W / 2 + k * 60, 330, W / 2 + k * 104, 800); c.lineTo(W / 2 + k * W / 2, 800); c.lineTo(W / 2 + k * W / 2, 0); c.closePath(); c.fillStyle = B; c.fill(); c.clip();
      for (let x = 0; x < W; x += 18) { c.fillStyle = 'rgba(150,50,95,0.10)'; c.fillRect(x, 0, 7, 800); } for (let y = 0; y < 800; y += 9) { c.fillStyle = 'rgba(255,255,255,0.09)'; c.fillRect(0, y, W, 4); }
      folds(c, 380, 760, '#8C3A5E', 14, k + 33);
      c.fillStyle = 'rgba(176,74,116,0.35)'; c.fillRect(0, 744, W, 56); for (let x = 0; x < W; x += 14) { c.fillStyle = 'rgba(255,255,255,0.14)'; c.fillRect(x, 744, 6, 56); }
      c.restore();
      c.strokeStyle = '#C9708F'; c.lineWidth = 30; c.beginPath(); c.moveTo(W / 2 + k * 128, 0); c.quadraticCurveTo(W / 2 + k * 72, 330, W / 2 + k * 116, 800); c.stroke(); c.strokeStyle = 'rgba(120,40,72,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(W / 2 + k * 144, 0); c.quadraticCurveTo(W / 2 + k * 88, 330, W / 2 + k * 132, 800); c.stroke();
    });
    [300, 440, 580, 700].forEach((y) => btn(c, W / 2 + 92, y, 12, '#F7E9EE'));
    c.fillStyle = 'rgba(40,40,52,0.3)'; c.fillRect(0, 800, W, 10);
  },
  dedi: (c) => { // baju kerja hijau bernoda cat, saku, celana cokelat
    pants(c, 736, '#8A5E38', '#3A2412');
    const B = '#5E8F63'; c.fillStyle = B; c.fillRect(0, 0, W, 744); weave(c, 0, 744, 0.055, 5); folds(c, 360, 742, '#24482E', 28, 41);
    c.strokeStyle = 'rgba(28,56,36,0.75)'; c.lineWidth = 5; c.beginPath(); c.moveTo(W / 2 + 26, 80); c.lineTo(W / 2 + 26, 742); c.stroke(); [240, 370, 500, 630].forEach((y) => btn(c, W / 2, y, 12, '#E7E2CF'));
    [-1, 1].forEach((k) => { c.strokeRect(W / 2 + k * 215 - 80, 330, 160, 160); c.beginPath(); c.moveTo(W / 2 + k * 215 - 80, 372); c.lineTo(W / 2 + k * 215, 396); c.lineTo(W / 2 + k * 215 + 80, 372); c.stroke(); });
    collar(c, '#6E9F72', 'rgba(28,56,36,0.8)', 100);
    const P = ['#F3F2EC', '#F3F2EC', '#F3F2EC', '#E0AD1A', '#5CC3DC']; // noda cat
    for (let i = 0; i < 46; i++) { const x = rnd(i * 3 + 5) * W, y = 120 + rnd(i * 7 + 2) * 860, r = 6 + Math.pow(rnd(i * 11), 3) * 34; c.fillStyle = P[Math.floor(rnd(i * 13) * 5)]; c.beginPath(); c.ellipse(x, y, r, r * (0.8 + rnd(i) * 0.5), 0, 0, 7); c.fill(); if (r > 15) { c.beginPath(); c.ellipse(x + r * 0.2, y + r * 1.5, r * 0.26, r * 1.1, 0, 0, 7); c.fill(); } for (let q = 0; q < 3; q++) { c.beginPath(); c.arc(x + (rnd(i + q * 9) - 0.5) * r * 5, y + (rnd(i * 2 + q * 5) - 0.5) * r * 4, 2 + rnd(i + q) * 4, 0, 7); c.fill(); } }
    c.fillStyle = 'rgba(20,16,12,0.4)'; c.fillRect(0, 742, W, 12);
  },
};
export const bodyTex = (w: Who) => ctex('body' + w, W, H, DRAW[w]);
// kain lengan (u keliling, v sepanjang lengan)
export const sleeveTex = (w: Who) => ctex('slv' + w, 256, 512, (c, a, b) => {
  const col = {arga: '#5598E2', bimo: '#E9DDC4', nisa: '#E79AB8', dedi: '#5E8F63'}[w]; c.fillStyle = col; c.fillRect(0, 0, a, b);
  if (w === 'arga') for (let y = 0; y < b - 90; y += 74) { c.fillStyle = '#CFE4FA'; c.fillRect(0, y + 22, a, 17); }
  if (w === 'nisa') for (let x = 0; x < a; x += 16) { c.fillStyle = 'rgba(150,50,95,0.13)'; c.fillRect(x, 0, 6, b); }
  if (w === 'bimo') { c.strokeStyle = 'rgba(166,134,92,0.3)'; c.lineWidth = 3; for (let x = 0; x < a; x += 42) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, b); c.stroke(); } for (let y = 0; y < b; y += 44) { c.beginPath(); c.moveTo(0, y); c.lineTo(a, y); c.stroke(); } }
  if (w === 'dedi') for (let i = 0; i < 8; i++) { c.fillStyle = '#F3F2EC'; c.beginPath(); c.arc(rnd(i * 3) * a, rnd(i * 7) * b, 3 + rnd(i) * 9, 0, 7); c.fill(); }
  for (let y = 0; y < b; y += 5) { c.fillStyle = 'rgba(0,10,40,0.06)'; c.fillRect(0, y, a, 2.2); }
  for (let i = 0; i < 12; i++) { const y = rnd(i * 5 + 2) * b; c.strokeStyle = 'rgba(20,20,40,0.10)'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(a / 2, y + 16, a, y); c.stroke(); }
});
export const pantTex = (w: Who) => ctex('pnt' + w, 256, 512, (c, a, b) => {
  const col = {arga: '#D9C08D', bimo: '#7B9ACF', nisa: '#8C939D', dedi: '#8A5E38'}[w]; c.fillStyle = col; c.fillRect(0, 0, a, b);
  for (let y = 0; y < b; y += 4) { c.fillStyle = 'rgba(10,10,30,0.045)'; c.fillRect(0, y, a, 1.8); }
  c.strokeStyle = 'rgba(30,26,30,0.4)'; c.lineWidth = 3; [0.25, 0.75].forEach((u) => { c.beginPath(); c.moveTo(a * u, 0); c.lineTo(a * u, b); c.stroke(); });
  if (w === 'dedi') for (let i = 0; i < 9; i++) { c.fillStyle = '#EDEBE2'; c.beginPath(); c.ellipse(rnd(i * 3 + 1) * a, rnd(i * 7 + 4) * b, 3 + rnd(i) * 7, 5 + rnd(i * 2) * 10, 0, 0, 7); c.fill(); }
  if (w === 'bimo') { c.fillStyle = 'rgba(214,228,250,0.25)'; c.fillRect(a * 0.36, 0, a * 0.28, b); }
});
export type Costume = {headR: number; bodyR: number; bodyH: number; legL: number; sleeve: number; sleeveR: number; pantC: string; cuffC: string; shirtC: string; face: FaceStyle; shoulder: number; dz: number};
export const COST: Record<Who, Costume> = {
  arga: {headR: 0.298, bodyR: 0.255, bodyH: 0.575, legL: 0.45, sleeve: 0.46, sleeveR: 0.066, pantC: '#D9C08D', cuffC: '#C4AA76', shirtC: '#5598E2', shoulder: 0.176, dz: 0.94, face: {brow: '#211C20', browW: 4.0, browL: 7.4, stubble: true}},
  bimo: {headR: 0.284, bodyR: 0.212, bodyH: 0.54, legL: 0.45, sleeve: 0.62, sleeveR: 0.056, pantC: '#7B9ACF', cuffC: '#A9C0E6', shirtC: '#E9DDC4', shoulder: 0.148, dz: 0.94, face: {brow: '#1B1A24', browW: 3.3, browL: 6.8}},
  nisa: {headR: 0.28, bodyR: 0.205, bodyH: 0.525, legL: 0.44, sleeve: 0.9, sleeveR: 0.052, pantC: '#8C939D', cuffC: '#7A818B', shirtC: '#E79AB8', shoulder: 0.138, dz: 0.92, face: {brow: '#3B2822', browW: 2.4, browL: 6.0, lash: true}},
  dedi: {headR: 0.278, bodyR: 0.23, bodyH: 0.52, legL: 0.41, sleeve: 0.6, sleeveR: 0.06, pantC: '#8A5E38', cuffC: '#7A5230', shirtC: '#5E8F63', shoulder: 0.158, dz: 0.96, face: {brow: '#8E8880', browW: 4.0, browL: 6.6, wrinkle: true}},
};
