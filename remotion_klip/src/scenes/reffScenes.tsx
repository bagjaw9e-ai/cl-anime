// ADEGAN REFF (sinematik, ruang gelap lampu meja hangat, tanpa presenter). level 1/2/3 = reff ke-1/2/3 (naik level).
// Semua adegan = SVG 1080x1920 penuh. Waktu: T = detik lagu, t = detik sejak adegan mulai.
import React from 'react';
import {Character} from '../components/Character';
import {BlurThumb, Stamp} from '../cards/common';
import {MedicalReport} from '../cards/MedicalReport';
import {BrainScan} from '../cards/BrainScan';
import {FamilyCard} from '../cards/FamilyCard';
import {LabResult} from '../cards/LabResult';
import {ChatStack} from '../cards/ChatStack';
import {WeddingPhoto} from '../cards/WeddingPhoto';
import {PolaroidWife} from '../cards/Polaroid';
import {bout, cl, eio, hash, lin} from '../anim';
import {FONT} from '../fonts';

export type Level = 1 | 2 | 3;

/* ---------------- ruangan gelap hangat: dinding, cahaya lampu meja kiri atas, debu ---------------- */
export const WarmRoom: React.FC<{T: number; lamp?: number; red?: number}> = ({T, lamp = 1, red = 0}) => (
  <g>
    <defs>
      <linearGradient id="wr-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140C08" /><stop offset="0.5" stopColor="#24160E" /><stop offset="1" stopColor="#0C0705" /></linearGradient>
      <radialGradient id="wr-lamp" cx="0.22" cy="0.18" r="0.85"><stop offset="0" stopColor="#FFB866" stopOpacity={0.55} /><stop offset="0.45" stopColor="#C8743A" stopOpacity={0.18} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
      <radialGradient id="wr-red" cx="0.5" cy="0.75" r="0.7"><stop offset="0" stopColor="#E0283A" stopOpacity={0.4} /><stop offset="1" stopColor="#E0283A" stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#wr-wall)" />
    <rect width={1080} height={1920} fill="url(#wr-lamp)" opacity={lamp} />
    {red > 0 && <rect width={1080} height={1920} fill="url(#wr-red)" opacity={red} />}
  </g>
);
export const Dust: React.FC<{T: number; n?: number; op?: number}> = ({T, n = 40, op = 1}) => (
  <g opacity={op}>
    {Array.from({length: n}).map((_, i) => {
      const x = (hash(i * 3.1) * 1080 + Math.sin(T * 0.3 + i) * 40) % 1080;
      const y = ((hash(i * 7.7) * 1920 - T * (10 + hash(i) * 18)) % 1920 + 1920) % 1920;
      return <circle key={i} cx={x} cy={y} r={1.2 + hash(i * 5.3) * 2.6} fill="#FFD9A8" opacity={(0.15 + hash(i * 9.1) * 0.3) * (0.6 + 0.4 * Math.sin(T * 1.2 + i))} />;
    })}
  </g>
);
// gelapkan area caption atas + bawah supaya teks terbaca & sinematik
export const Letterbox: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="lb-t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.85} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient>
      <linearGradient id="lb-b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#000" stopOpacity={0.9} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient>
      <radialGradient id="lb-v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient>
    </defs>
    <rect width={1080} height={560} fill="url(#lb-t)" />
    <rect y={1480} width={1080} height={440} fill="url(#lb-b)" />
    <rect width={1080} height={1920} fill="url(#lb-v)" />
  </g>
);

