// TEMPAT OUTDOOR MALAM video "diguyur dopamin" (semua BARU). Dunia 1080x1920 (digambar ber-bleed x -420..1500, y -300..2200 untuk gerak kamera).
// SATU sumber cahaya kuat per tempat yang menyorot subjek (sisanya gelap) + glow biru dingin + permukaan basah memantul. Warna/kontras berubah
// lewat Tone (tiap zoom-in), TEMPAT TETAP. Garis kaki karakter = FLOOR (1200), subjek di zona x 140-940, y 380-1200.
import React from 'react';
import {useSid} from '../components/Phone';
import {Glow, LightCone} from '../components/Night';
import {mix} from '../theme';

export const FLOOR = 1200;
const F = 'Poppins';
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cl = (v: number) => Math.max(0, Math.min(1, v));

export type Tone = {sky0: string; sky1: string; far: string; wall: string; ground0: string; ground1: string; lamp: string; cold: string; haze: string};
export const mixTone = (a: Tone, b: Tone, t: number): Tone => {
  const o = {} as Tone;
  (Object.keys(a) as (keyof Tone)[]).forEach((k) => { o[k] = mix(a[k], b[k], t); });
  return o;
};

/* -------- TONES per tempat: [0] = dasar, berikutnya varian tiap zoom-in (warna &/atau kontras; kontras diatur kamera) -------- */
export const TONES: Record<string, Tone[]> = {
  warung: [
    {sky0: '#06060C', sky1: '#16141E', far: '#0C0C14', wall: '#2A1C14', ground0: '#17130F', ground1: '#060504', lamp: '#FFC870', cold: '#3E6AC8', haze: '#3A2A1C'}, // kuning hangat
    {sky0: '#0A0610', sky1: '#22122A', far: '#120A18', wall: '#2E1426', ground0: '#1C1018', ground1: '#080408', lamp: '#FF8A7A', cold: '#7A4FD8', haze: '#48203E'}, // jingga-magenta
    {sky0: '#0C0412', sky1: '#2E0E2E', far: '#16081C', wall: '#300E2C', ground0: '#200C1C', ground1: '#0A0308', lamp: '#FF4E8E', cold: '#9A3FE0', haze: '#5A164A'}, // merah keunguan
    {sky0: '#03060E', sky1: '#0C1A2E', far: '#081220', wall: '#121A28', ground0: '#0E141E', ground1: '#04060A', lamp: '#A8C8FF', cold: '#4A86E8', haze: '#1A2E50'}, // biru dingin
  ],
  pasar: [
    {sky0: '#07050E', sky1: '#1A1226', far: '#0F0A18', wall: '#1E1424', ground0: '#18121C', ground1: '#060408', lamp: '#FFD08A', cold: '#5A5AD8', haze: '#32223E'},
    {sky0: '#0C050E', sky1: '#2A1028', far: '#160818', wall: '#2A1028', ground0: '#20101C', ground1: '#080408', lamp: '#FF9AC8', cold: '#C04AC8', haze: '#52204A'}, // pink
    {sky0: '#0E040C', sky1: '#360A2C', far: '#1A0616', wall: '#340A2A', ground0: '#280A1E', ground1: '#0A0308', lamp: '#FF6AB0', cold: '#E040A8', haze: '#6A1450'}, // pink pekat
    {sky0: '#060610', sky1: '#141A30', far: '#0C0E1C', wall: '#1A1A2C', ground0: '#14141E', ground1: '#05050A', lamp: '#FFE4B0', cold: '#4A70E0', haze: '#262E50'}, // netral kontras
  ],
  dermaga: [
    {sky0: '#02050C', sky1: '#0A1626', far: '#06101C', wall: '#2A2018', ground0: '#0A1420', ground1: '#02050A', lamp: '#FFC27A', cold: '#3A78D8', haze: '#1A2C48'},
    {sky0: '#02060E', sky1: '#0A1A30', far: '#061224', wall: '#221C18', ground0: '#081628', ground1: '#02050C', lamp: '#FFD8A8', cold: '#2F6AE0', haze: '#163A66'}, // biru lebih kuat
    {sky0: '#010309', sky1: '#060E1E', far: '#040A16', wall: '#18140F', ground0: '#050C18', ground1: '#010306', lamp: '#C8D8FF', cold: '#2A4AB0', haze: '#0E2040'}, // biru gelap (kepenuhan)
    {sky0: '#06050A', sky1: '#18121A', far: '#0E0A10', wall: '#2E2018', ground0: '#120E14', ground1: '#050406', lamp: '#FFB060', cold: '#7A5AC0', haze: '#2E2236'}, // amber redup
  ],
  buntu: [
    {sky0: '#04060A', sky1: '#121822', far: '#0A0E16', wall: '#1A1C22', ground0: '#14161A', ground1: '#050608', lamp: '#F2F0D8', cold: '#3A6AB8', haze: '#22303E'},
    {sky0: '#05070E', sky1: '#0E1A2C', far: '#08101E', wall: '#16202E', ground0: '#101824', ground1: '#04060A', lamp: '#CFE6FF', cold: '#2F78D8', haze: '#183654'}, // biru
    {sky0: '#080604', sky1: '#1E160C', far: '#120C06', wall: '#221A12', ground0: '#1A140E', ground1: '#070504', lamp: '#FFC870', cold: '#B07A3A', haze: '#3E2E18'}, // amber kusam
    {sky0: '#060608', sky1: '#14141A', far: '#0C0C10', wall: '#1C1C20', ground0: '#141416', ground1: '#050506', lamp: '#E0E0D8', cold: '#6A6A88', haze: '#2A2A34'}, // abu kontras turun (malas)
  ],
  taman: [
    {sky0: '#03060A', sky1: '#0E1A20', far: '#08121A', wall: '#1A2020', ground0: '#1A1416', ground1: '#060506', lamp: '#FFE0A0', cold: '#3A7AC0', haze: '#1E3036'},
    {sky0: '#0A040E', sky1: '#24102C', far: '#140820', wall: '#26142C', ground0: '#22101E', ground1: '#08040A', lamp: '#FF8AE0', cold: '#B04AE0', haze: '#4A1E52'}, // magenta
    {sky0: '#02050A', sky1: '#081420', far: '#040C16', wall: '#121A20', ground0: '#12100F', ground1: '#030405', lamp: '#FFF0C8', cold: '#2A5A9A', haze: '#102434'}, // kontras tinggi (mata)
    {sky0: '#04040C', sky1: '#10122A', far: '#0A0A1C', wall: '#18182A', ground0: '#16121C', ground1: '#050408', lamp: '#FFC8E8', cold: '#6A5AD0', haze: '#2A2448'}, // ungu-pink lembut
  ],
};

