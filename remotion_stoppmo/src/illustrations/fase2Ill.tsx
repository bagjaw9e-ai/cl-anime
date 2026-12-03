// Ilustrasi FASE 2 (semua BARU): peta jalur kereta HPA di atas siluet berpakaian, pembuluh darah mengalir (kortisol),
// kipas langit-langit dengan sticky note, headphone peredam, ikon tagihan, gelombang napas tenang, tumpukan tagihan, lampu sorot.
import React from 'react';
import {useSid} from '../components/Phone';
import {BodySilhouette} from './fase1Ill';
import {Blurred, GlowTd, Label, cl, rnd} from './common';

/* ---------- PETA JALUR KERETA HPA (lit 0..3 = stasiun yang menyala; train 0..1 = posisi kereta H→A) ---------- */
const ROUTE: Array<[number, number]> = [[0, -318], [36, -262], [36, -200], [20, -120], [50, -40], [70, 10]];
const STA = [
  {i: 0, code: 'H', name: 'HIPOTALAMUS', side: -1},
  {i: 1, code: 'P', name: 'PITUITARI', side: 1},
  {i: 5, code: 'A', name: 'ADRENAL', side: 1},
];
const routePt = (u: number) => {
  const seg = ROUTE.length - 1, f = cl(u) * seg, i = Math.min(seg - 1, Math.floor(f)), k = f - i;
  const [x0, y0] = ROUTE[i], [x1, y1] = ROUTE[i + 1];
  return {x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k, ang: (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI};
};
export const HpaSubwayMap: React.FC<{t: number; lit?: number; train?: number}> = ({t, lit = 3, train = -1}) => {
  const d = 'M ' + ROUTE.map(([x, y]) => `${x} ${y}`).join(' L ');
  const tp = routePt(train);
  return (
    <g>
      <BodySilhouette t={t} fill={0} base="#1A2030" outline="#5A6A90" />
      {/* jalur lain (abu, latar peta) */}
      <path d="M -120 -150 L -40 -150 L 0 -110 L 90 -110" stroke="#3A4560" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -60 60 L -60 200 L 40 260" stroke="#3A4560" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <GlowTd r={10}><path d={d} stroke="#FF9A3C" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></GlowTd>
      {STA.map((s, k) => {
        const [x, y] = ROUTE[s.i];
        const on = cl(lit - k);
        return (
          <g key={s.code} transform={`translate(${x},${y})`}>
            {on > 0 && <circle r={34 + 6 * Math.sin(t * 0.3 + k)} fill="#FFB648" opacity={0.25 * on} />}
            <circle r={24} fill={on > 0.5 ? '#FFFFFF' : '#2A3040'} stroke="#FF9A3C" strokeWidth={7} />
            <text y={9} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={24} fill={on > 0.5 ? '#1A1E2A' : '#8A90A0'}>{s.code}</text>
            <g opacity={0.35 + 0.65 * on}>
              <rect x={s.side > 0 ? 36 : -36 - 190} y={-20} width={190} height={38} rx={19} fill="#0E1320" stroke="#FF9A3C" strokeWidth={2} />
              <Label x={s.side > 0 ? 36 + 95 : -36 - 95} y={7} text={s.name} size={18} fill="#F4EBD6" ls={0.08} />
            </g>
          </g>
        );
      })}
      {train >= 0 && (
        <g transform={`translate(${tp.x},${tp.y}) rotate(${tp.ang})`}>
          <GlowTd r={10}><rect x={-30} y={-13} width={60} height={26} rx={13} fill="#FFE7A6" /></GlowTd>
          <rect x={-22} y={-7} width={14} height={10} rx={3} fill="#1A1E2A" /><rect x={-4} y={-7} width={14} height={10} rx={3} fill="#1A1E2A" />
          <circle cx={26} cy={0} r={4} fill="#FFFFFF" />
        </g>
      )}
    </g>
  );
};

/* ---------- PEMBULUH DARAH MENGALIR (tint 0..1 = kortisol oranye menyebar ke aliran) ---------- */
export const VesselFlow: React.FC<{t: number; tint?: number; w?: number}> = ({t, tint = 0, w = 640}) => {
  const id = useSid('vf');
  return (
    <g>
      <defs><clipPath id={id}><path d={`M ${-w / 2} -60 C ${-w / 4} -90 ${w / 4} -40 ${w / 2} -70 L ${w / 2} 70 C ${w / 4} 40 ${-w / 4} 90 ${-w / 2} 60 Z`} /></clipPath></defs>
      <path d={`M ${-w / 2} -60 C ${-w / 4} -90 ${w / 4} -40 ${w / 2} -70 L ${w / 2} 70 C ${w / 4} 40 ${-w / 4} 90 ${-w / 2} 60 Z`} fill="#5A1420" />
      <g clipPath={`url(#${id})`}>
        <rect x={-w / 2} y={-100} width={w} height={200} fill="#FF9A3C" opacity={0.35 * tint} />
        {Array.from({length: 16}).map((_, i) => {
          const x = (((rnd(i) * w + t * 5) % w) + w) % w - w / 2;
          const y = (rnd(i + 9) - 0.5) * 90;
          const orange = rnd(i + 3) < tint;
          return (
            <g key={i} transform={`translate(${x},${y}) rotate(${t * 2 + i * 40})`}>
              <ellipse rx={22} ry={14} fill={orange ? '#FF9A3C' : '#D9364A'} />
              <ellipse rx={10} ry={6} fill={orange ? '#C96A1C' : '#A81E32'} />
            </g>
          );
        })}
      </g>
      <path d={`M ${-w / 2} -60 C ${-w / 4} -90 ${w / 4} -40 ${w / 2} -70`} stroke="#FF6A7A" strokeWidth={6} fill="none" opacity={0.6} />
      <path d={`M ${-w / 2} 60 C ${-w / 4} 90 ${w / 4} 40 ${w / 2} 70`} stroke="#8E1B2C" strokeWidth={6} fill="none" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-w / 2 + 60 + i * 180} 0 l 40 0 l -12 -10 M ${-w / 2 + 100 + i * 180} 0 l -12 10`} stroke="#FFFFFF" strokeWidth={4} opacity={0.35} fill="none" strokeLinecap="round" />)}
    </g>
  );
};

/* ---------- KIPAS ANGIN LANGIT-LANGIT + sticky note berputar (ang derajat) ---------- */
const NOTES = [['TAGIHAN', '#FFE066'], ['DEADLINE', '#FF8FBE'], ['CICILAN', '#7CF2D6'], ['TAGIHAN', '#FFB648']] as const;
export const CeilingFanNotes: React.FC<{t: number; ang: number}> = ({t, ang}) => {
  return (
    <g>
      <rect x={-8} y={-260} width={16} height={130} fill="#3A3F4C" />
      <rect x={-60} y={-270} width={120} height={20} rx={8} fill="#2A2E38" />
      {/* baling-baling dalam perspektif (elips gepeng) */}
      <g transform="scale(1,0.42)">
        <g transform={`rotate(${ang})`}>
          {NOTES.map(([txt, col], i) => (
            <g key={i} transform={`rotate(${i * 90})`}>
              <path d="M 30 -20 L 300 -40 Q 320 0 300 40 L 30 20 Z" fill="#8A6A4A" />
              <path d="M 30 -20 L 300 -40" stroke="#B08A60" strokeWidth={5} />
              <g transform="translate(210,0) rotate(90)">
                <rect x={-50} y={-38} width={100} height={76} rx={4} fill={col} />
                <rect x={-50} y={-38} width={100} height={14} fill="#000" opacity={0.08} />
                <text y={8} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={txt.length > 7 ? 15 : 17} fill="#1A1E2A">{txt}</text>
              </g>
            </g>
          ))}
        </g>
      </g>
      <ellipse cx={0} cy={-124} rx={64} ry={34} fill="#3A3F4C" />
      <ellipse cx={0} cy={-132} rx={52} ry={22} fill="#4A5060" />
      <rect x={-30} y={-110} width={60} height={50} rx={12} fill="#2A2E38" />
      <GlowTd r={10}><ellipse cx={0} cy={-56} rx={34} ry={14} fill="#FFE7A6" opacity={0.7} /></GlowTd>
      {[0, 1, 2].map((i) => {
        const ph = (t / 40 + i / 3) % 1;
        return <path key={i} d={`M ${-300 + i * 60} ${60 + ph * 40} q 60 -30 120 0 q 60 30 120 0`} stroke="#C9CED8" strokeWidth={3} fill="none" opacity={0.25 * Math.sin(ph * Math.PI)} />;
      })}
    </g>
  );
};

/* ---------- HEADPHONE PEREDAM over-ear (dipasang di kepala karakter: lebar ±230 skala kepala 1) ---------- */
export const NoiseHeadphones: React.FC<{t: number; on?: number; s?: number}> = ({t, on = 1, s = 1}) => (
  <g transform={`scale(${s})`} opacity={cl(on * 2)}>
    <path d="M -96 0 C -110 -150 110 -150 96 0" stroke="#2A2E38" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M -96 0 C -110 -150 110 -150 96 0" stroke="#4A5060" strokeWidth={8} fill="none" strokeLinecap="round" />
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${sd * 100},12)`}>
        <rect x={-34} y={-58} width={68} height={116} rx={30} fill="#1C1F27" />
        <rect x={-26} y={-48} width={52} height={96} rx={24} fill="#7CF2D6" opacity={0.25 + 0.15 * Math.sin(t * 0.2)} />
        <rect x={-20} y={-40} width={40} height={80} rx={18} fill="#2A2E38" />
        <circle cx={sd * 4} cy={0} r={6} fill="#7CF2D6" opacity={0.8} />
      </g>
    ))}
  </g>
);

