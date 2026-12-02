// Ilustrasi FASE 1 (semua BARU): botol pipet hormon, siluet tubuh berpakaian (cairan menyebar), bohlam gantung putus, monitor counter
// DOPAMIN, neuron dengan reseptor antena parabola, saraf dicolok charger ala infus, jam digital nakas, domba lompat pagar.
import React from 'react';
import {useSid} from '../components/Phone';
import {GlowTd, Label, cl, lin, rnd, sm} from './common';

/* ---------- BOTOL KACA GANTUNG bercahaya (dibalik, leher di bawah) + tetesan (PROLAKTIN ungu / OKSITOSIN pink / KORTISOL oranye) ----------
 * drip 0..1 = intensitas menetes; level = tinggi cairan. Tinggi ±420 (gantungan y -200, ujung tetes y 236). */
const BOTTLE = 'M -86 -130 Q -86 -150 -66 -150 L 66 -150 Q 86 -150 86 -130 L 86 40 Q 86 60 66 64 L 34 76 L 34 100 L -34 100 L -34 76 L -66 64 Q -86 60 -86 40 Z';
export const DropperBottle: React.FC<{t: number; label: string; color: string; drip?: number; level?: number; seed?: number; tilt?: number}> = ({
  t, label, color, drip = 1, level = 0.62, seed = 1, tilt = 0,
}) => {
  const id = useSid('db');
  const per = 26 + seed * 3;
  const top = 100 - level * 250;
  return (
    <g transform={`rotate(${tilt + Math.sin(t * 0.05 + seed) * 1.5},0,-200)`}>
      <defs><clipPath id={id}><path d={BOTTLE} /></clipPath></defs>
      {drip > 0 && [0, 1].map((i) => {
        const ph = ((t + i * per * 0.5 + seed * 7) % per) / per;
        const y = 250 + ph * ph * 260;
        return (
          <g key={i} opacity={drip * (ph < 0.85 ? 1 : (1 - ph) / 0.15)}>
            <GlowTd r={8}><path d={`M 0 ${y - 22} Q 14 ${y} 0 ${y + 8} Q -14 ${y} 0 ${y - 22} Z`} fill={color} /></GlowTd>
          </g>
        );
      })}
      {/* gantungan logam di atas */}
      <path d="M -30 -150 L -30 -176 Q 0 -206 30 -176 L 30 -150" stroke="#8A90A0" strokeWidth={8} fill="none" />
      <circle cx={0} cy={-200} r={12} fill="none" stroke="#8A90A0" strokeWidth={6} />
      {/* tutup karet + ruang tetes + ujung pipet di bawah */}
      <rect x={-40} y={100} width={80} height={22} rx={6} fill="#3A3F4C" />
      <path d="M -18 122 L -16 196 Q 0 206 16 196 L 18 122 Z" fill="#D8F0FF" opacity={0.45} stroke="#DCEBFF" strokeWidth={2} />
      <rect x={-16} y={176} width={32} height={20} fill={color} opacity={0.6} />
      <path d="M -6 204 L -3 236 L 3 236 L 6 204 Z" fill="#D8F0FF" opacity={0.75} />
      <circle cx={0} cy={240} r={6 + drip * 3 * (0.5 + 0.5 * Math.sin(t * 0.5))} fill={color} opacity={0.9} />
      {/* badan kaca */}
      <path d={BOTTLE} fill="#FFFFFF" opacity={0.08} stroke="#DCEBFF" strokeWidth={4} />
      <g clipPath={`url(#${id})`}>
        <GlowTd r={14} op={0.7}>
          <path d={`M -90 ${top + Math.sin(t * 0.15) * 5} Q 0 ${top - 10 + Math.sin(t * 0.15 + 1) * 6} 90 ${top + Math.sin(t * 0.15 + 2) * 5} L 90 110 L -90 110 Z`} fill={color} opacity={0.9} />
        </GlowTd>
        {[0, 1, 2, 3].map((i) => {
          const ph = ((t * 0.6 + i * 13 + seed * 5) % 50) / 50;
          return <circle key={i} cx={-50 + i * 32} cy={90 - ph * 200} r={4 + i} fill="#FFFFFF" opacity={0.4 * (1 - ph) * (90 - ph * 200 > top ? 1 : 0)} />;
        })}
      </g>
      <path d="M -62 -126 L -62 36" stroke="#FFFFFF" strokeWidth={8} opacity={0.25} strokeLinecap="round" />
      {/* label */}
      <rect x={-78} y={-104} width={156} height={56} rx={8} fill="#F4F1EA" />
      <rect x={-78} y={-104} width={156} height={12} rx={6} fill={color} />
      <text x={0} y={-60} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={label.length > 9 ? 19 : 22} fill="#1A1E2A" letterSpacing={1}>{label}</text>
      {[-1, 0, 1].map((k) => <line key={k} x1={58} y1={-20 + k * 30} x2={78} y2={-20 + k * 30} stroke="#DCEBFF" strokeWidth={3} opacity={0.6} />)}
    </g>
  );
};