/* ======================= helper bersama (komponen teknis) ======================= */
const Sky: React.FC<{tone: Tone; y1?: number}> = ({tone, y1 = 1300}) => {
  const id = useSid('sky');
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="-300" x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.sky0} /><stop offset="1" stopColor={tone.sky1} /></linearGradient></defs>
      <rect x={-420} y={-300} width={1920} height={y1 + 300} fill={`url(#${id})`} />
    </g>
  );
};

// siluet bangunan / pohon jauh dengan beberapa titik cahaya kecil
const FarLine: React.FC<{tone: Tone; y: number; seed?: number; h?: number; trees?: boolean; dots?: number}> = ({tone, y, seed = 1, h = 260, trees = false, dots = 0.12}) => {
  const B: React.ReactNode[] = [];
  let x = -420, i = 0;
  while (x < 1500) {
    const w = trees ? 60 + rnd(seed + i) * 90 : 80 + rnd(seed + i) * 140, bh = h * (0.35 + rnd(seed * 2 + i) * 0.65);
    B.push(trees
      ? <ellipse key={`b${i}`} cx={x + w / 2} cy={y - bh * 0.55} rx={w * 0.7} ry={bh * 0.6} fill={tone.far} />
      : <rect key={`b${i}`} x={x} y={y - bh} width={w} height={bh + 4} fill={tone.far} />);
    for (let k = 0; k < (trees ? 1 : 5); k++) {
      const q = rnd(seed * 7 + i * 31 + k * 3.3);
      if (q < dots * (trees ? 2 : 1)) B.push(<rect key={`w${i}_${k}`} x={x + 8 + rnd(i + k) * (w - 16)} y={y - bh * (0.2 + rnd(k + i * 2) * 0.7)} width={trees ? 3 : 5} height={trees ? 3 : 7}
        fill={q < dots * 0.4 ? tone.lamp : tone.cold} opacity={0.5 + q} />);
    }
    x += w + (trees ? -20 : 6); i++;
  }
  return <g>{B}<rect x={-420} y={y} width={1920} height={8} fill={tone.far} /></g>;
};

// permukaan basah: gradien + pantulan vertikal sumber cahaya + genangan + riak
export const WetGround: React.FC<{tone: Tone; y: number; t: number; refl: Array<{x: number; w: number; c: string; op?: number}>; puddles?: Array<[number, number, number]>; ripple?: number; fill?: string}> = ({tone, y, t, refl, puddles = [], ripple = 1, fill}) => {
  const id = useSid('wg');
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1={y} x2="0" y2={2200} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.ground0} /><stop offset="1" stopColor={tone.ground1} /></linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1={y} x2="0" y2={y + 700} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" stopOpacity={1} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient>
        <mask id={`${id}m`}><rect x={-420} y={y} width={1920} height={1000} fill={`url(#${id}r)`} /></mask>
      </defs>
      {fill !== 'none' && <rect x={-420} y={y} width={1920} height={2200 - y} fill={fill ?? `url(#${id})`} />}
      <g mask={`url(#${id}m)`}>
        {refl.map((r, i) => (
          <g key={i}>
            <rect x={r.x - r.w} y={y} width={r.w * 2} height={700} fill={r.c} opacity={(r.op ?? 0.3) * 0.32} />
            <rect x={r.x - r.w * 0.3} y={y} width={r.w * 0.6} height={600} fill={r.c} opacity={(r.op ?? 0.3) * 0.55} />
            {Array.from({length: 8}).map((_, j) => <rect key={j} x={r.x - r.w * (0.2 + rnd(i * 9 + j) * 0.6)} y={y + 30 + j * 70 + Math.sin(t * 0.1 + j) * 6} width={r.w * (0.4 + rnd(j + i) * 0.8)} height={3} fill={r.c} opacity={(r.op ?? 0.3) * 0.8} />)}
          </g>
        ))}
      </g>
      {puddles.map(([px, py, pw], i) => (
        <g key={`p${i}`}>
          <ellipse cx={px} cy={py} rx={pw} ry={pw * 0.16} fill={tone.haze} opacity={0.34} />
          <ellipse cx={px} cy={py} rx={pw * 0.92} ry={pw * 0.13} fill={tone.lamp} opacity={0.08} />
        </g>
      ))}
      {ripple > 0 && Array.from({length: 12}).map((_, i) => {
        const per = 46 + rnd(i) * 34, ph = ((t + rnd(i * 3) * per) % per) / per;
        const x = -100 + rnd(i * 5.5) * 1280, yy = y + 60 + rnd(i * 2.7) * 700;
        return <ellipse key={`r${i}`} cx={x} cy={yy} rx={6 + ph * 40} ry={(6 + ph * 40) * 0.25} fill="none" stroke={tone.lamp} strokeWidth={1.5} opacity={(1 - ph) * 0.3 * ripple} />;
      })}
    </g>
  );
};

