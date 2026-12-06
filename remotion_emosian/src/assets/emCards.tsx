// KARTU / MOCKUP BARU video "suami emosian" (gaya ref-2: rapi, melayang sedikit miring, bayangan lembut, efek ditempel/difoto).
// Bingkai BARU `PinCard`: kertas/kaca dengan sudut kanan-bawah terlipat, paku pin bulat di atas, tab label outline teal di kiri atas.
// Semua selalu bergerak (t = frame), k = progres aksi 0..1 dari scene.
import React from 'react';
import {useSid} from '../components/Phone';
import {HandsetEm, EmMode, Censor18} from './HandsetEm';

const F = 'Poppins';
const MONO = "'Courier New', monospace";
const cl = (v: number) => Math.max(0, Math.min(1, v));
const sm = (v: number) => { const x = cl(v); return x * x * (3 - 2 * x); };
const lin = (v: number, a: number, b: number) => cl((v - a) / (b - a));
const TEAL = '#2FD8C4';

/* ---------- bingkai kartu BARU ---------- */
export type PinVariant = 'paper' | 'night' | 'steel';
const PV: Record<PinVariant, {bg: string; edge: string; fold: string}> = {
  paper: {bg: '#F7F3EA', edge: '#E0D8C8', fold: '#DCD2BE'},
  night: {bg: '#141A26', edge: '#2A3448', fold: '#222B3C'},
  steel: {bg: '#1E2228', edge: '#3A414C', fold: '#2E343C'},
};
export const PinCard: React.FC<{w: number; h: number; t: number; tilt?: number; variant?: PinVariant; tab?: string; pin?: string; float?: number; children?: React.ReactNode}> = ({
  w, h, t, tilt = -3, variant = 'paper', tab, pin = '#E8343E', float = 1, children,
}) => {
  const id = useSid('pc');
  const V = PV[variant], fy = Math.sin(t * 0.045) * 7 * float, fr = Math.sin(t * 0.029) * 0.8 * float, fd = 46;
  return (
    <g transform={`translate(0,${fy}) rotate(${tilt + fr})`}>
      <defs>
        <filter id={`${id}s`} x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation={24} /></filter>
        <clipPath id={`${id}c`}><path d={`M ${-w / 2} ${-h / 2 + 14} Q ${-w / 2} ${-h / 2} ${-w / 2 + 14} ${-h / 2} L ${w / 2 - 14} ${-h / 2} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 14} L ${w / 2} ${h / 2 - fd} L ${w / 2 - fd} ${h / 2} L ${-w / 2 + 14} ${h / 2} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 14} Z`} /></clipPath>
      </defs>
      <rect x={-w / 2 + 14} y={-h / 2 + 30} width={w} height={h} rx={14} fill="#000" opacity={0.55} filter={`url(#${id}s)`} />
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={V.bg} />
        {children}
      </g>
      <path d={`M ${w / 2} ${h / 2 - fd} L ${w / 2 - fd} ${h / 2} L ${w / 2 - fd + 6} ${h / 2 - fd + 6} Z`} fill={V.fold} />
      <path d={`M ${-w / 2 + 14} ${-h / 2} L ${w / 2 - 14} ${-h / 2}`} stroke={V.edge} strokeWidth={3} />
      {tab && (
        <g transform={`translate(${-w / 2 + 22},${-h / 2 + 22})`}>
          <rect x={0} y={0} width={tab.length * 13 + 30} height={38} rx={8} fill={variant === 'paper' ? '#FFFFFF' : '#0B1018'} stroke={TEAL} strokeWidth={3} />
          <text x={15} y={26} fontFamily={MONO} fontWeight={800} fontSize={18} fill={variant === 'paper' ? '#0E5A52' : TEAL} letterSpacing={1}>{tab}</text>
        </g>
      )}
      <g transform={`translate(0,${-h / 2 + 4})`}>
        <ellipse cx={4} cy={10} rx={14} ry={6} fill="#000" opacity={0.35} />
        <circle r={15} fill={pin} /><circle cx={-5} cy={-5} r={5} fill="#FFFFFF" opacity={0.55} />
      </g>
    </g>
  );
};

