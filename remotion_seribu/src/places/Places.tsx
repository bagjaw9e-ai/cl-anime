// TEMPAT OUTDOOR MALAM video "seribu adegan" (semua BARU). Dunia 1080x1920 (digambar ber-bleed x -420..1500, y -300..2200 untuk gerak kamera).
// Satu sumber cahaya utama per tempat + glow biru dingin + permukaan basah memantul. Warna/kontras berubah lewat Tone (tiap zoom-in), TEMPAT TETAP.
// Garis kaki karakter (lantai) = FLOOR (1200) di semua tempat, subjek di zona x 140-940, y 380-1200.
import React from 'react';
import {useSid} from '../components/Phone';
import {Glow, LightCone} from '../components/Night';
import {mix} from '../theme';
import {LightStreaks} from '../illustrations/sbIll';

export const FLOOR = 1200;
const F = 'Poppins';
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export type Tone = {sky0: string; sky1: string; far: string; wall: string; ground0: string; ground1: string; lamp: string; cold: string; haze: string};
export const mixTone = (a: Tone, b: Tone, t: number): Tone => {
  const o = {} as Tone;
  (Object.keys(a) as (keyof Tone)[]).forEach((k) => { o[k] = mix(a[k], b[k], t); });
  return o;
};

/* -------- TONES per tempat: [0] = dasar, berikutnya varian tiap zoom-in (warna &/atau kontras; kontras diatur di kamera) -------- */
export const TONES: Record<string, Tone[]> = {
  halte: [
    {sky0: '#05070F', sky1: '#141A2E', far: '#0B0F1C', wall: '#151821', ground0: '#14161E', ground1: '#06070B', lamp: '#FFB466', cold: '#3E6FD0', haze: '#2A3352'}, // oranye hangat
    {sky0: '#0A0512', sky1: '#24132E', far: '#120A1C', wall: '#1C1222', ground0: '#1A121E', ground1: '#08050A', lamp: '#FF6A7A', cold: '#7A4FD8', haze: '#4A2650'}, // merah keunguan
    {sky0: '#0C0410', sky1: '#30102A', far: '#16081A', wall: '#22101E', ground0: '#1E0E18', ground1: '#090408', lamp: '#FF3E6C', cold: '#9A3FE0', haze: '#5A1A48'}, // merah-ungu pekat (close-up)
    {sky0: '#03070F', sky1: '#0E1C30', far: '#081222', wall: '#101826', ground0: '#101722', ground1: '#04070C', lamp: '#BFD8FF', cold: '#4A86E8', haze: '#1E3456'}, // biru dingin realistis
  ],
  parkir: [
    {sky0: '#04060D', sky1: '#10182A', far: '#080C16', wall: '#121826', ground0: '#121620', ground1: '#05060A', lamp: '#CFE2FF', cold: '#3E74D8', haze: '#1E2C4A'},
    {sky0: '#060A14', sky1: '#0E1E36', far: '#0A1222', wall: '#14203A', ground0: '#101A2A', ground1: '#04070E', lamp: '#9FC8FF', cold: '#2F7BE8', haze: '#183A66'}, // biru kuat
    {sky0: '#0A0408', sky1: '#241018', far: '#120810', wall: '#20121A', ground0: '#1C1014', ground1: '#080406', lamp: '#FF8A7A', cold: '#C03A4A', haze: '#4A1A24'}, // merah (scan)
    {sky0: '#07060C', sky1: '#1A1420', far: '#0E0C14', wall: '#1A1622', ground0: '#16131C', ground1: '#060508', lamp: '#FFC88A', cold: '#5A6AD0', haze: '#30283E'}, // amber
  ],
  jpo: [
    {sky0: '#04050C', sky1: '#121A30', far: '#0A0E1C', wall: '#1A1E2A', ground0: '#171A22', ground1: '#06070A', lamp: '#FFD0A0', cold: '#3A6AD8', haze: '#22304E'},
    {sky0: '#06040C', sky1: '#1E1230', far: '#0E0A1C', wall: '#201A2C', ground0: '#1A1622', ground1: '#07060A', lamp: '#FFB0C0', cold: '#6A50E0', haze: '#3A2656'},
    {sky0: '#030810', sky1: '#0A2230', far: '#06141C', wall: '#122430', ground0: '#0E1C22', ground1: '#04080A', lamp: '#A8F0E0', cold: '#2FB8D8', haze: '#14384A'}, // teal
    {sky0: '#0A0604', sky1: '#261808', far: '#140C06', wall: '#22180E', ground0: '#1C140C', ground1: '#080604', lamp: '#FFB060', cold: '#D07A2A', haze: '#4A3014'}, // oranye
  ],
  kompleks: [
    {sky0: '#04060E', sky1: '#121A2C', far: '#0A0F1A', wall: '#1E1E26', ground0: '#14161C', ground1: '#050608', lamp: '#FFC27A', cold: '#3E6AC8', haze: '#22304A'},
    {sky0: '#060610', sky1: '#18162C', far: '#0E0C1A', wall: '#22202C', ground0: '#17151E', ground1: '#06050A', lamp: '#FFA070', cold: '#5A5AD0', haze: '#2E2848'},
    {sky0: '#0A0408', sky1: '#22101A', far: '#120810', wall: '#261820', ground0: '#1C1014', ground1: '#080406', lamp: '#FF8A6A', cold: '#B03A58', haze: '#44182A'}, // merah (marah)
    {sky0: '#02040A', sky1: '#08121F', far: '#050A14', wall: '#101620', ground0: '#0C1018', ground1: '#030408', lamp: '#9EC2FF', cold: '#2E5EC0', haze: '#14243E'}, // biru gelap (padam)
  ],
  apotek: [
    {sky0: '#03070A', sky1: '#0E1C1C', far: '#081210', wall: '#161E1E', ground0: '#121A18', ground1: '#040706', lamp: '#C8FFE0', cold: '#2FA0D8', haze: '#163A30'},
    {sky0: '#04080C', sky1: '#0C1E24', far: '#081418', wall: '#14222A', ground0: '#10191E', ground1: '#040708', lamp: '#A8E8FF', cold: '#2F7FE0', haze: '#14384A'},
    {sky0: '#0A0606', sky1: '#201414', far: '#120C0C', wall: '#221818', ground0: '#1A1212', ground1: '#070404', lamp: '#FFD0B0', cold: '#C05A5A', haze: '#3A2020'}, // hangat malu
    {sky0: '#020406', sky1: '#081414', far: '#040A0A', wall: '#0E1616', ground0: '#0A1210', ground1: '#020404', lamp: '#8CFFC0', cold: '#1F8A6A', haze: '#0E2E24'}, // kontras hijau pekat
  ],
};