export const MinimalVignette: React.FC<{op?: number}> = ({op = 0.34}) => {
  const id = useSid('vig');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.45" r="0.8">
          <stop offset="0.76" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={op} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#${id})`} />
    </svg>
  );
};

// bohlam gantung (kabel + fiting + kaca bening + filamen) — dipakai warung & match cut ke pasar malam
export const HangingBulb: React.FC<{x: number; y: number; top: number; on?: number; color?: string; t: number; r?: number; swing?: number}> = ({x, y, top, on = 1, color = '#FFC870', t, r = 26, swing = 1}) => {
  const a = Math.sin(t * 0.045) * 1.6 * swing;
  return (
    <g transform={`rotate(${a},${x},${top})`}>
      <line x1={x} y1={top} x2={x} y2={y - r - 14} stroke="#111" strokeWidth={4} />
      <rect x={x - 11} y={y - r - 18} width={22} height={20} rx={4} fill="#1C1A18" stroke="#3A342C" strokeWidth={2} />
      <Glow x={x} y={y} rx={r * 9} ry={r * 8} color={color} op={0.5 * on} />
      <Glow x={x} y={y} rx={r * 3} color="#FFF4D8" op={0.7 * on} />
      <circle cx={x} cy={y} r={r} fill={mix('#2A2622', color, on * 0.85)} stroke="#FFF2D8" strokeWidth={1.5} strokeOpacity={0.35 + 0.4 * on} />
      <path d={`M ${x - 8} ${y + 4} q 4 -12 8 0 q 4 -12 8 0`} stroke={on > 0.05 ? '#FFFFFF' : '#5A4A3A'} strokeWidth={2.4} fill="none" opacity={0.4 + on * 0.6} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.22} fill="#FFFFFF" opacity={0.35 + on * 0.4} />
    </g>
  );
};

/* ======================= 1. ONE SHOT: warung kopi tenda pinggir jalan malam ======================= */
export const BULB_W = {x: 520, y: 440};          // bohlam gantung (sumber cahaya utama)
export const TABLE_W = {x0: 610, x1: 1180, top: 950}; // meja warung (kanan karakter), bawah meja = di bawah y 950
export const PlaceWarung: React.FC<{tone: Tone; t: number; bulb?: number; traffic?: number}> = ({tone, t, bulb = 1, traffic = 1}) => {
  const B = BULB_W, T = TABLE_W;
  const flick = bulb * (0.95 + 0.05 * Math.sin(t * 2.3) * Math.sin(t * 0.41));
  const car = ((t * 7) % 2600) - 600; // mobil lewat jauh (kiri -> kanan)
  return (
    <g>
      <Sky tone={tone} y1={980} />
      <FarLine tone={tone} y={930} seed={3} h={330} dots={0.16} />
      {/* jalan raya di belakang tenda + lampu kendaraan lewat */}
      <rect x={-420} y={930} width={1920} height={90} fill={mix(tone.ground0, '#000', 0.3)} />
      <path d={`M -420 975 L 1500 975`} stroke={tone.haze} strokeWidth={3} strokeDasharray="40 50" opacity={0.6} />
      {traffic > 0 && (
        <g opacity={traffic}>
          <rect x={car} y={950} width={170} height={34} rx={10} fill="#07080C" />
          <ellipse cx={car + 168} cy={968} rx={10} ry={5} fill="#FFF4D0" />
          <Glow x={car + 200} y={968} rx={120} ry={30} color="#FFE8B0" op={0.45} />
          <ellipse cx={car + 4} cy={968} rx={7} ry={4} fill="#FF3A2A" />
        </g>
      )}
      {/* dinding belakang tenda (terpal) + spanduk polos */}
      <path d={`M -420 230 L 1500 230 L 1500 1000 L -420 1000 Z`} fill={tone.wall} opacity={0.55} />
      <rect x={-60} y={560} width={420} height={110} rx={6} fill={mix(tone.wall, '#000', 0.35)} />
      <text x={150} y={632} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={54} fill={mix(tone.lamp, '#000', 0.55)} letterSpacing={6}>KOPI</text>
      {/* kanopi terpal + jumbai bergelombang + renteng sachet kopi */}
      <path d={`M -420 60 L 1500 60 L 1500 250 L -420 250 Z`} fill={mix(tone.wall, '#000', 0.25)} />
      <path d={Array.from({length: 33}).map((_, i) => `${i ? 'L' : 'M'} ${-420 + i * 60} ${i % 2 ? 278 : 250}`).join(' ') + ' L 1500 230 L -420 230 Z'} fill={mix(tone.wall, '#000', 0.1)} />
      <path d={`M -420 250 L 1500 250`} stroke={tone.lamp} strokeWidth={2.5} opacity={0.35 * bulb} />
      {[640, 740, 880, 990].map((sx, i) => (
        <g key={i}>
          {Array.from({length: 6}).map((_, j) => (
            <rect key={j} x={sx - 16 + Math.sin(t * 0.05 + i + j) * 2} y={286 + j * 40} width={32} height={36} rx={3}
              fill={[mix(tone.wall, '#C04A2A', 0.5), mix(tone.wall, '#2A2A2A', 0.5), mix(tone.wall, '#B08A3A', 0.5)][(i + j) % 3]} stroke="#0A0806" strokeWidth={1.5} />
          ))}
        </g>
      ))}
      {/* tiang tenda */}
      {[-40, 1120].map((px) => <rect key={px} x={px - 8} y={240} width={16} height={FLOOR - 230} fill="#0E0D0C" />)}
      {/* aspal basah + pantulan bohlam */}
      <WetGround tone={tone} y={FLOOR - 20} t={t} refl={[{x: B.x, w: 120, c: tone.lamp, op: 0.55 * flick}, {x: car + 200, w: 40, c: '#FFE8B0', op: 0.25 * traffic}]}
        puddles={[[260, 1420, 200], [880, 1560, 260]]} />
      {/* meja warung: daun meja + papan depan + kaki; termos & toples kerupuk */}
      <g>
        <rect x={T.x0} y={T.top} width={T.x1 - T.x0} height={22} rx={4} fill="#4A3424" />
        <path d={`M ${T.x0 + 4} ${T.top + 1.5} L ${T.x1 - 4} ${T.top + 1.5}`} stroke={tone.lamp} strokeWidth={3} opacity={0.65 * flick} />
        <rect x={T.x0 + 10} y={T.top + 22} width={T.x1 - T.x0 - 20} height={150} fill="#2A1C12" />
        {[0, 1, 2, 3].map((k) => <line key={k} x1={T.x0 + 10} x2={T.x1 - 10} y1={T.top + 52 + k * 36} y2={T.top + 52 + k * 36} stroke="#1A120B" strokeWidth={3} />)}
        <rect x={T.x0 + 16} y={T.top + 170} width={14} height={FLOOR - T.top - 168} fill="#1A120B" />
        <rect x={T.x1 - 30} y={T.top + 170} width={14} height={FLOOR - T.top - 168} fill="#1A120B" />
        <g transform={`translate(${T.x1 - 90},${T.top})`}>
          <rect x={-26} y={-120} width={52} height={120} rx={14} fill="#3A1E1A" stroke="#5A2E26" strokeWidth={3} />
          <rect x={-18} y={-138} width={36} height={20} rx={5} fill="#1C1010" />
          <path d={`M -20 -110 L -20 -10`} stroke={tone.lamp} strokeWidth={3} opacity={0.4 * flick} />
        </g>
        <g transform={`translate(${T.x1 - 200},${T.top})`}>
          <rect x={-40} y={-96} width={80} height={96} rx={10} fill="#C8D4E0" opacity={0.16} stroke="#D8E2EE" strokeWidth={2} strokeOpacity={0.4} />
          <rect x={-44} y={-112} width={88} height={18} rx={5} fill="#7A2A20" />
          {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={-24 + (k % 3) * 22} cy={-24 - Math.floor(k / 3) * 26} rx={14} ry={9} fill="#E8C88A" opacity={0.5} />)}
        </g>
      </g>
      {/* bohlam gantung = satu-satunya sumber cahaya kuat */}
      <LightCone x={B.x} y={B.y + 20} floor={FLOOR + 40} w0={40} w1={760} color={tone.lamp} op={0.3 * flick} t={t} dust={16} />
      <HangingBulb x={B.x} y={B.y} top={60} on={flick} color={tone.lamp} t={t} />
    </g>
  );
};