/* ---------- otak tampak samping BARU (frontal menghadap KANAN): korteks bergyri, serebelum kiri-bawah, batang otak ---------- */
const CORTEX = 'M -170 30 C -200 -40 -160 -120 -80 -140 C -20 -170 70 -160 130 -120 C 190 -80 200 0 170 50 C 150 90 90 96 40 90 C 10 120 -40 120 -70 96 C -110 100 -160 80 -170 30 Z';
export const BrainSideEm: React.FC<{t: number; fill?: string; line?: string; children?: React.ReactNode; pfcErode?: number; pfcDim?: number}> = ({t, fill = '#E8B4BE', line = '#B87A88', children, pfcErode = 0, pfcDim = 0}) => {
  const id = useSid('bs');
  return (
    <g>
      <defs><clipPath id={`${id}c`}><path d={CORTEX} /></clipPath></defs>
      <path d="M -20 80 Q -10 150 -30 200 L 10 200 Q 20 150 20 84 Z" fill="#C99098" />
      <path d="M -150 60 C -170 110 -100 140 -60 110 C -60 90 -100 70 -150 60 Z" fill="#D49AA4" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-140 + i * 18} ${80 + i * 10} q 30 10 60 0`} stroke={line} strokeWidth={3} fill="none" opacity={0.6} />)}
      <path d={CORTEX} fill={fill} />
      <g clipPath={`url(#${id}c)`}>
        {['M -150 -20 q 40 -30 80 0 q 30 30 70 0', 'M -120 -90 q 30 30 70 10 q 40 -20 60 20', 'M -40 -140 q -10 50 30 70 q 40 20 30 70', 'M 60 -140 q 20 40 -10 70 q -20 40 20 80',
          'M 100 -100 q 40 10 50 50', 'M -160 40 q 50 -10 100 20 q 40 20 90 0', 'M 20 0 q 40 -30 90 -10', 'M -90 60 q 30 -40 80 -30'].map((d, i) => (
          <path key={i} d={d} stroke={line} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />
        ))}
        {/* PFC (depan, kanan): redup / terkikis */}
        {pfcDim > 0 && <path d="M 80 -150 C 160 -130 220 -40 190 60 L 80 60 Z" fill="#2A2E3A" opacity={0.55 * pfcDim} />}
        {pfcErode > 0 && (
          <g>
            <path d={`M ${200 - pfcErode * 120} -170 C ${170 - pfcErode * 110} -100 ${200 - pfcErode * 130} -20 ${180 - pfcErode * 110} 100 L 260 100 L 260 -170 Z`} fill="#0E1016" />
            {Array.from({length: 10}).map((_, i) => {
              const ph = ((t / 24) + i / 10) % 1;
              return <circle key={i} cx={190 - pfcErode * 110 + ph * 60} cy={-100 + i * 18 + ph * 40} r={3 + (i % 3)} fill={fill} opacity={(1 - ph) * pfcErode} />;
            })}
          </g>
        )}
        {children}
      </g>
      <path d={CORTEX} fill="none" stroke={line} strokeWidth={4} />
    </g>
  );
};

/* B5 · kartu "ALASAN #n" ditempel di dinding */
export const AlasanCard: React.FC<{t: number; n: number; title?: string}> = ({t, n, title = 'KONTROL DIRI LUMPUH'}) => (
  <PinCard w={460} h={300} t={t} tilt={-4} tab="ALASAN">
    <text x={-180} y={60} fontFamily={F} fontWeight={800} fontSize={150} fill="#141820">#{n}</text>
    <rect x={40} y={-40} width={8} height={120} rx={4} fill={TEAL} />
    {title.split(' ').reduce<string[]>((a, w) => { const l = a[a.length - 1]; if (l && (l + ' ' + w).length <= 9) a[a.length - 1] = l + ' ' + w; else a.push(w); return a; }, [])
      .map((ln, i) => <text key={i} x={66} y={-4 + i * 38} fontFamily={F} fontWeight={800} fontSize={32} fill="#C0283A">{ln}</text>)}
  </PinCard>
);

