// TEMPAT OUTDOOR MALAM video "sejak remaja" (semua BARU). Dunia melebar ke samping (x XA..XB) supaya kamera bisa menyusuri zona tanpa ganti tempat.
//  gang      : tikungan gang sempit + cermin cembung jalan oranye + satu lampu jalan                      (ONE SHOT)
//  lapangan  : gerbang (-420) → tengah lapangan (540) → area renovasi (1300) → hidran+gawang (2050) → tribun (2960)   (JEBAKAN 1)
//  pom       : totem harga LED (-60) → deretan dispenser (640/1060/1480/1900) di bawah kanopi             (JEBAKAN 2)
//  jembatan  : trotoar jembatan (540) → bangku (1500) → ujung jembatan (2300), sungai berkabut              (JEBAKAN 3)
// Satu lampu kuat menyorot subjek; warna/kontras berubah lewat Tone tiap zoom-in, TEMPAT TETAP. Garis kaki karakter = FLOOR (1200).
import React from 'react';
import {useSid} from '../components/Phone';
import {Glow, LightCone} from '../components/Night';
import {Blur18, Bleacher, BridgeBench, Extinguisher, FogPuffs, FuelPump, TrafficCone} from '../components/RemajaProps';
import {TubeDigits} from '../components/TubeLed';
import {mix} from '../theme';

export const FLOOR = 1200;
const XA = -1300, XB = 3900, XW = XB - XA;
const F = 'Poppins';
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cl = (v: number) => Math.max(0, Math.min(1, v));

export type Tone = {sky0: string; sky1: string; far: string; wall: string; ground0: string; ground1: string; lamp: string; cold: string; haze: string};
export const mixTone = (a: Tone, b: Tone, t: number): Tone => {
  const o = {} as Tone;
  (Object.keys(a) as (keyof Tone)[]).forEach((k) => { o[k] = mix(a[k], b[k], t); });
  return o;
};

/* -------- TONES per tempat: [0] = dasar, berikutnya varian tiap zoom-in -------- */
export const TONES: Record<'gang' | 'lapangan' | 'pom' | 'jembatan', Tone[]> = {
  gang: [
    {sky0: '#05060C', sky1: '#141420', far: '#0C0D15', wall: '#33241A', ground0: '#1B1613', ground1: '#060505', lamp: '#FFB45E', cold: '#3E6AC8', haze: '#4A2E18'}, // oranye hangat
    {sky0: '#0C0410', sky1: '#260C22', far: '#140818', wall: '#3A1222', ground0: '#240E18', ground1: '#0A0307', lamp: '#FF5A78', cold: '#8A3FE0', haze: '#5E163A'}, // merah keunguan
    {sky0: '#030710', sky1: '#0C1A30', far: '#081222', wall: '#16243A', ground0: '#101A2A', ground1: '#04070C', lamp: '#A9CBFF', cold: '#4A86E8', haze: '#1C3A66'}, // biru dingin
  ],
  lapangan: [
    {sky0: '#040810', sky1: '#10202E', far: '#0A1520', wall: '#1E2A34', ground0: '#16281F', ground1: '#050A08', lamp: '#F6F0D6', cold: '#3A7AC0', haze: '#22404A'}, // putih sorot
    {sky0: '#0A0806', sky1: '#28200E', far: '#161208', wall: '#33281A', ground0: '#26260F', ground1: '#090905', lamp: '#FFD45A', cold: '#B0883A', haze: '#5A4414'}, // kuning (PFC)
    {sky0: '#0C040E', sky1: '#300C2C', far: '#180818', wall: '#34122E', ground0: '#260E22', ground1: '#0A0408', lamp: '#FF7AC0', cold: '#B040E0', haze: '#6A1A52'}, // magenta (dopamin)
    {sky0: '#07080A', sky1: '#1A1D22', far: '#101216', wall: '#25282E', ground0: '#1C2022', ground1: '#070809', lamp: '#C9D0D8', cold: '#66707E', haze: '#34393F'}, // pudar (hambar)
    {sky0: '#0A0406', sky1: '#260E12', far: '#14080A', wall: '#301618', ground0: '#201214', ground1: '#080405', lamp: '#FF8A5A', cold: '#A84A4A', haze: '#551E1C'}, // merah (terkunci)
  ],
  pom: [
    {sky0: '#04070E', sky1: '#0E1A2A', far: '#081019', wall: '#D8E2EC', ground0: '#1A222C', ground1: '#06080B', lamp: '#EAF4FF', cold: '#2F7AD8', haze: '#24405E'}, // putih terang
    {sky0: '#090612', sky1: '#1C1432', far: '#0E0A1C', wall: '#C9BCE0', ground0: '#1E1A30', ground1: '#07060C', lamp: '#CDB8FF', cold: '#6A4AE0', haze: '#3A2A6A'}, // ungu (peta)
    {sky0: '#0D0504', sky1: '#30120A', far: '#180A06', wall: '#E0A888', ground0: '#2A1610', ground1: '#0A0504', lamp: '#FFA05A', cold: '#D84A2A', haze: '#6A2A12'}, // merah-oranye (api)
    {sky0: '#0C0410', sky1: '#2C0C2E', far: '#16081A', wall: '#E0A0CC', ground0: '#260F24', ground1: '#0A0409', lamp: '#FF8ACC', cold: '#C040D8', haze: '#641A56'}, // pink (PMO)
    {sky0: '#0A0704', sky1: '#241A0C', far: '#141006', wall: '#F0D09A', ground0: '#2A2012', ground1: '#0A0805', lamp: '#FFC868', cold: '#C8843A', haze: '#5E4014'}, // amber (pulih)
  ],
  jembatan: [
    {sky0: '#03060E', sky1: '#0E1C32', far: '#0A1424', wall: '#26344A', ground0: '#161D28', ground1: '#05070B', lamp: '#FFCB86', cold: '#3E78D0', haze: '#24406A'}, // biru + lampu hangat
    {sky0: '#0A0E16', sky1: '#2A3444', far: '#1A222E', wall: '#3A4658', ground0: '#232A34', ground1: '#0A0C10', lamp: '#DDE6F2', cold: '#8AA0C0', haze: '#5A6C86'}, // kabut kelabu
    {sky0: '#0A0412', sky1: '#241038', far: '#140A22', wall: '#34204A', ground0: '#1C1428', ground1: '#07050C', lamp: '#FF9AD8', cold: '#8A4AE8', haze: '#4E1E66'}, // ungu listrik
    {sky0: '#0C0506', sky1: '#2A1214', far: '#180A0C', wall: '#3E2224', ground0: '#241618', ground1: '#080506', lamp: '#FF9468', cold: '#C8503E', haze: '#5A241E'}, // merah (macet)
    {sky0: '#020A0E', sky1: '#08262C', far: '#06181C', wall: '#1E3A40', ground0: '#10242A', ground1: '#040A0C', lamp: '#BFF4E4', cold: '#2FA0B0', haze: '#165058'}, // teal (fokus)
  ],
};