/* ---------- ikon TAGIHAN kecil (bisa diburamkan) ---------- */
export const BillIcon: React.FC<{t: number; kind?: 'bill' | 'mail' | 'boss'; blur?: number; s?: number}> = ({t, kind = 'bill', blur = 0, s = 1}) => (
  <g transform={`scale(${s}) rotate(${Math.sin(t * 0.06) * 4})`}>
    <Blurred r={blur}>
      {kind === 'bill' && (
        <g>
          <path d="M -50 -64 L 50 -64 L 50 54 L 40 64 L 30 54 L 20 64 L 10 54 L 0 64 L -10 54 L -20 64 L -30 54 L -40 64 L -50 54 Z" fill="#F4F1EA" />
          <Label y={-34} text="TAGIHAN" size={15} fill="#C62F3E" ls={0.05} />
          {[0, 1, 2].map((i) => <rect key={i} x={-36} y={-18 + i * 16} width={72 - i * 14} height={7} rx={3} fill="#B8BEC8" />)}
          <Label y={44} text="Rp" size={18} fill="#1A1E2A" ls={0} />
        </g>
      )}
      {kind === 'mail' && (
        <g>
          <rect x={-60} y={-40} width={120} height={80} rx={8} fill="#F4F1EA" />
          <path d="M -60 -40 L 0 6 L 60 -40" stroke="#B8BEC8" strokeWidth={5} fill="none" />
          <circle cx={50} cy={-40} r={16} fill="#E0243C" /><Label x={50} y={-33} text="!" size={20} fill="#FFFFFF" ls={0} />
        </g>
      )}
      {kind === 'boss' && (
        <g>
          <rect x={-70} y={-40} width={140} height={74} rx={20} fill="#3A6FD8" />
          <path d="M -40 34 L -52 56 L -16 34 Z" fill="#3A6FD8" />
          {[0, 1].map((i) => <rect key={i} x={-48} y={-20 + i * 22} width={96 - i * 30} height={9} rx={4} fill="#E8ECF4" />)}
        </g>
      )}
    </Blurred>
  </g>
);