/* ======================= helper bersama ======================= */
const Sky: React.FC<{tone: Tone; y1?: number}> = ({tone, y1 = 1300}) => {
  const id = useSid('sky');
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="-300" x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.sky0} /><stop offset="1" stopColor={tone.sky1} /></linearGradient></defs>
      <rect x={-420} y={-300} width={1920} height={y1 + 300} fill={`url(#${id})`} />
    </g>
  );
};

// gedung-gedung kota jauh + jendela kecil (biru & hangat), deterministik
const Skyline: React.FC<{tone: Tone; y: number; seed?: number; h?: number; x0?: number; x1?: number; dens?: number}> = ({tone, y, seed = 1, h = 420, x0 = -420, x1 = 1500, dens = 1}) => {
  const B: React.ReactNode[] = [];
  let x = x0, i = 0;
  while (x < x1) {
    const w = 70 + rnd(seed + i) * 120, bh = h * (0.35 + rnd(seed * 2 + i) * 0.65);
    B.push(<rect key={`b${i}`} x={x} y={y - bh} width={w} height={bh + 4} fill={tone.far} />);
    const cols = Math.floor(w / 16), rows = Math.floor(bh / 22);
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      const q = rnd(seed * 7 + i * 31 + c * 7.3 + r * 3.1);
      if (q < 0.17 * dens) B.push(<rect key={`w${i}_${c}_${r}`} x={x + 6 + c * 16} y={y - bh + 10 + r * 22} width={5} height={8} fill={q < 0.06 ? tone.lamp : tone.cold} opacity={0.35 + q * 2} />);
    }
    x += w + 6; i++;
  }
  return <g>{B}</g>;
};

// tanah basah: gradien + pantulan vertikal sumber cahaya + genangan + riak hujan
export const WetGround: React.FC<{tone: Tone; y: number; t: number; refl: Array<{x: number; w: number; c: string; op?: number}>; puddles?: Array<[number, number, number]>; ripple?: number}> = ({tone, y, t, refl, puddles = [], ripple = 1}) => {
  const id = useSid('wg');
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1={y} x2="0" y2={2200} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.ground0} /><stop offset="1" stopColor={tone.ground1} /></linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1={y} x2="0" y2={y + 700} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" stopOpacity={1} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient>
        <mask id={`${id}m`}><rect x={-420} y={y} width={1920} height={1000} fill={`url(#${id}r)`} /></mask>
      </defs>
      <rect x={-420} y={y} width={1920} height={2200 - y} fill={`url(#${id})`} />
      <g mask={`url(#${id}m)`}>
        {refl.map((r, i) => (
          <g key={i}>
            <rect x={r.x - r.w} y={y} width={r.w * 2} height={700} fill={r.c} opacity={(r.op ?? 0.3) * 0.35} />
            <rect x={r.x - r.w * 0.3} y={y} width={r.w * 0.6} height={600} fill={r.c} opacity={(r.op ?? 0.3) * 0.6} />
            {Array.from({length: 8}).map((_, j) => <rect key={j} x={r.x - r.w * (0.2 + rnd(i * 9 + j) * 0.6)} y={y + 30 + j * 70 + Math.sin(t * 0.1 + j) * 6} width={r.w * (0.4 + rnd(j + i) * 0.8)} height={3} fill={r.c} opacity={(r.op ?? 0.3) * 0.8} />)}
          </g>
        ))}
      </g>
      {puddles.map(([px, py, pw], i) => (
        <g key={`p${i}`}>
          <ellipse cx={px} cy={py} rx={pw} ry={pw * 0.16} fill={tone.haze} opacity={0.32} />
          <ellipse cx={px} cy={py} rx={pw * 0.92} ry={pw * 0.13} fill={tone.lamp} opacity={0.08} />
        </g>
      ))}
      {ripple > 0 && Array.from({length: 14}).map((_, i) => {
        const per = 40 + rnd(i) * 30, ph = ((t + rnd(i * 3) * per) % per) / per;
        const x = -100 + rnd(i * 5.5) * 1280, yy = y + 60 + rnd(i * 2.7) * 700;
        return <ellipse key={`r${i}`} cx={x} cy={yy} rx={6 + ph * 40} ry={(6 + ph * 40) * 0.25} fill="none" stroke={tone.lamp} strokeWidth={1.5} opacity={(1 - ph) * 0.35 * ripple} />;
      })}
    </g>
  );
};

// hujan tipis
export const Rain: React.FC<{t: number; n?: number; op?: number; color?: string}> = ({t, n = 70, op = 0.35, color = '#BFD3F2'}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const sp = 38 + rnd(i * 1.7) * 20, per = 2300;
      const y = ((t * sp + rnd(i) * per) % per) - 250, x = -200 + rnd(i * 4.1) * 1500 - y * 0.12;
      const L = 30 + rnd(i * 2.9) * 40;
      return <line key={i} x1={x} y1={y} x2={x - L * 0.12} y2={y + L} stroke={color} strokeWidth={1.6} opacity={op * (0.4 + rnd(i * 3) * 0.6)} />;
    })}
  </g>
);