/* ---------- SILUET TUBUH BERPAKAIAN (kaos + celana panjang), cairan menyebar dari atas ke bawah ----------
 * fill 0..1, tinggi ±760 (kepala y -380 .. kaki y 380). */
export const BODY_PATH = 'M 0 -380 C 44 -380 70 -350 70 -306 C 70 -262 44 -232 20 -226 L 20 -206 L 96 -190 Q 130 -180 136 -140 L 162 40 Q 166 64 146 68 L 126 70 Q 110 70 108 50 L 92 -80 L 92 40 L 104 360 Q 106 382 84 382 L 34 382 Q 14 382 14 360 L 0 110 L -14 360 Q -14 382 -34 382 L -84 382 Q -106 382 -104 360 L -92 40 L -92 -80 L -108 50 Q -110 70 -126 70 L -146 68 Q -166 64 -162 40 L -136 -140 Q -130 -180 -96 -190 L -20 -206 L -20 -226 C -44 -232 -70 -262 -70 -306 C -70 -350 -44 -380 0 -380 Z';
export const BodySilhouette: React.FC<{t: number; fill?: number; color?: string; color2?: string; base?: string; outline?: string}> = ({
  t, fill = 0, color = '#B98BFF', color2 = '#FF8FBE', base = '#1C2236', outline = '#8FA4D8',
}) => {
  const id = useSid('bs');
  const y = -400 + fill * 800;
  return (
    <g>
      <defs>
        <clipPath id={id}><path d={BODY_PATH} /></clipPath>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} /><stop offset="1" stopColor={color2} /></linearGradient>
      </defs>
      <path d={BODY_PATH} fill={base} />
      {/* garis pakaian: kerah, ujung lengan kaos, pinggang celana */}
      <g clipPath={`url(#${id})`}>
        {fill > 0 && (
          <g opacity={0.85}>
            <path d={`M -200 -420 L 200 -420 L 200 ${y + Math.sin(t * 0.2) * 10} Q 100 ${y + 24 + Math.sin(t * 0.2 + 1) * 12} 0 ${y + Math.sin(t * 0.2 + 2) * 10} Q -100 ${y - 24} -200 ${y} Z`} fill={`url(#${id}g)`} />
            {Array.from({length: 10}).map((_, i) => {
              const ph = ((t * 0.5 + i * 17) % 60) / 60;
              return <circle key={i} cx={-80 + rnd(i) * 160} cy={y - ph * 300} r={3 + rnd(i + 3) * 4} fill="#FFFFFF" opacity={0.5 * (1 - ph)} />;
            })}
          </g>
        )}
        <path d="M -40 -206 Q 0 -180 40 -206" stroke={outline} strokeWidth={4} fill="none" opacity={0.6} />
        <path d="M -120 -60 L -88 -64 M 120 -60 L 88 -64" stroke={outline} strokeWidth={4} opacity={0.6} />
        <path d="M -94 40 L 94 40" stroke={outline} strokeWidth={5} opacity={0.6} />
        <path d="M 0 60 L 0 110" stroke={outline} strokeWidth={4} opacity={0.5} />
      </g>
      <GlowTd r={8} op={0.8}><path d={BODY_PATH} fill="none" stroke={outline} strokeWidth={5} /></GlowTd>
    </g>
  );
};