/* ---------- GELOMBANG NAPAS TENANG (cincin lembut mengembang pelan) ---------- */
export const BreathWaves: React.FC<{t: number; R?: number; color?: string}> = ({t, R = 330, color = '#7CF2D6'}) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const ph = (t / 110 + i / 4) % 1;
      return <ellipse key={i} rx={R * (0.35 + ph * 0.65)} ry={R * (0.35 + ph * 0.65) * 0.62} fill="none" stroke={color} strokeWidth={6 - ph * 4} opacity={Math.sin(ph * Math.PI) * 0.55} />;
    })}
  </g>
);

/* ---------- TUMPUKAN TAGIHAN di meja (n lembar; tetap utuh) ---------- */
export const BillStack: React.FC<{t: number; n?: number; pat?: number}> = ({t, n = 9, pat = 0}) => {
  const bounce = pat > 0 ? Math.abs(Math.sin(t * 0.9)) * 4 * pat : 0;
  return (
    <g>
      <ellipse cx={0} cy={6} rx={170} ry={18} fill="#000" opacity={0.35} />
      {Array.from({length: n}).map((_, i) => (
        <g key={i} transform={`translate(${(rnd(i) - 0.5) * 22},${-i * 16 - (i === n - 1 ? bounce : 0)}) rotate(${(rnd(i + 4) - 0.5) * 8})`}>
          <rect x={-130} y={-14} width={260} height={16} rx={2} fill={i % 2 ? '#EDE8DE' : '#F7F3EA'} />
          <rect x={-130} y={-14} width={260} height={3} fill="#D8D0C2" />
        </g>
      ))}
      <g transform={`translate(0,${-n * 16 - 6 - bounce}) rotate(-3)`}>
        <rect x={-130} y={-10} width={260} height={10} fill="#F7F3EA" />
        <Label x={-70} y={-24} text="TAGIHAN" size={22} fill="#C62F3E" ls={0.08} op={0.9} />
        <g transform="translate(70,-30) rotate(-10)">
          <rect x={-58} y={-18} width={116} height={30} rx={4} fill="none" stroke="#C62F3E" strokeWidth={4} />
          <Label y={4} text="JATUH TEMPO" size={13} fill="#C62F3E" ls={0.05} />
        </g>
      </g>
    </g>
  );
};