// lampu jalan: tiang + lengan melengkung + kepala lampu (bohlam menyala, dengung = kedip halus)
export const StreetLamp: React.FC<{x: number; head: {x: number; y: number}; base?: number; tone: Tone; t: number; on?: number}> = ({x, head, base = FLOOR + 20, tone, t, on = 1}) => {
  const hum = on * (0.94 + 0.06 * Math.sin(t * 1.9) * Math.sin(t * 0.37));
  return (
    <g>
      <rect x={x - 9} y={head.y + 40} width={18} height={base - head.y - 40} fill="#1A1C24" />
      <rect x={x - 5} y={head.y + 40} width={4} height={base - head.y - 40} fill={tone.lamp} opacity={0.16} />
      <path d={`M ${x} ${head.y + 60} Q ${x} ${head.y - 10} ${(x + head.x) / 2} ${head.y - 14} L ${head.x} ${head.y - 8}`} stroke="#1A1C24" strokeWidth={14} fill="none" strokeLinecap="round" />
      <rect x={x - 22} y={base - 50} width={44} height={50} rx={6} fill="#14161C" />
      <path d={`M ${head.x - 54} ${head.y} Q ${head.x} ${head.y - 38} ${head.x + 54} ${head.y} Z`} fill="#20232C" />
      <Glow x={head.x} y={head.y + 8} rx={150} ry={110} color={tone.lamp} op={0.55 * hum} />
      <ellipse cx={head.x} cy={head.y + 4} rx={40} ry={11} fill={tone.lamp} opacity={hum} />
      <ellipse cx={head.x} cy={head.y + 3} rx={24} ry={6} fill="#FFFFFF" opacity={0.85 * hum} />
    </g>
  );
};

export const MinimalVignette: React.FC<{op?: number}> = ({op = 0.38}) => {
  const id = useSid('vig');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.45" r="0.78">
          <stop offset="0.72" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={op} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#${id})`} />
    </svg>
  );
};

/* ======================= 1. ONE SHOT: trotoar kota malam, satu lampu jalan, halte bus, aspal basah ======================= */
export const LAMP_HALTE = {x: 650, y: 300};
export const PlaceHalte: React.FC<{tone: Tone; t: number; poster?: React.ReactNode; sign?: number; rain?: number}> = ({tone, t, poster, sign = 0, rain = 1}) => (
  <g>
    <Sky tone={tone} />
    <Glow x={540} y={980} rx={1100} ry={360} color={tone.haze} op={0.6} />
    <Skyline tone={tone} y={1060} seed={3} h={520} />
    <rect x={-420} y={1040} width={1920} height={90} fill={tone.wall} />
    {/* halte: atap, kaca belakang (poster), bangku, tiang */}
    <g>
      <rect x={60} y={596} width={720} height={34} rx={6} fill="#22252E" />
      <rect x={60} y={626} width={720} height={8} fill={tone.lamp} opacity={0.18} />
      <rect x={80} y={634} width={680} height={500} fill="#0E1420" opacity={0.75} />
      <rect x={80} y={634} width={680} height={500} fill={tone.cold} opacity={0.06} />
      {[80, 420, 760].map((x) => <rect key={x} x={x - 7} y={630} width={14} height={540} fill="#1C1F28" />)}
      <path d="M 120 660 L 200 640 L 150 900 Z" fill="#FFFFFF" opacity={0.04} />
      <g transform="translate(250,860)">
        <rect x={-122} y={-172} width={244} height={344} rx={6} fill="#1A1C24" />
        {poster}
      </g>
      <rect x={110} y={1060} width={300} height={16} rx={6} fill="#262A34" />
      <rect x={130} y={1076} width={10} height={70} fill="#1C1F28" /><rect x={380} y={1076} width={10} height={70} fill="#1C1F28" />
      {/* rambu halte: piktogram bus polos */}
      <g transform="translate(700,520)">
        <rect x={-5} y={0} width={10} height={80} fill="#1C1F28" />
        <circle r={46} fill="#E8ECF2" opacity={0.82} stroke="#1C1F28" strokeWidth={6} />
        <rect x={-26} y={-24} width={52} height={40} rx={8} fill="#2A3A6A" />
        <rect x={-20} y={-18} width={40} height={16} rx={3} fill="#E8ECF2" />
        <circle cx={-14} cy={20} r={6} fill="#2A3A6A" /><circle cx={14} cy={20} r={6} fill="#2A3A6A" />
      </g>
    </g>
    {/* trotoar paving + kerb */}
    <rect x={-420} y={1130} width={1920} height={140} fill={mix(tone.ground0, '#2A2C34', 0.45)} />
    {Array.from({length: 22}).map((_, i) => <line key={i} x1={-420 + i * 100} y1={1130} x2={-520 + i * 108} y2={1270} stroke="#0A0B10" strokeWidth={3} opacity={0.6} />)}
    <line x1={-420} y1={1196} x2={1500} y2={1196} stroke="#0A0B10" strokeWidth={2} opacity={0.4} />
    <rect x={-420} y={1270} width={1920} height={22} fill="#3A3C44" />
    <rect x={-420} y={1270} width={1920} height={4} fill={tone.lamp} opacity={0.25} />
    <WetGround tone={tone} y={1292} t={t} refl={[{x: LAMP_HALTE.x, w: 90, c: tone.lamp, op: 0.55}, {x: 250, w: 70, c: '#FF7A8A', op: 0.25}, {x: 1050, w: 40, c: tone.cold, op: 0.3}]}
      puddles={[[300, 1420, 220], [880, 1560, 260], [520, 1760, 300]]} />
    <LightCone x={LAMP_HALTE.x} y={LAMP_HALTE.y + 10} floor={FLOOR + 40} w0={70} w1={640} color={tone.lamp} op={0.22} t={t} dust={22} skew={-60} />
    <Glow x={LAMP_HALTE.x - 60} y={FLOOR + 10} rx={360} ry={60} color={tone.lamp} op={0.3} />
    <StreetLamp x={960} head={LAMP_HALTE} tone={tone} t={t} />
    <g transform={`translate(1050,${690})`} opacity={sign}>
      <g transform={`scale(${(0.6 + 0.4 * sign) * 0.8})`}>
        <Glow x={0} y={-20} rx={200} ry={90} color={tone.lamp} op={0.25} />
        <g transform="translate(-150,0)"><RealSignPlate /></g>
      </g>
    </g>
    {rain > 0 && <Rain t={t} op={0.28 * rain} color={mix(tone.lamp, '#CFE0FF', 0.5)} />}
  </g>
);
// papan "DUNIA NYATA" menempel di tiang lampu (menghadap kamera)
export const RealSignPlate: React.FC = () => (
  <g>
    <rect x={-160} y={-48} width={300} height={78} rx={8} fill="#E8ECF2" stroke="#2A2E38" strokeWidth={5} />
    <rect x={-150} y={-38} width={280} height={58} rx={4} fill="none" stroke="#3A4256" strokeWidth={2.5} />
    <text x={-10} y={3} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} letterSpacing={4} fill="#1A2030">DUNIA NYATA</text>
    <rect x={140} y={-30} width={22} height={12} fill="#2A2E38" /><rect x={140} y={10} width={22} height={12} fill="#2A2E38" />
  </g>
);

