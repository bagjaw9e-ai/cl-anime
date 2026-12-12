// EKSPRESI = tekstur decal wajah (canvas) yang ditempel di permukaan kepala bola (segmen bola phi 90°±55°, theta 50°..140°).
// Kanvas 660x540 → 6 px per derajat di kedua sumbu (tanpa distorsi di ekuator). Garis hitam tegas ala referensi.
// Mata almond + alis tebal = identitas karakter pria kita. Ganti ekspresi = ganti tekstur (transisi cepat 2-3 frame lewat "kedip").
import * as THREE from 'three';

export const FACE_W = 660, FACE_H = 540;
export const FACE_PHI = (110 * Math.PI) / 180;           // lebar segmen
export const FACE_TH0 = (50 * Math.PI) / 180, FACE_TH = (90 * Math.PI) / 180;
const CX = 330, EY = 262, EDX = 94, BY = 196, MY = 372;   // pusat wajah, mata, alis, mulut (px)
const INK = '#17121F', MOUTH_IN = '#5B1F2E', TONGUE = '#E37C8A', WHITE = '#FFFFFF', BLUSH = 'rgba(255,128,140,0.35)';

export type EyeType = 'almond' | 'half' | 'star' | 'spiral' | 'wide' | 'squeeze' | 'closed' | 'happy' | 'empty' | 'side' | 'sleepy';
export type BrowType = 'normal' | 'raised' | 'angry' | 'worried' | 'flat' | 'oneUp';
export type MouthType = 'smile' | 'flat' | 'o' | 'bigO' | 'yawn' | 'grin' | 'frown' | 'smirk' | 'wavy' | 'small' | 'teeth';
export type Expr = {eyes: EyeType; brows: BrowType; mouth: MouthType; blush?: boolean; sweat?: boolean; look?: [number, number]};

// daftar ekspresi (nama → komposisi). Ekspresi brief: normal, setengah merem (cuek/lelah), bintang (kaget/kagum), spiral (pusing),
// melotot (siaga), "> <" (kesel), mulut "o" (kaget), keringat menetes, nguap — + varian storyboard.
export const EXPRESSIONS: Record<string, Expr> = {
  normal: {eyes: 'almond', brows: 'normal', mouth: 'smile'},
  half: {eyes: 'half', brows: 'flat', mouth: 'flat'},                       // setengah merem (cuek/lelah)
  star: {eyes: 'star', brows: 'raised', mouth: 'grin'},                     // mata bintang (kaget/kagum)
  spiral: {eyes: 'spiral', brows: 'worried', mouth: 'wavy'},                // mata spiral (pusing)
  alert: {eyes: 'wide', brows: 'raised', mouth: 'small'},                   // mata melotot (siaga)
  annoyed: {eyes: 'squeeze', brows: 'angry', mouth: 'frown'},               // mata "> <" (kesel)
  shocked: {eyes: 'wide', brows: 'raised', mouth: 'bigO'},                  // mulut "o" (kaget)
  sweaty: {eyes: 'half', brows: 'worried', mouth: 'wavy', sweat: true},     // keringat menetes
  yawn: {eyes: 'closed', brows: 'worried', mouth: 'yawn'},                  // nguap
  serious: {eyes: 'wide', brows: 'angry', mouth: 'flat'},                   // melotot serius (hook "jangan pernah")
  sneaky: {eyes: 'side', brows: 'angry', mouth: 'smirk', look: [1, 0]},     // diam-diam
  hooked: {eyes: 'wide', brows: 'raised', mouth: 'o', look: [0, 0.6]},      // terpaku layar HP
  tired: {eyes: 'sleepy', brows: 'worried', mouth: 'wavy'},                 // capek / ngantuk
  starShock: {eyes: 'star', brows: 'raised', mouth: 'bigO'},                // bintang + kaget
  determined: {eyes: 'almond', brows: 'angry', mouth: 'teeth'},             // mantap
  curious: {eyes: 'almond', brows: 'oneUp', mouth: 'o', look: [0.4, -0.6]}, // penasaran
  empty: {eyes: 'empty', brows: 'flat', mouth: 'flat'},                     // mata kosong (brain fog)
  tempted: {eyes: 'side', brows: 'raised', mouth: 'smirk', blush: true, look: [-1, 0.2]},
  satisfied: {eyes: 'happy', brows: 'normal', mouth: 'smile', blush: true}, // setengah merem puas
  wideTired: {eyes: 'wide', brows: 'worried', mouth: 'flat', sweat: false}, // melotot capek
  forcedShut: {eyes: 'closed', brows: 'angry', mouth: 'wavy'},              // mata dipaksa merem
};
export type ExprName = keyof typeof EXPRESSIONS;