/* mockup HP besar (layar HandsetEm) dengan bayangan + miring (B6 peta, B22 tombol +, B29 pesan, B45 brankas, B46 kunci) */
export const PhoneMock: React.FC<{t: number; mode: EmMode; k?: number; tilt?: number; s?: number}> = ({t, mode, k = 0, tilt = 4, s = 1}) => {
  const id = useSid('pm');
  return (
    <g transform={`translate(0,${Math.sin(t * 0.045) * 7}) rotate(${tilt + Math.sin(t * 0.03) * 0.8}) scale(${s})`}>
      <defs><filter id={`${id}s`} x="-40%" y="-30%" width="180%" height="160%"><feGaussianBlur stdDeviation={26} /></filter></defs>
      <rect x={-130} y={-250} width={290} height={560} rx={46} fill="#000" opacity={0.5} filter={`url(#${id}s)`} />
      <HandsetEm t={t} w={270} h={556} mode={mode} k={k} glow={0.55} />
    </g>
  );
};

/* B7 · counter "MALAM KE-" 1 -> 365 + HP 18+ kecil di sampingnya */
export const NightCounter: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const n = Math.max(1, Math.round(1 + 364 * sm(k)));
  return (
    <g>
      <g transform="translate(-90,0)">
        <PinCard w={420} h={300} t={t} tilt={-3} variant="night" tab="KEBIASAAN" pin="#FF4F9A">
          <text x={0} y={-24} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#B8C0D0" letterSpacing={3}>MALAM KE-</text>
          <text x={0} y={92} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={120} fill="#FF4F9A">{n}</text>
          {Array.from({length: 24}).map((_, i) => <rect key={i} x={-190 + i * 16} y={118} width={10} height={10} rx={2} fill={i / 24 < sm(k) ? '#FF4F9A' : '#2A3040'} />)}
        </PinCard>
      </g>
      <g transform="translate(200,40) rotate(8)"><HandsetEm t={t} w={110} h={226} mode="adult" glow={0.9} /></g>
    </g>
  );
};

/* B8 · kartu scan otak samping: PFC (depan) terkikis amplas yang menggosok bolak-balik */
export const PfcScanCard: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const e = sm(k), rub = Math.sin(t * 0.7) * 34;
  return (
    <PinCard w={560} h={460} t={t} tilt={3} variant="night" tab="SCAN OTAK">
      {Array.from({length: 12}).map((_, i) => <line key={i} x1={-280} y1={-200 + i * 40} x2={280} y2={-200 + i * 40} stroke="#2FD8C4" strokeWidth={1} opacity={0.12} />)}
      <g transform="translate(-30,30) scale(1.05)"><BrainSideEm t={t} pfcErode={e} /></g>
      <g transform="translate(-30,30) scale(1.05)">
        <rect x={110} y={-150} width={10} height={150} fill="#FFFFFF" opacity={0.4 + 0.3 * Math.sin(t * 0.3)} />
        <text x={150} y={-150} fontFamily={MONO} fontWeight={800} fontSize={20} fill="#FF6A5A">PFC</text>
      </g>
      {/* balok amplas */}
      <g transform={`translate(${180 - e * 100},${-40 + rub}) rotate(-14)`}>
        <rect x={-30} y={-70} width={60} height={140} rx={10} fill="#C9A06A" />
        <rect x={-34} y={-70} width={14} height={140} rx={4} fill="#8A6A3E" />
        {Array.from({length: 18}).map((_, i) => <circle key={i} cx={-30 + (i % 3) * 3} cy={-62 + i * 7.5} r={1.6} fill="#5A4428" />)}
      </g>
    </PinCard>
  );
};