/* ---------- BOHLAM GANTUNG (kaca bening, filamen) — broken 0..1: filamen putus + percik + padam ---------- */
export const HangingBulbTd: React.FC<{t: number; broken?: number; cord?: number}> = ({t, broken = 0, cord = 360}) => {
  const on = broken < 0.05 ? 1 : broken < 0.25 ? (Math.sin(t * 3) > 0 ? 0.8 : 0.1) : 0;
  const sway = Math.sin(t * 0.07) * (2 + broken * 5);
  const snap = cl(broken * 2);
  return (
    <g transform={`rotate(${sway},0,${-cord})`}>
      <line x1={0} y1={-cord} x2={0} y2={-70} stroke="#1A1C22" strokeWidth={6} />
      {on > 0 && <ellipse cx={0} cy={40} rx={190} ry={190} fill="#FFB648" opacity={0.14 * on} />}
      {on > 0 && <ellipse cx={0} cy={40} rx={130} ry={130} fill="#FFD27A" opacity={0.2 * on} />}
      <rect x={-26} y={-76} width={52} height={46} rx={6} fill="#5A5E68" />
      {[0, 1, 2].map((i) => <line key={i} x1={-26} y1={-64 + i * 12} x2={26} y2={-60 + i * 12} stroke="#3A3E48" strokeWidth={3} />)}
      <path d="M -24 -30 C -24 -6 -70 6 -70 60 C -70 112 -36 144 0 144 C 36 144 70 112 70 60 C 70 6 24 -6 24 -30 Z" fill={on > 0 ? '#FFF1C8' : '#2A2E38'} opacity={on > 0 ? 0.35 + 0.4 * on : 0.55} stroke="#DCE3F0" strokeWidth={3} />
      {/* filamen */}
      <g stroke={on > 0 ? '#FFE7A6' : '#6A6E78'} strokeWidth={4} fill="none" strokeLinecap="round">
        <path d="M -12 -30 L -14 40" /><path d="M 12 -30 L 14 40" />
        {on > 0 ? <GlowTd r={6}><path d="M -14 40 q 7 -14 14 0 q 7 14 14 0" stroke="#FFFFFF" strokeWidth={4} fill="none" /></GlowTd>
          : <g><path d={`M -14 40 q 7 -14 ${10 - snap * 4} ${-4 + snap * 8}`} /><path d={`M 14 40 q -4 10 ${-6 + snap * 2} ${4 + snap * 10}`} /></g>}
      </g>
      {broken > 0.05 && broken < 0.6 && Array.from({length: 7}).map((_, i) => {
        const ph = cl((broken - 0.05) / 0.5);
        const a = (i / 7) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 60 * ph} cy={36 + Math.sin(a) * 60 * ph} r={4 * (1 - ph)} fill="#FFE7A6" />;
      })}
      <path d="M -46 30 Q -50 80 -26 110" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" />
    </g>
  );
};

/* ---------- MONITOR counter DOPAMIN (k 0..1: 100 → 1.000, grafik melonjak tegak di akhir) ---------- */
export const fmtDot = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const DopamineMonitor: React.FC<{t: number; k: number}> = ({t, k}) => {
  const v = 100 + 900 * sm(k);
  const pts = Array.from({length: 41}).map((_, i) => {
    const x = -230 + i * 11.5, u = i / 40;
    const spike = u > 0.78 ? Math.pow(lin(u, 0.78, 1), 0.6) * 150 * sm(lin(k, 0.6, 1)) : 0;
    const y = 40 - u * 30 * k - Math.sin(i * 1.3 + t * 0.3) * 5 - spike;
    return `${x},${y}`;
  }).join(' ');
  return (
    <g>
      <rect x={-300} y={-220} width={600} height={390} rx={22} fill="#1C1F27" stroke="#3A3F4C" strokeWidth={6} />
      <rect x={-276} y={-196} width={552} height={342} rx={12} fill="#06110F" />
      <rect x={-30} y={170} width={60} height={70} fill="#2A2E38" /><rect x={-120} y={236} width={240} height={18} rx={8} fill="#2A2E38" />
      {Array.from({length: 7}).map((_, i) => <line key={i} x1={-276} y1={-160 + i * 48} x2={276} y2={-160 + i * 48} stroke="#7CF2D6" strokeWidth={1} opacity={0.08} />)}
      <Label x={-250} y={-150} text="DOPAMIN" size={30} fill="#7CF2D6" anchor="start" />
      <circle cx={246} cy={-160} r={9} fill="#FF4A5A" opacity={0.5 + 0.5 * Math.sin(t * 0.5)} />
      <GlowTd r={12}><text x={250} y={-70} textAnchor="end" fontFamily="Poppins" fontWeight={800} fontSize={96} fill={k > 0.85 ? '#FFD166' : '#7CF2D6'}>{fmtDot(v)}</text></GlowTd>
      <g transform="translate(0,60)">
        <GlowTd r={6}><polyline points={pts} fill="none" stroke={k > 0.6 ? '#FFD166' : '#7CF2D6'} strokeWidth={5} strokeLinejoin="round" /></GlowTd>
      </g>
    </g>
  );
};