/* ======================= 2. FASE 1: pasar malam yang sudah sepi ======================= */
// rangkaian bohlam warna-warni: 3 untai melengkung di atas; nyala satu per satu (lit = jumlah bohlam menyala), lastBlink = kedip bohlam terakhir
export const STRING_N = 30;
const BULB_COLS = ['#FF5A5A', '#FFD24A', '#5AE08A', '#5AB8FF', '#FF7AD8'];
export const stringBulbPos = (i: number) => {
  const row = i < 12 ? 0 : i < 22 ? 1 : 2, k = row === 0 ? i : row === 1 ? i - 12 : i - 22, n = row === 0 ? 12 : row === 1 ? 10 : 8;
  const x0 = [-160, 60, 220][row], x1 = [1240, 1020, 860][row], y0 = [250, 150, 70][row], sag = [130, 100, 80][row];
  const u = (k + 0.5) / n;
  return {x: x0 + (x1 - x0) * u, y: y0 + Math.sin(u * Math.PI) * sag + 14, row};
};
export const SPOT_P = {x: 300, y: 230}; // lampu sorot utama (tiang kiri-atas) menyorot karakter
export const PlacePasar: React.FC<{tone: Tone; t: number; lit?: number; lastBlink?: number; spot?: number; keep?: number}> = ({tone, t, lit = STRING_N, lastBlink = 0, spot = 1, keep = -1}) => {
  const wheelC = {x: 40, y: 640};
  return (
    <g>
      <Sky tone={tone} y1={1000} />
      <FarLine tone={tone} y={980} seed={9} h={200} trees dots={0.05} />
      {/* bianglala kecil yang DIAM (lampu mati) */}
      <g opacity={0.9}>
        <circle cx={wheelC.x} cy={wheelC.y} r={290} fill="none" stroke={mix(tone.far, '#3A3450', 0.5)} strokeWidth={10} />
        <circle cx={wheelC.x} cy={wheelC.y} r={250} fill="none" stroke={mix(tone.far, '#3A3450', 0.4)} strokeWidth={4} />
        {Array.from({length: 12}).map((_, i) => {
          const a = (i / 12) * Math.PI * 2, x = wheelC.x + Math.cos(a) * 290, y = wheelC.y + Math.sin(a) * 290;
          return <g key={i}><line x1={wheelC.x} y1={wheelC.y} x2={x} y2={y} stroke={mix(tone.far, '#3A3450', 0.4)} strokeWidth={4} />
            <rect x={x - 26} y={y + 6} width={52} height={40} rx={8} fill={mix(tone.far, '#4A3048', 0.5)} /><circle cx={x} cy={y} r={5} fill={BULB_COLS[i % 5]} opacity={0.18} /></g>;
        })}
        <path d={`M ${wheelC.x - 140} ${FLOOR - 160} L ${wheelC.x} ${wheelC.y} L ${wheelC.x + 140} ${FLOOR - 160}`} stroke={mix(tone.far, '#2A2438', 0.5)} strokeWidth={16} fill="none" />
      </g>
      {/* komidi putar mini tertutup terpal (kanan) */}
      <g transform="translate(1030,860)">
        <path d="M -230 0 L 0 -170 L 230 0 Z" fill={mix(tone.wall, '#6A2A48', 0.35)} />
        {[-3, -1, 1, 3].map((k) => <path key={k} d={`M 0 -170 L ${k * 58} 0`} stroke={mix(tone.wall, '#C08AA8', 0.25)} strokeWidth={10} />)}
        <path d={Array.from({length: 9}).map((_, i) => `${i ? 'L' : 'M'} ${-230 + i * 57.5} ${i % 2 ? 26 : 0}`).join(' ')} stroke={mix(tone.wall, '#C08AA8', 0.3)} strokeWidth={6} fill="none" />
        <rect x={-200} y={0} width={400} height={260} fill={mix(tone.wall, '#000', 0.3)} />
        <path d="M -200 40 Q 0 70 200 40 L 200 260 L -200 260 Z" fill={mix(tone.wall, '#2A1A28', 0.6)} />
      </g>
      {/* untai bohlam warna-warni */}
      {[0, 1, 2].map((row) => {
        const ps = Array.from({length: STRING_N}).map((_, i) => ({...stringBulbPos(i), i})).filter((p) => p.row === row);
        return <path key={row} d={`M ${ps[0].x - 80} ${ps[0].y - 30} ` + ps.map((p) => `L ${p.x} ${p.y - 14}`).join(' ') + ` L ${ps[ps.length - 1].x + 80} ${ps[ps.length - 1].y - 30}`} stroke="#0A0A0E" strokeWidth={3} fill="none" />;
      })}
      {Array.from({length: STRING_N}).map((_, i) => {
        const p = stringBulbPos(i), c = BULB_COLS[i % 5];
        let on = cl(lit - i);
        if (i === Math.ceil(lit) - 1 && lastBlink > 0) on *= lastBlink;
        if (i === keep) on = 1; // bohlam sambungan match cut selalu nyala
        return (
          <g key={i}>
            {on > 0.02 && <Glow x={p.x} y={p.y} rx={60} color={c} op={0.45 * on} />}
            <rect x={p.x - 5} y={p.y - 18} width={10} height={8} fill="#111" />
            <ellipse cx={p.x} cy={p.y} rx={11} ry={13} fill={mix('#1E1A22', c, 0.25 + on * 0.75)} />
            {on > 0.02 && <ellipse cx={p.x - 3} cy={p.y - 4} rx={4} ry={5} fill="#FFFFFF" opacity={0.7 * on} />}
          </g>
        );
      })}
      {/* tanah basah: karcis tercecer + genangan */}
      <WetGround tone={tone} y={FLOOR - 20} t={t} refl={[{x: 520, w: 150, c: tone.lamp, op: 0.45 * spot}, {x: 200, w: 40, c: '#FF7AD8', op: 0.25 * cl(lit / 10)}, {x: 860, w: 40, c: '#5AB8FF', op: 0.2 * cl(lit / 20)}]}
        puddles={[[180, 1460, 190], [900, 1380, 170]]} />
      {[[160, 1300, 20], [740, 1350, -30], [980, 1270, 50], [420, 1520, 10]].map(([x, y, r], i) => (
        <rect key={i} x={x} y={y} width={34} height={18} rx={2} fill={['#C8403A', '#D8B040', '#4A90C8', '#C84AA0'][i]} opacity={0.45} transform={`rotate(${r},${x},${y})`} />
      ))}
      {/* lampu sorot utama di tiang (kiri atas) */}
      <g>
        <rect x={SPOT_P.x - 160 - 7} y={SPOT_P.y} width={14} height={FLOOR - SPOT_P.y} fill="#0C0C10" />
        <path d={`M ${SPOT_P.x - 160} ${SPOT_P.y + 10} L ${SPOT_P.x - 20} ${SPOT_P.y + 10}`} stroke="#0C0C10" strokeWidth={10} />
        <path d={`M ${SPOT_P.x - 30} ${SPOT_P.y - 18} L ${SPOT_P.x + 34} ${SPOT_P.y - 6} L ${SPOT_P.x + 24} ${SPOT_P.y + 30} L ${SPOT_P.x - 40} ${SPOT_P.y + 18} Z`} fill="#1A1A22" />
        <LightCone x={SPOT_P.x + 20} y={SPOT_P.y + 26} floor={FLOOR + 40} w0={50} w1={700} skew={200} color={tone.lamp} op={0.3 * spot} t={t} dust={14} />
        <Glow x={SPOT_P.x + 22} y={SPOT_P.y + 22} rx={90} color={tone.lamp} op={0.7 * spot} />
      </g>
    </g>
  );
};

