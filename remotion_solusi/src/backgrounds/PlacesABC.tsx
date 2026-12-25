// TEMPAT BARU fase A (taman resepsi malam), B (ruang tamu rumah baru), C (ruang kerja tengah malam).
// Tiap tempat punya beberapa SUDUT di sumbu x dunia (ZX) supaya kalimat bergantian latar tanpa ganti lokasi. Bidang karakter = kedalaman 1, kaki di FOOT.
// Benda latar memakai garis gelap tipis senada (bukan tinta tebal) supaya karakter tetap paling depan.
import React from 'react';
import {INK, clamp, lerp, rand} from '../theme';
import {useUid} from '../illustrations/base';
import {Cone, Dust, Halo, Lyr, Pal, PlaceProps, Pool, Sky, Stars, layerCam, mixC, range} from './kit';
import {FOOT} from './tones';

export const visIdx = (a: number, b: number, step: number, ph = 0) => { const o = []; for (let i = Math.floor((a - ph) / step); i <= Math.ceil((b - ph) / step); i++) o.push(i); return o; };
export const ln = (p: Pal, w = 7) => ({stroke: mixC(p.nd, '#000000', 0.45), strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});
export const lnA = (p: Pal, w = 7) => ({...ln(p, w), fill: 'none'});

/* ---------- bunga ---------- */
export const Bloom: React.FC<{x: number; y: number; r: number; c: string; d: string; i?: number}> = ({x, y, r, c, d, i = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${i * 47})`}><path d={Array.from({length: 6}, (_, k) => { const a = (k / 6) * 6.283; return `M${Math.cos(a) * r * 0.62 + r * 0.5},${Math.sin(a) * r * 0.62} a${r * 0.5},${r * 0.5} 0 1 0 ${-r},0 a${r * 0.5},${r * 0.5} 0 1 0 ${r},0`; }).join('')} fill={c} stroke={d} strokeWidth={r * 0.1} /><circle r={r * 0.36} fill={d} /><circle r={r * 0.18} fill="#FFE8A8" /></g>
);
/** rangkaian bunga sepanjang titik-titik */
export const Garland: React.FC<{pts: [number, number][]; r?: number; p: Pal; seed?: number; f?: number}> = ({pts, r = 30, p, seed = 1, f = 0}) => {
  const cs = [mixC('#FFF1E4', p.s2, 0.16), mixC('#FF9DB4', p.s2, 0.14), mixC('#FFC79A', p.s2, 0.14)], ds = [mixC('#E9C9B0', p.s1, 0.2), mixC('#D9607E', p.s1, 0.2), mixC('#E08C58', p.s1, 0.2)], leaf = mixC('#4F8F72', p.s1, 0.42);
  return <g>{pts.map(([x, y], i) => <path key={`l${i}`} transform={`translate(${x},${y}) rotate(${rand(i + seed) * 360 + Math.sin(f * 0.04 + i) * 3})`} d={`M0,0 q${r * 0.9},${-r * 0.8} ${r * 1.75},0 q${-r * 0.9},${r * 0.7} ${-r * 1.75},0 M0,0 q${-r * 0.8},${-r * 0.8} ${-r * 1.6},${r * 0.1} q${r * 0.8},${r * 0.7} ${r * 1.6},${-r * 0.1}`} fill={leaf} stroke={mixC(leaf, '#000000', 0.4)} strokeWidth={3} />)}
    {pts.map(([x, y], i) => { const q = Math.floor(rand(i * 3 + seed) * 3); return <Bloom key={i} x={x + (rand(i * 5 + seed) - 0.5) * r * 0.7} y={y + (rand(i * 7 + seed) - 0.5) * r * 0.7} r={r * (0.72 + rand(i * 9 + seed) * 0.42)} c={cs[q]} d={ds[q]} i={i} />; })}</g>;
};
/** string lights: kabel menjuntai + bohlam berkedip bergantian */
export const StringLights: React.FC<{x0: number; x1: number; y: number; span: number; sag: number; f: number; p: Pal; r?: number; seed?: number}> = ({x0, x1, y, span, sag, f, p, r = 11, seed = 0}) => {
  const id = visIdx(x0, x1, span), n = Math.round(span / 62);
  return <g><path d={id.map((i) => `M${i * span},${y} Q${(i + 0.5) * span},${y + sag * 2} ${(i + 1) * span},${y}`).join('')} fill="none" stroke={mixC(p.nd, '#000000', 0.3)} strokeWidth={4.5} />
    {id.flatMap((i) => Array.from({length: n}, (_, k) => { const u = (k + 0.5) / n, x = (i + u) * span, yy = y + 4 * sag * u * (1 - u), q = 0.5 + 0.5 * Math.sin(f * 0.13 + (i * n + k) * 2.4 + seed), on = 0.45 + 0.55 * Math.pow(q, 0.8); return <g key={`${i}_${k}`} transform={`translate(${x},${yy + 6})`}><circle cy={r} r={r * 3.2} fill={p.wi} opacity={0.16 * on} /><rect x={-r * 0.42} y={-r * 0.3} width={r * 0.84} height={r * 0.7} fill={mixC(p.nd, '#000000', 0.3)} /><circle cy={r} r={r * 0.92} fill={mixC(p.nr, p.wi, on)} /><circle cx={-r * 0.25} cy={r * 0.72} r={r * 0.28} fill="#fff" opacity={0.7 * on} /></g>; }))}</g>;
};

/* ================= A. TAMAN RESEPSI MALAM ================= */
export const ZA = {altar: 540, cake: 1900, gate: 3260};
const arc = (cx: number, cy: number, rx: number, ry: number, n: number, a0 = 180, a1 = 360): [number, number][] => Array.from({length: n}, (_, i) => { const a = (lerp(a0, a1, i / (n - 1)) * Math.PI) / 180; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
const col = (x: number, y0: number, y1: number, n: number): [number, number][] => Array.from({length: n}, (_, i) => [x, lerp(y0, y1, i / (n - 1))]);
const tree = (x: number, y: number, s: number, i: number) => i % 3 === 0 ? `M${x - 8 * s},${y} V${y - 60 * s} C${x - 70 * s},${y - 90 * s} ${x - 50 * s},${y - 300 * s} ${x},${y - 360 * s} C${x + 50 * s},${y - 300 * s} ${x + 70 * s},${y - 90 * s} ${x + 8 * s},${y - 60 * s} V${y}Z` : `M${x - 11 * s},${y} V${y - 120 * s} C${x - 120 * s},${y - 100 * s} ${x - 130 * s},${y - 210 * s} ${x - 66 * s},${y - 226 * s} C${x - 60 * s},${y - 310 * s} ${x + 60 * s},${y - 312 * s} ${x + 68 * s},${y - 228 * s} C${x + 134 * s},${y - 206 * s} ${x + 118 * s},${y - 98 * s} ${x + 11 * s},${y - 120 * s} V${y}Z`;
export const WeddingGarden: React.FC<PlaceProps & {hx?: number}> = ({cam, f, p, hx = 540}) => {
  const u = useUid('pa'), [a, b] = range(cam, 0.3), [e, g] = range(cam, 0.66), [c, d] = range(cam, 1), [q0, q1] = range(cam, 0.5), [w0, w1] = range(cam, 0.85), mc = layerCam(cam, 0.05), cream = mixC('#FFF3E2', p.s2, 0.24), creamD = mixC(cream, p.nd, 0.34), wood = mixC(p.nr, '#C98F5C', 0.3);
  return (
    <g>
      <Sky p={p} id={`${u}s`} /><Stars cam={cam} f={f} n={52} y1={760} />
      <Lyr cam={cam} d={0.05}><g transform={`translate(${mc.x + 330},330)`}><circle r={150} fill={p.li} opacity={0.12} style={{filter: 'blur(26px)'}} /><path d="M18,-70 a72,72 0 1 0 46,112 a58,58 0 1 1 -46,-112Z" fill={mixC(p.li, '#FFFFFF', 0.3)} /></g></Lyr>
      <Lyr cam={cam} d={0.3}><path d={`M${a - 100},1180 ${visIdx(a, b, 340).map((i) => `Q${i * 340 + 170},${880 + rand(i) * 90} ${i * 340 + 340},${1010 + rand(i * 2) * 40}`).join(' ')} V1240 H${a - 100}Z`} fill={p.fa} /><path d={visIdx(a, b, 170).map((i) => tree(i * 170 + rand(i) * 70, 1150, 0.86 + rand(i * 2) * 0.5, i)).join('')} fill={p.fb} /></Lyr>
      <Lyr cam={cam} d={0.5}><StringLights x0={q0} x1={q1} y={392} span={430} sag={62} f={f} p={p} r={9} seed={3} /></Lyr>
      {/* meja tamu bertaplak + kursi + lilin */}
      <Lyr cam={cam} d={0.66}>{visIdx(e, g, 470, 60).map((i) => { const x = i * 470 + 60; return <g key={i} transform={`translate(${x},1150)`}><path d="M-190,10 V-128 q0,-20 20,-20 h34 q20,0 20,20 V10 M116,10 V-128 q0,-20 20,-20 h34 q20,0 20,20 V10" fill={p.nd} /><path d="M-118,-70 H118 L140,14 H-140Z" fill={mixC(p.nr, p.li, 0.2)} /><ellipse cy={-70} rx={120} ry={16} fill={mixC(p.nr, p.li, 0.34)} /><path d="M-22,-74 q-8,-34 6,-44 h32 q14,10 6,44Z" fill={p.nd} /><circle cx={-12} cy={-126} r={17} fill={mixC('#FF9DB4', p.s1, 0.45)} /><circle cx={14} cy={-130} r={16} fill={mixC('#FFF1E4', p.s1, 0.45)} /><circle cy={-146} r={15} fill={mixC('#FFC79A', p.s1, 0.45)} /><path d="M62,-74 v-26" stroke={cream} strokeWidth={9} /><ellipse cx={62} cy={-112} rx={5} ry={10 + Math.sin(f * 0.4 + i) * 2} fill={p.wi} /><circle cx={62} cy={-110} r={34} fill={p.wi} opacity={0.2} /></g>; })}</Lyr>
      <Lyr cam={cam} d={0.85}>{visIdx(w0, w1, 860, 110).map((i) => <path key={i} d={`M${i * 860 + 110},1170 V360`} stroke={mixC(p.nd, p.nr, 0.4)} strokeWidth={13} />)}</Lyr>
      <Lyr cam={cam} d={1}>
        <linearGradient id={`${u}g`} x1="0" y1="1130" x2="0" y2="1720" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={p.g0} /><stop offset="1" stopColor={p.g1} /></linearGradient>
        <path d={`M${c - 300},1146 Q${(c + d) / 2},1128 ${d + 300},1146 V2700 H${c - 300}Z`} fill={`url(#${u}g)`} />
        <path d={visIdx(c, d, 58).map((i) => { const x = i * 58 + rand(i) * 30, y = 1160 + rand(i * 3) * 380; return `M${x},${y} l-6,-18 M${x},${y} l3,-23 M${x},${y} l12,-15`; }).join('')} stroke={mixC(p.g0, p.li, 0.2)} strokeWidth={4.5} strokeLinecap="round" />
        <Halo x={hx} y={840} r={640} c={p.gl} o={0.5} id={`${u}h`} />
        {/* --- sudut 1: pelaminan --- */}
        <g transform={`translate(${ZA.altar},0)`}>
          <path d="M-470,1262 V560 q0,-190 190,-190 M470,1262 V560 q0,-190 -190,-190" {...lnA(p, 30)} /><path d="M-470,1262 V560 q0,-190 190,-190 M470,1262 V560 q0,-190 -190,-190" stroke={wood} strokeWidth={17} fill="none" />
          <path d="M-318,1262 V650 C-318,320 318,320 318,650 V1262Z" fill={mixC(cream, p.s1, 0.36)} {...ln(p, 9)} /><path d="M-272,1262 V664 C-272,384 272,384 272,664 V1262Z" fill={mixC(cream, p.s1, 0.58)} />
          <path d="M-272,1262 V664 C-272,384 272,384 272,664 V1262" {...lnA(p, 5)} />{[-204, -136, -68, 0, 68, 136, 204].map((x, i) => <path key={x} d={`M${x * 0.62},${470 + Math.abs(x) * 0.34} Q${x * 0.9 + Math.sin(f * 0.03 + i) * 5},900 ${x},1258`} stroke={mixC(creamD, p.nd, 0.24)} strokeWidth={7} fill="none" opacity={0.6} />)}
          {/* kain juntai kiri-kanan */}
          {[-1, 1].map((s) => <path key={s} transform={`scale(${s},1)`} d={`M286,380 C360,420 430,520 ${430 + Math.sin(f * 0.035) * 6},640 C${446 + Math.sin(f * 0.035) * 9},820 ${392 + Math.sin(f * 0.035) * 7},980 452,1258 H350 C330,980 372,800 340,660 C330,560 300,470 286,380Z`} fill={mixC(cream, p.s1, 0.2)} {...ln(p, 6)} />)}
          <Garland p={p} f={f} r={36} seed={4} pts={[...arc(0, 660, 318, 262, 17), ...col(-320, 730, 940, 4), ...col(320, 730, 940, 4)]} />
          <path d="M-478,1258 H478 L520,1306 H-520Z" fill={mixC(cream, p.nr, 0.34)} {...ln(p, 8)} /><path d="M-520,1306 H520 V1362 H-520Z" fill={mixC(cream, p.nr, 0.58)} {...ln(p, 8)} /><path d={`M-520,1310 ${Array.from({length: 13}, () => 'q40,44 80,0').join(' ')}`} {...lnA(p, 6)} stroke={mixC(p.wi, p.nr, 0.3)} />
          <Garland p={p} f={f} r={27} seed={9} pts={[[-506, 1240], [-466, 1262], [-520, 1284], [506, 1240], [466, 1262], [520, 1284], [-490, 1210], [492, 1210]]} />
        </g>
        {/* --- sudut 2: area meja kue di bawah pohon berlampion --- */}
        <g transform={`translate(${ZA.cake},0)`}>
          <path d="M404,1190 C430,960 420,760 372,560 L330,420 H476 L470,560 C500,780 520,980 556,1190 Q480,1168 404,1190Z" fill={mixC(p.nr, '#7A5236', 0.3)} {...ln(p, 9)} /><path d="M380,560 C260,520 40,470 -190,500 M430,520 C560,460 700,470 860,440" {...lnA(p, 40)} /><path d="M380,560 C260,520 40,470 -190,500 M430,520 C560,460 700,470 860,440" stroke={mixC(p.nr, '#7A5236', 0.3)} strokeWidth={26} fill="none" strokeLinecap="round" />
          <path d="M-420,470 C-440,380 -330,330 -250,360 C-200,270 -40,270 10,350 C80,280 220,290 250,360 C340,290 480,300 520,380 C640,330 800,350 860,470 C800,540 680,520 640,480 C560,540 440,540 380,490 C300,550 190,540 140,490 C60,550 -60,540 -100,490 C-190,550 -360,550 -420,470Z" fill={mixC(p.fb, '#2E6B57', 0.3)} {...ln(p, 8)} />
          {[[-250, 640, 0], [-40, 590, 1], [190, 660, 2], [700, 620, 3]].map(([x, y, i]) => <g key={i} transform={`rotate(${Math.sin(f * 0.035 + i * 1.7) * 2.6} ${x} 500)`}><path d={`M${x},490 V${y - 58}`} {...lnA(p, 5)} /><circle cx={x} cy={y} r={110} fill={p.wi} opacity={0.18 + 0.05 * Math.sin(f * 0.2 + i)} style={{filter: 'blur(14px)'}} /><path d={`M${x - 40},${y - 44} q40,-18 80,0 q34,44 0,88 q-40,18 -80,0 q-34,-44 0,-88Z`} fill={mixC(i % 2 ? '#FFC6A0' : '#FFE0A0', p.wi, 0.3)} {...ln(p, 6)} /><path d={`M${x - 52},${y} H${x + 52} M${x - 48},${y - 22} H${x + 48} M${x - 48},${y + 22} H${x + 48}`} stroke={mixC('#E0905A', p.nd, 0.2)} strokeWidth={4} /><path d={`M${x},${y + 52} v26`} {...lnA(p, 5)} /></g>)}
        </g>
        {/* --- sudut 3: gapura bunga + pagar --- */}
        <g transform={`translate(${ZA.gate},0)`}>
          {[-1, 1].map((s) => <g key={s} transform={`scale(${s},1)`}>{[430, 520, 610, 700, 790].map((x) => <path key={x} d={`M${x},1190 V980 l22,-26 l22,26 V1190Z`} fill={mixC(cream, p.nr, 0.44)} {...ln(p, 6)} />)}<path d="M410,1040 H850 M410,1130 H850" stroke={mixC(cream, p.nr, 0.52)} strokeWidth={16} /></g>)}
          <path d="M-330,1240 V660 C-330,300 330,300 330,660 V1240" {...lnA(p, 56)} /><path d="M-330,1240 V660 C-330,300 330,300 330,660 V1240" stroke={wood} strokeWidth={40} fill="none" />
          <path d={[...Array(9)].map((_, i) => `M-350,${720 + i * 62} l40,26 M350,${720 + i * 62} l-40,26`).join('')} stroke={mixC(wood, '#000000', 0.3)} strokeWidth={6} />
          <Garland p={p} f={f} r={43} seed={15} pts={[...arc(0, 660, 332, 268, 17), ...col(-332, 720, 1200, 9), ...col(332, 720, 1200, 9)]} />
        </g>
        {/* karpet jalan + kelopak */}
        <path d={`M${c - 300},1252 H${d + 300} V1392 H${c - 300}Z`} fill={mixC(p.g0, cream, 0.24)} opacity={Math.abs(cam.x - ZA.altar) < 660 ? 0 : 1} />
        {Math.abs(cam.x - ZA.altar) < 660 ? null : <path d={`M${c - 300},1266 H${d + 300} M${c - 300},1380 H${d + 300}`} stroke={mixC(p.g0, cream, 0.44)} strokeWidth={5} />}
        <Pool x={hx} y={FOOT + 4} c={p.li} o={0.46} id={`${u}p`} rx={500} ry={70} />
        <g fill={mixC('#FF9DB4', p.g0, 0.3)}>{visIdx(c, d, 74).map((i) => <ellipse key={i} cx={i * 74 + rand(i) * 40} cy={1330 + rand(i * 5) * 240} rx={10} ry={5.5} transform={`rotate(${rand(i * 2) * 180} ${i * 74} ${1330 + rand(i * 5) * 240})`} />)}</g>
      </Lyr>
      <Lyr cam={cam} d={0.85}><StringLights x0={w0} x1={w1} y={330} span={430} sag={78} f={f} p={p} r={13} /></Lyr>
      {/* kelopak jatuh */}
      <g fill={mixC('#FFB3C4', p.s1, 0.12)}>{Array.from({length: 16}, (_, i) => { const y = ((rand(i) * 1900 + f * (1.1 + rand(i * 2) * 1.2) - cam.y * 0.6) % 1960 + 1960) % 1960 - 20, x = ((rand(i * 7) * 1200 + Math.sin(f * 0.03 + i) * 46 - cam.x * 0.9) % 1200 + 1200) % 1200 - 60; return <ellipse key={i} cx={x} cy={y} rx={10} ry={6} transform={`rotate(${f * 1.7 + i * 50} ${x} ${y})`} opacity={0.75} />; })}</g>
      <Dust f={f} cam={cam} c="#FFEBC2" n={18} />
    </g>
  );
};