/* ---------- NEURON dengan RESEPTOR ANTENA PARABOLA (weak 0..1: sinyal melemah satu-satu) ---------- */
export const DishReceptorNeuron: React.FC<{t: number; weak?: number}> = ({t, weak = 0}) => {
  const n = 4;
  return (
    <g>
      {/* soma + dendrit di kiri, akson ke kanan */}
      {[-50, -20, 15, 45].map((a, i) => <path key={i} d={`M -170 0 q ${-60} ${a * 1.4} ${-110} ${a * 3}`} stroke="#9F8CFF" strokeWidth={10 - i} fill="none" strokeLinecap="round" opacity={0.85} />)}
      <GlowTd r={14}><ellipse cx={-170} cy={0} rx={70} ry={60} fill="#7C6CE0" /></GlowTd>
      <circle cx={-170} cy={0} r={22} fill="#C9BFFF" />
      <path d="M -100 0 L 60 0" stroke="#9F8CFF" strokeWidth={18} strokeLinecap="round" />
      {/* terminal dengan 4 reseptor parabola */}
      <path d="M 60 0 Q 110 0 140 -140 M 60 0 Q 120 0 160 -46 M 60 0 Q 120 0 160 46 M 60 0 Q 110 0 140 140" stroke="#9F8CFF" strokeWidth={10} fill="none" strokeLinecap="round" />
      {[-140, -46, 46, 140].map((y, i) => {
        const dead = cl((weak * (n + 0.6) - i) * 1.4);
        const live = 1 - dead;
        const droop = dead * 34;
        return (
          <g key={i} transform={`translate(${y === -140 || y === 140 ? 150 : 170},${y}) rotate(${-90 + 90 + droop * (y < 0 ? -1 : 1)})`}>
            <g transform="rotate(90)">
              <rect x={-5} y={-8} width={10} height={26} fill="#5A6170" />
              <path d="M -44 -8 Q 0 -54 44 -8 Z" fill={live > 0.5 ? '#E8ECF4' : '#5A6170'} stroke="#8A90A0" strokeWidth={3} />
              <line x1={0} y1={-24} x2={0} y2={-46} stroke="#8A90A0" strokeWidth={3} />
              <circle cx={0} cy={-48} r={5} fill={live > 0.5 ? '#FFD166' : '#3A3F4C'} />
            </g>
            {/* sinyal masuk (gelombang) dari kanan, melemah */}
            {[0, 1, 2].map((k) => {
              const ph = ((t / 30 + k / 3 + i * 0.13) % 1);
              return <path key={k} d={`M ${70 + (1 - ph) * 140} -40 q 22 40 0 80`} stroke="#FFD166" strokeWidth={5} fill="none" strokeLinecap="round" opacity={live * Math.sin(ph * Math.PI) * 0.9} />;
            })}
            {/* bar sinyal kecil */}
            <g transform="translate(50,40)">
              {[0, 1, 2, 3].map((b) => <rect key={b} x={b * 10} y={-b * 6} width={7} height={8 + b * 6} rx={2} fill={b < Math.round(4 * live) ? '#7CF2D6' : '#3A3F4C'} />)}
            </g>
          </g>
        );
      })}
    </g>
  );
};