/* ---------- LAMPU SOROT: kerucut cahaya dari (x0,y0) ke target (x1,y1) ---------- */
export const SpotBeam: React.FC<{x0: number; y0: number; x1: number; y1: number; w?: number; color?: string; op?: number}> = ({x0, y0, x1, y1, w = 160, color = '#FFE7A6', op = 1}) => {
  const id = useSid('sb');
  const ang = Math.atan2(y1 - y0, x1 - x0);
  const px = -Math.sin(ang), py = Math.cos(ang);
  return (
    <g opacity={op}>
      <defs>
        <linearGradient id={id} x1={x0} y1={y0} x2={x1} y2={y1} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={color} stopOpacity={0.55} /><stop offset="1" stopColor={color} stopOpacity={0.12} />
        </linearGradient>
      </defs>
      <path d={`M ${x0 + px * 14} ${y0 + py * 14} L ${x1 + px * w} ${y1 + py * w} L ${x1 - px * w} ${y1 - py * w} L ${x0 - px * 14} ${y0 - py * 14} Z`} fill={`url(#${id})`} />
      <ellipse cx={x1} cy={y1} rx={w} ry={w * 0.3} fill={color} opacity={0.22} transform={`rotate(${(ang * 180) / Math.PI - 90},${x1},${y1})`} />
      <circle cx={x0} cy={y0} r={18} fill={color} opacity={0.9} />
    </g>
  );
};

/* ---------- LAMPU MEJA LENGAN PEGAS (on 0..1) ---------- */
export const ArmLampTd: React.FC<{t: number; on?: number}> = ({t, on = 1}) => (
  <g>
    {on > 0 && <path d="M 150 -250 L 40 40 L 330 40 Z" fill="#FFB648" opacity={0.12 * on} />}
    <ellipse cx={0} cy={0} rx={70} ry={16} fill="#2A2E38" />
    <path d="M 0 -6 L 40 -150 L 140 -240" stroke="#3A3F4C" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 10 -40 L 46 -140 M 50 -160 L 126 -226" stroke="#8A90A0" strokeWidth={3} strokeDasharray="4 4" />
    <circle cx={40} cy={-150} r={12} fill="#5A6170" />
    <g transform="translate(140,-240) rotate(30)">
      <path d="M -50 0 L 50 0 L 30 -60 L -30 -60 Z" fill="#C26A2A" />
      <ellipse cx={0} cy={0} rx={50} ry={12} fill={on > 0.5 ? '#FFE7A6' : '#3A3F4C'} opacity={0.6 + 0.4 * on * (0.9 + 0.1 * Math.sin(t * 0.4))} />
    </g>
  </g>
);