export const CorkDefs: React.FC = () => (
  <defs>
    <pattern id="cork" width={60} height={60} patternUnits="userSpaceOnUse">
      <rect width={60} height={60} fill="#A87B4A" />
      {Array.from({length: 26}).map((_, i) => <circle key={i} cx={hash(i * 1.7) * 60} cy={hash(i * 3.9) * 60} r={0.8 + hash(i) * 1.8} fill={hash(i * 5) > 0.5 ? '#8A6236' : '#C49866'} opacity={0.8} />)}
    </pattern>
  </defs>
);
/* ---------------- PAPAN GABUS: polaroid layar HP blur + benang merah ke foto wajah suami ---------------- */
// koordinat papan (dunia): pusat (540, 960), ukuran 1000x1000
export const BOARD = {x: 40, y: 460, w: 1000, h: 1000, cx: 540, cy: 960};
type Item = {x: number; y: number; r: number; kind: 'thumb' | 'med' | 'scan' | 'chat' | 'kk' | 'lab' | 'stamps' | 'wife' | 'wedding' | 'heart'; s: number; seed: number; lvl: Level};
const ITEMS: Item[] = (() => {
  const out: Item[] = [];
  // 18 polaroid layar HP di lingkar luar (level 1)
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + 0.2;
    const rr = 300 + hash(i * 4.4) * 105;
    out.push({x: BOARD.cx + Math.cos(a) * rr * 0.98, y: BOARD.cy + Math.sin(a) * rr * 0.98, r: (hash(i) - 0.5) * 18, kind: 'thumb', s: 0.85 + hash(i * 2.2) * 0.3, seed: i + 1, lvl: 1});
  }
  // level 2: dokumen medis & scan otak
  out.push({x: 250, y: 650, r: -7, kind: 'med', s: 0.3, seed: 101, lvl: 2});
  out.push({x: 840, y: 1270, r: 6, kind: 'scan', s: 0.3, seed: 102, lvl: 2});
  out.push({x: 830, y: 640, r: 5, kind: 'chat', s: 0.3, seed: 103, lvl: 2});
  // level 3: KK, lab, stempel, foto istri, foto nikah
  out.push({x: 240, y: 1260, r: -5, kind: 'kk', s: 0.3, seed: 201, lvl: 3});
  out.push({x: 540, y: 600, r: 3, kind: 'lab', s: 0.28, seed: 202, lvl: 3});
  out.push({x: 540, y: 1330, r: -3, kind: 'stamps', s: 0.3, seed: 203, lvl: 3});
  out.push({x: 330, y: 950, r: -9, kind: 'wife', s: 0.3, seed: 204, lvl: 3});
  out.push({x: 760, y: 950, r: 8, kind: 'wedding', s: 0.26, seed: 205, lvl: 3});
  return out;
})();
const itemSize = (k: Item['kind']): [number, number] => k === 'thumb' ? [150, 180] : k === 'med' ? [820, 640] : k === 'scan' ? [820, 640] : k === 'chat' ? [760, 680]
  : k === 'kk' ? [820, 560] : k === 'lab' ? [760, 560] : k === 'stamps' ? [820, 620] : k === 'wife' ? [560, 660] : k === 'wedding' ? [430, 520] : [200, 200];

const ThumbPolaroid: React.FC<{seed: number}> = ({seed}) => (
  <g>
    <rect x={-75} y={-90} width={150} height={180} fill="#F6F2E8" />
    <BlurThumb x={-65} y={-80} w={130} h={130} seed={seed} id={`bt${seed}`} />
    <rect x={-50} y={62} width={100} height={8} rx={4} fill="#B8B0A0" />
  </g>
);
const StaticMini: React.FC<{kind: Item['kind']}> = ({kind}) => {
  const [w, h] = itemSize(kind);
  const P = {t: 3, T: 999, d: 3, w, h};
  return (
    <g transform={`translate(${-w / 2},${-h / 2})`}>
      {kind === 'med' && <MedicalReport {...P} />}
      {kind === 'scan' && <BrainScan {...P} />}
      {kind === 'chat' && <ChatStack {...P} />}
      {kind === 'kk' && <FamilyCard {...P} />}
      {kind === 'lab' && <LabResult {...P} />}
      {kind === 'stamps' && <StampsBoard3 w={w} h={h} />}
      {kind === 'wife' && <PolaroidWife {...P} />}
      {kind === 'wedding' && <WeddingPhoto w={w} h={h} id="bw" />}
    </g>
  );
};
const StampsBoard3: React.FC<{w: number; h: number}> = ({w, h}) => (
  <svg width={w} height={h}><rect width={w} height={h} fill="#F3EEE3" />
    <Stamp x={w * 0.3} y={h * 0.35} text="DINGIN" t={1} color="#2F7FD8" rot={-10} />
    <Stamp x={w * 0.7} y={h * 0.5} text="NGAMUK" t={1} color="#D6303A" rot={8} />
    <Stamp x={w * 0.5} y={h * 0.78} text="MISKIN GAIRAH" t={1} color="#6E7480" rot={-4} s={0.85} /></svg>
);
const PinDot: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g><ellipse cx={x + 5} cy={y + 9} rx={11} ry={4} fill="#000" opacity={0.4} /><circle cx={x} cy={y} r={11} fill="#D9363E" /><circle cx={x - 3} cy={y - 4} r={4} fill="#fff" opacity={0.45} /></g>
);