/* ======================= 3. FASE 2: dermaga kayu di pinggir danau malam ======================= */
export const LAMP_DOCK = {x: 790, y: 330, base: 1110}; // satu lampu tiang (lentera) di dermaga
export const PlaceDermaga: React.FC<{tone: Tone; t: number; lamp?: number; mist?: number; ripple?: number}> = ({tone, t, lamp = 1, mist = 0, ripple = 1}) => {
  const L = LAMP_DOCK, hum = lamp * (0.96 + 0.04 * Math.sin(t * 1.7));
  const id = useSid('dm');
  const water = 880;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1={water} x2="0" y2={2200} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.haze} /><stop offset="0.25" stopColor={tone.ground0} /><stop offset="1" stopColor={tone.ground1} /></linearGradient>
        <linearGradient id={`${id}p`} x1="0" y1={980} x2="0" y2={2200} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mix(tone.wall, '#000', 0.25)} /><stop offset="1" stopColor={mix(tone.wall, '#000', 0.75)} /></linearGradient>
      </defs>
      <Sky tone={tone} y1={water} />
      <Glow x={1150} y={160} rx={220} color={tone.cold} op={0.18} />
      <circle cx={1150} cy={160} r={34} fill={mix(tone.cold, '#FFFFFF', 0.6)} opacity={0.35} />
      <FarLine tone={tone} y={water} seed={14} h={150} trees dots={0.08} />
      {/* air danau + pantulan lampu bergoyang */}
      <rect x={-420} y={water} width={1920} height={2200 - water} fill={`url(#${id}w)`} />
      {Array.from({length: 26}).map((_, i) => {
        const yy = water + 20 + i * 48, w = 40 + rnd(i) * 160;
        return <rect key={i} x={-420 + ((rnd(i * 3) * 1920 + t * (0.4 + rnd(i) * 0.6)) % 1920)} y={yy + Math.sin(t * 0.08 + i) * 3} width={w} height={2.5} fill={tone.cold} opacity={0.18 * ripple} />;
      })}
      {Array.from({length: 18}).map((_, j) => (
        <rect key={`l${j}`} x={L.x - 18 - rnd(j) * 50 + Math.sin(t * 0.12 + j) * 10} y={water + 10 + j * 40} width={36 + rnd(j * 2) * 90} height={4} fill={tone.lamp} opacity={0.45 * hum * (1 - j / 20)} />
      ))}
      {/* dermaga: lantai papan perspektif + tiang-tiang */}
      <path d={`M 200 980 L 880 980 L 1500 2200 L -420 2200 Z`} fill={`url(#${id}p)`} />
      {Array.from({length: 22}).map((_, i) => {
        const u = Math.pow(i / 21, 1.6), y = 980 + u * 1220, xl = 200 + (-420 - 200) * u, xr = 880 + (1500 - 880) * u;
        return <line key={i} x1={xl} x2={xr} y1={y} y2={y} stroke={mix(tone.wall, '#000', 0.6)} strokeWidth={2 + u * 4} />;
      })}
      <path d={`M 200 980 L 880 980`} stroke={tone.lamp} strokeWidth={2.5} opacity={0.4 * hum} />
      {[[210, 980, 60], [870, 980, 60], [-60, 1500, 140], [1140, 1500, 140]].map(([x, y, h], i) => (
        <g key={i}><rect x={x - h * 0.12} y={y - h} width={h * 0.24} height={h + 30} rx={4} fill={mix(tone.wall, '#000', 0.5)} />
          <rect x={x - h * 0.12} y={y - h} width={h * 0.06} height={h} fill={tone.lamp} opacity={0.25 * hum} /></g>
      ))}
      {/* papan basah memantul lampu */}
      <WetGround tone={tone} y={FLOOR - 40} t={t} refl={[{x: L.x - 60, w: 120, c: tone.lamp, op: 0.4 * hum}]} ripple={0} fill="none" />
      {/* lampu tiang dermaga (lentera kaca) */}
      <g>
        <rect x={L.x - 8} y={L.y + 50} width={16} height={L.base - L.y - 50} fill="#121214" />
        <rect x={L.x - 4} y={L.y + 50} width={3} height={L.base - L.y - 50} fill={tone.lamp} opacity={0.2 * hum} />
        <rect x={L.x - 24} y={L.base - 30} width={48} height={34} rx={5} fill="#0E0E10" />
        <path d={`M ${L.x - 34} ${L.y - 40} L ${L.x + 34} ${L.y - 40} L ${L.x + 26} ${L.y + 44} L ${L.x - 26} ${L.y + 44} Z`} fill={mix('#2A2620', tone.lamp, 0.75 * hum)} stroke="#121214" strokeWidth={6} />
        <path d={`M ${L.x - 44} ${L.y - 40} L ${L.x} ${L.y - 74} L ${L.x + 44} ${L.y - 40} Z`} fill="#121214" />
        <line x1={L.x} y1={L.y - 40} x2={L.x} y2={L.y + 44} stroke="#121214" strokeWidth={4} />
        <Glow x={L.x} y={L.y} rx={240} ry={220} color={tone.lamp} op={0.55 * hum} />
        <Glow x={L.x} y={L.y} rx={70} color="#FFF6E0" op={0.6 * hum} />
        <LightCone x={L.x} y={L.y + 44} floor={FLOOR + 40} w0={60} w1={760} skew={-250} color={tone.lamp} op={0.28 * hum} t={t} dust={12} />
      </g>
      {/* kabut tipis turun di atas air */}
      {mist > 0 && Array.from({length: 6}).map((_, i) => (
        <ellipse key={`m${i}`} cx={-200 + ((i * 360 + t * (0.6 + i * 0.1)) % 1700)} cy={water - 40 + i * 30 - (1 - mist) * 200} rx={420} ry={70} fill={mix(tone.haze, '#C8D4E8', 0.35)}
          opacity={0.16 * mist} />
      ))}
    </g>
  );
};

