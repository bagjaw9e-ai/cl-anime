// ILUSTRASI BARU video "30 hari v3" (semua baru; cek preview/used_assets.md). Gaya ref-1: flat, outline gelap, objek PENTING menyala
// kuning + label putih kecil, sisanya redup. Semua komponen selalu bergerak (t = frame lokal), k = progres aksi 0..1.
// Koordinat: (0,0) = titik dasar/tengah ilustrasi (benda berdiri di lantai -> y negatif ke atas).
import React from 'react';
import {Censor18Th, PhoneTh, PropTag, YEL, YGlow} from '../components/ThirtyProps';

const F = 'Poppins', MONO = '"JetBrains Mono", monospace';
const OUT = '#14161C';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/* ---------------- HOOK ---------------- */
// ikon aplikasi 18+ (mosaik) yang pecah berkeping saat k > 0,35
export const ShatterIcon18: React.FC<{t: number; k: number; s?: number}> = ({t, k, s = 1}) => {
  const br = sm((k - 0.35) / 0.5);
  const shards = Array.from({length: 14}, (_, i) => ({a: (i / 14) * Math.PI * 2 + rnd(i) * 0.4, d: 120 + rnd(i + 5) * 160, r: rnd(i + 9) * 360, sz: 18 + rnd(i + 2) * 26}));
  return (
    <g transform={`scale(${s})`}>
      {br < 0.98 && (
        <g transform={`scale(${1 - br * 0.3})`} opacity={1 - br}>
          <rect x={-90} y={-90} width={180} height={180} rx={42} fill="#FF6FAE" stroke={OUT} strokeWidth={5} />
          <g clipPath="none"><Censor18Th w={150} h={150} t={t} /></g>
          {br > 0 && <path d="M -60 -80 L -10 -10 L -50 40 M -10 -10 L 60 -50 M -10 -10 L 30 80" stroke="#FFFFFF" strokeWidth={5} />}
        </g>
      )}
      {br > 0 && shards.map((p, i) => (
        <g key={i} transform={`translate(${Math.cos(p.a) * p.d * br},${Math.sin(p.a) * p.d * br + br * br * 120}) rotate(${p.r * br})`} opacity={1 - sm((br - 0.6) / 0.4)}>
          <path d={`M 0 ${-p.sz} L ${p.sz * 0.8} ${p.sz * 0.6} L ${-p.sz * 0.7} ${p.sz * 0.4} Z`} fill={i % 3 ? '#FF6FAE' : '#C9407E'} stroke="#FFFFFF" strokeWidth={2} />
        </g>
      ))}
    </g>
  );
};

