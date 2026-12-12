// Tekstur canvas prosedural (dibuat sekali per tab, cache): parket kayu, keramik, bata halus, langit, jendela gedung, karpet, papan teks.
import * as THREE from 'three';
import {canvasTex, rr} from './props/HandProps';
import {FONT} from '../fonts';

const rep = (t: THREE.Texture, x: number, y: number) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// parket kayu: papan memanjang dengan variasi warna + garis nat
export const woodTex = (base = '#C98F62', key = 'wood', rx = 3, ry = 3) => {
  const t = canvasTex(key + base, 512, 512, (c, w, h) => {
    const n = 8, ph = h / n;
    for (let r = 0; r < n; r++) {
      let x = -((r * 173) % 256);
      while (x < w) {
        const L = 180 + rnd(r * 31 + x) * 160;
        const k = 0.88 + rnd(r * 7 + x * 3) * 0.2;
        const col = new THREE.Color(base).multiplyScalar(k);
        c.fillStyle = '#' + col.getHexString(); c.fillRect(x, r * ph, L, ph);
        c.strokeStyle = 'rgba(60,30,20,0.35)'; c.lineWidth = 2; c.strokeRect(x, r * ph, L, ph);
        // serat kayu tipis
        c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 1;
        for (let g = 0; g < 3; g++) { const yy = r * ph + 8 + g * 18 + rnd(x + g) * 6; c.beginPath(); c.moveTo(x + 6, yy); c.lineTo(x + L - 6, yy + 2); c.stroke(); }
        x += L;
      }
    }
  });
  return rep(t, rx, ry);
};
// keramik kotak-kotak terang
export const tileTex = (base = '#EFE3D3', key = 'tile', rx = 4, ry = 4, line = 'rgba(120,100,140,0.35)') => {
  const t = canvasTex(key + base, 256, 256, (c, w, h) => {
    const n = 2, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const col = new THREE.Color(base).multiplyScalar(0.96 + rnd(i * 3 + j) * 0.06);
      c.fillStyle = '#' + col.getHexString(); c.fillRect(i * s, j * s, s, s);
    }
    c.strokeStyle = line; c.lineWidth = 3;
    for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * s, 0); c.lineTo(i * s, h); c.stroke(); c.beginPath(); c.moveTo(0, i * s); c.lineTo(w, i * s); c.stroke(); }
  });
  return rep(t, rx, ry);
};
// bata halus (garis nat tipis) di atas warna dinding
export const brickTex = (base = '#A99BD6', key = 'brick', rx = 1, ry = 1, alpha = 0.22) => {
  const t = canvasTex(key + base, 512, 512, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    const bh = 32, bw = 96;
    for (let r = 0; r < h / bh; r++) {
      for (let x = (r % 2) * -bw / 2; x < w; x += bw) {
        const k = 0.96 + rnd(r * 13 + x) * 0.07;
        const col = new THREE.Color(base).multiplyScalar(k);
        c.fillStyle = '#' + col.getHexString(); c.fillRect(x + 2, r * bh + 2, bw - 4, bh - 4);
      }
      c.fillStyle = `rgba(40,30,70,${alpha})`; c.fillRect(0, r * bh, w, 2);
      for (let x = (r % 2) * -bw / 2; x < w; x += bw) c.fillRect(x, r * bh, 2, bh);
    }
  });
  return rep(t, rx, ry);
};
// langit (gradasi vertikal + bintang opsional)
export const skyTex = (stops: Array<[number, string]>, key: string, stars = 0) => canvasTex('sky' + key, 64, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); stops.forEach(([o, col]) => g.addColorStop(o, col)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < stars; i++) { c.fillStyle = `rgba(255,255,255,${0.4 + rnd(i) * 0.6})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h * 0.6, 1.5, 1.5); }
});
// fasad gedung dengan jendela menyala acak
export const facadeTex = (base: string, lit: string, key: string, litRatio = 0.35) => canvasTex('fac' + key, 128, 256, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let y = 10; y < h - 8; y += 22) for (let x = 10; x < w - 8; x += 22) {
    const on = rnd(x * 7 + y * 13 + key.length) < litRatio;
    c.fillStyle = on ? lit : 'rgba(0,0,0,0.25)'; c.fillRect(x, y, 12, 14);
  }
});
// karpet: isi warna + bingkai garis emas
export const rugTex = (base = '#C9455E', border = '#F2C65A', key = 'rug') => canvasTex('rug' + key + base, 256, 256, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  c.strokeStyle = border; c.lineWidth = 7; c.strokeRect(18, 18, w - 36, h - 36);
  c.lineWidth = 3; c.strokeRect(32, 32, w - 64, h - 64);
});
// papan teks (plane bertekstur): latar warna + teks tebal putih
export const signTex = (text: string, bg: string, fg = '#FFFFFF', w = 512, h = 160, size = 86, border = '') => canvasTex(`sign|${text}|${bg}|${fg}|${w}|${h}|${size}|${border}`, w, h, (c) => {
  rr(c, 0, 0, w, h, 18); c.fillStyle = bg; c.fill();
  if (border) { c.strokeStyle = border; c.lineWidth = 10; rr(c, 5, 5, w - 10, h - 10, 14); c.stroke(); }
  c.fillStyle = fg; c.font = `800 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const lines = text.split('\n');
  lines.forEach((ln, i) => c.fillText(ln, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.08 + size * 0.04));
});
// gradasi radial (glow / sorot)
export const radialTex = (inner: string, outer: string, key: string) => canvasTex('rad' + key, 128, 128, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, inner); g.addColorStop(1, outer); c.fillStyle = g; c.fillRect(0, 0, w, h);
});
// berkas cahaya: gradasi memanjang (atas terang → bawah pudar) + tepi lembut
export const beamTex = (col: string, key: string) => canvasTex('beam' + key, 128, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const e = c.createLinearGradient(0, 0, w, 0); e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(0.2, 'rgba(0,0,0,0)'); e.addColorStop(0.8, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,1)');
  c.globalCompositeOperation = 'destination-out'; c.fillStyle = e; c.fillRect(0, 0, w, h);
});