/* ======================= 4. FASE 3: ujung jalan buntu + lampu jalan berkedip ======================= */
export const LAMP_BUNTU = {x: 230, head: {x: 400, y: 300}};
export const lampFlicker = (t: number, blinkAt: number[] = []) => {
  // kedip acak halus + kedip penuh di frame tertentu (mis. "Oke")
  let v = 0.9 + 0.1 * Math.sin(t * 3.1) * Math.sin(t * 0.7);
  if (Math.sin(t * 0.21) > 0.96) v *= 0.35 + 0.65 * (Math.sin(t * 9) > 0 ? 1 : 0);
  for (const b of blinkAt) if (t >= b && t < b + 10) v *= [0.1, 0.05, 0.9, 1, 0.2, 0.08, 0.7, 1, 1, 1][t - b] ?? 1;
  return v;
};
export const PlaceBuntu: React.FC<{tone: Tone; t: number; lamp?: number}> = ({tone, t, lamp = 1}) => {
  const L = LAMP_BUNTU, vp = {x: 560, y: 900};
  return (
    <g>
      <Sky tone={tone} y1={960} />
      <FarLine tone={tone} y={930} seed={21} h={380} dots={0.1} />
      {/* tembok ujung jalan + pembatas belang + semak */}
      <rect x={180} y={760} width={760} height={190} fill={mix(tone.wall, '#000', 0.15)} />
      {Array.from({length: 9}).map((_, i) => <line key={i} x1={180} x2={940} y1={780 + i * 20} y2={780 + i * 20} stroke={mix(tone.wall, '#000', 0.45)} strokeWidth={2} />)}
      <g transform="translate(560,900)">
        <rect x={-260} y={-70} width={520} height={44} rx={4} fill="#1A1416" />
        {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${-260 + i * 65} -26 L ${-232 + i * 65} -70 L ${-202 + i * 65} -70 L ${-230 + i * 65} -26 Z`} fill={mix('#C83A3A', tone.lamp, 0.15)} opacity={0.6} />)}
        <rect x={-230} y={-26} width={14} height={56} fill="#121014" /><rect x={216} y={-26} width={14} height={56} fill="#121014" />
      </g>
      {[[140, 940, 120], [980, 950, 140], [60, 980, 90]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y - r * 0.4} rx={r} ry={r * 0.6} fill={mix(tone.far, '#0E1A12', 0.6)} />)}
      {/* jalan aspal basah perspektif + marka tengah */}
      <path d={`M ${vp.x - 360} 950 L ${vp.x + 360} 950 L 1500 2200 L -420 2200 Z`} fill={tone.ground0} />
      <WetGround tone={tone} y={950} t={t} refl={[{x: L.head.x, w: 100, c: tone.lamp, op: 0.5 * lamp}]} puddles={[[300, 1380, 180], [820, 1500, 220]]} />
      {Array.from({length: 7}).map((_, i) => {
        const u = Math.pow((i + 0.2) / 7, 1.7), y = 960 + u * 1240, w = 6 + u * 26;
        return <rect key={i} x={vp.x - w / 2 + u * 0} y={y} width={w} height={20 + u * 90} fill="#D8D2B0" opacity={0.35} />;
      })}
      <path d={`M ${vp.x - 360} 950 L -420 2200 M ${vp.x + 360} 950 L 1500 2200`} stroke={mix(tone.wall, '#8A8A80', 0.25)} strokeWidth={10} />
      {/* pagar samping */}
      {Array.from({length: 7}).map((_, i) => <rect key={i} x={-380 + i * 70} y={720 + i * 26} width={10} height={300 - i * 10} fill="#0C0C10" opacity={0.8} />)}
      <path d="M -380 760 L 40 920" stroke="#0C0C10" strokeWidth={8} opacity={0.8} />
      {/* lampu jalan berkedip (kepala kotak) = sumber cahaya utama */}
      <g>
        <rect x={L.x - 10} y={L.head.y + 20} width={20} height={FLOOR + 20 - L.head.y - 20} fill="#121318" />
        <path d={`M ${L.x} ${L.head.y + 40} L ${L.x} ${L.head.y - 20} L ${L.head.x - 40} ${L.head.y - 20}`} stroke="#121318" strokeWidth={14} fill="none" strokeLinejoin="round" />
        <rect x={L.head.x - 70} y={L.head.y - 34} width={140} height={34} rx={8} fill="#1C1E26" />
        <rect x={L.head.x - 60} y={L.head.y} width={120} height={10} rx={4} fill={mix('#3A3A34', tone.lamp, lamp)} />
        <Glow x={L.head.x} y={L.head.y + 10} rx={200} ry={140} color={tone.lamp} op={0.5 * lamp} />
        <LightCone x={L.head.x} y={L.head.y + 10} floor={FLOOR + 40} w0={110} w1={820} skew={120} color={tone.lamp} op={0.3 * lamp} t={t} dust={14} />
      </g>
    </g>
  );
};

/* ======================= 5. FASE 4: taman bermain kosong malam ======================= */
export const SWING_BAR = FLOOR - 720;     // palang ayunan (puncak rantai karakter, SWING_PIVOT 720 @ skala 1)
export const SWING2 = {x: 860};           // ayunan kosong di sebelah karakter
export const LAMP_TAMAN = {x: 180, y: 380};
export const PlaceTaman: React.FC<{tone: Tone; t: number; swing2?: number; lamp?: number; swingX?: number; ownSwing?: boolean}> = ({tone, t, swing2 = 0.2, lamp = 1, swingX = 540, ownSwing = false}) => {
  const L = LAMP_TAMAN, bar = SWING_BAR;
  const a2 = Math.sin(t * 2 * Math.PI * 0.011) * 14 * swing2; // ayunan kosong bergoyang ditiup angin
  return (
    <g>
      <Sky tone={tone} y1={1020} />
      <FarLine tone={tone} y={1010} seed={33} h={420} trees dots={0.03} />
      {/* pagar taman belakang */}
      <rect x={-420} y={960} width={1920} height={8} fill="#0A0C0E" />
      {Array.from({length: 40}).map((_, i) => <rect key={i} x={-420 + i * 48} y={900} width={6} height={110} fill="#0A0C0E" />)}
      {/* perosotan (kiri) */}
      <g transform="translate(-140,0)">
        <path d={`M 40 ${FLOOR} L 60 760 M 140 ${FLOOR} L 160 760`} stroke={mix(tone.wall, '#000', 0.3)} strokeWidth={14} />
        <path d={`M 60 760 L 160 760 L 160 780 L 60 780 Z`} fill={mix(tone.wall, '#3A2A50', 0.4)} />
        <path d={`M 150 770 Q 300 860 360 ${FLOOR - 40} L 430 ${FLOOR - 20} L 420 ${FLOOR - 50} Q 340 840 170 750 Z`} fill={mix(tone.wall, '#2A4A60', 0.45)} />
        <path d={`M 160 760 Q 320 850 400 ${FLOOR - 36}`} stroke={tone.lamp} strokeWidth={3} fill="none" opacity={0.4 * lamp} />
        {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={40 + k * 4} x2={140 + k * 4} y1={1150 - k * 90} y2={1150 - k * 90} stroke={mix(tone.wall, '#000', 0.3)} strokeWidth={6} />)}
      </g>
      {/* rangka ayunan (A-frame) */}
      {[swingX - 280, SWING2.x + 200].map((px, i) => (
        <g key={i}>
          <path d={`M ${px - 70} ${FLOOR + 10} L ${px} ${bar} L ${px + 70} ${FLOOR + 10}`} stroke={mix(tone.wall, '#000', 0.2)} strokeWidth={16} fill="none" />
          <path d={`M ${px - 40} ${FLOOR - 300} L ${px + 40} ${FLOOR - 300}`} stroke={mix(tone.wall, '#000', 0.2)} strokeWidth={8} />
        </g>
      ))}
      <rect x={swingX - 290} y={bar - 12} width={SWING2.x + 200 - swingX + 300} height={18} rx={8} fill={mix(tone.wall, '#2A2A34', 0.3)} />
      <path d={`M ${swingX - 286} ${bar - 10} L ${SWING2.x + 196} ${bar - 10}`} stroke={tone.lamp} strokeWidth={3} opacity={0.5 * lamp} />
      {/* ayunan milik karakter (diam, sebelum ia duduk: beat 16-18) */}
      {ownSwing && <g>
        {[-1, 1].map((sd) => <line key={sd} x1={swingX + sd * 92} y1={bar} x2={swingX + sd * 92} y2={FLOOR - 150} stroke="#8C93A3" strokeWidth={4} strokeDasharray="10 5" />)}
        <path d={`M ${swingX - 110} ${FLOOR - 150} Q ${swingX} ${FLOOR - 128} ${swingX + 110} ${FLOOR - 150} L ${swingX + 106} ${FLOOR - 132} Q ${swingX} ${FLOOR - 110} ${swingX - 106} ${FLOOR - 132} Z`} fill="#1B1D24" stroke="#3A3F4E" strokeWidth={3} />
      </g>}
      {/* ayunan kosong (bergoyang angin) */}
      <g transform={`rotate(${a2},${SWING2.x},${bar})`}>
        {[-1, 1].map((s) => <line key={s} x1={SWING2.x + s * 70} y1={bar} x2={SWING2.x + s * 70} y2={FLOOR - 160} stroke="#7A8090" strokeWidth={4} strokeDasharray="10 5" />)}
        <path d={`M ${SWING2.x - 84} ${FLOOR - 162} Q ${SWING2.x} ${FLOOR - 142} ${SWING2.x + 84} ${FLOOR - 162} L ${SWING2.x + 80} ${FLOOR - 146} Q ${SWING2.x} ${FLOOR - 126} ${SWING2.x - 80} ${FLOOR - 146} Z`} fill="#1B1D24" stroke="#3A3F4E" strokeWidth={3} />
      </g>
      {/* lantai karet basah */}
      <WetGround tone={tone} y={FLOOR - 20} t={t} refl={[{x: L.x + 300, w: 160, c: tone.lamp, op: 0.4 * lamp}, {x: L.x, w: 50, c: tone.lamp, op: 0.4 * lamp}]} puddles={[[420, 1400, 200], [880, 1520, 160]]} />
      {Array.from({length: 7}).map((_, i) => <line key={i} x1={-420} x2={1500} y1={1240 + i * i * 22} y2={1240 + i * i * 22} stroke={mix(tone.ground0, '#000', 0.4)} strokeWidth={2} opacity={0.6} />)}
      {/* lampu taman (bola kaca di tiang) */}
      <g>
        <rect x={L.x - 9} y={L.y + 40} width={18} height={FLOOR + 10 - L.y - 40} fill="#101214" />
        <rect x={L.x - 22} y={FLOOR - 30} width={44} height={40} rx={6} fill="#0C0E10" />
        <circle cx={L.x} cy={L.y} r={44} fill={mix('#2A2A2A', tone.lamp, 0.85 * lamp)} />
        <rect x={L.x - 20} y={L.y + 36} width={40} height={12} rx={3} fill="#101214" />
        <Glow x={L.x} y={L.y} rx={260} ry={240} color={tone.lamp} op={0.55 * lamp} />
        <Glow x={L.x} y={L.y} rx={80} color="#FFFFFF" op={0.55 * lamp} />
        <LightCone x={L.x + 20} y={L.y + 40} floor={FLOOR + 40} w0={70} w1={760} skew={300} color={tone.lamp} op={0.28 * lamp} t={t} dust={14} />
      </g>
    </g>
  );
};