/* ================= RUANGAN (dipakai B, C, D) ================= */
/** dinding + motif + lis + lantai papan. wallY = batas dinding/lantai */
export const Room: React.FC<PlaceProps & {u: string; pat?: 'leaf' | 'line' | 'dot' | 'panel'; children?: React.ReactNode; floor?: React.ReactNode; hx: number; ho?: number; wallY?: number}> = ({cam, p, u, pat = 'line', children, floor, hx, ho = 0.6, wallY = 1140}) => {
  const [e, g] = range(cam, 0.84), [c, d] = range(cam, 1), hi = mixC(p.s2, p.li, 0.1);
  return (
    <g>
      <Sky p={p} id={`${u}w`} />
      <Lyr cam={cam} d={0.84}>
        {pat === 'line' ? <path d={visIdx(e, g, 92).map((i) => `M${i * 92},-300 V1200`).join('')} stroke={hi} strokeWidth={26} opacity={0.13} /> : null}
        {pat === 'leaf' ? <path d={visIdx(e, g, 150).flatMap((i) => [0, 1, 2, 3, 4, 5].map((k) => { const x = i * 150 + (k % 2) * 75, y = 180 + k * 160; return `M${x},${y} q24,-30 0,-60 q-24,30 0,60 M${x},${y} q-34,-4 -44,-34 q34,0 44,34 M${x},${y} q34,-4 44,-34 q-34,0 -44,34`; })).join('')} fill={hi} opacity={0.16} /> : null}
        {pat === 'dot' ? <path d={visIdx(e, g, 110).flatMap((i) => [0, 1, 2, 3, 4, 5, 6, 7].map((k) => `M${i * 110 + (k % 2) * 55 - 9},${170 + k * 120} h18 M${i * 110 + (k % 2) * 55},${161 + k * 120} v18`)).join('')} stroke={hi} strokeWidth={5} strokeLinecap="round" opacity={0.2} /> : null}
        {pat === 'panel' ? <g><path d={visIdx(e, g, 300).map((i) => `M${i * 300 + 24},760 h252 v350 h-252Z`).join('')} fill="none" stroke={hi} strokeWidth={8} opacity={0.24} /><path d={`M${e - 200},716 H${g + 200}`} stroke={mixC(p.s1, '#000000', 0.25)} strokeWidth={18} /><path d={`M${e - 200},708 H${g + 200}`} stroke={hi} strokeWidth={6} opacity={0.4} /></g> : null}
        <path d={`M${e - 200},1100 H${g + 200} V1230 H${e - 200}Z`} fill={mixC(p.nr, p.li, 0.08)} {...ln(p, 6)} />
      </Lyr>
      <Lyr cam={cam} d={1}><Halo x={hx} y={830} r={660} c={p.gl} o={ho} id={`${u}h`} /></Lyr>
      {children}
      <Lyr cam={cam} d={1}>
        <linearGradient id={`${u}f`} x1="0" y1={wallY} x2="0" y2="1720" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={p.g0} /><stop offset="1" stopColor={p.g1} /></linearGradient>
        <rect x={c - 300} y={wallY} width={d - c + 600} height={1600} fill={`url(#${u}f)`} /><rect x={c - 300} y={wallY} width={d - c + 600} height={9} fill={mixC(p.g1, '#000000', 0.4)} opacity={0.8} />
        <path d={visIdx(c - 300, d + 300, 170).map((i) => { const x = i * 170; return `M${x},${wallY + 9} L${cam.x + (x - cam.x) * 1.9},1800`; }).join('') + [1190, 1262, 1370, 1520].map((y, k) => visIdx(c - 300, d + 300, 340, (k % 2) * 170).map((i) => { const z = 1 + ((y - wallY) / 660) * 0.9; return `M${cam.x + (i * 340 + (k % 2) * 170 - cam.x) * z},${y} h${170 * z}`; }).join('')).join('')} stroke={mixC(p.g1, '#000000', 0.2)} strokeWidth={5} opacity={0.6} />
        {floor}
        <Pool x={hx} y={FOOT + 4} c={p.li} o={0.36} id={`${u}pl`} rx={520} ry={76} />
      </Lyr>
    </g>
  );
};
/** jendela malam + tirai bergerak */
export const NightWindow: React.FC<{x: number; y: number; w?: number; h?: number; f: number; p: Pal; moon?: boolean; curtain?: string; rain?: boolean; id: string}> = ({x, y, w = 300, h = 400, f, p, moon = true, curtain, id}) => {
  const cu = curtain ?? mixC(p.gl, p.nd, 0.4), cd = mixC(cu, '#000000', 0.28), a = Math.sin(f * 0.036) * 10, b = Math.sin(f * 0.036 + 1.1) * 12;
  return (
    <g transform={`translate(${x},${y})`}>
      <clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} /></clipPath>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#101A3E" /><g clipPath={`url(#${id})`}><path d={`M${-w / 2},${h / 2} V${h * 0.2} h50 v-40 h56 v26 h44 v-70 h52 v50 h60 V${h * 0.1} h80 V${h / 2}Z`} fill="#0A1230" />{[[-0.3, -0.3], [0.1, -0.36], [0.34, -0.12], [-0.12, -0.1], [0.24, 0.05]].map(([q, r], i) => <circle key={i} cx={q * w} cy={r * h} r={3.4} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(f * 0.05 + i * 2))} />)}{moon ? <g transform={`translate(${w * 0.16},${-h * 0.2})`}><circle r={70} fill="#FFF3CF" opacity={0.16} /><circle r={42} fill="#FFF3CF" /><circle cx={-12} cy={-8} r={8} fill="#E4D3A4" /><circle cx={14} cy={12} r={6} fill="#E4D3A4" /></g> : null}</g>
      <path d={`M0,${-h / 2} V${h / 2} M${-w / 2},${-h * 0.02} H${w / 2}`} stroke={mixC(p.nr, p.li, 0.2)} strokeWidth={13} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="none" {...ln(p, 30)} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="none" stroke={mixC(p.nr, p.li, 0.26)} strokeWidth={17} />
      <path d={`M${-w / 2 - 74},${-h / 2 - 44} H${w / 2 + 74}`} {...lnA(p, 24)} /><path d={`M${-w / 2 - 74},${-h / 2 - 44} H${w / 2 + 74}`} stroke={mixC(p.nr, p.li, 0.34)} strokeWidth={12} strokeLinecap="round" />
      {[-1, 1].map((s) => { const v = s < 0 ? a : b; return <g key={s} transform={`scale(${s},1)`}><path d={`M${w / 2 + 62},${-h / 2 - 38} H${w * 0.24} C${w * 0.27},${-h * 0.2} ${w * 0.36 + v},${h * 0.1} ${w * 0.3 + v * 1.5},${h / 2 + 70} H${w / 2 + 66}Z`} fill={cu} {...ln(p, 7)} /><path d={`M${w * 0.37},${-h / 2 - 34} C${w * 0.4},${-h * 0.1} ${w * 0.45 + v},${h * 0.2} ${w * 0.42 + v * 1.3},${h / 2 + 62} M${w * 0.52},${-h / 2 - 34} C${w * 0.54},0 ${w * 0.56 + v * 0.6},${h * 0.2} ${w * 0.55 + v},${h / 2 + 62}`} stroke={cd} strokeWidth={8} fill="none" strokeLinecap="round" /></g>; })}
    </g>
  );
};
export const Steam: React.FC<{x: number; y: number; f: number; c?: string}> = ({x, y, f, c = '#fff'}) => <g stroke={c} fill="none" strokeWidth={7} strokeLinecap="round">{[0, 1].map((i) => { const u = ((f + i * 22) % 44) / 44; return <path key={i} d={`M${x + i * 16 - 8},${y - u * 46} q${8 * Math.sin(f * 0.1 + i)},-14 0,-26 q${-8 * Math.sin(f * 0.1 + i)},-12 0,-24`} opacity={0.5 * Math.sin(u * Math.PI)} />; })}</g>;
export const Plant: React.FC<{x: number; y: number; s?: number; f: number; p: Pal; kind?: 0 | 1 | 2; pot?: string}> = ({x, y, s = 1, f, p, kind = 0, pot}) => {
  const lf = mixC('#4F9A78', p.s1, 0.42), ld = mixC(lf, '#000000', 0.34), sw = Math.sin(f * 0.05 + x) * 2.4, P0 = pot ?? mixC('#D07A55', p.nr, 0.35);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}><g transform={`rotate(${sw} 0 -110)`}>
      {kind === 0 ? [-62, -34, -8, 22, 48, 70].map((a, i) => <path key={a} transform={`translate(0,-104) rotate(${a + sw * (i % 2 ? 1 : -1)})`} d={`M-6,0 C-44,-90 -34,-190 0,-${236 + (i % 3) * 30} C34,-190 44,-90 6,0Z`} fill={i % 2 ? lf : mixC(lf, p.li, 0.12)} stroke={ld} strokeWidth={6} />) : null}
      {kind === 1 ? <g><path d="M0,-100 V-330 M0,-190 Q50,-220 70,-270 M0,-160 Q-56,-190 -76,-240 M0,-260 Q-34,-300 -36,-340" stroke={ld} strokeWidth={9} fill="none" strokeLinecap="round" />{[[0, -340], [74, -280], [-80, -250], [-38, -350], [34, -230], [-30, -200]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={44} ry={30} transform={`rotate(${i * 50 - 60} ${a} ${b})`} fill={i % 2 ? lf : mixC(lf, p.li, 0.12)} stroke={ld} strokeWidth={6} />)}</g> : null}
      {kind === 2 ? [-1, 1].flatMap((q) => [0, 1, 2, 3].map((i) => <path key={`${q}${i}`} transform={`translate(0,-106) scale(${q},1)`} d={`M0,0 C${20 + i * 14},${-110 + i * 16} ${70 + i * 26},${-150 + i * 34} ${108 + i * 20},${-96 + i * 50} C${70 + i * 18},${-104 + i * 30} ${34 + i * 12},${-60 + i * 12} 0,0Z`} fill={i % 2 ? lf : mixC(lf, p.li, 0.1)} stroke={ld} strokeWidth={5.5} />)) : null}
    </g><path d="M-62,-112 H62 L48,0 H-48Z" fill={P0} {...ln(p, 8)} /><path d="M-70,-128 H70 V-96 H-70Z" fill={mixC(P0, p.li, 0.16)} {...ln(p, 8)} /></g>
  );
};