const lineStyle = (c: CanvasRenderingContext2D, w: number) => { c.strokeStyle = INK; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; };
const almond = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) => {
  c.beginPath(); c.moveTo(x - w / 2, y);
  c.quadraticCurveTo(x, y - h * 1.1, x + w / 2, y - h * 0.15);
  c.quadraticCurveTo(x, y + h * 0.9, x - w / 2, y);
  c.closePath();
};
const star = (c: CanvasRenderingContext2D, x: number, y: number, R: number) => {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? R * 0.45 : R;
    c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  c.closePath();
};

const drawEye = (c: CanvasRenderingContext2D, e: EyeType, x: number, y: number, side: number, look: [number, number], open: number) => {
  const lx = look[0] * 7, ly = look[1] * 5;
  if (open < 0.5 && e !== 'closed' && e !== 'happy' && e !== 'squeeze' && e !== 'star' && e !== 'spiral') e = 'closed';
  switch (e) {
    case 'almond': {
      c.fillStyle = INK; almond(c, x + lx, y + ly, 62, 38); c.fill();
      c.fillStyle = WHITE; c.beginPath(); c.arc(x + lx + 11, y + ly - 10, 6.5, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'half': case 'sleepy': {
      // almond terpotong kelopak atas datar (setengah merem)
      c.save(); c.beginPath(); c.rect(x - 40, y - (e === 'sleepy' ? 0 : 4), 80, 40); c.clip();
      c.fillStyle = INK; almond(c, x + lx, y + ly, 62, 38); c.fill(); c.restore();
      lineStyle(c, 7); c.beginPath(); c.moveTo(x - 30, y - (e === 'sleepy' ? 0 : 4)); c.lineTo(x + 30, y - (e === 'sleepy' ? 2 : 6)); c.stroke();
      if (e === 'sleepy') { lineStyle(c, 4); c.beginPath(); c.moveTo(x - 20, y + 20); c.quadraticCurveTo(x, y + 27, x + 20, y + 20); c.stroke(); }
      break;
    }
    case 'side': {
      c.save(); c.beginPath(); c.rect(x - 40, y - 3, 80, 40); c.clip();
      lineStyle(c, 6); c.fillStyle = WHITE; almond(c, x, y, 54, 30); c.fill(); c.stroke();
      c.fillStyle = INK; c.beginPath(); c.arc(x + look[0] * 14, y + 6, 10, 0, Math.PI * 2); c.fill(); c.restore();
      lineStyle(c, 7); c.beginPath(); c.moveTo(x - 30, y - 3); c.lineTo(x + 30, y - 5); c.stroke();
      break;
    }
    case 'wide': {
      lineStyle(c, 6); c.fillStyle = WHITE; c.beginPath(); c.ellipse(x, y, 27, 31, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = INK; c.beginPath(); c.arc(x + lx * 1.2, y + ly * 1.4, 9, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'empty': {
      lineStyle(c, 5); c.fillStyle = '#F2F0F6'; c.beginPath(); c.ellipse(x, y, 25, 25, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(23,18,31,0.35)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 12, 0.3, Math.PI * 1.7); c.stroke();
      break;
    }
    case 'star': {
      c.fillStyle = '#FFD33D'; lineStyle(c, 5); star(c, x, y, 31); c.fill(); c.stroke();
      c.fillStyle = WHITE; c.beginPath(); c.arc(x - 6, y - 8, 4, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'spiral': {
      lineStyle(c, 5); c.beginPath();
      for (let t = 0; t < Math.PI * 5.2; t += 0.15) {
        const r = 2 + t * 1.75; const a = t * side;
        c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      c.stroke();
      break;
    }
    case 'squeeze': {
      lineStyle(c, 8); c.beginPath();
      c.moveTo(x + 18 * side, y - 16); c.lineTo(x - 16 * side, y); c.lineTo(x + 18 * side, y + 16); c.stroke();
      break;
    }
    case 'closed': {
      lineStyle(c, 7); c.beginPath(); c.moveTo(x - 24, y + 2); c.quadraticCurveTo(x, y + 12, x + 24, y + 2); c.stroke();
      break;
    }
    case 'happy': {
      lineStyle(c, 7); c.beginPath(); c.moveTo(x - 22, y + 8); c.quadraticCurveTo(x, y - 14, x + 22, y + 8); c.stroke();
      break;
    }
  }
};

const drawBrow = (c: CanvasRenderingContext2D, b: BrowType, x: number, side: number) => {
  // alis tebal: stroke bulat 13 px. side: -1 = alis kiri layar (alis kanan karakter), +1 = kanan layar
  lineStyle(c, 17);
  let y0 = BY, inner = 0, outer = 0; // offset y ujung dalam/luar
  switch (b) {
    case 'normal': inner = 2; outer = -2; break;
    case 'raised': y0 -= 16; inner = -4; outer = 2; break;
    case 'angry': inner = 14; outer = -8; break;
    case 'worried': inner = -12; outer = 8; break;
    case 'flat': y0 += 6; break;
    case 'oneUp': if (side > 0) { y0 -= 18; inner = -2; outer = 4; } else { y0 += 4; } break;
  }
  const xi = x - side * 28, xo = x + side * 32;
  c.beginPath(); c.moveTo(xi, y0 + inner); c.quadraticCurveTo(x, y0 - 6 + (inner + outer) / 2, xo, y0 + outer); c.stroke();
};

const drawMouth = (c: CanvasRenderingContext2D, m: MouthType, talk: number) => {
  const x = CX, y = MY;
  if (talk > 0.08 && (m === 'smile' || m === 'flat' || m === 'small' || m === 'frown' || m === 'teeth' || m === 'smirk' || m === 'o')) {
    // lip-sync: mulut terbuka mengikuti amplitudo VO
    const h = 6 + talk * 26, w = 30 + talk * 8;
    lineStyle(c, 5); c.fillStyle = MOUTH_IN; c.beginPath(); c.ellipse(x, y + 2, w / 2 + 4, h / 2, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    if (h > 18) { c.fillStyle = TONGUE; c.beginPath(); c.ellipse(x, y + h / 2 - 5, w / 3, 5, 0, Math.PI, 0); c.fill(); }
    return;
  }
  switch (m) {
    case 'smile': lineStyle(c, 6); c.beginPath(); c.moveTo(x - 22, y - 4); c.quadraticCurveTo(x, y + 14, x + 22, y - 4); c.stroke(); break;
    case 'flat': lineStyle(c, 6); c.beginPath(); c.moveTo(x - 18, y + 2); c.lineTo(x + 18, y + 2); c.stroke(); break;
    case 'small': lineStyle(c, 6); c.beginPath(); c.moveTo(x - 10, y); c.quadraticCurveTo(x, y + 6, x + 10, y); c.stroke(); break;
    case 'frown': lineStyle(c, 6); c.beginPath(); c.moveTo(x - 20, y + 8); c.quadraticCurveTo(x, y - 8, x + 20, y + 8); c.stroke(); break;
    case 'smirk': lineStyle(c, 6); c.beginPath(); c.moveTo(x - 18, y + 4); c.quadraticCurveTo(x + 6, y + 8, x + 22, y - 8); c.stroke(); break;
    case 'wavy': lineStyle(c, 5); c.beginPath(); c.moveTo(x - 24, y);
      for (let i = 1; i <= 6; i++) c.lineTo(x - 24 + i * 8, y + (i % 2 ? -6 : 6)); c.stroke(); break;
    case 'o': lineStyle(c, 5); c.fillStyle = MOUTH_IN; c.beginPath(); c.ellipse(x, y + 2, 11, 13, 0, 0, Math.PI * 2); c.fill(); c.stroke(); break;
    case 'bigO': lineStyle(c, 6); c.fillStyle = MOUTH_IN; c.beginPath(); c.ellipse(x, y + 6, 19, 24, 0, 0, Math.PI * 2); c.fill(); c.stroke(); break;
    case 'yawn': {
      lineStyle(c, 6); c.fillStyle = MOUTH_IN; c.beginPath(); c.ellipse(x, y + 10, 24, 36, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = TONGUE; c.beginPath(); c.ellipse(x, y + 32, 14, 9, 0, Math.PI, 0); c.fill(); break;
    }
    case 'grin': {
      lineStyle(c, 6); c.fillStyle = MOUTH_IN; c.beginPath(); c.moveTo(x - 26, y - 6); c.quadraticCurveTo(x, y + 34, x + 26, y - 6); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = TONGUE; c.beginPath(); c.ellipse(x, y + 12, 10, 5, 0, 0, Math.PI * 2); c.fill(); break;
    }
    case 'teeth': {
      lineStyle(c, 6); c.fillStyle = WHITE; c.beginPath(); c.moveTo(x - 24, y - 4); c.quadraticCurveTo(x, y + 26, x + 24, y - 4); c.closePath(); c.fill(); c.stroke();
      c.lineWidth = 3; c.beginPath(); c.moveTo(x - 20, y + 3); c.lineTo(x + 20, y + 3); c.stroke(); break;
    }
  }
};

export type FaceState = {expr: string; blink: number; talk: number; look?: [number, number]};
const texCache = new Map<string, THREE.CanvasTexture>();
export const faceTexture = (s: FaceState) => {
  const e = EXPRESSIONS[s.expr] ?? EXPRESSIONS.normal;
  const look = s.look ?? e.look ?? [0, 0];
  const talkQ = Math.round(s.talk * 5) / 5, open = 1 - s.blink;
  const key = `${s.expr}|${open > 0.5 ? 1 : 0}|${talkQ}|${look[0].toFixed(1)},${look[1].toFixed(1)}`;
  let t = texCache.get(key);
  if (t) return t;
  const cv = document.createElement('canvas'); cv.width = FACE_W; cv.height = FACE_H;
  const c = cv.getContext('2d')!;
  // skala fitur wajah 1,25x di sekitar pusat wajah (mata/alis/mulut lebih terbaca seperti referensi)
  c.translate(CX, 300); c.scale(1.25, 1.25); c.translate(-CX, -300);
  if (e.blush) { c.fillStyle = BLUSH; [-1, 1].forEach((sd) => { c.beginPath(); c.ellipse(CX + sd * 120, EY + 62, 30, 15, 0, 0, Math.PI * 2); c.fill(); }); }
  [-1, 1].forEach((sd) => drawEye(c, e.eyes, CX + sd * EDX, EY, sd, look, open));
  [-1, 1].forEach((sd) => drawBrow(c, e.brows, CX + sd * EDX, sd));
  drawMouth(c, e.mouth, talkQ);
  t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  texCache.set(key, t);
  return t;
};