/* B9 · monitor EEG: kanal FRONTAL makin datar & kecil, kanal lain normal */
export const EegMonitor: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const flat = sm(k);
  const ch = ['FRONTAL', 'PARIETAL', 'TEMPORAL', 'OKSIPITAL'];
  return (
    <PinCard w={600} h={420} t={t} tilt={-2} variant="steel" tab="EEG" pin="#2FD8C4">
      <rect x={-270} y={-140} width={540} height={300} rx={8} fill="#06120E" />
      {ch.map((c, i) => {
        const y = -100 + i * 72, amp = i === 0 ? 26 * (1 - flat * 0.92) : 22;
        const pts = Array.from({length: 70}).map((_, j) => `${-150 + j * 6},${y + Math.sin((j + t * 2) * 0.55 + i) * amp * (0.6 + 0.4 * Math.sin((j + t) * 0.13 + i * 2))}`).join(' ');
        return (
          <g key={c}>
            <text x={-262} y={y + 6} fontFamily={MONO} fontWeight={800} fontSize={18} fill={i === 0 ? '#FF6A5A' : '#5AE8A0'}>{c}</text>
            <polyline points={pts} fill="none" stroke={i === 0 ? '#FF6A5A' : '#5AE8A0'} strokeWidth={3} />
          </g>
        );
      })}
      <rect x={-270} y={-140} width={540} height={300} fill="url(#none)" />
      <rect x={-150 + ((t * 6) % 420)} y={-140} width={4} height={300} fill="#FFFFFF" opacity={0.25} />
      <text x={262} y={186} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={20} fill="#FF6A5A" opacity={flat > 0.5 ? 0.6 + 0.4 * Math.sin(t * 0.4) : 0}>AKTIVITAS ↓ {Math.round(flat * 72)}%</text>
    </PinCard>
  );
};

/* B10 · papan skor pertandingan NALAR vs NAFSU; angka NAFSU terus bertambah */
export const ScoreboardEm: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const nafsu = Math.min(9, Math.floor(1 + 8 * sm(k)));
  const flip = (t % 30) < 4;
  return (
    <g transform={`translate(0,${Math.sin(t * 0.045) * 5})`}>
      <rect x={-330} y={-200} width={660} height={360} rx={24} fill="#0E0F14" stroke="#3A3E48" strokeWidth={8} />
      {[-1, 1].map((sd) => <rect key={sd} x={sd * 250 - 8} y={160} width={16} height={120} fill="#2A2C33" />)}
      <rect x={-300} y={-176} width={600} height={56} rx={10} fill="#1A1C24" />
      <text x={0} y={-136} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill="#FFD27A">BABAK AKHIR</text>
      {[['NALAR', '0', '#4FB0FF', -160], ['NAFSU', String(nafsu), '#FF3A3A', 160]].map(([n, v, c, x]) => (
        <g key={n as string} transform={`translate(${x},0)`}>
          <text y={-60} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={c as string}>{n}</text>
          <rect x={-90} y={-36} width={180} height={170} rx={12} fill="#06070A" />
          <text y={100} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={150} fill={c as string} transform={n === 'NAFSU' && flip ? 'scale(1,0.9)' : undefined}>{v}</text>
        </g>
      ))}
      <text x={0} y={60} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={70} fill="#5A5E6A">–</text>
      {Array.from({length: 10}).map((_, i) => <circle key={i} cx={-270 + i * 60} cy={140} r={7} fill={(Math.floor(t / 5) + i) % 3 === 0 ? '#FFD27A' : '#3A3010'} />)}
    </g>
  );
};

/* B11 · kartu otak: amigdala berupa TOMBOL ALARM merah yang ditekan & berkedip */
export const AmygdalaAlarmCard: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const press = (t % 24) < 5 ? 1 : 0, on = k > 0.2;
  return (
    <PinCard w={560} h={460} t={t} tilt={-3} variant="night" tab="AMIGDALA" pin="#FF3A3A">
      <g transform="translate(-20,40) scale(1.05)">
        <BrainSideEm t={t} fill="#C9A8B4" line="#9A7A88" />
        <circle cx={-10} cy={40} r={70} fill="#FF2A2A" opacity={on ? 0.18 + 0.12 * Math.sin(t * 0.8) : 0} />
        <g transform={`translate(-10,${40 + press * 4})`}>
          <ellipse cx={0} cy={12} rx={40} ry={14} fill="#5A1014" />
          <ellipse cx={0} cy={0} rx={36} ry={22} fill="#E8202E" />
          <ellipse cx={-10} cy={-6} rx={12} ry={6} fill="#FF8A8A" />
        </g>
        {on && [0, 1, 2].map((i) => <path key={i} d={`M ${40 + i * 16} ${10 - i * 26} l 30 ${-14 - i * 4}`} stroke="#FFE45A" strokeWidth={6} strokeLinecap="round" opacity={(t % 12) < 6 ? 1 : 0.3} />)}
      </g>
      <text x={-250} y={200} fontFamily={MONO} fontWeight={800} fontSize={20} fill="#FF6A5A" opacity={on ? 1 : 0.3}>● PEMICU AGRESI</text>
    </PinCard>
  );
};