/* ======================= helper bersama ======================= */
const Sky: React.FC<{tone: Tone; y1?: number; stars?: number; t?: number}> = ({tone, y1 = 1300, stars = 0, t = 0}) => {
  const id = useSid('sky');
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="-300" x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.sky0} /><stop offset="1" stopColor={tone.sky1} /></linearGradient></defs>
      <rect x={XA} y={-400} width={XW} height={y1 + 400} fill={`url(#${id})`} />
      {Array.from({length: stars}).map((_, i) => <circle key={i} cx={XA + rnd(i * 3.1) * XW} cy={-250 + rnd(i * 5.7) * 800} r={1.2 + rnd(i) * 1.4} fill="#DCE8FF" opacity={0.25 + 0.3 * Math.abs(Math.sin(t * 0.03 + i))} />)}
    </g>
  );
};
const FarLine: React.FC<{tone: Tone; y: number; seed?: number; h?: number; trees?: boolean; dots?: number; x0?: number; x1?: number}> = ({tone, y, seed = 1, h = 260, trees = false, dots = 0.12, x0 = XA, x1 = XB}) => {
  const B: React.ReactNode[] = [];
  let x = x0, i = 0;
  while (x < x1) {
    const w = trees ? 80 + rnd(seed + i) * 110 : 90 + rnd(seed + i) * 150, bh = h * (0.35 + rnd(seed * 2 + i) * 0.65);
    B.push(trees ? <ellipse key={`b${i}`} cx={x + w / 2} cy={y - bh * 0.5} rx={w * 0.72} ry={bh * 0.6} fill={tone.far} /> : <rect key={`b${i}`} x={x} y={y - bh} width={w} height={bh + 4} fill={tone.far} />);
    if (!trees) for (let k = 0; k < 5; k++) { const q = rnd(seed * 7 + i * 31 + k * 3.3); if (q < dots) B.push(<rect key={`w${i}_${k}`} x={x + 8 + rnd(i + k) * (w - 16)} y={y - bh * (0.2 + rnd(k + i * 2) * 0.7)} width={5} height={7} fill={q < dots * 0.4 ? tone.lamp : tone.cold} opacity={0.5 + q} />); }
    x += w + (trees ? -20 : 6); i++;
  }
  return <g>{B}<rect x={x0} y={y} width={x1 - x0} height={8} fill={tone.far} /></g>;
};
// permukaan basah: gradien + pantulan vertikal sumber cahaya + genangan + riak
export const WetGround: React.FC<{tone: Tone; y: number; t: number; refl: Array<{x: number; w: number; c: string; op?: number}>; puddles?: Array<[number, number, number]>; ripple?: number; x0?: number; x1?: number}> = ({tone, y, t, refl, puddles = [], ripple = 1, x0 = XA, x1 = XB}) => {
  const id = useSid('wg'), n = Math.round((x1 - x0) / 170);
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1={y} x2="0" y2={2100} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.ground0} /><stop offset="1" stopColor={tone.ground1} /></linearGradient>
        {refl.map((r, i) => <radialGradient key={i} id={`${id}r${i}`}><stop offset="0" stopColor={r.c} stopOpacity={1} /><stop offset="0.45" stopColor={r.c} stopOpacity={0.42} /><stop offset="1" stopColor={r.c} stopOpacity={0} /></radialGradient>)}
        <clipPath id={`${id}c`}><rect x={x0} y={y} width={x1 - x0} height={1000} /></clipPath>
      </defs>
      <rect x={x0} y={y} width={x1 - x0} height={2300 - y} fill={`url(#${id})`} />
      {refl.map((r, i) => (
        <g key={i} clipPath={`url(#${id}c)`}>
          <ellipse cx={r.x} cy={y + 30} rx={r.w * 1.5} ry={620} fill={`url(#${id}r${i})`} opacity={(r.op ?? 0.3) * 0.5} /><ellipse cx={r.x} cy={y + 30} rx={r.w * 0.5} ry={560} fill={`url(#${id}r${i})`} opacity={(r.op ?? 0.3) * 0.7} />
          {Array.from({length: 8}).map((_, j) => <rect key={j} x={r.x - r.w * (0.2 + rnd(i * 9 + j) * 0.6)} y={y + 30 + j * 66 + Math.sin(t * 0.1 + j) * 6} width={r.w * (0.4 + rnd(j + i) * 0.8)} height={3} rx={1.5} fill={r.c} opacity={(r.op ?? 0.3) * 0.4 * (1 - j / 9)} />)}
        </g>
      ))}
      {puddles.map(([px, py, pw], i) => <g key={`p${i}`}><ellipse cx={px} cy={py} rx={pw} ry={pw * 0.15} fill={tone.haze} opacity={0.5} /><ellipse cx={px + pw * 0.1} cy={py - pw * 0.015} rx={pw * 0.75} ry={pw * 0.09} fill={tone.lamp} opacity={0.13} /><path d={`M ${px - pw * 0.8} ${py + pw * 0.07} Q ${px} ${py + pw * 0.17} ${px + pw * 0.8} ${py + pw * 0.07}`} stroke={tone.lamp} strokeWidth={2.5} fill="none" opacity={0.35} /></g>)}
      {ripple > 0 && Array.from({length: n}).map((_, i) => { const per = 46 + rnd(i) * 34, ph = ((t + rnd(i * 3) * per) % per) / per; return <ellipse key={`r${i}`} cx={x0 + rnd(i * 5.5) * (x1 - x0)} cy={y + 70 + rnd(i * 2.7) * 620} rx={6 + ph * 40} ry={(6 + ph * 40) * 0.25} fill="none" stroke={tone.lamp} strokeWidth={1.5} opacity={(1 - ph) * 0.3 * ripple} />; })}
    </g>
  );
};
export const MinimalVignette: React.FC<{op?: number}> = ({op = 0.26}) => {
  const id = useSid('vig');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><radialGradient id={id} cx="0.5" cy="0.45" r="0.82"><stop offset="0.8" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={op} /></radialGradient></defs>
      <rect width={1080} height={1920} fill={`url(#${id})`} />
    </svg>
  );
};