/* ================= B. RUANG TAMU RUMAH BARU ================= */
export const ZB = {sofa: 540, photo: 1900, door: 3260};
/** foto pernikahan yang baru dipajang: siluet pasangan sederhana */
const WeddingPhoto: React.FC<{x: number; y: number; s?: number; p: Pal; f: number}> = ({x, y, s = 1, p, f}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f * 0.02) * 0.5 - 1})`}>
    <path d="M-30,-190 L0,-226 L30,-190" {...lnA(p, 6)} /><rect x={-126} y={-190} width={252} height={310} rx={10} fill={mixC('#E2B25A', p.nr, 0.24)} {...ln(p, 10)} /><rect x={-100} y={-164} width={200} height={258} fill={mixC('#F7E9D2', p.s2, 0.22)} {...ln(p, 6)} />
    <path d="M-84,94 V20 q0,-34 38,-34 q38,0 38,34 V94Z" fill={mixC('#F3E9D2', p.nr, 0.1)} {...ln(p, 5)} /><circle cx={-46} cy={-52} r={36} fill={mixC('#F4D0AB', p.s2, 0.12)} {...ln(p, 5)} /><path d="M-84,-52 C-90,-104 -8,-108 -8,-52 C-24,-76 -60,-78 -84,-52Z" fill={INK} />
    <path d="M10,94 C10,60 18,20 34,-2 h24 C76,20 86,60 88,94Z" fill="#FBF6EA" {...ln(p, 5)} /><path d="M12,-48 C6,-104 86,-104 82,-48 V6 H66 V-30 H28 V6 H12Z" fill={INK} /><circle cx={47} cy={-44} r={31} fill={mixC('#F8D9BA', p.s2, 0.12)} {...ln(p, 5)} />
    <path d="M-2,-114 C-18,-124 -16,-142 -6,-140 C-3,-140 -2,-136 -2,-134 C-2,-136 0,-140 4,-140 C14,-142 14,-124 -2,-114Z" fill="#FF6F8C" /><path d="M-96,-120 L-50,-160" stroke="#fff" strokeWidth={13} opacity={0.35} strokeLinecap="round" />
  </g>
);
const Box: React.FC<{x: number; y: number; w: number; h: number; p: Pal; label?: string; open?: boolean}> = ({x, y, w, h, p, open}) => { const c = mixC('#C99560', p.nr, 0.36); return <g transform={`translate(${x},${y})`}>{open ? <path d={`M${-w / 2},${-h} l-34,-40 h${w * 0.42} l30,40 M${w / 2},${-h} l34,-36 h${-w * 0.42} l-26,36`} fill={mixC(c, '#000000', 0.18)} {...ln(p, 6)} /> : null}<rect x={-w / 2} y={-h} width={w} height={h} fill={c} {...ln(p, 8)} /><path d={`M${-w * 0.09},${-h} h${w * 0.18} v${open ? 0 : h * 0.34} h${-w * 0.18}Z`} fill={mixC(c, '#FFFFFF', 0.28)} /><path d={`M${-w * 0.36},${-h * 0.24} h${w * 0.26} M${-w * 0.36},${-h * 0.14} h${w * 0.18}`} stroke={mixC(c, '#000000', 0.4)} strokeWidth={7} strokeLinecap="round" /><path d={`M${w * 0.24},${-h * 0.2} v-28 m-13,13 l13,-13 l13,13`} {...lnA(p, 6)} /></g>; };
export const LivingRoom: React.FC<PlaceProps & {hx?: number; spread?: number}> = ({cam, f, p, hx = 540, spread = 0}) => {
  const u = useUid('pb'), wd = mixC(p.nr, p.li, 0.06), fl = 0.96 + 0.04 * Math.sin(f * 0.4) * (rand(Math.floor(f / 9)) > 0.86 ? 1 : 0.2);
  return (
    <g>
      <Room cam={cam} f={f} p={p} u={u} pat="leaf" hx={hx} floor={<>
        <ellipse cx={ZB.sofa} cy={1300} rx={560} ry={92} fill={mixC(p.gl, p.g0, 0.6)} {...ln(p, 7)} /><ellipse cx={ZB.sofa} cy={1300} rx={500} ry={74} fill="none" stroke={mixC(p.li, p.g0, 0.55)} strokeWidth={8} strokeDasharray="30 22" />
        <ellipse cx={ZB.photo} cy={1306} rx={470} ry={80} fill={mixC('#4C968F', p.g0, 0.62)} {...ln(p, 7)} />
        <rect x={ZB.door - 260} y={1206} width={380} height={62} rx={14} fill={mixC('#A35A4A', p.g0, 0.5)} {...ln(p, 6)} />
      </>}>
        <Lyr cam={cam} d={0.84}>
          {/* sudut 1 */}
          <NightWindow x={ZB.sofa - 296} y={596} w={250} h={380} f={f} p={p} id={`${u}n1`} /><WeddingPhoto x={ZB.sofa + 336} y={566} s={0.94} p={p} f={f} />
          {/* sudut 2: foto + rak + kipas AC */}
          <g transform={`translate(${ZB.photo * 0.84 + 540 * 0.16},0)`}><WeddingPhoto x={-318} y={560} s={1.12} p={p} f={f} /><NightWindow x={330} y={600} w={260} h={400} f={f + 30} p={p} id={`${u}n2`} /><path d="M-90,520 h170 v20 h-170Z M-60,660 h170 v20 h-170Z" fill={wd} {...ln(p, 7)} /><path d="M-70,518 v-64 h24 v64Z M-42,518 v-80 h22 v80Z M-16,518 l14,-70 22,6 -12,64Z" fill={mixC(p.gl, p.nr, 0.45)} {...ln(p, 5)} /><circle cx={48} cy={500} r={20} fill={mixC('#4F9A78', p.s1, 0.4)} /><path d="M-30,658 q-6,-44 20,-46 q26,2 20,46Z M44,658 v-40 h40 v40Z" fill={mixC('#D07A55', p.nr, 0.4)} {...ln(p, 5)} /></g>
          {/* sudut 3 */}
          <g transform={`translate(${ZB.door * 0.84 + 540 * 0.16},0)`}><path d="M-560,470 h150 v110 h-150Z M-380,560 h110 v140 h-110Z" fill={mixC(p.s1, p.li, 0.2)} {...ln(p, 9)} /><path d="M-548,566 l40,-50 34,34 26,-20 38,36Z" fill={mixC('#4F9A78', p.s1, 0.4)} /><circle cx={-326} cy={620} r={28} fill={mixC(p.li, p.s2, 0.4)} /></g>
        </Lyr>
        <Lyr cam={cam} d={1}>
          {/* lampu berdiri */}
          <g transform={`translate(${ZB.sofa + 452},0)`}><Cone x={0} y={690} x2={-40} y2={1220} w0={92} w1={330} c={p.li} o={0.34 * fl} id={`${u}c1`} /><path d="M0,1200 V600" {...lnA(p, 20)} /><path d="M0,1200 V600" stroke={wd} strokeWidth={10} /><path d="M-60,1206 q60,-34 120,0Z" fill={wd} {...ln(p, 7)} /><circle cy={640} r={210} fill={p.li} opacity={0.18 * fl} style={{filter: 'blur(30px)'}} /><path d="M-62,540 H62 L102,694 H-102Z" fill={mixC(p.li, p.gl, 0.18)} {...ln(p, 8)} /><path d="M-96,672 H96" stroke="#fff" strokeWidth={6} opacity={0.5} /><path d="M58,694 v50" {...lnA(p, 4)} /><circle cx={58} cy={748} r={7} fill={p.li} /></g>
          <Plant x={ZB.sofa - 478} y={1212} s={1.02} f={f} p={p} kind={0} />
          {/* kardus pindahan */}
          <Box x={ZB.photo - 420} y={1206} w={250} h={176} p={p} /><Box x={ZB.photo - 440} y={1030} w={196} h={130} p={p} open /><Box x={ZB.photo + 440} y={1210} w={230} h={150} p={p} open /><Plant x={ZB.photo + 440} y={1090} s={0.74} f={f} p={p} kind={1} />
          <g transform={`translate(${ZB.photo},0)`}><circle cy={300} r={260} fill={p.li} opacity={0.13} style={{filter: 'blur(36px)'}} /><path d="M0,-200 V250" {...lnA(p, 7)} /><path d="M-84,330 Q-80,246 0,246 Q80,246 84,330Z" fill={mixC(p.li, p.gl, 0.3)} {...ln(p, 8)} /><ellipse cy={332} rx={84} ry={13} fill="#FFF6DE" /></g>
          {/* meja konsol + vas dekat pintu */}
          <g transform={`translate(${ZB.door - 500},0)`}><path d="M-120,1000 H120 V1030 H-120Z M-104,1030 V1206 M104,1030 V1206" fill={wd} {...ln(p, 13)} /><rect x={-122} y={996} width={244} height={30} rx={6} fill={mixC(wd, p.li, 0.1)} {...ln(p, 7)} /><path d="M-60,996 h64 v-40 q0,-12 -12,-12 h-40 q-12,0 -12,12Z" fill={mixC(p.li, p.nr, 0.4)} {...ln(p, 6)} /><path d="M4,968 q26,-2 24,14 q-2,14 -24,12" {...lnA(p, 6)} /><Steam x={-28} y={934} f={f} c={p.li} /></g>
        </Lyr>
      </Room>
      {/* cahaya pink HP merembet di dinding (kalimat 6) */}
      {spread > 0 ? <Lyr cam={cam} d={0.92}><g opacity={clamp(spread * 1.4)} style={{mixBlendMode: 'screen'}}><radialGradient id={`${u}sp`}><stop offset="0" stopColor="#FF5E9C" stopOpacity={0.85} /><stop offset="0.6" stopColor="#D83A86" stopOpacity={0.4} /><stop offset="1" stopColor="#D83A86" stopOpacity={0} /></radialGradient><circle cx={hx + 60} cy={900} r={lerp(200, 940, spread)} fill={`url(#${u}sp)`} /></g></Lyr> : null}
      <Dust f={f} cam={cam} c={p.li} n={20} o={0.42} seed={7} />
    </g>
  );
};