/* ======================= 2. FASE 1: lapangan parkir kosong + papan reklame digital besar ======================= */
export const BILLBOARD = {x: 540, y: 610, w: 820, h: 480}; // pusat & ukuran layar (konten diisi lewat `screen`)
export const PlaceParkir: React.FC<{tone: Tone; t: number; screen?: React.ReactNode; on?: number; screenGlow?: string}> = ({tone, t, screen, on = 1, screenGlow}) => {
  const B = BILLBOARD, VP = {x: 540, y: 1010};
  const sg = screenGlow ?? tone.lamp;
  return (
    <g>
      <Sky tone={tone} y1={1040} />
      <Glow x={540} y={1000} rx={1000} ry={240} color={tone.haze} op={0.7} />
      <Skyline tone={tone} y={1012} seed={11} h={200} dens={0.6} />
      {/* pepohonan jauh */}
      {Array.from({length: 16}).map((_, i) => <ellipse key={i} cx={-380 + i * 120 + rnd(i) * 40} cy={1004} rx={70 + rnd(i * 2) * 40} ry={36 + rnd(i * 3) * 24} fill={mix(tone.far, '#000', 0.3)} />)}
      {/* aspal + garis parkir perspektif */}
      <WetGround tone={tone} y={1010} t={t} refl={[{x: B.x, w: 300, c: sg, op: 0.32 * on}, {x: -120, w: 30, c: '#FFC27A', op: 0.3}]} puddles={[[260, 1380, 200], [820, 1620, 280]]} />
      {Array.from({length: 13}).map((_, i) => {
        const bx = -560 + i * 180;
        return <line key={i} x1={VP.x + (bx - VP.x) * 0.06} y1={VP.y + 8} x2={bx} y2={2200} stroke="#D8DCE4" strokeWidth={6} opacity={0.22} />;
      })}
      {Array.from({length: 7}).map((_, i) => {
        const k = Math.pow((i + 1) / 7, 1.7), y = VP.y + 8 + (2200 - VP.y) * k;
        return <line key={`h${i}`} x1={-420} y1={y} x2={1500} y2={y} stroke="#D8DCE4" strokeWidth={2 + k * 6} opacity={0.12} />;
      })}
      {/* garis tengah memanjang ke kejauhan (jalur jalan kaki) */}
      {Array.from({length: 12}).map((_, i) => {
        const k0 = Math.pow(i / 12, 1.8), k1 = Math.pow((i + 0.55) / 12, 1.8);
        const y0 = VP.y + 8 + (2200 - VP.y) * k0, y1 = VP.y + 8 + (2200 - VP.y) * k1;
        return <path key={`c${i}`} d={`M ${540 - 4 - k0 * 30} ${y0} L ${540 + 4 + k0 * 30} ${y0} L ${540 + 4 + k1 * 30} ${y1} L ${540 - 4 - k1 * 30} ${y1} Z`} fill="#FFD166" opacity={0.35} />;
      })}
      {/* tiang lampu parkir jauh (mati / redup) */}
      {[-120, 1220].map((x, i) => (
        <g key={x}>
          <rect x={x - 4} y={760} width={8} height={250} fill="#14161C" />
          <rect x={x - 30} y={752} width={60} height={12} rx={4} fill="#1A1C24" />
          {i === 0 && <Glow x={x} y={770} rx={70} color="#FFC27A" op={0.4} />}
        </g>
      ))}
      {/* papan reklame: kaki, catwalk, bingkai, layar */}
      <rect x={B.x - 250} y={B.y + B.h / 2} width={34} height={1100 - B.y - B.h / 2} fill="#14161C" />
      <rect x={B.x + 216} y={B.y + B.h / 2} width={34} height={1100 - B.y - B.h / 2} fill="#14161C" />
      <rect x={B.x - 250} y={B.y + B.h / 2} width={10} height={1100 - B.y - B.h / 2} fill={sg} opacity={0.15 * on} />
      <rect x={B.x - B.w / 2 - 10} y={B.y + B.h / 2 + 24} width={B.w + 20} height={12} fill="#1A1C24" />
      {Array.from({length: 18}).map((_, i) => <line key={i} x1={B.x - B.w / 2 + i * 48} y1={B.y + B.h / 2 + 24} x2={B.x - B.w / 2 + i * 48 + 24} y2={B.y + B.h / 2 + 60} stroke="#1A1C24" strokeWidth={4} />)}
      <Glow x={B.x} y={B.y} rx={B.w * 0.9} ry={B.h * 1.0} color={sg} op={0.38 * on} />
      <rect x={B.x - B.w / 2 - 22} y={B.y - B.h / 2 - 22} width={B.w + 44} height={B.h + 44} rx={10} fill="#101218" stroke="#2A2E38" strokeWidth={4} />
      <g transform={`translate(${B.x},${B.y})`} opacity={0.15 + 0.85 * on}>
        <rect x={-B.w / 2} y={-B.h / 2} width={B.w} height={B.h} fill="#05070C" />
        {screen}
      </g>
      {/* lampu sorot kecil di catwalk */}
      {[-300, 0, 300].map((dx) => <g key={dx}><rect x={B.x + dx - 16} y={B.y + B.h / 2 + 8} width={32} height={16} rx={4} fill="#2A2E38" /><ellipse cx={B.x + dx} cy={B.y + B.h / 2 + 6} rx={14} ry={5} fill="#FFF4E0" opacity={0.8} /></g>)}
      <Glow x={B.x} y={FLOOR + 10} rx={520} ry={70} color={sg} op={0.25 * on} />
    </g>
  );
};