/* ---------- SARAF DICOLOK CHARGER ala INFUS (k 0..1: colokan masuk + aliran nadi cahaya) ---------- */
export const NerveChargerIV: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const plug = sm(k);
  const pulse = (t * 0.03) % 1;
  return (
    <g>
      {/* tiang infus */}
      <line x1={180} y1={-300} x2={180} y2={300} stroke="#8A90A0" strokeWidth={10} />
      <path d="M 140 -300 L 220 -300 M 180 300 l -60 30 M 180 300 l 60 30 M 180 300 l 0 34" stroke="#8A90A0" strokeWidth={10} strokeLinecap="round" />
      <path d="M 180 -300 Q 120 -300 110 -270" stroke="#8A90A0" strokeWidth={6} fill="none" />
      {/* "kantong infus" = kepala charger putih besar */}
      <g transform="translate(110,-200)">
        <rect x={-62} y={-70} width={124} height={130} rx={18} fill="#F4F4F2" />
        <rect x={-30} y={-92} width={14} height={26} rx={3} fill="#C9CED8" /><rect x={16} y={-92} width={14} height={26} rx={3} fill="#C9CED8" />
        <path d="M -14 -24 l -10 26 l 16 0 l -8 26 l 26 -36 l -16 0 l 10 -16 Z" fill="#FFB648" />
      </g>
      {/* kabel menjuntai seperti selang infus */}
      <path d={`M 110 -140 C 110 -40 40 -60 40 40 C 40 110 ${60 - plug * 60} 140 ${40 - plug * 104} 141`} stroke="#E8ECF4" strokeWidth={10} fill="none" strokeLinecap="round" />
      <g transform={`translate(${40 - plug * 104 + 20},141) rotate(180)`}>
        <rect x={-20} y={-14} width={40} height={28} rx={6} fill="#E8ECF4" />
        <rect x={-34} y={-6} width={16} height={12} rx={2} fill="#C9CED8" />
      </g>
      {/* jalur saraf bercahaya (kiri) berakhir di "port" */}
      <GlowTd r={12}>
        <path d="M -320 -260 C -260 -180 -300 -60 -200 0 C -150 30 -140 110 -100 140" stroke="#9F8CFF" strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M -260 -170 q -50 0 -70 40 M -240 -60 q -60 10 -60 60 M -190 10 q -30 40 -80 40" stroke="#9F8CFF" strokeWidth={7} fill="none" strokeLinecap="round" />
      </GlowTd>
      <rect x={-110} y={124} width={30} height={34} rx={6} fill="#3A3F4C" stroke="#9F8CFF" strokeWidth={3} />
      {plug > 0.9 && [0, 1, 2].map((i) => {
        const ph = (pulse + i / 3) % 1;
        const u = 1 - ph;
        const x = -320 + (-100 + 320) * u, y = -260 + (140 + 260) * u + Math.sin(u * 6) * 30;
        return <circle key={i} cx={x} cy={y} r={10} fill="#FFD166" opacity={0.9 * Math.sin(ph * Math.PI)} />;
      })}
      {plug > 0.9 && <circle cx={-95} cy={140} r={26 + Math.sin(t * 0.5) * 4} fill="#FFD166" opacity={0.25} />}
    </g>
  );
};

/* ---------- JAM DIGITAL NAKAS (minutes sejak 00.00; 60 → 01.00, 150 → 02.30) ---------- */
export const DigitalClockTd: React.FC<{t: number; minutes: number}> = ({t, minutes}) => {
  const m = Math.floor(minutes) % (24 * 60);
  const hh = String(Math.floor(m / 60)).padStart(2, '0'), mm = String(m % 60).padStart(2, '0');
  const colon = Math.sin(t * 0.21) > -0.2;
  return (
    <g>
      <path d="M -200 -90 Q -200 -110 -180 -110 L 180 -110 Q 200 -110 200 -90 L 214 90 Q 214 110 194 110 L -194 110 Q -214 110 -214 90 Z" fill="#1A1C22" />
      <rect x={-174} y={-80} width={348} height={150} rx={14} fill="#0C0505" />
      <GlowTd r={12}>
        <text x={-20} y={40} textAnchor="end" fontFamily="Poppins" fontWeight={800} fontSize={110} fill="#FF5A3A">{hh}</text>
        <text x={20} y={40} textAnchor="start" fontFamily="Poppins" fontWeight={800} fontSize={110} fill="#FF5A3A">{mm}</text>
        <g opacity={colon ? 1 : 0.15}><circle cx={0} cy={-14} r={8} fill="#FF5A3A" /><circle cx={0} cy={22} r={8} fill="#FF5A3A" /></g>
      </GlowTd>
      <Label x={-150} y={-50} text="AM" size={18} fill="#FF5A3A" anchor="start" op={0.6} />
    </g>
  );
};