/* ================= C. RUANG KERJA KECIL TENGAH MALAM ================= */
export const ZC = {desk: 540, shelf: 1900, hall: 3260, corner: 4620};
const Shelf: React.FC<{x: number; y: number; p: Pal; w?: number; rows?: number; seed?: number}> = ({x, y, p, w = 300, rows = 4, seed = 1}) => { const wd = mixC(p.nr, p.li, 0.05), h = rows * 150 + 20; return (
  <g transform={`translate(${x},${y})`}><rect x={-w / 2} y={-h} width={w} height={h} fill={mixC(p.nd, p.nr, 0.35)} {...ln(p, 9)} />{Array.from({length: rows}, (_, r) => { let cx = -w / 2 + 20; const it = []; for (let i = 0; i < 9 && cx < w / 2 - 44; i++) { const q = rand(seed * 9 + r * 7 + i), bw = 20 + q * 18, bh = 74 + rand(i * 3 + r + seed) * 40; it.push(q > 0.84 ? <g key={i} transform={`translate(${cx + 24},${-r * 150 - 20})`}><path d="M-22,0 q-6,-46 22,-48 q28,2 22,48Z" fill={mixC('#D07A55', p.nr, 0.5)} {...ln(p, 5)} /><circle cy={-56} r={20} fill={mixC('#4F9A78', p.s1, 0.4)} /></g> : <rect key={i} x={cx} y={-r * 150 - 20 - bh} width={bw} height={bh} fill={mixC([p.gl, '#E0A25A', '#C9606E', '#8FA3C8', p.nr][Math.floor(q * 50) % 5], p.nd, 0.42)} {...ln(p, 5)} />); cx += q > 0.84 ? 56 : bw + 3; } return <g key={r}><path d={`M${-w / 2},${-r * 150 - 10} H${w / 2}`} stroke={wd} strokeWidth={20} />{it}</g>; })}<rect x={-w / 2} y={-h} width={w} height={h} fill="none" stroke={wd} strokeWidth={12} /></g>); };