/* ======================= 3. FASE 2: jembatan penyeberangan orang (JPO) malam ======================= */
export const JPO_SCREEN = {x: 540, y: 640, w: 760, h: 400};
export const JPO_LAMP = {x: 540, y: 250};
export const PlaceJPO: React.FC<{tone: Tone; t: number; screen?: React.ReactNode; screenOn?: number}> = ({tone, t, screen, screenOn = 0}) => {
  const S = JPO_SCREEN;
  return (
    <g>
      <Sky tone={tone} y1={1100} />
      <Glow x={540} y={900} rx={1100} ry={320} color={tone.haze} op={0.7} />
      <Skyline tone={tone} y={930} seed={21} h={480} dens={1.2} />
      {/* jalan di bawah JPO (terlihat di balik pagar) + garis cahaya kendaraan */}
      <rect x={-420} y={930} width={1920} height={230} fill={mix(tone.ground1, '#000', 0.2)} />
      <LightStreaksLayer t={t} />
      {/* rangka atap JPO + lampu tabung */}
      <path d={`M -420 140 L 1500 140 L 1500 196 L -420 196 Z`} fill="#15171E" />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${-420 + i * 170} 196 L ${-335 + i * 170} 140 L ${-250 + i * 170} 196`} stroke="#22252E" strokeWidth={8} fill="none" />)}
      <rect x={-420} y={196} width={1920} height={10} fill={tone.lamp} opacity={0.12} />
      <rect x={JPO_LAMP.x - 120} y={JPO_LAMP.y - 50} width={240} height={14} rx={7} fill="#2A2C34" />
      <rect x={JPO_LAMP.x - 110} y={JPO_LAMP.y - 36} width={220} height={12} rx={6} fill={tone.lamp} />
      <Glow x={JPO_LAMP.x} y={JPO_LAMP.y - 30} rx={300} ry={120} color={tone.lamp} op={0.5} />
      {[-120, 120].map((d) => <line key={d} x1={JPO_LAMP.x + d} y1={206} x2={JPO_LAMP.x + d * 0.9} y2={JPO_LAMP.y - 50} stroke="#2A2C34" strokeWidth={4} />)}
      {/* layar iklan besar di rangka JPO */}
      <rect x={S.x - S.w / 2 - 40} y={S.y - S.h / 2 - 40} width={S.w + 80} height={S.h + 80} fill="none" stroke="#1C1E26" strokeWidth={12} />
      <path d={`M ${S.x - S.w / 2 - 40} ${S.y - S.h / 2 - 40} L ${S.x - S.w / 2} ${S.y - S.h / 2} M ${S.x + S.w / 2 + 40} ${S.y - S.h / 2 - 40} L ${S.x + S.w / 2} ${S.y - S.h / 2}`} stroke="#1C1E26" strokeWidth={8} />
      {[S.x - S.w / 2 - 40, S.x + S.w / 2 + 40].map((x) => <rect key={x} x={x - 8} y={206} width={16} height={S.y - S.h / 2 - 246 + 40} fill="#1C1E26" />)}
      {screenOn > 0 && <Glow x={S.x} y={S.y} rx={S.w * 0.85} ry={S.h * 1.1} color={tone.cold} op={0.35 * screenOn} />}
      <rect x={S.x - S.w / 2 - 12} y={S.y - S.h / 2 - 12} width={S.w + 24} height={S.h + 24} rx={8} fill="#0C0E14" stroke="#2A2E38" strokeWidth={3} />
      <g transform={`translate(${S.x},${S.y})`}>
        <rect x={-S.w / 2} y={-S.h / 2} width={S.w} height={S.h} fill="#04060A" />
        <g opacity={screenOn}>{screen}</g>
      </g>
      {/* pagar JPO (sisi jauh): pegangan atas + tiang + kawat ram */}
      <rect x={-420} y={900} width={1920} height={16} rx={6} fill="#2A2D36" />
      <rect x={-420} y={900} width={1920} height={4} fill={tone.lamp} opacity={0.3} />
      {Array.from({length: 18}).map((_, i) => <rect key={i} x={-420 + i * 115} y={900} width={12} height={262} fill="#20232C" />)}
      <g opacity={0.55}>
        {Array.from({length: 40}).map((_, i) => <line key={i} x1={-420 + i * 50} y1={916} x2={-420 + i * 50 + 240} y2={1160} stroke="#2A2D36" strokeWidth={2.5} />)}
        {Array.from({length: 40}).map((_, i) => <line key={`b${i}`} x1={-180 + i * 50} y1={916} x2={-180 + i * 50 - 240} y2={1160} stroke="#2A2D36" strokeWidth={2.5} />)}
      </g>
      <rect x={-420} y={1150} width={1920} height={14} fill="#1A1C24" />
      {/* lantai JPO: ubin basah */}
      <WetGround tone={tone} y={1164} t={t} refl={[{x: JPO_LAMP.x, w: 160, c: tone.lamp, op: 0.4}, {x: 160, w: 40, c: '#FF3A2E', op: 0.3}, {x: 930, w: 40, c: '#FFF0C8', op: 0.3}]}
        puddles={[[420, 1480, 180], [860, 1700, 220]]} ripple={0.6} />
      {Array.from({length: 8}).map((_, i) => { const k = Math.pow((i + 1) / 8, 1.6), y = 1164 + 1000 * k; return <line key={`t${i}`} x1={-420} y1={y} x2={1500} y2={y} stroke="#000" strokeWidth={2 + k * 3} opacity={0.3} />; })}
      {Array.from({length: 15}).map((_, i) => <line key={`v${i}`} x1={540 + (i - 7) * 40} y1={1164} x2={540 + (i - 7) * 260} y2={2200} stroke="#000" strokeWidth={3} opacity={0.25} />)}
      <LightCone x={JPO_LAMP.x} y={JPO_LAMP.y - 24} floor={FLOOR + 40} w0={220} w1={760} color={tone.lamp} op={0.16} t={t} dust={18} />
    </g>
  );
};
const LightStreaksLayer: React.FC<{t: number}> = ({t}) => <LightStreaks w={1080} y={960} h={180} t={t} n={26} />;

/* ======================= 4. FASE 3: jalan kompleks perumahan malam (dari luar rumah) — dunia lebar x -360..1440 ======================= */
export type Win = {x: number; y: number; w: number; h: number; id: number};
// jendela-jendela rumah (id = urutan padam; rumah tetangga padam dulu, 2 jendela rumah utama (id 6, 7) terakhir). Rumah utama di tengah (x 540).
export const WINDOWS: Win[] = [
  {x: -240, y: 640, w: 120, h: 130, id: 0}, {x: -60, y: 640, w: 120, h: 130, id: 2}, {x: -150, y: 880, w: 150, h: 150, id: 4},
  {x: 360, y: 610, w: 140, h: 150, id: 6}, {x: 720, y: 610, w: 140, h: 150, id: 7},
  {x: 1150, y: 640, w: 120, h: 130, id: 1}, {x: 1330, y: 640, w: 120, h: 130, id: 3}, {x: 1240, y: 880, w: 150, h: 150, id: 5},
];
export const DOOR = {x: 540, y: 1000, w: 150, h: 260};
export const BATH_WIN = {x: 880, y: 830, w: 150, h: 100};
export const PORCH_CLOCK = {x: 700, y: 822};
export const POLE_COUNTER = {x: 1020, y: 720};
export const LAMP_KOMPLEKS = {x: 300, y: 330};
export const PlaceKompleks: React.FC<{tone: Tone; t: number; off?: number; allOff?: number; bathLit?: number; lamp?: number; children?: React.ReactNode}> = ({tone, t, off = 0, allOff = 0, bathLit = 0, lamp = 1, children}) => {
  const warm = '#FFC978';
  const lit = (w: Win) => Math.max(0, Math.min(1, 1 - (off - w.id))) * (1 - allOff);
  const house = (cx: number, wdt: number, roofY: number, key: string, col: string) => (
    <g key={key}>
      <rect x={cx - wdt / 2} y={roofY + 80} width={wdt} height={1130 - roofY - 80} fill={col} />
      <path d={`M ${cx - wdt / 2 - 40} ${roofY + 90} L ${cx} ${roofY - 60} L ${cx + wdt / 2 + 40} ${roofY + 90} Z`} fill={mix(col, '#000', 0.35)} />
      <path d={`M ${cx - wdt / 2 - 40} ${roofY + 90} L ${cx} ${roofY - 60} L ${cx + wdt / 2 + 40} ${roofY + 90}`} stroke={tone.cold} strokeWidth={3} fill="none" opacity={0.35} />
    </g>
  );
  return (
    <g>
      <Sky tone={tone} y1={1100} />
      <Glow x={540} y={760} rx={1200} ry={420} color={tone.haze} op={0.5} />
      {/* kabel listrik */}
      <path d={`M -420 470 Q 300 540 ${POLE_COUNTER.x} 470 Q 1300 520 1500 480`} stroke="#0A0B10" strokeWidth={3} fill="none" />
      <path d={`M -420 500 Q 300 580 ${POLE_COUNTER.x} 500 Q 1300 560 1500 520`} stroke="#0A0B10" strokeWidth={3} fill="none" />
      {house(-150, 420, 520, 'h0', mix(tone.wall, '#2A2420', 0.3))}
      {house(540, 620, 470, 'h1', tone.wall)}
      {house(1240, 420, 520, 'h2', mix(tone.wall, '#20242C', 0.3))}
      {/* jendela + gorden + cahaya bocor */}
      {WINDOWS.map((w, i) => {
        const L = lit(w);
        return (
          <g key={i}>
            {L > 0 && <Glow x={w.x} y={w.y} rx={w.w * 1.4} ry={w.h * 1.3} color={warm} op={0.4 * L} />}
            <rect x={w.x - w.w / 2 - 10} y={w.y - w.h / 2 - 10} width={w.w + 20} height={w.h + 20} fill="#141216" />
            <rect x={w.x - w.w / 2} y={w.y - w.h / 2} width={w.w} height={w.h} fill={mix('#151824', warm, L * 0.92)} />
            <path d={`M ${w.x - w.w / 2} ${w.y - w.h / 2} Q ${w.x - w.w * 0.3} ${w.y} ${w.x - w.w * 0.38} ${w.y + w.h / 2} L ${w.x - w.w / 2} ${w.y + w.h / 2} Z`} fill={mix('#0E0F16', '#C98A4A', L * 0.6)} />
            <path d={`M ${w.x + w.w / 2} ${w.y - w.h / 2} Q ${w.x + w.w * 0.3} ${w.y} ${w.x + w.w * 0.38} ${w.y + w.h / 2} L ${w.x + w.w / 2} ${w.y + w.h / 2} Z`} fill={mix('#0E0F16', '#C98A4A', L * 0.6)} />
            <line x1={w.x} y1={w.y - w.h / 2} x2={w.x} y2={w.y + w.h / 2} stroke="#141216" strokeWidth={6} />
          </g>
        );
      })}
      {/* teras rumah utama: kanopi, pintu, lampu teras mati, anak tangga */}
      <rect x={260} y={760} width={560} height={26} fill={mix(tone.wall, '#000', 0.4)} />
      <rect x={270} y={786} width={14} height={344} fill="#2A2622" /><rect x={796} y={786} width={14} height={344} fill="#2A2622" />
      <rect x={DOOR.x - DOOR.w / 2 - 12} y={DOOR.y - DOOR.h / 2 - 12} width={DOOR.w + 24} height={DOOR.h + 12} fill="#1A1412" />
      <rect x={DOOR.x - DOOR.w / 2} y={DOOR.y - DOOR.h / 2} width={DOOR.w} height={DOOR.h} fill="#3A2A20" />
      <rect x={DOOR.x - DOOR.w / 2 + 16} y={DOOR.y - DOOR.h / 2 + 18} width={DOOR.w - 32} height={DOOR.h * 0.36} fill="#2E221A" />
      <rect x={DOOR.x - DOOR.w / 2 + 16} y={DOOR.y + 4} width={DOOR.w - 32} height={DOOR.h * 0.36} fill="#2E221A" />
      <circle cx={DOOR.x + DOOR.w / 2 - 20} cy={DOOR.y + 10} r={6} fill="#C9A86A" />
      <rect x={DOOR.x - 6} y={DOOR.y - DOOR.h / 2 - 2} width={12} height={4} fill={warm} opacity={0.6 * (1 - allOff)} />
      {/* jendela kamar mandi kecil (samping kanan) */}
      <g transform={`translate(${BATH_WIN.x},${BATH_WIN.y})`}>
        {bathLit > 0 && <Glow rx={150} ry={110} color="#FFE3A8" op={0.35 * bathLit} />}
        <rect x={-BATH_WIN.w / 2 - 10} y={-BATH_WIN.h / 2 - 10} width={BATH_WIN.w + 20} height={BATH_WIN.h + 20} fill="#141216" />
        <rect x={-BATH_WIN.w / 2} y={-BATH_WIN.h / 2} width={BATH_WIN.w} height={BATH_WIN.h} fill={mix('#151824', '#F6E2B0', bathLit * 0.9)} />
        {Array.from({length: 5}).map((_, i) => <line key={i} x1={-BATH_WIN.w / 2} x2={BATH_WIN.w / 2} y1={-BATH_WIN.h / 2 + 10 + i * 20} y2={-BATH_WIN.h / 2 + 10 + i * 20} stroke="#FFFFFF" strokeWidth={2} opacity={0.08} />)}
      </g>
      {/* pagar besi + tiang pagar (gerbang terbuka di tengah) */}
      {[[-420, 300], [780, 1500]].map(([a, b], j) => (
        <g key={j}>
          <rect x={a} y={1000} width={b - a} height={10} fill="#16171D" />
          <rect x={a} y={1100} width={b - a} height={8} fill="#16171D" />
          {Array.from({length: Math.floor((b - a) / 30)}).map((_, i) => <rect key={i} x={a + i * 30 + 10} y={990} width={7} height={170} fill="#16171D" />)}
          <rect x={a} y={1000} width={b - a} height={3} fill={tone.lamp} opacity={0.25} />
        </g>
      ))}
      {[300, 780].map((x) => <g key={x}><rect x={x - 22} y={960} width={44} height={210} fill="#24252C" /><rect x={x - 28} y={950} width={56} height={16} fill="#30323A" /></g>)}
      {/* tiang listrik */}
      <rect x={POLE_COUNTER.x - 14} y={400} width={28} height={800} fill="#15161C" />
      <rect x={POLE_COUNTER.x - 70} y={440} width={140} height={10} fill="#15161C" />
      {/* tanah: halaman (paving) + jalan aspal basah */}
      <rect x={-420} y={1130} width={1920} height={100} fill={mix(tone.ground0, '#26241F', 0.45)} />
      {Array.from({length: 26}).map((_, i) => <line key={i} x1={-420 + i * 80} y1={1130} x2={-460 + i * 84} y2={1230} stroke="#0A0B10" strokeWidth={2.5} opacity={0.5} />)}
      <rect x={-420} y={1230} width={1920} height={16} fill="#34363E" />
      <WetGround tone={tone} y={1246} t={t} refl={[...WINDOWS.filter((w) => w.y < 700).map((w) => ({x: w.x, w: 40, c: warm, op: 0.4 * lit(w)})), {x: LAMP_KOMPLEKS.x + 180, w: 90, c: tone.lamp, op: 0.5 * lamp}]}
        puddles={[[180, 1420, 200], [760, 1600, 260]]} />
      {children}
      {/* lampu jalan kiri: satu-satunya sumber cahaya utama */}
      <LightCone x={LAMP_KOMPLEKS.x + 200} y={LAMP_KOMPLEKS.y + 10} floor={FLOOR + 40} w0={70} w1={620} color={tone.lamp} op={0.2 * lamp} t={t} dust={18} skew={40} />
      <StreetLamp x={80} head={{x: LAMP_KOMPLEKS.x + 200, y: LAMP_KOMPLEKS.y}} tone={tone} t={t} on={lamp} base={FLOOR + 46} />
    </g>
  );
};

/* ======================= 5. FASE 4: depan apotek 24 jam, papan salib hijau, trotoar basah ======================= */
export const APOTEK_DOOR = {x: 600, y: 900, w: 300, h: 560};
export const APOTEK_CROSS = {x: 900, y: 360};
export const APOTEK_GLASS_LED = {x: 300, y: 760};
export const PlaceApotek: React.FC<{tone: Tone; t: number; cross?: React.ReactNode; door?: number}> = ({tone, t, cross, door = 0}) => {
  const id = useSid('apt');
  const D = APOTEK_DOOR, inner = '#E8FFF2';
  return (
    <g>
      <Sky tone={tone} y1={600} />
      <Skyline tone={tone} y={260} seed={41} h={300} dens={0.5} />
      {/* fasad */}
      <rect x={-420} y={230} width={1920} height={960} fill={tone.wall} />
      <rect x={-420} y={230} width={1920} height={6} fill={tone.cold} opacity={0.3} />
      {/* kanopi garis hijau tua */}
      <rect x={20} y={440} width={1040} height={70} fill="#0E2418" />
      {Array.from({length: 13}).map((_, i) => <rect key={i} x={20 + i * 80} y={440} width={40} height={70} fill="#16402A" />)}
      <path d="M 20 510 L 1060 510" stroke={tone.lamp} strokeWidth={3} opacity={0.35} />
      {/* etalase kaca besar + isi toko terang */}
      <defs>
        <linearGradient id={`${id}i`} x1="0" y1="540" x2="0" y2="1180" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={inner} /><stop offset="1" stopColor="#9FD8BC" /></linearGradient>
        <clipPath id={`${id}c`}><rect x={60} y={540} width={960} height={640} /></clipPath>
      </defs>
      <Glow x={540} y={860} rx={900} ry={520} color={tone.lamp} op={0.35} />
      <rect x={50} y={530} width={980} height={660} fill="#0C1410" />
      <g clipPath={`url(#${id}c)`}>
        <rect x={60} y={540} width={960} height={640} fill={`url(#${id}i)`} opacity={0.95} />
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x={70} y={600 + r * 120} width={300} height={10} fill="#7FA894" />
            {Array.from({length: 9}).map((_, i) => <rect key={i} x={80 + i * 32} y={600 + r * 120 - 40 - rnd(i + r * 9) * 24} width={24} height={40 + rnd(i + r * 9) * 24} rx={4} fill={['#5FB88A', '#E0F0FF', '#FFC27A', '#8AB8E8'][(i + r) % 4]} opacity={0.75} />)}
            <rect x={780} y={600 + r * 120} width={230} height={10} fill="#7FA894" />
            {Array.from({length: 7}).map((_, i) => <rect key={i} x={790 + i * 31} y={600 + r * 120 - 38 - rnd(i * 3 + r) * 22} width={23} height={38 + rnd(i * 3 + r) * 22} rx={4} fill={['#E0F0FF', '#5FB88A', '#FF9A8A', '#FFC27A'][(i + r) % 4]} opacity={0.75} />)}
          </g>
        ))}
        <rect x={380} y={1020} width={400} height={160} fill="#6F9A86" />
        <rect x={60} y={540} width={960} height={640} fill="#FFFFFF" opacity={0.06} />
        <path d="M 120 540 L 240 540 L 120 1180 L 60 1180 Z" fill="#FFFFFF" opacity={0.12} />
        <path d="M 820 540 L 870 540 L 760 1180 L 710 1180 Z" fill="#FFFFFF" opacity={0.1} />
      </g>
      {/* pintu kaca otomatis (dua daun bergeser saat terbuka) */}
      <rect x={D.x - D.w / 2 - 14} y={D.y - D.h / 2 - 14} width={D.w + 28} height={D.h + 14} fill="none" stroke="#1E2A24" strokeWidth={14} />
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * door * D.w * 0.42},0)`}>
          <rect x={s < 0 ? D.x - D.w / 2 : D.x} y={D.y - D.h / 2} width={D.w / 2} height={D.h} fill="#BFF0D8" opacity={0.16} stroke="#2E3E36" strokeWidth={6} />
          <rect x={s < 0 ? D.x - 26 : D.x + 18} y={D.y - 60} width={8} height={120} rx={4} fill="#C9D2CC" />
        </g>
      ))}
      <rect x={D.x - 80} y={D.y - D.h / 2 + 30} width={160} height={36} rx={6} fill="#0E2418" />
      <text x={D.x} y={D.y - D.h / 2 + 56} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} letterSpacing={4} fill="#9FFFC8">24 JAM</text>
      {/* papan salib hijau menonjol dari dinding */}
      <rect x={APOTEK_CROSS.x + 110} y={APOTEK_CROSS.y - 10} width={130} height={20} fill="#1A1C20" />
      <g transform={`translate(${APOTEK_CROSS.x},${APOTEK_CROSS.y})`}>{cross}</g>
      {/* trotoar basah: pantulan hijau + putih etalase */}
      <rect x={-420} y={1190} width={1920} height={20} fill="#2A302C" />
      <WetGround tone={tone} y={1210} t={t} refl={[{x: APOTEK_CROSS.x, w: 110, c: '#2FE07A', op: 0.55}, {x: 540, w: 420, c: inner, op: 0.28}, {x: D.x, w: 140, c: inner, op: 0.3}]}
        puddles={[[260, 1420, 230], [800, 1640, 260]]} />
      {Array.from({length: 12}).map((_, i) => <line key={i} x1={-420 + i * 190} y1={1210} x2={-700 + i * 240} y2={2200} stroke="#000" strokeWidth={3} opacity={0.3} />)}
      <Glow x={540} y={FLOOR + 20} rx={560} ry={80} color={tone.lamp} op={0.3} />
    </g>
  );
};