/* ---------------- HARI 1-3: kamar kos ---------------- */
// kipas angkasa tampak samping (baling-baling berputar: proyeksi elips), lampu kecil di bawah
export const CeilingFanTh: React.FC<{t: number; speed?: number; rod?: number; s?: number}> = ({t, speed = 1, rod = 120, s = 1}) => {
  const a = t * 0.55 * speed;
  return (
    <g transform={`scale(${s})`}>
      <rect x={-5} y={0} width={10} height={rod} fill="#4A4F5C" />
      <rect x={-34} y={-8} width={68} height={14} rx={5} fill="#3A3E48" />
      <g transform={`translate(0,${rod})`}>
        {[0, 1, 2, 3].map((i) => {
          const c = Math.cos(a + (i * Math.PI) / 2), d = Math.sin(a + (i * Math.PI) / 2);
          return <g key={i} opacity={d > 0 ? 1 : 0.65}>
            <path d={`M 0 0 L ${c * 230} ${d * 14 - 4} L ${c * 230} ${d * 14 + 10} L 0 12 Z`} fill={d > 0 ? '#8A6A4E' : '#6A503A'} stroke={OUT} strokeWidth={3} />
          </g>;
        })}
        <ellipse cx={0} cy={6} rx={46} ry={22} fill="#5A5F6C" stroke={OUT} strokeWidth={4} />
        <path d="M -30 22 Q 0 52 30 22 Z" fill="#E8E2C8" stroke={OUT} strokeWidth={3} />
        {speed > 0.2 && [0, 1, 2].map((i) => <path key={i} d={`M ${-260 + i * 10} ${30 + i * 20} q 30 -10 60 0`} stroke="#FFFFFF" strokeWidth={3} opacity={0.2} fill="none" transform={`translate(${((t * 3 + i * 40) % 80)},0)`} />)}
      </g>
    </g>
  );
};
// bohlam gantung (kabel + fiting + bohlam menyala + halo), berayun pelan
export const HangingBulbTh: React.FC<{t: number; on?: number; len?: number; s?: number}> = ({t, on = 1, len = 260, s = 1}) => {
  const sw = Math.sin(t * 0.045) * 4;
  return (
    <g transform={`scale(${s}) rotate(${sw})`}>
      <path d={`M 0 0 L 0 ${len}`} stroke="#2A2D35" strokeWidth={4} />
      <g transform={`translate(0,${len})`}>
        {on > 0 && <YGlow r={210} op={0.55 * on} y={34} />}
        <rect x={-15} y={-6} width={30} height={26} rx={4} fill="#3A3E48" stroke={OUT} strokeWidth={3} />
        <path d="M -24 22 C -40 44 -30 74 0 78 C 30 74 40 44 24 22 Z" fill={on > 0.05 ? '#FFE27A' : '#6B6F78'} stroke={OUT} strokeWidth={4} opacity={0.4 + 0.6 * Math.max(on, 0.3)} />
        {on > 0.05 && <path d="M -8 34 L -4 54 L 4 40 L 8 54" stroke="#E0A21F" strokeWidth={3} fill="none" />}
      </g>
    </g>
  );
};
// nakas + HP tergeletak (charging = menyala kuning + label "HP")
export const NightstandTh: React.FC<{t: number; phone?: 'charge' | 'adult' | 'none'; label?: boolean}> = ({t, phone = 'charge', label = true}) => (
  <g>
    <rect x={-110} y={-190} width={220} height={190} rx={8} fill="#6A4A34" stroke={OUT} strokeWidth={4} />
    <rect x={-96} y={-170} width={192} height={70} rx={5} fill="#7C5940" stroke={OUT} strokeWidth={3} />
    <rect x={-20} y={-140} width={40} height={10} rx={4} fill="#3A2A1E" />
    <rect x={-120} y={-204} width={240} height={20} rx={6} fill="#8A6446" stroke={OUT} strokeWidth={4} />
    {phone !== 'none' && (
      <g>
        <path d="M 100 -204 C 140 -200 130 -120 160 -60" stroke="#E8ECF2" strokeWidth={4} fill="none" />
        <g transform="translate(20,-214) rotate(90) scale(1,0.5)"><PhoneTh t={t} w={64} mode={phone} glow={1.2} /></g>
        {label && <PropTag x={20} y={-262} text="HP" />}
      </g>
    )}
  </g>
);
// jejak kaki aus di lantai (dari kasur ke nakas), menyala kuning berurutan (k = progres jalan)
export const WornPathTh: React.FC<{t: number; k?: number; len?: number; n?: number}> = ({t, k = 1, len = 640, n = 9}) => (
  <g>
    <path d={`M 0 0 Q ${len / 2} 30 ${len} 0`} stroke="#000" strokeWidth={70} opacity={0.18} fill="none" strokeLinecap="round" />
    {Array.from({length: n}, (_, i) => {
      const u = i / (n - 1), x = u * len, y = Math.sin(u * Math.PI) * 15 + (i % 2 ? -16 : 16);
      const lit = cl((k * (n + 2) - i) / 2), pulse = 0.55 + 0.45 * Math.sin(t * 0.2 - i);
      return (
        <g key={i} transform={`translate(${x},${y}) rotate(${-90 + 6})`}>
          <ellipse cx={0} cy={0} rx={13} ry={26} fill="#1A1410" opacity={0.45} />
          <ellipse cx={0} cy={0} rx={13} ry={26} fill={YEL} opacity={0.8 * lit * pulse} />
          {[[-8, -32], [-1, -36], [6, -33], [11, -27]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={4} fill={lit > 0.3 ? YEL : '#1A1410'} opacity={0.5} />)}
        </g>
      );
    })}
  </g>
);
// lemari kayu 2 pintu: open = pintu kanan terbuka 0..1, shake = getaran (HP bergetar di dalam), leak = cahaya pink bocor di celah
export const WardrobeTh: React.FC<{t: number; open?: number; shake?: number; leak?: number; slam?: number}> = ({t, open = 0, shake = 0, leak = 0, slam = 0}) => {
  const jx = shake * Math.sin(t * 2.3) * 5, jr = shake * Math.sin(t * 1.7) * 1.2;
  const o = sm(open);
  return (
    <g transform={`translate(${jx},0) rotate(${jr},0,0)`}>
      {leak > 0 && <YGlow r={200} op={0.4 * leak * (0.7 + 0.3 * Math.sin(t * 0.9))} color="#FF5FA2" y={-300} />}
      <rect x={-160} y={-560} width={320} height={560} rx={8} fill="#7A5638" stroke={OUT} strokeWidth={5} />
      <rect x={-170} y={-580} width={340} height={28} rx={6} fill="#8E6644" stroke={OUT} strokeWidth={4} />
      {o > 0 && <rect x={0} y={-540} width={146} height={520} fill="#1A1210" />}
      <rect x={-146} y={-540} width={142} height={520} rx={5} fill="#86603F" stroke={OUT} strokeWidth={3} />
      <g transform={`translate(4,0) scale(${1 - o * 1.6},1)`}>
        <rect x={0} y={-540} width={142} height={520} rx={5} fill={o > 0.6 ? '#6A4A30' : '#86603F'} stroke={OUT} strokeWidth={3} />
        <rect x={14} y={-300} width={8} height={60} rx={4} fill="#E8C27A" />
      </g>
      <rect x={-22} y={-300} width={8} height={60} rx={4} fill="#E8C27A" />
      {leak > 0 && <rect x={-3} y={-540} width={6} height={520} fill="#FF7FB6" opacity={leak * (0.6 + 0.4 * Math.sin(t * 1.3))} />}
      {shake > 0 && [-1, 1].map((sd) => [0, 1, 2].map((i) => <path key={`${sd}${i}`} d={`M ${sd * (180 + i * 18)} ${-420 + i * 90} l ${sd * 26} ${-12}`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.3 + 0.5 * Math.abs(Math.sin(t * 0.8 + i))} />))}
      {slam > 0 && slam < 1 && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${-200 + i * 130} -600 l ${-10 + i * 7} -40`} stroke={YEL} strokeWidth={6} strokeLinecap="round" opacity={1 - slam} />)}
    </g>
  );
};

/* ---------------- HARI 7: lapangan basket ---------------- */
// rangka 7 lampu sorot di tiang tinggi, menyala satu per satu (k), sorot kerucut ke lapangan
export const FloodlightRowTh: React.FC<{t: number; k: number; n?: number; w?: number}> = ({t, k, n = 7, w = 640}) => (
  <g>
    <rect x={-8} y={0} width={16} height={520} fill="#5A606C" stroke={OUT} strokeWidth={3} />
    <rect x={-w / 2} y={-10} width={w} height={20} rx={6} fill="#4A505C" stroke={OUT} strokeWidth={3} />
    {Array.from({length: n}, (_, i) => {
      const x = -w / 2 + 40 + (i * (w - 80)) / (n - 1);
      const on = cl(k * n - i), flash = on > 0 && on < 1 ? 1 - on : 0;
      return (
        <g key={i} transform={`translate(${x},-14)`}>
          {on > 0 && <path d={`M -26 -10 L -120 ${700} L 120 ${700} L 26 -10 Z`} fill="#FFF2C0" opacity={0.06 * on} />}
          {on > 0 && <YGlow r={70 + flash * 60} op={0.7 * on} color="#FFF4C8" y={-30} />}
          <rect x={-30} y={-62} width={60} height={50} rx={6} fill={on > 0.5 ? '#FFF6D8' : '#3A3E48'} stroke={OUT} strokeWidth={4} />
          {[-15, 0, 15].map((d) => <rect key={d} x={d - 5} y={-56} width={10} height={38} rx={3} fill={on > 0.5 ? '#FFE27A' : '#2A2D35'} opacity={0.9} />)}
        </g>
      );
    })}
  </g>
);
// ring basket bertiang (papan + ring menyala saat hot)
export const HoopPoleTh: React.FC<{t: number; hot?: number; s?: number}> = ({t, hot = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M 120 0 L 120 -600 Q 120 -640 80 -640 L 40 -640" stroke="#4A505C" strokeWidth={22} fill="none" strokeLinecap="round" />
    <rect x={-150} y={-760} width={200} height={140} rx={8} fill="#EEF1F6" opacity={0.92} stroke={OUT} strokeWidth={5} />
    <rect x={-96} y={-716} width={84} height={62} fill="none" stroke="#E8343E" strokeWidth={6} />
    {hot > 0 && <YGlow r={180} op={0.65 * hot} color="#FFB03A" x={-60} y={-600} />}
    <ellipse cx={-60} cy={-604} rx={74} ry={14} fill="none" stroke={hot > 0.3 ? YEL : '#E8602A'} strokeWidth={9} />
    {Array.from({length: 8}, (_, i) => { const x0 = -128 + i * 19.5, sw = Math.sin(t * 0.25 + i) * 3 + hot * Math.sin(t * 1.3 + i) * 9; return <path key={i} d={`M ${x0} -598 L ${x0 + 14 + sw} -520 M ${x0 + 19} -598 L ${x0 + 5 + sw} -520`} stroke="#F2F4F8" strokeWidth={3} opacity={0.85} />; })}
  </g>
);
// shot clock / papan angka merah menyala: nilai (100..145) + "%"
const SEG: Record<string, number[]> = {'0': [1, 1, 1, 1, 1, 1, 0], '1': [0, 1, 1, 0, 0, 0, 0], '2': [1, 1, 0, 1, 1, 0, 1], '3': [1, 1, 1, 1, 0, 0, 1], '4': [0, 1, 1, 0, 0, 1, 1],
  '5': [1, 0, 1, 1, 0, 1, 1], '6': [1, 0, 1, 1, 1, 1, 1], '7': [1, 1, 1, 0, 0, 0, 0], '8': [1, 1, 1, 1, 1, 1, 1], '9': [1, 1, 1, 1, 0, 1, 1]};
export const SevenSeg: React.FC<{d: string; h?: number; color?: string}> = ({d, h = 110, color = '#FF3B3B'}) => {
  const w = h * 0.55, th = h * 0.11, s = SEG[d] ?? SEG['8'];
  const segs = [[th / 2, 0, w - th, th], [w - th, th / 2, th, h / 2 - th], [w - th, h / 2 + th / 2, th, h / 2 - th], [th / 2, h - th, w - th, th], [0, h / 2 + th / 2, th, h / 2 - th], [0, th / 2, th, h / 2 - th], [th / 2, h / 2 - th / 2, w - th, th]];
  return <g>{segs.map(([x, y, ww, hh], i) => <rect key={i} x={x} y={y} width={ww} height={hh} rx={th / 2} fill={color} opacity={s[i] ? 1 : 0.08} />)}</g>;
};
export const ShotClockTh: React.FC<{t: number; val: number; hot?: number}> = ({t, val, hot = 1}) => {
  const ds = String(Math.round(val)).padStart(3, ' ').split('');
  return (
    <g>
      <rect x={-12} y={10} width={24} height={240} fill="#4A505C" />
      <YGlow r={260} op={0.35 * hot} color="#FF3B3B" y={-80} />
      <rect x={-250} y={-200} width={500} height={220} rx={16} fill="#121318" stroke="#3A3E48" strokeWidth={8} />
      <g transform="translate(-200,-160)">{ds.map((d, i) => d === ' ' ? null : <g key={i} transform={`translate(${i * 90},0)`}><SevenSeg d={d} h={140} /></g>)}</g>
      <text x={150} y={-40} fontFamily={MONO} fontWeight={800} fontSize={90} fill="#FF3B3B">%</text>
      <PropTag x={0} y={-218} text="TESTOSTERON" />
    </g>
  );
};

/* ---------------- MINGGU 2: laundry koin ---------------- */
// mesin cuci koin front-load: spin = kecepatan drum, bar = LED panel (0..1), lcd = teks layar, rinse = busa, reflect = pantulan wajah datar
export const WasherTh: React.FC<{t: number; spin?: number; bar?: number; lcd?: string; rinse?: number; reflect?: number; fade18?: number; glow?: boolean; s?: number}> = ({
  t, spin = 1, bar = 0.8, lcd = '28:00', rinse = 0, reflect = 0, fade18 = 0, glow = false, s = 1,
}) => {
  const a = t * 0.18 * spin;
  return (
    <g transform={`scale(${s})`}>
      {glow && <YGlow r={260} op={0.45} y={-240} />}
      <rect x={-150} y={-440} width={300} height={440} rx={18} fill="#D9DEE6" stroke={OUT} strokeWidth={5} />
      <rect x={-150} y={-440} width={300} height={92} rx={18} fill="#BFC6D0" stroke={OUT} strokeWidth={4} />
      <rect x={-130} y={-424} width={120} height={46} rx={6} fill="#0E1A14" stroke={OUT} strokeWidth={3} />
      <text x={-70} y={-392} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill="#5BE37A">{lcd}</text>
      {Array.from({length: 6}, (_, i) => <rect key={i} x={10 + i * 20} y={-416} width={14} height={30} rx={3} fill={i < Math.round(bar * 6) ? (i < 2 ? '#FF4B4B' : i < 4 ? YEL : '#5BE37A') : '#56606C'} />)}
      <circle cx={0} cy={-190} r={118} fill="#8E97A4" stroke={OUT} strokeWidth={5} />
      <circle cx={0} cy={-190} r={96} fill="#26323E" stroke="#5F6A78" strokeWidth={6} />
      <g transform={`translate(0,-190) rotate(${(a * 180) / Math.PI})`}>
        <path d="M -70 10 Q -30 -60 30 -40 Q 70 -10 40 40 Q 0 70 -40 40 Z" fill="#4E7EA8" opacity={0.85} />
        <path d="M -40 -40 Q 0 -10 50 20" stroke="#E8ECF2" strokeWidth={14} strokeLinecap="round" opacity={0.6} fill="none" />
        <circle cx={-30} cy={30} r={22} fill="#C8693E" opacity={0.8} />
      </g>
      {fade18 > 0 && <g transform={`translate(0,-190) scale(0.55) rotate(${a * 30})`} opacity={1 - fade18}><Censor18Th w={110} h={110} t={t} /></g>}
      {rinse > 0 && Array.from({length: 18}, (_, i) => {
        const ph = ((t / 50) + rnd(i)) % 1;
        return <circle key={i} cx={(rnd(i + 3) - 0.5) * 150} cy={-190 + 70 - ph * 150} r={8 + rnd(i + 7) * 14} fill="#FFFFFF" opacity={rinse * 0.7 * Math.sin(ph * Math.PI)} />;
      })}
      {reflect > 0 && (
        <g transform="translate(0,-190)" opacity={0.42 * reflect}>
          <ellipse cx={0} cy={0} rx={56} ry={66} fill="#F2C9A8" />
          <rect x={-26} y={-12} width={12} height={8} rx={3} fill="#1A1A20" /><rect x={14} y={-12} width={12} height={8} rx={3} fill="#1A1A20" />
          <rect x={-18} y={24} width={36} height={5} rx={2} fill="#1A1A20" />
          <path d="M -56 -30 Q 0 -90 56 -30 Q 40 -60 0 -62 Q -40 -60 -56 -30 Z" fill="#1A1A20" />
        </g>
      )}
      <path d="M -70 -250 Q -40 -280 -10 -280" stroke="#FFFFFF" strokeWidth={8} opacity={0.35} strokeLinecap="round" fill="none" />
      <rect x={100} y={-330} width={30} height={46} rx={6} fill="#9AA1AE" stroke={OUT} strokeWidth={3} />
      <rect x={110} y={-322} width={10} height={24} rx={3} fill="#2A2D35" />
    </g>
  );
};
// rak jemuran dengan kaos melorot (droop 0..1)
export const DryingRackTh: React.FC<{t: number; droop?: number}> = ({t, droop = 1}) => {
  const d = sm(droop), sw = Math.sin(t * 0.06) * 3;
  return (
    <g>
      <path d="M -120 0 L -60 -300 L 60 -300 L 120 0 M -100 -100 L 100 -100" stroke="#AEB4BE" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M -70 -300 L 70 -300" stroke="#C9CED8" strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(0,-300) rotate(${sw})`}>
        <path d={`M -70 0 L 70 0 L ${80 - d * 20} ${50 + d * 30} L ${50 - d * 10} ${40 + d * 40} L ${50 - d * 6} ${170 + d * 60} L ${-50 + d * 6} ${170 + d * 60} L ${-50 + d * 10} ${40 + d * 40} L ${-80 + d * 20} ${50 + d * 30} Z`}
          fill="#7FA6D8" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M -20 0 Q 0 ${16 + d * 10} 20 0`} stroke={OUT} strokeWidth={3} fill="none" />
      </g>
    </g>
  );
};
// printer struk kecil mengeluarkan struk "MINGGU 2" dengan grafik garis lurus datar (k = panjang struk)
export const ReceiptPrinterTh: React.FC<{t: number; k: number}> = ({t, k}) => {
  const L = 40 + sm(k) * 230, jit = k < 1 ? Math.sin(t * 3) * 1.5 : 0;
  return (
    <g>
      <g transform={`translate(${jit},0)`}>
        <rect x={-110} y={-130} width={220} height={130} rx={18} fill="#2E323C" stroke={OUT} strokeWidth={5} />
        <rect x={-80} y={-134} width={160} height={14} rx={5} fill="#0E1015" />
        <circle cx={80} cy={-40} r={9} fill={k < 1 ? '#5BE37A' : '#3A3E48'} />
      </g>
      <g transform={`translate(0,-128)`}>
        <path d={`M -70 0 L 70 0 L 70 ${-L} L 60 ${-L - 8} L 50 ${-L} L 40 ${-L - 8} L 30 ${-L} L 20 ${-L - 8} L 10 ${-L} L 0 ${-L - 8} L -10 ${-L} L -20 ${-L - 8} L -30 ${-L} L -40 ${-L - 8} L -50 ${-L} L -60 ${-L - 8} L -70 ${-L} Z`} fill="#FBFAF4" stroke="#C9C2B4" strokeWidth={2} />
        <g transform={`translate(0,${-L + 20})`}>
          {L > 120 && <text y={10} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={18} fill="#2A2F3A">MINGGU 2</text>}
          {L > 160 && <g><path d="M -54 40 L -54 110 L 56 110" stroke="#8A919E" strokeWidth={2} fill="none" /><path d={`M -54 76 L ${-54 + 110 * cl((L - 160) / 70)} 76`} stroke="#E8343E" strokeWidth={4} /></g>}
          {L > 230 && <text y={140} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={14} fill="#5B6270">MOOD: DATAR</text>}
        </g>
      </g>
    </g>
  );
};
// layar LCD mesin cuci close-up: program "RESET DOPAMIN", indikator geser OVERLOAD -> NORMAL (k)
export const WasherLcdTh: React.FC<{t: number; k: number}> = ({t, k}) => {
  const p = sm(k), blink = Math.sin(t * 0.5) > 0;
  return (
    <g>
      <YGlow r={340} op={0.32} color="#5BE37A" />
      <rect x={-300} y={-170} width={600} height={340} rx={30} fill="#BFC6D0" stroke={OUT} strokeWidth={6} />
      <rect x={-260} y={-136} width={520} height={190} rx={14} fill="#0B1A12" stroke={OUT} strokeWidth={4} />
      <text x={0} y={-82} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={40} fill="#5BE37A">RESET DOPAMIN</text>
      <rect x={-210} y={-40} width={420} height={22} rx={11} fill="#183024" />
      <rect x={-210} y={-40} width={140} height={22} rx={11} fill="#FF4B4B" opacity={0.45} />
      <rect x={70} y={-40} width={140} height={22} rx={11} fill="#5BE37A" opacity={0.45} />
      <circle cx={lerp(-180, 180, p)} cy={-29} r={20} fill="#FFFFFF" stroke={OUT} strokeWidth={3} />
      <text x={-180} y={30} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={22} fill={p < 0.5 && blink ? '#FF4B4B' : '#3A6A4A'}>OVERLOAD</text>
      <text x={180} y={30} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={22} fill={p > 0.9 ? '#5BE37A' : '#3A6A4A'}>NORMAL</text>
      {[-180, -60, 60, 180].map((x, i) => <circle key={x} cx={x} cy={112} r={26} fill={i === 1 ? YEL : '#E2E6EC'} stroke={OUT} strokeWidth={4} />)}
    </g>
  );
};

/* ---------------- CTA ---------------- */
// kerucut spotlight amber dari atas (on 0..1)
export const SpotlightTh: React.FC<{t: number; on?: number; h?: number; w?: number; color?: string}> = ({t, on = 1, h = 900, w = 520, color = '#FFC46A'}) => (
  <g opacity={on}>
    <path d={`M -40 0 L ${-w / 2} ${h} L ${w / 2} ${h} L 40 0 Z`} fill={color} opacity={0.13 + 0.02 * Math.sin(t * 0.1)} />
    <path d={`M -24 0 L ${-w / 4} ${h} L ${w / 4} ${h} L 24 0 Z`} fill={color} opacity={0.1} />
    <ellipse cx={0} cy={h} rx={w / 2} ry={46} fill={color} opacity={0.3} />
    {Array.from({length: 10}, (_, i) => { const ph = ((t / 90) + rnd(i)) % 1; return <circle key={i} cx={(rnd(i + 4) - 0.5) * w * 0.6 * (0.3 + ph)} cy={h * (1 - ph)} r={2 + rnd(i) * 3} fill="#FFE7A6" opacity={0.6 * Math.sin(ph * Math.PI)} />; })}
    <rect x={-50} y={-30} width={100} height={40} rx={10} fill="#2A2D35" stroke={OUT} strokeWidth={4} />
  </g>
);
// panel kabel berbentuk profil kepala: kabel kusut dicabut & dicolok ulang satu per satu (k), tiap colokan menyala amber
export const HeadPatchPanelTh: React.FC<{t: number; k: number; years?: number}> = ({t, k, years = 5}) => {
  const jacks = Array.from({length: 12}, (_, i) => ({x: -150 + (i % 4) * 90, y: -360 + Math.floor(i / 4) * 100}));
  return (
    <g>
      <path d="M -220 0 L -220 -300 C -220 -470 -100 -540 30 -530 C 170 -520 250 -420 250 -300 L 290 -230 L 250 -200 L 260 -130 C 260 -90 230 -80 190 -80 L 190 0 Z" fill="#2A2E38" stroke="#5A606C" strokeWidth={6} />
      {jacks.map((j, i) => {
        const on = cl(k * 12 - i);
        return (
          <g key={i}>
            {on > 0 && <YGlow r={40} op={0.6 * on} color="#FFB23F" x={j.x} y={j.y} />}
            <circle cx={j.x} cy={j.y} r={17} fill="#0E1015" stroke={on > 0.5 ? '#FFB23F' : '#5A606C'} strokeWidth={4} />
            {on > 0.5
              ? <path d={`M ${j.x} ${j.y} C ${j.x + 20} ${j.y + 60} ${jacks[(i + 5) % 12].x - 20} ${jacks[(i + 5) % 12].y - 40} ${jacks[(i + 5) % 12].x} ${jacks[(i + 5) % 12].y}`} stroke="#FFB23F" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.9} />
              : <path d={`M ${j.x} ${j.y} C ${j.x + 60 * Math.sin(i + t * 0.05)} ${j.y + 80} ${j.x - 50} ${j.y + 120} ${j.x + 30 * Math.cos(i)} ${j.y + 170}`} stroke={['#8A4A5A', '#4A6A8A', '#6A6A4A'][i % 3]} strokeWidth={6} fill="none" opacity={0.7} />}
          </g>
        );
      })}
      <g transform="translate(-170,-580)">
        <rect x={-10} y={-36} width={300} height={52} rx={10} fill="#111318" stroke="#FFB23F" strokeWidth={3} />
        <text x={140} y={-2} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill="#FFB23F">TAHUN ADIKSI: {years}</text>
      </g>
    </g>
  );
};

/* ---------------- MINGGU 3-4: rooftop ---------------- */
// dua tombol besar di konsol: SCROLL (redup) vs LARI PAGI (menyala); k > 0,5 = LARI PAGI ditekan
export const ChoiceButtonsTh: React.FC<{t: number; k: number}> = ({t, k}) => {
  const pr = sm((k - 0.5) / 0.08) * (1 - sm((k - 0.7) / 0.1)) ;
  const btn = (x: number, lit: boolean, label: string, p: number) => (
    <g transform={`translate(${x},0)`}>
      {lit && <YGlow r={150} op={0.5 + 0.1 * Math.sin(t * 0.2) + 0.3 * p} y={-150} />}
      <ellipse cx={0} cy={-150} rx={110} ry={34} fill="#3B4250" stroke={OUT} strokeWidth={4} />
      <g transform={`translate(0,${p * 16})`}>
        <path d="M -82 -164 L -82 -190 A 82 26 0 0 1 82 -190 L 82 -164 A 82 26 0 0 1 -82 -164 Z" fill={lit ? '#E8B21F' : '#4A505C'} stroke={OUT} strokeWidth={4} />
        <ellipse cx={0} cy={-190} rx={82} ry={26} fill={lit ? YEL : '#646A76'} stroke={OUT} strokeWidth={4} />
      </g>
      <PropTag x={0} y={-60} text={label} s={1.2} />
    </g>
  );
  return (
    <g>
      <path d="M -330 -150 L 330 -150 L 360 0 L -360 0 Z" fill="#2E3440" stroke={OUT} strokeWidth={5} />
      {btn(-170, false, 'SCROLL', 0)}
      {btn(170, true, 'LARI PAGI', pr)}
    </g>
  );
};
// kandang besi: pintu (kanan) berayun terbuka (open 0..1), cahaya pagi dari luar
export const IronCageTh: React.FC<{t: number; open: number; w?: number; h?: number}> = ({t, open, w = 420, h = 560}) => {
  const o = sm(open);
  return (
    <g>
      <rect x={-w / 2} y={-h} width={w} height={h} fill="#000" opacity={0.25} />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-w / 2 + i * (w / 8) - 6} y={-h} width={12} height={h} rx={5} fill="#5A606C" stroke={OUT} strokeWidth={2} />)}
      <rect x={-w / 2 - 14} y={-h - 20} width={w + 28} height={26} rx={6} fill="#6A707C" stroke={OUT} strokeWidth={3} />
      <rect x={-w / 2 - 14} y={-10} width={w + 28} height={20} rx={6} fill="#6A707C" stroke={OUT} strokeWidth={3} />
      {o > 0 && <YGlow r={300} op={0.4 * o} color="#FFE7A6" x={w / 2 + 75} y={-h / 2} />}
      <rect x={w / 2 + 146} y={-h - 20} width={14} height={h + 20} rx={5} fill="#6A707C" stroke={OUT} strokeWidth={3} />
      <g transform={`translate(${w / 2 + 150},0) scale(${1 - o * 1.75},1)`}>
        <rect x={-150} y={-h + 10} width={150} height={h - 20} fill="none" stroke="#7A808C" strokeWidth={10} />
        {[0, 1, 2].map((i) => <rect key={i} x={-120 + i * 45} y={-h + 10} width={10} height={h - 20} fill="#7A808C" />)}
        <rect x={-144} y={-h / 2 - 20} width={24} height={40} rx={5} fill="#C9A15A" stroke={OUT} strokeWidth={3} />
      </g>
    </g>
  );
};
// anjing merah besar "OTAK TENGAH": sit 0 berdiri gelisah -> 1 duduk patuh, ekor bergoyang
export const RedDogTh: React.FC<{t: number; sit: number}> = ({t, sit}) => {
  const s = sm(sit), wag = Math.sin(t * (0.6 - s * 0.3)) * (20 - s * 8), pant = Math.sin(t * 0.5) * 3;
  const hip = lerp(-200, -110, s);
  return (
    <g>
      <PropTag x={-20} y={-430} text="OTAK TENGAH" s={1.2} />
      <path d={`M 150 ${hip + 10} Q ${200 + wag} ${hip - 80} ${190 + wag * 1.4} ${hip - 140}`} stroke="#C8343A" strokeWidth={24} strokeLinecap="round" fill="none" />
      {s < 0.5 && <path d={`M 120 ${hip} L 120 ${hip + 60 * (1 - s)} L 120 -6`} stroke="#B82E34" strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
      <path d={`M -110 -190 L -110 -6`} stroke="#B82E34" strokeWidth={34} strokeLinecap="round" />
      <path d={`M -60 -190 L -60 -6`} stroke="#D8424A" strokeWidth={34} strokeLinecap="round" />
      <path d={`M -150 -280 C -150 -330 ${170} ${hip - 120} 170 ${hip - 30} C 170 ${hip + 50} 120 ${hip + 60} 60 ${hip + 40} C -40 -150 -150 -180 -150 -280 Z`} fill="#E04A50" stroke={OUT} strokeWidth={5} />
      {s > 0.3 && <g opacity={s}><ellipse cx={120} cy={hip + 50} rx={70} ry={56} fill="#E04A50" stroke={OUT} strokeWidth={5} /><path d={`M 80 -8 L 170 -8`} stroke="#D8424A" strokeWidth={30} strokeLinecap="round" /></g>}
      <g transform={`translate(-150,${-310 - s * 10})`}>
        <ellipse cx={0} cy={0} rx={86} ry={74} fill="#E04A50" stroke={OUT} strokeWidth={5} />
        <path d="M -60 -40 Q -110 -60 -96 30 Q -70 10 -50 -20 Z M 50 -50 Q 90 -90 96 0 Q 70 -10 40 -30 Z" fill="#A8282E" stroke={OUT} strokeWidth={4} />
        <ellipse cx={-50} cy={30} rx={50} ry={34} fill="#F07A7E" stroke={OUT} strokeWidth={4} />
        <ellipse cx={-80} cy={14} rx={16} ry={12} fill="#1A1A20" />
        <circle cx={-14} cy={-14} r={11} fill="#1A1A20" /><circle cx={30} cy={-14} r={11} fill="#1A1A20" />
        {s < 0.7 ? <path d={`M -70 50 Q -50 ${66 + pant} -30 50 L -40 ${86 + pant} Q -54 ${92 + pant} -58 ${80 + pant} Z`} fill="#FF8FA6" stroke={OUT} strokeWidth={3} /> : <path d="M -66 52 Q -50 60 -34 52" stroke={OUT} strokeWidth={4} fill="none" />}
      </g>
      <rect x={-210} y={-262} width={120} height={20} rx={8} fill={YEL} stroke={OUT} strokeWidth={3} />
    </g>
  );
};
// tiang bendera tertinggi: bendera emas "PFC" naik ke puncak (k), berkibar
export const FlagPoleTh: React.FC<{t: number; k: number; h?: number}> = ({t, k, h = 760}) => {
  const y = lerp(-140, -h + 20, sm(k)), w1 = Math.sin(t * 0.35) * 14, w2 = Math.sin(t * 0.35 + 1.4) * 14;
  return (
    <g>
      <rect x={-9} y={-h} width={18} height={h} rx={6} fill="#C9CED8" stroke={OUT} strokeWidth={3} />
      <circle cx={0} cy={-h - 12} r={16} fill={YEL} stroke={OUT} strokeWidth={3} />
      <path d={`M 22 ${-h} L 22 0`} stroke="#E7DCC6" strokeWidth={3} />
      <g transform={`translate(10,${y})`}>
        {k > 0.85 && <YGlow r={170} op={0.5} x={110} y={60} />}
        <path d={`M 0 0 C 70 ${w1} 140 ${-w1} 220 ${w2} L 220 ${130 + w2} C 140 ${130 - w1} 70 ${130 + w1} 0 130 Z`} fill="#F2C230" stroke={OUT} strokeWidth={4} />
        <text x={110} y={86 + w1 * 0.3} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={60} fill="#5A3A08">PFC</text>
      </g>
    </g>
  );
};

/* ---------------- 66 HARI: pantai ---------------- */
// ombak berlapis di garis air (ke kanan = laut)
export const SeaWavesTh: React.FC<{t: number; w?: number}> = ({t, w = 1400}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const ph = t * (0.04 + i * 0.01) + i, y = -i * 22;
      let d = `M ${-w / 2} ${y}`;
      for (let x = -w / 2; x <= w / 2; x += 40) d += ` Q ${x + 20} ${y - 14 * Math.sin(ph + x * 0.01)} ${x + 40} ${y}`;
      return <path key={i} d={`${d} L ${w / 2} ${y + 60} L ${-w / 2} ${y + 60} Z`} fill={['#7FC8E0', '#5AAED0', '#3E8FB8'][i]} opacity={0.9 - i * 0.15} />;
    })}
    <path d={`M ${-w / 2} 6 Q 0 ${-6 + Math.sin(t * 0.05) * 8} ${w / 2} 6`} stroke="#FFFFFF" strokeWidth={8} opacity={0.7} fill="none" />
  </g>
);
// jejak kaki bernomor di pasir basah 1 -> 66 (k = berapa yang sudah tampak), makin dalam; ombak menjilat tapi jejak tetap
export const SandFootprintsTh: React.FC<{t: number; k: number; len?: number}> = ({t, k, len = 900}) => {
  const n = 12, shown = k * n;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const u = i / (n - 1), x = -len / 2 + u * len, y = (i % 2 ? -14 : 14);
        const num = Math.round(1 + u * 65), on = cl(shown - i), depth = 0.3 + u * 0.7;
        const wet = 0.5 + 0.5 * Math.sin(t * 0.05 - i * 0.6);
        return (
          <g key={i} opacity={on}>
            <g transform={`translate(${x},${y}) rotate(-90)`}>
              <ellipse cx={0} cy={0} rx={18 + depth * 5} ry={34 + depth * 5} fill="#4E3420" opacity={0.5 + depth * 0.45} />
              <ellipse cx={0} cy={2} rx={10} ry={22} fill="#9FD8FF" opacity={0.25 * wet} />
              {[[-9, -34], [-2, -38], [5, -35], [11, -29]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={6} fill="#4E3420" opacity={0.5 + depth * 0.45} />)}
            </g>
            {(i % 3 === 0 || i === n - 1) && <text x={x} y={y - 46} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={i === n - 1 ? 40 : 26}
              fill={i === n - 1 ? YEL : '#FFFFFF'} stroke="#3A2A18" strokeWidth={5} paintOrder="stroke">{num}</text>}
          </g>
        );
      })}
    </g>
  );
};
// bendera kecil "30" tertancap di pasir
export const SandFlag30Th: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const w = Math.sin(t * 0.4) * 8;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={2} rx={40} ry={8} fill="#7A5A3A" opacity={0.4} />
      <rect x={-4} y={-240} width={8} height={240} rx={3} fill="#E8E2D0" stroke={OUT} strokeWidth={2} />
      <path d={`M 4 -236 C 50 ${-240 + w} 80 ${-230 - w} 120 ${-232 + w} L 120 ${-160 + w} C 80 ${-158 - w} 50 ${-168 + w} 4 -164 Z`} fill="#E8343E" stroke={OUT} strokeWidth={3} />
      <text x={60} y={-184 + w * 0.3} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill="#FFFFFF">30</text>
    </g>
  );
};