/* ======================= 1. TIKUNGAN GANG (one shot) ======================= */
export const LAMP_G = {x: 700, y: 372};             // kepala lampu jalan
export const MIRROR_G = {x: 232, y: 520, r: 148};   // cermin cembung di tiang kiri
export const LED_G = {x: 232, y: 776};              // LED umur/tahun di tiang yang sama
const DoorG: React.FC<{x: number; y: number; w: number; h: number; c: string}> = ({x, y, w, h, c}) => <g><rect x={x} y={y} width={w} height={h} fill={c} stroke="#05060A" strokeWidth={4} />{[0.12, 0.55].map((k) => <rect key={k} x={x + w * 0.16} y={y + h * k} width={w * 0.68} height={h * 0.34} fill="none" stroke="#05060A" strokeWidth={3} opacity={0.7} />)}</g>;
export const PlaceGang: React.FC<{tone: Tone; t: number; lamp?: number}> = ({tone, t, lamp = 1}) => {
  const id = useSid('gg'), L = LAMP_G, fl = lamp * (0.96 + 0.04 * Math.sin(t * 1.9) * Math.sin(t * 0.37));
  const dk = (k: number) => mix(tone.wall, '#04050A', k);
  // dinding samping dalam perspektif: titik hilang (560, 760)
  const VX = 560, VY = 760, Lx = 268, Rx = 842;
  const per = (x: number, y: number, k: number) => [x + (VX - x) * k, y + (VY - y) * k];
  const rowsL = Array.from({length: 13}).map((_, i) => { const y0 = -260 + i * 150; const a = per(-520, y0, 0), k = (Lx + 520) / (VX + 520), b = per(-520, y0, k); return `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`; });
  const rowsR = Array.from({length: 13}).map((_, i) => { const y0 = -260 + i * 150; const k = (1620 - Rx) / (1620 - VX), b = per(1620, y0, k); return `M 1620 ${y0} L ${b[0]} ${b[1]}`; });
  return (
    <g>
      <defs>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={dk(0.86)} /><stop offset="1" stopColor={dk(0.45)} /></linearGradient>
        <linearGradient id={`${id}r`} x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor={dk(0.8)} /><stop offset="0.6" stopColor={dk(0.25)} /><stop offset="1" stopColor={dk(0.5)} /></linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dk(0.7)} /><stop offset="1" stopColor={dk(0.3)} /></linearGradient>
      </defs>
      <Sky tone={tone} y1={900} stars={40} t={t} />
      <FarLine tone={tone} y={520} seed={5} h={230} dots={0.2} x0={100} x1={1000} />
      {/* dinding ujung: gang membelok ke kanan */}
      <rect x={Lx - 4} y={420} width={410} height={560} fill={`url(#${id}b)`} /><path d={`M ${Lx - 4} 420 L 700 420 L 740 380 L ${Lx - 40} 380 Z`} fill={dk(0.62)} />
      <rect x={336} y={520} width={120} height={104} fill="#0A0D16" stroke={dk(0.75)} strokeWidth={6} /><path d="M 396 520 V 624 M 336 572 H 456" stroke={dk(0.75)} strokeWidth={5} />
      <DoorG x={500} y={694} w={120} h={270} c={dk(0.55)} />
      <path d={`M 674 420 L ${Rx + 6} 330 L ${Rx + 6} 1010 L 674 978 Z`} fill="#06070C" /><Glow x={790} y={820} rx={130} ry={230} color={tone.cold} op={0.5} />
      <path d="M 674 978 L 848 1006 L 848 900 L 720 890 Z" fill={tone.cold} opacity={0.12} />
      {/* dinding kiri & kanan */}
      <path d={`M -900 -600 L -520 -400 L ${Lx} 396 L ${Lx} 984 L -520 1500 L -900 1700 Z`} fill={`url(#${id}l)`} /><path d={rowsL.join(' ')} stroke="#000" strokeWidth={3} opacity={0.28} />
      <path d={`M 2000 -600 L 1620 -400 L ${Rx} 330 L ${Rx} 1010 L 1620 1500 L 2000 1700 Z`} fill={`url(#${id}r)`} /><path d={rowsR.join(' ')} stroke="#000" strokeWidth={3} opacity={0.24} />
      <path d={`M ${Lx} 396 L ${Lx} 984`} stroke={tone.lamp} strokeWidth={2.5} opacity={0.35} /><path d={`M ${Rx} 330 L ${Rx} 1010`} stroke={tone.lamp} strokeWidth={4} opacity={0.6 * fl} />
      {/* jendela menyala redup di kanan + jemuran kabel + pipa */}
      <path d="M 960 560 L 1052 512 L 1052 690 L 960 706 Z" fill={mix(tone.lamp, '#000', 0.62)} stroke="#0A0B12" strokeWidth={6} /><path d="M 1006 536 V 698 M 960 632 L 1052 600" stroke="#0A0B12" strokeWidth={5} />
      <path d="M 898 330 V 1040" stroke={dk(0.7)} strokeWidth={13} /><path d="M 894 330 V 1040" stroke={tone.lamp} strokeWidth={2} opacity={0.5} />
      {[[-200, 160, 1300, 120, 110], [-300, 40, 1200, 250, 90], [60, 330, 980, 230, 60]].map(([a, b, c, d, s], i) => <path key={i} d={`M ${a} ${b} Q ${(a + c) / 2 + Math.sin(t * 0.02 + i) * 5} ${(b + d) / 2 + s} ${c} ${d}`} stroke="#05060A" strokeWidth={4} fill="none" />)}
      <WetGround tone={tone} y={972} t={t} refl={[{x: L.x - 90, w: 150, c: tone.lamp, op: 0.6 * fl}, {x: 792, w: 60, c: tone.cold, op: 0.4}]} puddles={[[300, 1330, 240], [840, 1270, 170], [560, 1560, 330]]} x0={-900} x1={2000} />
      <path d={`M -900 1700 L -520 1500 L ${Lx} 984 L ${Lx + 34} 984 L -430 1520 L -700 1720 Z`} fill={dk(0.72)} /><path d={`M ${Lx + 34} 984 L -430 1520`} stroke={tone.lamp} strokeWidth={3} opacity={0.4} />
      <path d={`M 2000 1700 L 1620 1500 L ${Rx} 1010 L ${Rx - 36} 1010 L 1530 1520 L 1800 1720 Z`} fill={dk(0.6)} /><path d={`M ${Rx - 36} 1010 L 1530 1520`} stroke={tone.lamp} strokeWidth={3} opacity={0.5} />
      {/* pot tanaman di sudut */}
      <g transform="translate(1010,1150)"><path d="M -44 -60 L 44 -60 L 32 0 L -32 0 Z" fill="#6A3420" /><rect x={-50} y={-72} width={100} height={16} rx={3} fill="#8A4A2C" />{[-60, -36, -12, 14, 38, 60].map((a, i) => <path key={i} d={`M 0 -70 Q ${a * 0.4} ${-150 + Math.abs(a)} ${a * 1.3 + Math.sin(t * 0.05 + i) * 4} ${-176 + Math.abs(a) * 0.9}`} stroke={i % 2 ? '#1F4A34' : '#2C6446'} strokeWidth={13} strokeLinecap="round" fill="none" />)}</g>
      {/* lampu jalan: tiang di kanan, lengan melengkung ke tengah */}
      <path d={`M 944 1120 L 944 ${L.y + 20} Q 944 ${L.y - 70} ${L.x + 130} ${L.y - 62} L ${L.x + 26} ${L.y - 30}`} stroke="#0A0C14" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M 938 1120 L 938 ${L.y + 22} Q 938 ${L.y - 62} ${L.x + 130} ${L.y - 56}`} stroke={tone.lamp} strokeWidth={2.6} fill="none" opacity={0.6} />
      <LightCone x={L.x} y={L.y + 6} floor={1270} w0={56} w1={760} skew={-110} color={tone.lamp} op={0.42 * fl} t={t} dust={18} />
      <Glow x={L.x} y={L.y} rx={250} ry={180} color={tone.lamp} op={0.6 * fl} /><path d={`M ${L.x - 54} ${L.y + 2} L ${L.x + 60} ${L.y + 2} L ${L.x + 34} ${L.y - 40} L ${L.x - 24} ${L.y - 40} Z`} fill="#0C0E16" stroke="#3A3E4C" strokeWidth={2} /><ellipse cx={L.x + 3} cy={L.y + 4} rx={50} ry={11} fill="#FFFAEC" opacity={0.3 + 0.7 * fl} />
      <Glow x={L.x - 110} y={1236} rx={430} ry={86} color={tone.lamp} op={0.42 * fl} />
      {/* tiang cermin */}
      <rect x={MIRROR_G.x - 9} y={360} width={18} height={800} fill="#B8501C" /><rect x={MIRROR_G.x + 3} y={360} width={5} height={800} fill={tone.lamp} opacity={0.7} /><ellipse cx={MIRROR_G.x} cy={1160} rx={40} ry={10} fill="#090A10" />
    </g>
  );
};
// Cermin cembung jalan: bingkai oranye + topi, isi = pantulan gang yang melengkung + children (pantulan karakter, koordinat: 0,0 pusat, r=148)
export const ConvexMirror: React.FC<{tone: Tone; t: number; r?: number; children?: React.ReactNode; gleam?: number}> = ({tone, t, r = MIRROR_G.r, children, gleam = 0}) => {
  const id = useSid('cm'), q = ((t * 0.006 + gleam) % 1);
  return (
    <g>
      <defs><clipPath id={`${id}c`}><circle r={r - 13} /></clipPath>
        <radialGradient id={`${id}g`} cx="0.42" cy="0.36" r="0.75"><stop offset="0" stopColor={mix(tone.haze, '#FFFFFF', 0.42)} /><stop offset="0.6" stopColor={mix(tone.haze, '#FFFFFF', 0.1)} /><stop offset="1" stopColor={tone.sky0} /></radialGradient>
        <radialGradient id={`${id}s`}><stop offset="0.72" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></radialGradient></defs>
      <path d={`M ${-r * 0.94} ${-r * 0.52} A ${r * 1.08} ${r * 1.08} 0 0 1 ${r * 0.94} ${-r * 0.52} L ${r * 1.02} ${-r * 0.4} A ${r * 1.2} ${r * 1.2} 0 0 0 ${-r * 1.02} ${-r * 0.4} Z`} fill="#C24A10" />
      <circle r={r} fill="#FF7A1F" /><circle r={r - 4} fill="none" stroke="#FFC08A" strokeWidth={3} opacity={0.8} /><circle r={r - 12} fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`}>
        <path d={`M ${-r} ${-r} L ${-r * 0.42} ${-r * 0.24} Q ${-r * 0.5} ${r * 0.2} ${-r * 0.44} ${r * 0.42} L ${-r} ${r} Z`} fill={mix(tone.wall, '#000', 0.35)} /><path d={`M ${r} ${-r} L ${r * 0.42} ${-r * 0.24} Q ${r * 0.5} ${r * 0.2} ${r * 0.44} ${r * 0.42} L ${r} ${r} Z`} fill={mix(tone.wall, '#000', 0.5)} />
        <path d={`M ${-r} ${r} L ${-r * 0.44} ${r * 0.42} Q 0 ${r * 0.52} ${r * 0.44} ${r * 0.42} L ${r} ${r} Z`} fill={tone.ground0} /><ellipse cy={r * 0.72} rx={r * 0.6} ry={r * 0.16} fill={tone.lamp} opacity={0.35} />
        <circle cx={-r * 0.5} cy={-r * 0.62} r={9} fill="#FFF6E0" /><Glow x={-r * 0.5} y={-r * 0.62} rx={56} color={tone.lamp} op={0.8} />
        {children}
        <circle r={r} fill={`url(#${id}s)`} />
        <path d={`M ${-r * 0.74} ${-r * 0.16} A ${r * 0.76} ${r * 0.76} 0 0 1 ${-r * 0.1} ${-r * 0.76}`} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.42} />
        <path d={`M ${-r * 1.6 + q * r * 4} ${-r} l 34 0 l ${-r * 0.7} ${r * 2} l -34 0 Z`} fill="#FFFFFF" opacity={0.07} />
      </g>
    </g>
  );
};