/* B13 · kartu slider WATAK: kenop bergeser dari SABAR ke TEMPERAMENTAL, track memerah */
export const TemperSlider: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const v = sm(k), x = -220 + v * 440;
  return (
    <PinCard w={600} h={300} t={t} tilt={2} tab="WATAK">
      <rect x={-230} y={-6} width={460} height={20} rx={10} fill="#E0D8C8" />
      <rect x={-230} y={-6} width={460 * v} height={20} rx={10} fill="#E8343E" />
      <text x={-230} y={70} fontFamily={F} fontWeight={800} fontSize={28} fill="#1F7A6A">SABAR</text>
      <text x={230} y={70} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={28} fill="#C0283A">TEMPERAMENTAL</text>
      <g transform={`translate(${x},4)`}>
        <circle r={34} fill="#FFFFFF" stroke="#141820" strokeWidth={6} />
        <circle r={12} fill={v > 0.6 ? '#E8343E' : '#1F7A6A'} />
      </g>
      {v > 0.9 && [0, 1, 2].map((i) => <path key={i} d={`M ${x + 40 + i * 10} ${-20 - i * 14} l 26 -10`} stroke="#E8343E" strokeWidth={5} strokeLinecap="round" opacity={(t % 10) < 5 ? 1 : 0.4} />)}
    </PinCard>
  );
};

/* B17 · tagihan bulanan dijejerkan di meja (listrik, cicilan, air) — masuk satu-satu */
export const BillsSpread: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const bills: Array<[string, string, string, number, number]> = [['LISTRIK', 'Rp 1.250.000', '#FFB23F', -230, -8], ['CICILAN RUMAH', 'Rp 2.800.000', '#E8343E', 0, 4], ['AIR + INTERNET', 'Rp 640.000', '#4FB0FF', 230, -5]];
  return (
    <g>
      {bills.map(([n, v, c, x, r], i) => {
        const a = sm(lin(k, i * 0.2, i * 0.2 + 0.4));
        return (
          <g key={n} transform={`translate(${x},${(1 - a) * -200 + Math.sin(t * 0.05 + i) * 4}) rotate(${r})`} opacity={a}>
            <rect x={-104} y={-140} width={208} height={280} rx={6} fill="#FBF8F0" />
            <rect x={-104} y={-140} width={208} height={44} rx={6} fill={c} />
            <text y={-110} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={18} fill="#FFFFFF">{n}</text>
            {[0, 1, 2, 3].map((j) => <rect key={j} x={-84} y={-70 + j * 26} width={110 + (j % 2) * 40} height={8} rx={4} fill="#D8D0BE" />)}
            <text y={70} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill="#141820">{v}</text>
            <g transform="translate(40,110) rotate(-12)"><rect x={-54} y={-18} width={108} height={36} rx={4} fill="none" stroke="#C0283A" strokeWidth={4} />
              <text y={8} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={18} fill="#C0283A">JATUH TEMPO</text></g>
          </g>
        );
      })}
    </g>
  );
};