/* ---------- DOMBA LOMPAT PAGAR (tiap 1,1 dtk seekor; tiap ke-3 nabrak pagar + bintang pusing) ---------- */
const Sheep: React.FC<{s?: number; legs?: number; dizzy?: number; t: number}> = ({s = 1, legs = 0, dizzy = 0, t}) => (
  <g transform={`scale(${s})`}>
    {[-30, -10, 14, 32].map((x, i) => <rect key={i} x={x - 5} y={20} width={10} height={36} rx={4} fill="#2A2228" transform={`rotate(${(i % 2 ? 1 : -1) * legs * 30},${x},20)`} />)}
    {[[-40, 0], [-20, -18], [6, -22], [30, -12], [42, 8], [18, 18], [-12, 18], [-36, 14]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={24} fill="#F2EEE6" />)}
    <ellipse cx={58} cy={-8} rx={22} ry={18} fill="#2A2228" />
    <ellipse cx={48} cy={-26} rx={10} ry={6} fill="#2A2228" transform="rotate(-30,48,-26)" />
    <circle cx={64} cy={-12} r={4} fill="#FFFFFF" />
    {dizzy > 0 && [0, 1, 2].map((i) => {
      const a = t * 0.3 + (i * Math.PI * 2) / 3;
      return <path key={i} transform={`translate(${56 + Math.cos(a) * 34},${-44 + Math.sin(a) * 10}) scale(0.5)`} d="M 0 -14 L 4 -4 L 14 -4 L 6 2 L 9 12 L 0 6 L -9 12 L -6 2 L -14 -4 L -4 -4 Z" fill="#FFD166" opacity={dizzy} />;
    })}
  </g>
);
export const SheepJump: React.FC<{t: number; count0?: number}> = ({t, count0 = 1}) => {
  const per = 33;
  return (
    <g>
      <rect x={-320} y={90} width={640} height={14} rx={6} fill="#2A3A2E" opacity={0.7} />
      {/* pagar kayu */}
      {[-60, 0, 60].map((x) => <rect key={x} x={x - 9} y={-40} width={18} height={136} rx={4} fill="#A8743F" />)}
      {[-10, 40].map((y) => <rect key={y} x={-90} y={y} width={180} height={16} rx={4} fill="#C08A50" />)}
      {[0, 1].map((j) => {
        const n = Math.floor(t / per) - j;
        const ph = ((t % per) / per) + j;
        if (ph > 1.6) return null;
        const crash = (n + 3) % 3 === 2;
        let x: number, y: number, rot = 0, dz = 0;
        if (!crash) { x = -300 + ph * 600; y = 50 - Math.max(0, Math.sin(cl((ph - 0.3) / 0.4) * Math.PI)) * 190; rot = (cl((ph - 0.3) / 0.4) - 0.5) * 30; }
        else if (ph < 0.42) { x = -300 + ph * 600; y = 50 - Math.max(0, Math.sin(cl((ph - 0.3) / 0.4) * Math.PI)) * 80; }
        else { const b = ph - 0.42; x = -48 - b * 120; y = 50 - Math.max(0, 40 - b * 300); rot = -20 + b * 40; dz = 1; }
        return (
          <g key={j} transform={`translate(${x},${y}) rotate(${rot})`} opacity={ph > 1.3 ? cl((1.6 - ph) / 0.3) : 1}>
            <Sheep t={t} legs={Math.abs(Math.sin(t * 0.6))} dizzy={dz} />
            <text x={0} y={-60} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={30} fill="#E8ECF4" opacity={0.8}>{count0 + n}</text>
          </g>
        );
      })}
    </g>
  );
};