/* ======================= 2. LAPANGAN SEKOLAH ======================= */
export const GATE_X = -420, RENO_X = 1300, HYDRANT_L = {x: 1870, y: 1186}, GOAL_X = 2380, BLEACH_X = 2960;
const TOWERS = [{x: -210, a: -230}, {x: 835, a: -285}, {x: 1570, a: -320}, {x: 2330, a: -260}, {x: 3120, a: -170}]; // menara sorot; a = geser jatuhnya cahaya
export const FLOOD_Y = 432;
const FloodTower: React.FC<{x: number; tone: Tone; on: number}> = ({x, tone, on}) => (
  <g transform={`translate(${x},0)`}>
    <path d={`M -26 1010 L -10 ${FLOOD_Y + 60} M 26 1010 L 10 ${FLOOD_Y + 60}`} stroke="#0B1018" strokeWidth={9} />{Array.from({length: 9}).map((_, i) => { const y = 1000 - i * 60, w = 25 - i * 1.6; return <path key={i} d={`M ${-w} ${y} L ${w - 1.6} ${y - 60} M ${w} ${y} L ${-w + 1.6} ${y - 60}`} stroke="#0B1018" strokeWidth={5} />; })}
    <path d={`M 24 1010 L 9 ${FLOOD_Y + 60}`} stroke={tone.lamp} strokeWidth={2} opacity={0.4 * on} />
    <Glow y={FLOOD_Y} rx={330} ry={230} color={tone.lamp} op={0.62 * on} />
    <rect x={-104} y={FLOOD_Y - 46} width={208} height={94} rx={6} fill="#0E131D" stroke="#364154" strokeWidth={3} />
    {[0, 1].map((r) => [0, 1, 2, 3].map((c) => <g key={`${r}${c}`} transform={`translate(${-75 + c * 50},${FLOOD_Y - 23 + r * 46})`}><circle r={19} fill={mix('#1C222E', tone.lamp, on)} /><circle r={11} fill="#FFFFFF" opacity={on} /></g>))}
  </g>
);
export const PlaceLapangan: React.FC<{tone: Tone; t: number; lights?: number[]; gate?: number; hydrant?: boolean}> = ({tone, t, lights = [1, 1, 1, 1, 1], gate = 1}) => {
  const id = useSid('lp'), wl = (k: number) => mix(tone.wall, '#04070C', k), line = mix('#E8F0E8', tone.lamp, 0.35);
  const swing = cl(gate); // 0 tertutup, 1 terbuka
  return (
    <g>
      <Sky tone={tone} y1={960} stars={90} t={t} />
      <FarLine tone={tone} y={965} seed={9} h={190} trees />
      {/* gedung sekolah 2 lantai */}
      <g>
        <path d="M 60 560 L 1240 560 L 1330 640 L -30 640 Z" fill={wl(0.72)} /><rect x={0} y={640} width={1300} height={330} fill={wl(0.6)} />
        <path d="M -30 640 L 1330 640" stroke={tone.lamp} strokeWidth={3} opacity={0.3 * lights[1]} />
        {[0, 1].map((r) => Array.from({length: 11}).map((_, i) => <rect key={`${r}${i}`} x={34 + i * 114} y={676 + r * 156} width={82} height={74} fill={(i === 7 && r === 0) || (i === 2 && r === 1) ? mix(tone.lamp, '#000', 0.45) : '#070B12'} stroke={wl(0.82)} strokeWidth={5} />))}
        <rect x={0} y={786} width={1300} height={14} fill={wl(0.78)} />{Array.from({length: 26}).map((_, i) => <rect key={i} x={6 + i * 51} y={760} width={5} height={28} fill={wl(0.78)} />)}
        <g transform="translate(-350,0)"><path d="M 1386 972 L 1386 500" stroke="#0A0F18" strokeWidth={9} /><path d={`M 1390 510 q 40 ${-10 + Math.sin(t * 0.12) * 9} 78 4 l 0 24 q -40 ${-12 + Math.sin(t * 0.12) * 9} -78 -4 Z`} fill="#A02A24" opacity={0.8} /><path d={`M 1390 534 q 40 ${-10 + Math.sin(t * 0.12) * 9} 78 4 l 0 22 q -40 ${-12 + Math.sin(t * 0.12) * 9} -78 -4 Z`} fill="#C8C8C4" opacity={0.7} /></g>
      </g>
      <FarLine tone={{...tone, far: mix(tone.far, '#000', 0.25)}} y={975} seed={21} h={150} trees x0={1450} />
      {/* pagar kawat belakang */}
      <path d={`M 1440 860 H ${XB}`} stroke={wl(0.4)} strokeWidth={5} />{Array.from({length: 17}).map((_, i) => <rect key={i} x={1450 + i * 150} y={856} width={7} height={126} fill={wl(0.4)} />)}
      <WetGround tone={tone} y={972} t={t} refl={TOWERS.map((T, i) => ({x: T.x + T.a, w: 190, c: tone.lamp, op: 0.42 * lights[i]}))} puddles={[[330, 1300, 220], [780, 1430, 260], [1320, 1280, 190], [2060, 1290, 300], [2700, 1400, 240], [3060, 1300, 170], [-420, 1330, 210]]} />
      {/* garis lapangan: garis samping + setengah lingkaran tengah + kotak penalti */}
      <g stroke={line} fill="none" opacity={0.5}><path d={`M -60 1046 H ${XB}`} strokeWidth={7} /><ellipse cx={640} cy={1046} rx={330} ry={62} strokeWidth={6} /><path d="M 640 1046 L 700 1500" strokeWidth={9} /><path d="M 2060 1046 L 1960 1330 L 2900 1330" strokeWidth={8} /></g>
      {TOWERS.map((T, i) => <FloodTower key={i} x={T.x} tone={tone} on={lights[i]} />)}
      {/* gawang */}
      <g transform={`translate(${GOAL_X},0)`}>
        <g stroke={line} strokeWidth={2} opacity={0.4}>{Array.from({length: 13}).map((_, i) => <path key={i} d={`M ${-186 + i * 31} 770 L ${-166 + i * 28} ${1060}`} />)}{Array.from({length: 9}).map((_, i) => <path key={`h${i}`} d={`M -186 ${778 + i * 34} H 186`} />)}</g>
        <path d="M -192 1110 V 762 H 192 V 1110" stroke="#0A0D12" strokeWidth={19} fill="none" /><path d="M -192 1110 V 762 H 192 V 1110" stroke="#EDF2F2" strokeWidth={12} fill="none" /><path d="M -196 1108 V 758 H 188" stroke={tone.lamp} strokeWidth={3.5} fill="none" opacity={0.9} />
      </g>
      {/* tribun besi */}
      <g transform={`translate(${BLEACH_X},${FLOOR})`}><Bleacher w={760} /></g>
      {/* area renovasi: gundukan pasir + pipa + papan pembatas belang */}
      <g transform={`translate(${RENO_X},1096)`}>
        <path d="M -330 0 Q -230 -96 -130 -70 Q -60 -50 -20 0 Z" fill={mix('#8C6A40', tone.ground0, 0.45)} /><path d="M -330 0 Q -230 -96 -130 -70" stroke={tone.lamp} strokeWidth={3} fill="none" opacity={0.6} /><path d="M -190 -70 L -150 -150 M -160 -160 l 24 10 l -16 34 q -16 -4 -20 -14 Z" stroke="#7A5836" strokeWidth={8} fill="#8E96A8" />
        {[0, 1].map((s) => <g key={s} transform={`translate(${s ? 330 : -390},20)`}><path d="M -70 0 L -58 -110 M 70 0 L 58 -110" stroke="#4A4F5E" strokeWidth={8} /><rect x={-96} y={-118} width={192} height={40} rx={4} fill="#F4EEE0" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-90 + i * 48} -78 L ${-64 + i * 48} -118 L ${-40 + i * 48} -118 L ${-66 + i * 48} -78 Z`} fill="#F07A1C" />)}<circle cx={0} cy={-132} r={11} fill={Math.sin(t * 0.25 + s * 2) > 0 ? '#FFC23A' : '#5A3A0C'} /></g>)}
        <g transform="translate(-300,34)"><TrafficCone s={0.62} /></g><g transform="translate(236,30)"><TrafficCone s={0.62} /></g>
      </g>
      {/* kerucut lampu sorot */}
      {TOWERS.map((T, i) => <g key={i}><LightCone x={T.x} y={FLOOD_Y + 44} floor={1270} w0={190} w1={900} skew={T.a} color={tone.lamp} op={0.36 * lights[i]} t={t + i * 60} dust={16} /><Glow x={T.x + T.a} y={1232} rx={460} ry={92} color={tone.lamp} op={0.36 * lights[i]} /></g>)}
      {/* gerbang sekolah: dua pilar bata + papan nama + daun pintu geser membuka ke kanan */}
      <g transform={`translate(${GATE_X},0)`}>
        <Glow x={-10} y={1210} rx={360} ry={70} color={tone.lamp} op={0.3 * (0.35 + 0.65 * lights[0])} />
        <path d="M -190 560 Q 60 470 316 560" stroke="#0E1520" strokeWidth={26} fill="none" /><path d="M -190 552 Q 60 462 316 552" stroke={tone.lamp} strokeWidth={3} fill="none" opacity={0.45 + 0.4 * lights[0]} />
        <g transform="translate(63,512)"><rect x={-150} y={-34} width={300} height={62} rx={8} fill="#14202E" stroke="#5B7088" strokeWidth={3} /><text textAnchor="middle" y={12} fontFamily={F} fontWeight={800} fontSize={36} fill="#EAF0F6" letterSpacing={3}>SEKOLAH</text></g>
        {[-190, 316].map((x, i) => <g key={x}><rect x={x - 42} y={600} width={84} height={600} fill={wl(0.28)} />{Array.from({length: 14}).map((_, r) => <path key={r} d={`M ${x - 42} ${620 + r * 42} h 84 M ${x - 12 + (r % 2) * 24} ${620 + r * 42} v 42`} stroke="#05080E" strokeWidth={3} opacity={0.6} />)}<rect x={x - 54} y={584} width={108} height={24} rx={3} fill={wl(0.1)} /><path d={`M ${x + (i ? -40 : 40)} 612 V 1196`} stroke={tone.lamp} strokeWidth={4} opacity={0.25 + 0.5 * lights[0]} /></g>)}
        {/* daun gerbang: menyempit saat terbuka (perspektif) */}
        <g transform={`translate(270,0) scale(${1 - 0.76 * swing},1)`}>{Array.from({length: 11}).map((_, i) => <path key={i} d={`M ${-16 - i * 38} 1190 V ${706 - Math.sin((i / 10) * Math.PI) * 40}`} stroke="#5A6A86" strokeWidth={10} strokeLinecap="round" />)}{Array.from({length: 11}).map((_, i) => <path key={`h${i}`} d={`M ${-20 - i * 38} 1186 V ${710 - Math.sin((i / 10) * Math.PI) * 40}`} stroke={tone.lamp} strokeWidth={2.4} opacity={0.3 + 0.5 * lights[0]} />)}{[760, 950, 1160].map((y) => <rect key={y} x={-410} y={y} width={408} height={13} rx={4} fill="#6B7C98" />)}</g>
      </g>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#000" /></radialGradient></defs>
    </g>
  );
};

/* ======================= 3. POM BENSIN 24 JAM ======================= */
export const PUMP_X = [640, 1060, 1480, 1900], PUMP_LB = ['BIASA', 'EXTRA', 'ULTRA', 'MAX'], PUMP_Y = 1172;
export const TOTEM_X = -60, APAR_POLE = 850, SIGN_P = {x: 1270, y: 416};
export const CAN0 = 180, CAN1 = 2320; // kanopi
const PANEL_X = [380, 780, 1180, 1580, 1980];
export const priceStr = (v: number) => { const n = Math.round(v); return `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, '0')}`; };
// Totem harga LED raksasa "AMBANG BATAS": v 0..1 = naik
export const PriceTotem: React.FC<{v?: number; t: number; tone: Tone}> = ({v = 0, t, tone}) => {
  const rows: Array<[string, number]> = [['BIASA', 1000 + v * 2600], ['EXTRA', 2500 + v * 4200], ['ULTRA', 5000 + v * 4900]];
  return (
    <g>
      <rect x={-104} y={880} width={34} height={316} fill="#141A26" /><rect x={70} y={880} width={34} height={316} fill="#141A26" /><path d="M -100 880 V 1194 M 74 880 V 1194" stroke={tone.lamp} strokeWidth={3} opacity={0.5} /><rect x={-140} y={1180} width={280} height={24} rx={4} fill="#0A0D14" />
      <Glow y={660} rx={330} ry={380} color="#FF2A1F" op={0.26 + 0.2 * v} />
      <rect x={-170} y={404} width={340} height={490} rx={16} fill="#0E1119" stroke="#4A5468" strokeWidth={5} /><path d="M -158 407 H 158" stroke="#FFB27A" strokeWidth={5} strokeLinecap="round" />
      <rect x={-156} y={420} width={312} height={64} rx={8} fill="#B8221C" /><text y={464} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#FFFFFF">AMBANG BATAS</text>
      {rows.map(([lb, n], i) => <g key={lb} transform={`translate(0,${556 + i * 122})`}><rect x={-156} y={-54} width={312} height={110} rx={8} fill="#0A0304" /><text x={-144} y={-28} fontFamily={F} fontWeight={800} fontSize={19} fill="#C9CEDA">{lb}</text><g transform="translate(-14,14) skewX(-5)"><TubeDigits text={priceStr(n)} h={60} /></g>{v > 0.02 && <path d={`M 128 ${20 - ((t * 1.4 + i * 9) % 22)} l -15 20 h 30 Z`} fill="#FF4A3A" opacity={0.9} />}</g>)}
    </g>
  );
};
export type PomProps = {tone: Tone; t: number; on?: number[]; amber?: number; sign?: number; price?: number; scr18?: number; liters?: string; litAt?: number; apar?: boolean; nozzleOut?: number; lane?: number; laneX?: number};
export const PlacePom: React.FC<PomProps> = ({tone, t, on = [1, 1, 1, 1, 1], sign = 0, price = 0, scr18 = 0, liters, litAt = 0, apar = true, nozzleOut = -1}) => {
  const id = useSid('pm'), avg = on.reduce((a, b) => a + b, 0) / on.length, wl = (k: number) => mix(tone.wall, '#05080E', k), car = ((t * 9) % 6400) - 1700;
  return (
    <g>
      <defs><linearGradient id={`${id}u`} x1="0" y1="466" x2="0" y2="548" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={wl(0.62)} /><stop offset="1" stopColor={wl(0.82)} /></linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="366" x2="0" y2="466" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mix('#D9281E', '#10141E', 0.35)} /><stop offset="1" stopColor={mix('#A81A14', '#10141E', 0.45)} /></linearGradient></defs>
      <Sky tone={tone} y1={960} stars={60} t={t} />
      <FarLine tone={tone} y={930} seed={13} h={300} dots={0.2} /><FarLine tone={{...tone, far: mix(tone.far, '#000', 0.3)}} y={940} seed={31} h={120} trees />
      {/* jalan raya di belakang + mobil lewat */}
      <rect x={XA} y={934} width={XW} height={58} fill={mix(tone.ground0, '#000', 0.45)} /><path d={`M ${XA} 964 H ${XB}`} stroke={tone.haze} strokeWidth={3} strokeDasharray="44 52" />
      <g transform={`translate(${car},0)`}><path d="M 0 978 V 952 Q 30 930 60 930 H 120 Q 150 934 172 954 V 978 Z" fill="#080A10" /><ellipse cx={170} cy={962} rx={9} ry={5} fill="#FFF4D0" /><Glow x={210} y={966} rx={130} ry={30} color="#FFE8B0" op={0.5} /><ellipse cx={3} cy={962} rx={6} ry={4} fill="#FF3A2A" /></g>
      {/* minimarket kecil redup di ujung kanan */}
      <g transform="translate(2420,0)"><rect x={0} y={640} width={620} height={350} fill={wl(0.86)} /><rect x={-14} y={620} width={648} height={54} fill={wl(0.72)} /><rect x={40} y={716} width={350} height={230} fill={mix(tone.lamp, '#0A0D14', 0.62)} />{[0, 1, 2].map((r) => <g key={r}><rect x={56} y={770 + r * 58} width={318} height={6} fill="#0A0D14" />{Array.from({length: 11}).map((_, i) => <rect key={i} x={62 + i * 28} y={770 + r * 58 - 30 + (i % 3) * 6} width={18} height={30 - (i % 3) * 6} fill={['#8A2A2A', '#2A5A8A', '#8A7A2A'][i % 3]} opacity={0.6} />)}</g>)}<rect x={440} y={716} width={130} height={268} fill={mix(tone.lamp, '#0A0D14', 0.7)} stroke={wl(0.7)} strokeWidth={6} /></g>
      <WetGround tone={tone} y={988} t={t} refl={PANEL_X.map((x, i) => ({x, w: 130, c: tone.lamp, op: 0.55 * on[i]}))} puddles={[[-420, 1320, 200], [260, 1290, 200], [900, 1420, 320], [1560, 1330, 240], [2180, 1420, 230]]} ripple={0.8} />
      {/* pulau beton + tiang kanopi */}
      <rect x={470} y={1140} width={1610} height={34} rx={8} fill={wl(0.66)} /><path d="M 476 1142 H 2074" stroke={tone.lamp} strokeWidth={4} opacity={0.6 * avg} />{Array.from({length: 20}).map((_, i) => <path key={i} d={`M ${480 + i * 80} 1172 l 24 -28 h 26 l -24 28 Z`} fill="#F0B81F" opacity={0.6} />)}
      {[APAR_POLE, 1690].map((x) => <g key={x}><rect x={x - 30} y={530} width={60} height={614} fill={wl(0.55)} /><rect x={x - 30} y={530} width={13} height={614} fill={wl(0.2)} opacity={0.5 + 0.5 * avg} /><rect x={x - 30} y={1010} width={60} height={70} fill="#C62A22" opacity={0.75} /></g>)}
      {/* kanopi: sisi bawah (panel lampu) + lis depan */}
      <path d={`M ${CAN0} 466 L ${CAN1} 466 L ${CAN1 - 150} 548 L ${CAN0 + 150} 548 Z`} fill={`url(#${id}u)`} />
      {PANEL_X.map((x, i) => { const c = (CAN0 + CAN1) / 2, q = (xx: number) => c + (xx - c) * 0.9; return <g key={x}><path d={`M ${x - 116} 480 L ${x + 116} 480 L ${q(x + 116)} 528 L ${q(x - 116)} 528 Z`} fill={mix('#1A2230', mix(tone.lamp, '#FFFFFF', 0.55), on[i])} />
        <Glow x={q(x)} y={508} rx={300} ry={130} color={tone.lamp} op={0.6 * on[i]} /><LightCone x={q(x)} y={528} floor={1260} w0={210} w1={520} color={tone.lamp} op={0.27 * on[i]} t={t + i * 40} dust={7} /><Glow x={x} y={1232} rx={280} ry={64} color={tone.lamp} op={0.3 * on[i]} /></g>; })}
      <rect x={CAN0 - 14} y={366} width={CAN1 - CAN0 + 28} height={102} rx={8} fill={`url(#${id}f)`} /><rect x={CAN0 - 14} y={452} width={CAN1 - CAN0 + 28} height={9} fill={mix('#5A1412', '#FFF2DC', avg)} /><path d={`M ${CAN0 - 8} 368 H ${CAN1 + 8}`} stroke={tone.lamp} strokeWidth={3} opacity={0.5} />
      <rect x={CAN0 - 14} y={398} width={CAN1 - CAN0 + 28} height={16} fill="#F4F0E8" opacity={0.18 + 0.3 * avg} />
      {/* papan nama kanopi */}
      <g transform={`translate(${SIGN_P.x},${SIGN_P.y})`}><rect x={-352} y={-46} width={704} height={92} rx={14} fill="#0C0709" stroke={mix('#3A2A2C', '#FF5A46', Math.max(0, sign))} strokeWidth={5} />
        {sign > 0 && <><Glow rx={560} ry={190} color="#FF5A3A" op={0.5 * sign} /><text y={18} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={47} fill="#FFF3E4" opacity={sign} stroke="#FF5A3A" strokeWidth={9} strokeOpacity={0.32} style={{paintOrder: 'stroke'}}><tspan fill="#FF6A50">PMO SAVIOR</tspan><tspan> · LINK DI BIO</tspan></text></>}
        {sign >= 0 && sign < 0.98 && <text y={18} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={47} fill={mix('#34222A', '#F4F0E8', avg)} opacity={1 - sign} letterSpacing={6}>24 JAM</text>}</g>
      {/* deretan dispenser */}
      {PUMP_X.map((x, i) => <g key={x} transform={`translate(${x},${PUMP_Y})`}><Glow y={-326} rx={150} ry={110} color={scr18 > 0.5 ? '#FF4FA3' : '#FF2A1F'} op={0.26} />
        <FuelPump t={t + i * 30} label={PUMP_LB[i]} screen18={scr18 > 0.5} liters={litAt === i && liters ? liters : '00.00'} />
        {nozzleOut !== i && <g transform="translate(92,-196) rotate(64) scale(0.62)"><NozzleHang c={['#4EEB8A', '#5AB0FF', '#FFB01F', '#E3142E'][i]} /></g>}
        {nozzleOut !== i && <path d="M 92 -170 C 130 -60 120 -20 84 -40" stroke="#0D0F16" strokeWidth={12} fill="none" />}</g>)}
      {apar && <g transform={`translate(${APAR_POLE},830)`}><rect x={-44} y={-22} width={88} height={16} rx={4} fill="#8A91A6" /><g transform="translate(0,-4) scale(0.9)"><Extinguisher t={t} /></g></g>}
      {/* lampu pintu masuk (menyorot area totem harga) */}
      <g><path d="M -640 1110 V 470 Q -640 410 -580 410 H -500" stroke="#0A0D16" strokeWidth={15} fill="none" /><path d="M -646 1110 V 470 Q -646 403 -580 403" stroke={tone.lamp} strokeWidth={2.5} fill="none" opacity={0.5} /><LightCone x={-478} y={424} floor={1260} w0={70} w1={720} skew={130} color={tone.lamp} op={0.34 * on[0]} t={t} dust={12} /><Glow x={-478} y={420} rx={190} ry={140} color={tone.lamp} op={0.6 * on[0]} /><path d="M -520 418 H -436 L -450 396 H -506 Z" fill="#0C1018" stroke="#3A4254" strokeWidth={2} /><ellipse cx={-478} cy={420} rx={38} ry={8} fill="#FFFFFF" opacity={on[0]} /><Glow x={-350} y={1232} rx={380} ry={76} color={tone.lamp} op={0.36 * on[0]} /></g>
      <g transform={`translate(${TOTEM_X},0)`}><PriceTotem v={price} t={t} tone={tone} /></g>
    </g>
  );
};
const NozzleHang: React.FC<{c: string}> = ({c}) => <g><path d="M -34 6 L 12 -12 L 40 -6 L 92 24 L 87 33 L 36 10 L 14 14 L -26 30 Q -42 26 -34 6 Z" fill="#2A2D38" stroke="#7B8194" strokeWidth={2.4} /><path d="M -36 4 L 12 -15 L 22 -12 L 20 6 L -26 24 Q -44 22 -36 4 Z" fill={c} /></g>;