/* B21 · deretan gelas S -> M -> L -> XL (MINGGU 1..4): butuh gelas makin besar untuk rasa yang sama; isi turun pelan */
export const CupSizes: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const sizes: Array<[string, number]> = [['S', 0.55], ['M', 0.72], ['L', 0.88], ['XL', 1.06]];
  return (
    <PinCard w={760} h={420} t={t} tilt={-2} variant="night" tab="DOSIS DOPAMIN" pin="#FF6FD0">
      {sizes.map(([lb, s], i) => {
        const a = sm(lin(k, i * 0.18, i * 0.18 + 0.3)), x = -270 + i * 180, h = 200 * s, w = 110 * s;
        const lvl = 0.75 + 0.05 * Math.sin(t * 0.08 + i);
        return (
          <g key={lb} transform={`translate(${x},${130 - (1 - a) * 40})`} opacity={a}>
            <path d={`M ${-w / 2} ${-h} L ${w / 2} ${-h} L ${w * 0.38} 0 L ${-w * 0.38} 0 Z`} fill="#FFFFFF" opacity={0.15} stroke="#DDE6F0" strokeWidth={4} />
            <path d={`M ${-w * 0.38 - (w * 0.12) * lvl} ${-h * lvl} L ${w * 0.38 + (w * 0.12) * lvl} ${-h * lvl} L ${w * 0.38} 0 L ${-w * 0.38} 0 Z`} fill="#FF6FD0" opacity={0.75} />
            <text y={-h - 20} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#FFFFFF">{lb}</text>
            <text y={42} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={16} fill="#B8C0D0">MINGGU {i + 1}</text>
          </g>
        );
      })}
      <path d="M -300 -150 L 300 -150" stroke="#FF6FD0" strokeWidth={3} strokeDasharray="10 10" opacity={0.5} />
      <text x={290} y={-160} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={16} fill="#FF6FD0">RASA SAMA</text>
    </PinCard>
  );
};