export const CorkBoard: React.FC<{T: number; t: number; level: Level; strings: number; heart?: React.ReactNode; glowPulse?: number}> = ({T, t, level, strings, heart, glowPulse = 0}) => {
  const items = ITEMS.filter((it) => it.lvl <= level);
  const center = {x: BOARD.cx, y: BOARD.cy};
  return (
    <g>
      <CorkDefs />
      <defs>
        <radialGradient id="cork-l" cx="0.25" cy="0.15" r="0.95"><stop offset="0" stopColor="#FFD08A" stopOpacity={0.35} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></radialGradient>
      </defs>
      {/* bingkai kayu + papan */}
      <rect x={BOARD.x - 30} y={BOARD.y - 30} width={BOARD.w + 60} height={BOARD.h + 60} rx={10} fill="#3A2416" />
      <rect x={BOARD.x - 30} y={BOARD.y - 30} width={BOARD.w + 60} height={BOARD.h + 60} rx={10} fill="none" stroke="#5A3A24" strokeWidth={6} />
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} fill="url(#cork)" />
      {/* item */}
      {items.map((it, i) => (
        <g key={i} transform={`translate(${it.x},${it.y}) rotate(${it.r}) scale(${it.s})`}>
          <rect x={-itemSize(it.kind)[0] / 2 + 10} y={-itemSize(it.kind)[1] / 2 + 14} width={itemSize(it.kind)[0]} height={itemSize(it.kind)[1]} fill="#000" opacity={0.35} />
          {it.kind === 'thumb' ? <ThumbPolaroid seed={it.seed} /> : <StaticMini kind={it.kind} />}
        </g>
      ))}
      {/* foto wajah suami di tengah */}
      <g transform={`translate(${center.x},${center.y}) rotate(-2)`}>
        <rect x={-120} y={-150} width={250} height={300} fill="#000" opacity={0.4} transform="translate(10,14)" />
        <rect x={-125} y={-150} width={250} height={300} fill="#F6F2E8" />
        <defs><clipPath id="cb-face"><rect x={-110} y={-136} width={220} height={220} /></clipPath></defs>
        <rect x={-110} y={-136} width={220} height={220} fill="#5A6478" />
        <g clipPath="url(#cb-face)"><Character x={0} y={-30 + 524 * 0.85} scale={0.85} pose="presenter_idle" expression={level >= 2 ? 'cold' : 'numb'} id={`cbf${level}`} noShadow /></g>
        <text x={0} y={122} textAnchor="middle" fontFamily={FONT} fontStyle="italic" fontSize={28} fill="#3A3040">SUAMI?</text>
      </g>
      {/* benang merah (melendut), digambar progresif */}
      {items.map((it, i) => {
        const n = items.length, k = cl(strings * n - i * 0.85);
        if (k <= 0) return null;
        const sx = it.x, sy = it.y - (it.kind === 'thumb' ? 80 * it.s : itemSize(it.kind)[1] * it.s * 0.42);
        const ex = center.x + (hash(i) - 0.5) * 60, ey = center.y - 135;
        const mx = (sx + ex) / 2, my = (sy + ey) / 2 + 40 + hash(i * 3) * 30;
        const L = Math.hypot(ex - sx, ey - sy) * 1.1;
        return (
          <g key={`s${i}`}>
            <path d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`} stroke="#000" strokeWidth={5} fill="none" opacity={0.3} transform="translate(4,8)" strokeDasharray={`${L * k} ${L}`} />
            <path d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`} stroke="#D3202E" strokeWidth={4.5} fill="none" strokeDasharray={`${L * k} ${L}`} />
            {glowPulse > 0 && <path d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`} stroke="#FF4050" strokeWidth={14} fill="none" opacity={0.35 * glowPulse} strokeDasharray={`${L * k} ${L}`} />}
            <PinDot x={sx} y={sy} />
          </g>
        );
      })}
      <PinDot x={center.x} y={center.y - 135} />
      {heart}
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} fill="url(#cork-l)" />
    </g>
  );
};

/* ---------------- FOTO PERNIKAHAN DI KASUR, ROBEK (2 / 4 bagian) ---------------- */
const jag = (n: number, seed: number, amp: number) => Array.from({length: n + 1}).map((_, i) => (hash(seed + i * 1.37) - 0.5) * amp);
export const WeddingTear: React.FC<{T: number; t: number; level: Level}> = ({T, t, level}) => {
  const pw = 520, ph = 620;
  const tear = eio(lin(t, 0.7, 2.9));
  const four = level >= 2;
  const vj = jag(12, 11 + level, 40), hj = jag(10, 23 + level, 40);
  const vx = (i: number) => pw / 2 + vj[i];
  const hy = (i: number) => ph / 2 + hj[i];
  const leftPoly = `0,0 ${vj.map((_, i) => `${vx(i)},${(i / 12) * ph}`).join(' ')} 0,${ph}`;
  const rightPoly = `${pw},0 ${vj.map((_, i) => `${vx(i)},${(i / 12) * ph}`).join(' ')} ${pw},${ph}`;
  const topPoly = `0,0 ${pw},0 ${hj.map((_, i) => `${pw - (i / 10) * pw},${hy(10 - i)}`).join(' ')}`;
  const botPoly = `0,${ph} ${pw},${ph} ${hj.map((_, i) => `${pw - (i / 10) * pw},${hy(10 - i)}`).join(' ')}`;
  const pieces = four ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] : [[-1, 0], [1, 0]];
  return (
    <g>
      <defs>
        <clipPath id={`wt-l${level}`}><polygon points={leftPoly} /></clipPath><clipPath id={`wt-r${level}`}><polygon points={rightPoly} /></clipPath>
        <clipPath id={`wt-t${level}`}><polygon points={topPoly} /></clipPath><clipPath id={`wt-b${level}`}><polygon points={botPoly} /></clipPath>
        <linearGradient id="wt-blanket" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5A2A24" /><stop offset="1" stopColor="#2A120F" /></linearGradient>
        <radialGradient id="wt-lamp" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFC27A" stopOpacity={0.45} /><stop offset="1" stopColor="#000" stopOpacity={0.5} /></radialGradient>
      </defs>
      {/* kasur tampak atas: selimut berlipat + bantal */}
      <rect x={-200} y={300} width={1480} height={1700} fill="url(#wt-blanket)" />
      {Array.from({length: 7}).map((_, i) => <path key={i} d={`M -200 ${520 + i * 210} Q 300 ${470 + i * 210 + hash(i) * 60} 1280 ${540 + i * 200}`} stroke="#200C0A" strokeWidth={18} fill="none" opacity={0.35} />)}
      <rect x={120} y={60} width={840} height={250} rx={90} fill="#8A7A68" />
      <rect x={120} y={60} width={840} height={250} rx={90} fill="#000" opacity={0.35} />
      <g transform={`translate(${540 - pw / 2},${1000 - ph / 2}) rotate(-6,${pw / 2},${ph / 2})`}>
        {pieces.map(([sx, sy], i) => {
          const dx = sx * tear * (four ? 70 : 90), dy = sy * tear * 70 + (four ? 0 : (i ? 1 : -1) * tear * 10), rot = sx * tear * (four ? 7 : 9) + sy * tear * 4;
          const vc = sx < 0 ? `wt-l${level}` : `wt-r${level}`;
          const inner = <g clipPath={`url(#${vc})`}><rect x={8} y={14} width={pw} height={ph} fill="#000" opacity={0.4} /><WeddingPhoto w={pw} h={ph} id={`wt${level}${i}`} /></g>;
          return (
            <g key={i} transform={`translate(${dx},${dy}) rotate(${rot},${pw / 2},${ph / 2})`}>
              {four ? <g clipPath={`url(#${sy < 0 ? `wt-t${level}` : `wt-b${level}`})`}>{inner}</g> : inner}
            </g>
          );
        })}
      </g>
      <rect x={-200} y={0} width={1480} height={1920} fill="url(#wt-lamp)" />
    </g>
  );
};

/* ---------------- KAMAR GELAP: titik merah HP berkedip, suami GEBRAK MEJA, kertas beterbangan (tanpa memukul orang) ---------------- */
// siklus gebrak di rig: telapak menyentuh meja di c = 0,86 dari 1,6 dtk -> fase 1,376 - 0,23 = 1,146 => kontak di T = 0,23 + 1,6k (tiap 2 beat, termasuk downbeat)
export const SLAM_PHASE = 1.146;
export const slamHits = (a: number, b: number) => { const o: number[] = []; for (let x = 0.23; x < b; x += 1.6) if (x >= a) o.push(x); return o; };
export const DarkRoomSlam: React.FC<{T: number; t: number; level: Level; start: number}> = ({T, t, level, start}) => {
  const led = Math.sin(T * Math.PI * 2 * 0.9) > 0.2 ? 1 : 0.25;
  const hits = slamHits(start, T + 0.001);
  const deskY = 1390, S = 1.5;
  return (
    <g>
      <rect width={1080} height={1920} fill="#07050A" />
      <ellipse cx={540} cy={deskY - 60} rx={620} ry={520} fill={level >= 2 ? '#7A1020' : '#5A1A20'} opacity={0.32 + 0.1 * led} />
      <ellipse cx={180} cy={520} rx={420} ry={360} fill="#FFB866" opacity={0.08} />
      {/* jendela samar */}
      <rect x={760} y={520} width={220} height={300} fill="#0E1222" stroke="#1C1E2A" strokeWidth={10} />
      <rect x={90} y={700} width={200} height={14} fill="#1A1210" /><rect x={110} y={640} width={40} height={60} fill="#20160F" /><rect x={160} y={655} width={30} height={45} fill="#1C130E" />
      <Character x={540} y={deskY + 328 * S} scale={S} pose="slamming_desk_standing" expression="angry" id={`slam${level}`} slamPhase={SLAM_PHASE} rim rimColor="#FF8A7A" rimColor2="#FF3A4A" noShadow />
      {/* meja */}
      <rect x={80} y={deskY} width={920} height={34} rx={8} fill="#3A2418" />
      <rect x={80} y={deskY + 34} width={920} height={500} fill="#1E120C" />
      <rect x={80} y={deskY} width={920} height={8} fill="#6A4430" opacity={0.6} />
      {/* HP tergeletak, titik merah LED */}
      <g transform={`translate(800,${deskY - 6}) rotate(-8)`}>
        <rect x={-70} y={-16} width={140} height={22} rx={8} fill="#0B0B10" stroke="#2A2C36" strokeWidth={3} />
        <circle cx={44} cy={-6} r={7} fill="#FF2A3A" opacity={led} />
        <circle cx={44} cy={-6} r={30} fill="#FF2A3A" opacity={0.25 * led} />
      </g>
      {/* kertas berhamburan tiap hentakan */}
      {hits.map((h, hi) => Array.from({length: level >= 2 ? 9 : 6}).map((_, j) => {
        const dt = T - h; if (dt > 2.2) return null;
        const vx = (hash(hi * 9 + j) - 0.5) * 900, vy = -700 - hash(hi * 5 + j) * 500;
        const x = 540 + (hash(j * 3 + hi) - 0.5) * 400 + vx * dt, y = deskY - 10 + vy * dt + 620 * dt * dt;
        const rot = (hash(j + hi * 2) - 0.5) * 900 * dt;
        return <g key={`${hi}-${j}`} transform={`translate(${x},${y}) rotate(${rot})`} opacity={cl(1.6 - dt * 0.8)}>
          <rect x={-44} y={-58} width={88} height={116} fill="#EEE6D6" /><rect x={-32} y={-40} width={60} height={6} fill="#A89E8A" /><rect x={-32} y={-24} width={48} height={6} fill="#A89E8A" /></g>;
      }))}
    </g>
  );
};
// guncangan kamera per hentakan
export const slamShake = (T: number, start: number) => {
  let s = 0; for (const h of slamHits(start, T + 0.001)) { const dt = T - h; if (dt < 0.35) s = Math.max(s, 1 - dt / 0.35); }
  return {x: Math.sin(T * 90) * 14 * s, y: Math.cos(T * 77) * 10 * s};
};

/* ---------------- KERTAS HATI ditusuk pin, TINTA MERAH netes pelan (bukan darah, bukan luka) ---------------- */
const HEART = 'M 0 150 C -60 100 -200 30 -200 -60 C -200 -130 -145 -170 -95 -170 C -50 -170 -15 -140 0 -110 C 15 -140 50 -170 95 -170 C 145 -170 200 -130 200 -60 C 200 30 60 100 0 150 Z';
export const PaperHeart: React.FC<{t: number; pins: number; s?: number}> = ({t, pins, s = 1}) => {
  const ink = eio(lin(t, 0.3, 3.0));
  const drips = [[-120, 40], [-60, 100], [10, 148], [70, 96], [140, 30]];
  return (
    <g transform={`scale(${s})`}>
      <defs><clipPath id={`ph-c${pins}`}><path d={HEART} /></clipPath></defs>
      <path d={HEART} fill="#000" opacity={0.4} transform="translate(14,22)" />
      <path d={HEART} fill="#F1E8D8" />
      <g clipPath={`url(#ph-c${pins})`}>
        {/* tinta merah merembes dari pinggir */}
        <path d={HEART} fill="none" stroke="#B3141F" strokeWidth={30 + 60 * ink} opacity={0.75} />
        {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-180 + i * 60} -160 l 10 300`} stroke="#E0D4C0" strokeWidth={2} />)}
      </g>
      <path d={HEART} fill="none" stroke="#8A0E18" strokeWidth={4} />
      {/* tetes tinta */}
      {drips.map(([x, y], i) => {
        const g = cl(ink * 1.4 - i * 0.12), len = 40 + 120 * g;
        const ph = ((t * 0.45 + hash(i)) % 1);
        return (
          <g key={i} opacity={g > 0 ? 1 : 0}>
            <path d={`M ${x - 7} ${y - 4} Q ${x - 6} ${y + len * 0.6} ${x} ${y + len} Q ${x + 6} ${y + len * 0.6} ${x + 7} ${y - 4} Z`} fill="#B3141F" />
            {g > 0.6 && <ellipse cx={x} cy={y + len + 10 + ph * 260} rx={7} ry={10} fill="#C01822" opacity={1 - ph} />}
          </g>
        );
      })}
      {/* pin */}
      {Array.from({length: pins}).map((_, i) => {
        const px = pins === 1 ? 0 : -70 + i * 140, py = pins === 1 ? -60 : -80;
        const k = bout(lin(t, 0.05 + i * 0.4, 0.25 + i * 0.4), 2);
        return (
          <g key={i} transform={`translate(${px},${py + (1 - k) * -80}) scale(${0.5 + 0.5 * k})`} opacity={cl(k * 3)}>
            <ellipse cx={14} cy={30} rx={26} ry={9} fill="#000" opacity={0.4} />
            <path d="M 0 0 L 6 34 L -6 34 Z" fill="#9AA0AA" transform="rotate(20)" />
            <circle cx={0} cy={0} r={26} fill="#D9363E" /><circle cx={-8} cy={-8} r={9} fill="#fff" opacity={0.45} />
          </g>
        );
      })}
    </g>
  );
};
export const HeartInk: React.FC<{T: number; t: number; level: Level}> = ({T, t, level}) => {
  const push = 1 + 0.12 * eio(lin(t, 0, 3.2));
  return (
    <g>
      <CorkDefs />
      <rect width={1080} height={1920} fill="url(#cork)" />
      <rect width={1080} height={1920} fill="#000" opacity={0.25} />
      <g transform={`translate(540,1000) scale(${push * 1.55})`}><PaperHeart t={t} pins={level >= 2 ? 2 : 1} /></g>
      <ellipse cx={330} cy={600} rx={600} ry={500} fill="#FFC27A" opacity={0.18} />
    </g>
  );
};

/* ---------------- label kecil gaya mono di adegan reff ---------------- */
export const SceneTag: React.FC<{text: string}> = ({text}) => (
  <g transform="translate(80,1606)"><rect width={text.length * 13 + 30} height={38} rx={6} fill="rgba(10,6,4,0.75)" stroke="rgba(255,200,150,0.25)" strokeWidth={1.5} />
    <text x={15} y={26} fontFamily='"DejaVu Sans Mono", monospace' fontSize={19} letterSpacing={3} fill="#C9A88A">{text}</text></g>
);