/* ======================= 4. JEMBATAN SUNGAI KOTA ======================= */
export const BENCH_X = 1500, LAMP_J = [{x: 820, a: -210}, {x: 1790, a: -230}, {x: 2700, a: -240}], LAMP_JY = 384;
export const PlaceJembatan: React.FC<{tone: Tone; t: number; mist?: number; lamps?: number[]; bench?: boolean}> = ({tone, t, mist = 0.6, lamps = [1, 1, 1], bench = true}) => {
  const id = useSid('jb'), wl = (k: number) => mix(tone.wall, '#04070E', k), boat = 2600 - ((t * 0.9) % 3600);
  return (
    <g>
      <defs><linearGradient id={`${id}w`} x1="0" y1="742" x2="0" y2="1060" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mix(tone.haze, tone.sky1, 0.4)} /><stop offset="1" stopColor={tone.sky0} /></linearGradient></defs>
      <Sky tone={tone} y1={760} stars={80} t={t} />
      <FarLine tone={{...tone, far: mix(tone.far, tone.haze, 0.35)}} y={742} seed={41} h={330} dots={0.32} /><FarLine tone={tone} y={746} seed={57} h={180} dots={0.45} />
      {/* menara jembatan gantung di kejauhan + kabel utama */}
      {[-260, 1180, 2620].map((x) => <g key={x}><path d={`M ${x - 40} 1010 L ${x - 26} 300 M ${x + 40} 1010 L ${x + 26} 300`} stroke={wl(0.55)} strokeWidth={22} /><path d={`M ${x - 40} 420 H ${x + 40} M ${x - 40} 620 H ${x + 40}`} stroke={wl(0.55)} strokeWidth={18} /><path d={`M ${x - 48} 1010 L ${x - 34} 300`} stroke={tone.cold} strokeWidth={3} opacity={0.6} /><circle cx={x} cy={288} r={6} fill="#FF3A2A" opacity={0.5 + 0.5 * Math.sin(t * 0.12)} /></g>)}
      {[-1700, -260, 1180, 2620].map((x) => <g key={x}><path d={`M ${x} 306 Q ${x + 720} 980 ${x + 1440} 306`} stroke={wl(0.4)} strokeWidth={11} fill="none" /><path d={`M ${x} 302 Q ${x + 720} 976 ${x + 1440} 302`} stroke={tone.lamp} strokeWidth={2} fill="none" opacity={0.35} />{Array.from({length: 13}).map((_, i) => { const u = (i + 1) / 14, y = 306 + 2 * u * (1 - u) * 674; return <path key={i} d={`M ${x + u * 1440} ${y} V 1000`} stroke={wl(0.5)} strokeWidth={3} />; })}</g>)}
      {/* sungai + pantulan lampu kota */}
      <rect x={XA} y={744} width={XW} height={330} fill={`url(#${id}w)`} />
      {Array.from({length: 46}).map((_, i) => { const x = XA + rnd(i * 2.3) * XW, w = 6 + rnd(i) * 12; return <g key={i} fill={i % 3 ? tone.lamp : tone.cold} opacity={0.42}>{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + Math.sin(t * 0.09 + i + j * 1.4) * 7 - w / 2} y={756 + j * 25} width={w * (1 + j * 0.25)} height={5} rx={2} opacity={1 - j * 0.17} />)}</g>; })}
      {Array.from({length: 26}).map((_, i) => <path key={i} d={`M ${XA + ((rnd(i * 4.1) * XW + t * (0.5 + rnd(i))) % XW)} ${790 + rnd(i * 7) * 220} h ${60 + rnd(i) * 120}`} stroke={tone.cold} strokeWidth={2.4} opacity={0.24} strokeLinecap="round" />)}
      <g transform={`translate(${boat},${800 + Math.sin(t * 0.06) * 3})`}><path d="M -80 0 H 84 L 62 24 H -64 Z" fill="#070A12" /><rect x={-30} y={-26} width={60} height={26} fill="#0A0E18" /><rect x={-20} y={-20} width={14} height={11} fill={tone.lamp} opacity={0.8} /><Glow x={-12} y={-14} rx={60} color={tone.lamp} op={0.4} /></g>
      {mist > 0 && <g opacity={cl(mist)}><g transform="translate(300,880)"><FogPuffs t={t} n={14} w={2000} h={150} op={0.75} seed={3} /></g><g transform="translate(2000,900)"><FogPuffs t={t + 90} n={14} w={2200} h={150} op={0.75} seed={33} /></g></g>}
      {/* pagar jembatan */}
      <rect x={XA} y={1066} width={XW} height={30} fill={wl(0.5)} /><path d={`M ${XA} 1067 H ${XB}`} stroke={tone.lamp} strokeWidth={2.5} opacity={0.4} />
      {Array.from({length: Math.floor(XW / 44)}).map((_, i) => <rect key={i} x={XA + i * 44} y={884} width={i % 6 === 0 ? 20 : 8} height={186} fill={wl(i % 6 === 0 ? 0.25 : 0.42)} />)}
      <rect x={XA} y={872} width={XW} height={20} rx={6} fill={wl(0.12)} /><path d={`M ${XA} 874 H ${XB}`} stroke={tone.lamp} strokeWidth={4} opacity={0.6} /><rect x={XA} y={1030} width={XW} height={10} fill={wl(0.3)} />
      <WetGround tone={tone} y={1094} t={t} refl={LAMP_J.map((l, i) => ({x: l.x + l.a * 0.5, w: 130, c: tone.lamp, op: 0.55 * lamps[i]}))} puddles={[[330, 1300, 220], [800, 1450, 270], [1420, 1330, 240], [1960, 1290, 180], [2500, 1400, 260]]} />
      {Array.from({length: 18}).map((_, i) => <path key={i} d={`M ${XA + i * 290} 1096 L ${XA + i * 290 + (XA + i * 290 - 1000) * 0.5} 1700`} stroke="#000" strokeWidth={4} opacity={0.3} />)}
      {/* lampu jembatan: tiang besi klasik, dua lengan */}
      {LAMP_J.map((l, i) => <g key={i}>
        <LightCone x={l.x} y={LAMP_JY + 44} floor={1270} w0={60} w1={820} skew={l.a} color={tone.lamp} op={0.4 * lamps[i]} t={t + i * 50} dust={15} />
        <rect x={l.x - 10} y={LAMP_JY + 60} width={20} height={650} fill="#0C1220" /><rect x={l.x - 10} y={LAMP_JY + 60} width={5} height={650} fill={tone.lamp} opacity={0.7 * lamps[i]} /><path d={`M ${l.x - 28} 1108 L ${l.x - 14} 1000 H ${l.x + 14} L ${l.x + 28} 1108 Z`} fill="#0C1220" /><path d={`M ${l.x - 30} ${LAMP_JY + 62} H ${l.x + 30}`} stroke="#1C2638" strokeWidth={12} strokeLinecap="round" />
        <Glow x={l.x} y={LAMP_JY + 10} rx={270} ry={230} color={tone.lamp} op={0.65 * lamps[i]} />
        <path d={`M ${l.x - 24} ${LAMP_JY + 56} L ${l.x - 38} ${LAMP_JY - 14} H ${l.x + 38} L ${l.x + 24} ${LAMP_JY + 56} Z`} fill={mix('#20283A', mix(tone.lamp, '#FFFFFF', 0.5), lamps[i])} stroke="#0C1220" strokeWidth={5} /><path d={`M ${l.x - 48} ${LAMP_JY - 14} H ${l.x + 48} L ${l.x + 16} ${LAMP_JY - 48} H ${l.x - 16} Z`} fill="#0C1220" /><circle cx={l.x} cy={LAMP_JY - 54} r={7} fill="#0C1220" />
        <Glow x={l.x + l.a} y={1234} rx={430} ry={88} color={tone.lamp} op={0.38 * lamps[i]} /></g>)}
      {bench && <g transform={`translate(${BENCH_X},${FLOOR - 6})`}><BridgeBench w={540} /></g>}
    </g>
  );
};
export {Blur18};