/* B23 · gembok berlabel D2 yang lubang kuncinya aus; kunci DOPAMIN masuk tapi macet (goyang ke kiri-kanan) */
export const D2Padlock: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const ins = sm(lin(k, 0, 0.4)), jig = k > 0.4 ? Math.sin(t * 1.3) * 12 : 0;
  return (
    <PinCard w={520} h={480} t={t} tilt={3} variant="steel" tab="RESEPTOR" pin="#FFB23F">
      <g transform="translate(-60,40)">
        <path d="M -70 -60 L -70 -130 A 70 70 0 0 1 70 -130 L 70 -60" stroke="#9AA4B2" strokeWidth={26} fill="none" />
        <rect x={-110} y={-70} width={220} height={190} rx={22} fill="#C9A24A" />
        <rect x={-110} y={-70} width={220} height={190} rx={22} fill="#000" opacity={0.15} />
        {Array.from({length: 12}).map((_, i) => <circle key={i} cx={-90 + (i * 37) % 180} cy={-50 + Math.floor(i / 5) * 60 + (i % 2) * 14} r={6 + (i % 3) * 3} fill="#7A5A2A" opacity={0.45} />)}
        <text y={-14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={46} fill="#2A1E08">D2</text>
        {/* lubang kunci aus (membesar tak beraturan) */}
        <path d="M -16 34 Q -24 20 -8 12 Q 10 8 18 20 Q 26 36 12 44 L 16 86 L -14 86 L -10 46 Q -22 44 -16 34 Z" fill="#1A1208" />
        <circle cx={0} cy={30} r={22} fill="none" stroke="#7A5A2A" strokeWidth={4} opacity={0.6} strokeDasharray="6 6" />
      </g>
      {/* kunci DOPAMIN */}
      <g transform={`translate(${200 - ins * 120},${70}) rotate(${jig})`}>
        <circle cx={80} cy={0} r={40} fill="#FF6FD0" /><circle cx={80} cy={0} r={16} fill="#1E2228" />
        <rect x={-60} y={-10} width={110} height={20} rx={6} fill="#FF6FD0" />
        <path d="M -60 10 L -60 30 L -44 30 L -44 10 M -30 10 L -30 24 L -18 24 L -18 10" fill="#FF6FD0" />
        <text x={80} y={64} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={18} fill="#FF6FD0">DOPAMIN</text>
      </g>
      {k > 0.45 && <text x={0} y={200} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#FF6A5A" opacity={(t % 16) < 9 ? 1 : 0.3}>TIDAK PAS</text>}
    </PinCard>
  );
};

/* B39 · kartu otak: midbrain + sistem limbik menyala merah merebut JOYSTICK dari PFC yang meredup */
export const JoystickBrain: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const grab = sm(k), stick = -30 + grab * 60 + Math.sin(t * 0.9) * 6 * grab;
  return (
    <PinCard w={620} h={500} t={t} tilt={-2} variant="night" tab="KENDALI" pin="#FF3A3A">
      <g transform="translate(-60,-10) scale(1.0)">
        <BrainSideEm t={t} pfcDim={grab}>
          {/* sistem limbik (cincin) + midbrain menyala */}
          <path d="M -80 40 C -100 -40 40 -60 60 10" stroke="#FF2A2A" strokeWidth={22} fill="none" opacity={0.4 + 0.5 * grab} strokeLinecap="round" />
          <ellipse cx={-10} cy={60} rx={34} ry={26} fill="#FF2A2A" opacity={0.5 + 0.4 * grab * (0.8 + 0.2 * Math.sin(t * 0.6))} />
        </BrainSideEm>
        <text x={150} y={-110} fontFamily={MONO} fontWeight={800} fontSize={18} fill="#7A8090" opacity={0.4 + 0.6 * (1 - grab)}>PFC</text>
        <text x={-170} y={150} fontFamily={MONO} fontWeight={800} fontSize={18} fill="#FF6A5A">MIDBRAIN · LIMBIK</text>
      </g>
      {/* joystick: tangan merah dari kiri menarik tuas */}
      <g transform="translate(200,140)">
        <rect x={-70} y={-10} width={140} height={60} rx={16} fill="#2A2E36" />
        <circle cx={40} cy={10} r={10} fill="#E8343E" />
        <g transform={`rotate(${stick})`}><rect x={-7} y={-110} width={14} height={110} rx={7} fill="#9AA4B2" /><circle cy={-112} r={22} fill="#141820" /></g>
        <path d={`M -300 -60 Q -160 -${100 + grab * 30} ${-20 + Math.sin(((stick) * Math.PI) / 180) * 110} ${-110 + 10}`} stroke="#FF3A3A" strokeWidth={18} fill="none" strokeLinecap="round" opacity={grab} />
        <path d={`M 160 -80 Q 80 -100 ${Math.sin(((stick) * Math.PI) / 180) * 110 + 20} -110`} stroke="#5A6070" strokeWidth={14} fill="none" strokeLinecap="round" opacity={1 - grab * 0.8} />
      </g>
    </PinCard>
  );
};

/* B35 · chip "LINK DI BIO" menyala amber (ditempel di atas laptop) */
export const BioChip: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (
  <g transform={`scale(${0.6 + 0.4 * sm(k)})`} opacity={sm(k * 1.5)}>
    <rect x={-170} y={-40} width={340} height={80} rx={40} fill="#FFB23F" opacity={0.25 + 0.1 * Math.sin(t * 0.25)} transform="scale(1.12)" />
    <rect x={-170} y={-40} width={340} height={80} rx={40} fill="#1E1710" stroke="#FFB23F" strokeWidth={5} />
    <path d="M -126 -6 a 14 14 0 0 1 20 -20 l 14 14 a 14 14 0 0 1 -20 20 M -116 12 l 20 -20" stroke="#FFD27A" strokeWidth={6} fill="none" strokeLinecap="round" />
    <text x={20} y={13} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={36} fill="#FFD27A">LINK DI BIO</text>
  </g>
);

/* B38 · thumbnail HP 18+ di balik punggung (dipakai close-up zoom ke tangan) */
export const HiddenPhoneCloseUp: React.FC<{t: number}> = ({t}) => (
  <g>
    <ellipse cx={0} cy={0} rx={220} ry={260} fill="#FF4F9A" opacity={0.16 + 0.06 * Math.sin(t * 0.37)} />
    <g transform="rotate(-12)"><rect x={-90} y={-180} width={180} height={360} rx={30} fill="#30343D" /><Censor18 w={160} h={340} t={t} /></g>
  </g>
);