export const WorkRoom: React.FC<PlaceProps & {hx?: number; clock?: string}> = ({cam, f, p, hx = 540, clock = '23.40'}) => {
  const u = useUid('pc'), wd = mixC(p.nr, p.li, 0.08), tick = f % 30 < 15;
  const zx = (z: number) => z * 0.84 + 540 * 0.16;
  return (
    <g>
      <Room cam={cam} f={f} p={p} u={u} pat="line" hx={hx} floor={<><ellipse cx={ZC.desk - 60} cy={1300} rx={430} ry={78} fill={mixC(p.gl, p.g0, 0.72)} {...ln(p, 6)} /><ellipse cx={ZC.shelf} cy={1306} rx={440} ry={80} fill={mixC('#C9606E', p.g0, 0.68)} {...ln(p, 6)} /><ellipse cx={ZC.corner + 20} cy={1306} rx={520} ry={84} fill={mixC(p.gl, p.g0, 0.7)} {...ln(p, 6)} /></>}>
        <Lyr cam={cam} d={0.84}>
          {/* sudut 1: papan tempel + jam digital */}
          <g transform={`translate(${zx(ZC.desk)},0)`}><rect x={-420} y={470} width={270} height={200} rx={8} fill={mixC('#B98556', p.s1, 0.5)} {...ln(p, 12)} />{[[-396, 494, 74, 60, 0], [-300, 500, 60, 78, 1], [-396, 576, 60, 70, 2], [-226, 516, 56, 56, 3], [-316, 596, 84, 52, 4]].map(([a, b, w, h, i]) => <g key={i} transform={`rotate(${(i % 2 ? 1 : -1) * 3} ${a} ${b})`}><rect x={a} y={b} width={w} height={h} fill={mixC(['#FFE79A', '#FFB3C4', '#BFE0FF', '#CFF5D2', '#FFF6E0'][i], p.s1, 0.3)} /><path d={`M${a + 9},${b + 20} h${w - 22} M${a + 9},${b + 34} h${w - 34}`} stroke={mixC(p.nd, '#000000', 0.2)} strokeWidth={4} /><circle cx={a + w / 2} cy={b + 5} r={5} fill="#FF6B6B" /></g>)}</g>
          {/* sudut 2: rak buku besar + jendela */}
          <g transform={`translate(${zx(ZC.shelf)},0)`}><NightWindow x={300} y={620} w={260} h={400} f={f} p={p} id={`${u}n`} curtain={mixC(p.nr, p.gl, 0.25)} /></g>
          {/* sudut 4: jam bundar + poster */}
          <g transform={`translate(${zx(ZC.corner)},0)`}><NightWindow x={-300} y={640} w={250} h={380} f={f + 50} p={p} id={`${u}n4`} moon={false} curtain={mixC(p.nr, p.gl, 0.25)} /><g transform="translate(280,520)"><circle r={86} fill={mixC('#F4EFE4', p.s2, 0.3)} {...ln(p, 13)} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0,-70 v12" stroke={mixC(p.nd, '#000000', 0.3)} strokeWidth={6} />)}<path transform={`rotate(${66 + f * 0.01})`} d="M0,8 V-40" stroke={INK} strokeWidth={11} strokeLinecap="round" /><path transform={`rotate(${78 + f * 0.12})`} d="M0,10 V-60" stroke={INK} strokeWidth={7} strokeLinecap="round" /><path transform={`rotate(${Math.floor(f / 30) * 6})`} d="M0,14 V-64" stroke="#FF6B6B" strokeWidth={4} /></g></g>
        </Lyr>
        <Lyr cam={cam} d={1}>
          <Shelf x={ZC.shelf - 330} y={1202} p={p} w={330} rows={5} seed={4} /><Shelf x={ZC.desk - 460} y={1202} p={p} w={250} rows={3} seed={8} />
          <Plant x={ZC.shelf + 430} y={1210} s={0.96} f={f} p={p} kind={2} />
          {/* jam digital meja di rak kecil (dibaca di kalimat 10) */}
          <g transform={`translate(${ZC.hall - 378},0)`}><path d="M-130,1206 V964 H130 V1206Z" fill={wd} {...ln(p, 9)} /><path d="M-130,1084 H130 M-24,1024 h48 M-24,1146 h48" {...lnA(p, 8)} /><rect x={-112} y={866} width={224} height={96} rx={20} fill="#10131F" {...ln(p, 9)} /><circle cy={914} r={150} fill="#FF6B6B" opacity={0.14} style={{filter: 'blur(18px)'}} /><text x={0} y={938} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={66} fill="#FF6B6B">{tick ? clock : clock.replace('.', ' ')}</text></g>
        </Lyr>
      </Room>
      <Dust f={f} cam={cam} c={p.li} n={18} o={0.36} seed={19} />
    </g>
  );
};
export const _k = {Halo, clamp};
