// Ilustrasi rumah pasangan (one shot + bagian 1) — LITERAL: pintu kamar mandi dikunci + glow pink dari celah, kloset di-flush,
// tas kerja, kasur. Semua bergerak (t = frame). (0,0) = tengah bawah di lantai kecuali disebut lain.
import React from 'react';
import {Tone, mix, rand} from '../../theme';
import {SmallLabel} from './ui';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/* PINTU KAMAR MANDI di partisi (dilihat dari kamar tidur): daun pintu kayu tegak 70x440, gagang + grendel.
   lock 0..1 = grendel bergeser masuk + anak kunci berputar; glow = glow pink HP bocor dari celah bawah & samping pintu;
   label "DIKUNCI" (labelK) di sisi kamar tidur. */
export const BathDoor: React.FC<{t: number; tone: Tone; lock?: number; glow?: number; labelK?: number; labelOnly?: boolean}> = ({t, tone, lock = 0, glow = 0, labelK = 0, labelOnly = false}) => {
  if (labelOnly) return <SmallLabel x={150} y={-300} text="DIKUNCI" size={30} k={labelK} bg="rgba(150,24,40,0.92)" />;
  const wood = mix('#8A5E40', tone.furn, 0.35), dark = mix(wood, '#000000', 0.35);
  const fl = 0.8 + 0.2 * Math.sin(t * 0.45) * Math.sin(t * 0.17);
  const L = clamp(lock);
  return (
    <g>
      {/* glow pink bocor (lantai kedua sisi + celah) */}
      {glow > 0 && (
        <g opacity={glow * fl}>
          <ellipse cx={0} cy={-6} rx={260} ry={34} fill="#FF4FA8" opacity={0.35} />
          <ellipse cx={0} cy={-4} rx={140} ry={16} fill="#FF8AC8" opacity={0.6} />
          <rect x={-46} y={-10} width={92} height={10} fill="#FF7AC0" />
          <rect x={30} y={-440} width={8} height={430} fill="#FF7AC0" opacity={0.55} />
          <ellipse cx={40} cy={-220} rx={60} ry={240} fill="#FF4FA8" opacity={0.12} />
        </g>
      )}
      {/* kusen + daun pintu (agak 3/4 supaya terbaca sebagai pintu) */}
      <rect x={-52} y={-462} width={104} height={462} fill={dark} />
      <path d="M -40 -450 L 34 -440 L 34 -12 L -40 -2 Z" fill={wood} />
      <path d="M -30 -420 L 24 -413 L 24 -250 L -30 -256 Z M -30 -220 L 24 -216 L 24 -40 L -30 -36 Z" fill={mix(wood, '#000000', 0.14)} />
      {/* gagang */}
      <rect x={14} y={-238} width={34} height={12} rx={6} fill="#D9B46A" />
      <circle cx={18} cy={-232} r={10} fill="#C9A24A" />
      {/* grendel + anak kunci berputar */}
      <rect x={8} y={-300} width={30} height={22} rx={4} fill="#A8AEB8" />
      <rect x={20 + (1 - L) * 0} y={-296} width={18 + L * 26} height={14} rx={3} fill="#E0E4EA" />
      <g transform={`translate(${26},${-262}) rotate(${-90 * L})`}>
        <rect x={-3} y={-18} width={6} height={20} rx={2} fill="#D9B46A" />
        <circle cx={0} cy={-22} r={7} fill="none" stroke="#D9B46A" strokeWidth={4} />
      </g>
      {L > 0.95 && <circle cx={40} cy={-290} r={26 * (1 - clamp((t % 60) / 60))} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={clamp(1 - (t % 60) / 30)} />}
      <SmallLabel x={150} y={-300} text="DIKUNCI" size={30} k={labelK} bg="rgba(150,24,40,0.92)" />
    </g>
  );
};

/* KLOSET tampak depan (label KLOSET) — flush 0..1: tuas turun, air berputar (pusaran) + tisu ikut hanyut. Pakaian tidak terlibat. */
export const Toilet: React.FC<{t: number; tone: Tone; flush?: number; label?: number; s?: number}> = ({t, tone, flush = 0, label = 0, s = 1}) => {
  const white = mix('#F2F5F9', tone.glow, 0.15), line = mix('#9AA4B2', tone.furn, 0.3);
  const f = clamp(flush), spin = f > 0 && f < 1 ? Math.sin(f * Math.PI) : 0;
  return (
    <g transform={`scale(${s})`}>
      {/* tangki + tuas */}
      <rect x={-130} y={-430} width={260} height={170} rx={18} fill={white} stroke={line} strokeWidth={5} />
      <rect x={-140} y={-446} width={280} height={26} rx={10} fill={mix(white, '#FFFFFF', 0.5)} stroke={line} strokeWidth={5} />
      <g transform={`translate(94,-396) rotate(${f > 0 && f < 0.3 ? 28 : 0})`}><rect x={0} y={-6} width={44} height={12} rx={5} fill="#B8C0CC" /></g>
      {/* mangkuk + air berputar */}
      <path d="M -170 -250 Q -170 -110 -80 -80 L -60 0 L 60 0 L 80 -80 Q 170 -110 170 -250 Z" fill={white} stroke={line} strokeWidth={5} />
      <ellipse cx={0} cy={-250} rx={170} ry={42} fill={mix(white, '#FFFFFF', 0.3)} stroke={line} strokeWidth={5} />
      <ellipse cx={0} cy={-246} rx={130} ry={28} fill={mix('#9FD8F0', tone.glow, 0.2)} />
      {spin > 0 && (
        <g transform="translate(0,-246) scale(1,0.22)">
          {Array.from({length: 4}).map((_, i) => (
            <path key={i} d={`M ${110 - i * 24} 0 A ${110 - i * 24} ${110 - i * 24} 0 1 1 ${-(110 - i * 24)} 0`} stroke="#E8F8FF" strokeWidth={14} fill="none" opacity={0.7 * spin}
              transform={`rotate(${t * 22 + i * 50})`} />
          ))}
          {/* tisu terbawa pusaran mengecil */}
          {[0, 1].map((i) => {
            const a = t * 0.4 + i * 3, r = 90 * (1 - f) + 6;
            return <rect key={i} x={Math.cos(a) * r - 18} y={Math.sin(a) * r - 14} width={36 * (1 - f * 0.7)} height={28 * (1 - f * 0.7)} rx={6} fill="#FFFFFF" opacity={1 - f * 0.8} transform={`rotate(${t * 12 + i * 40},${Math.cos(a) * r},${Math.sin(a) * r})`} />;
          })}
          <circle cx={0} cy={0} r={18} fill="#5A8AA8" opacity={0.6 * spin} />
        </g>
      )}
      {spin > 0 && Array.from({length: 5}).map((_, i) => { const ph = (t * 0.08 + i / 5) % 1; return <circle key={i} cx={-100 + i * 50} cy={-270 - ph * 40} r={4} fill="#DDF4FF" opacity={(1 - ph) * spin} />; })}
      <SmallLabel x={0} y={-520} text="KLOSET" size={30} k={label} />
    </g>
  );
};

/* TAS KERJA di lantai (label kecil) — sedikit bergoyang saat ditunjuk */
export const WorkBag: React.FC<{t: number; label?: number; wob?: number}> = ({t, label = 0, wob = 0}) => (
  <g transform={`rotate(${Math.sin(t * 0.4) * 2 * wob},0,0)`}>
    <rect x={-80} y={-110} width={160} height={110} rx={12} fill="#3A2E28" stroke="#6A5444" strokeWidth={4} />
    <path d="M -36 -110 Q 0 -156 36 -110" stroke="#6A5444" strokeWidth={11} fill="none" />
    <rect x={-80} y={-76} width={160} height={8} fill="#2A201C" />
    <rect x={-12} y={-84} width={24} height={22} rx={3} fill="#C9A24A" />
    <SmallLabel x={0} y={-190} text="TAS KERJA" size={26} k={label} />
  </g>
);

/* KASUR rumah (layer depan, di bawah karakter duduk/rebahan): headboard kanan; top permukaan kasur di y = -150 */
export const HomeBed: React.FC<{tone: Tone; w?: number; head?: 'left' | 'right'}> = ({tone, w = 640, head = 'right'}) => {
  const sheet = mix('#EAE2D6', tone.furnHi, 0.3), frame = mix('#6A4A36', tone.furn, 0.4), blanket = mix('#6A5A8A', tone.furn, 0.35);
  const hx = head === 'right' ? w / 2 - 10 : -w / 2 - 50;
  return (
    <g>
      <rect x={hx} y={-380} width={60} height={380} rx={16} fill={frame} />
      <rect x={-w / 2} y={-130} width={w} height={110} rx={12} fill={frame} />
      <rect x={-w / 2 + 6} y={-170} width={w - 12} height={56} rx={22} fill={sheet} />
      <path d={`M ${-w / 2 + 6} -150 Q ${-w * 0.1} -176 ${w * 0.18} -150 L ${w * 0.18} -112 L ${-w / 2 + 6} -112 Z`} fill={blanket} opacity={0.9} />
      <ellipse cx={head === 'right' ? w / 2 - 90 : -w / 2 + 90} cy={-186} rx={78} ry={28} fill={mix(sheet, '#FFFFFF', 0.4)} />
      {[-1, 1].map((sd) => <rect key={sd} x={sd * (w / 2 - 30) - 10} y={-24} width={20} height={24} fill={mix(frame, '#000000', 0.4)} />)}
    </g>
  );
};

/* garis cahaya jendela yang makin terang (subuh) jatuh ke kasur */
export const DawnRays: React.FC<{k: number}> = ({k}) => k <= 0 ? null : (
  <g opacity={k}>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 70} 0 L ${-220 + i * 70} 460 L ${-160 + i * 70} 460 L ${-20 + i * 70} 0 Z`} fill="#CFE0FF" opacity={0.12} />)}
  </g>
);

/* bintang kecil "ting" saat time-lapse (jam dipercepat) */
export const TimeStreaks: React.FC<{t: number; k: number; r?: number}> = ({t, k, r = 90}) => k <= 0 ? null : (
  <g opacity={k}>{Array.from({length: 3}).map((_, i) => <circle key={i} r={r + i * 18} fill="none" stroke="#FFFFFF" strokeWidth={3} strokeDasharray={`${20 + i * 10} ${60}`} opacity={0.35} transform={`rotate(${t * 18 + i * 40})`} />)}</g>
);

/* air mata menetes jatuh ke bantal (partikel) */
export const TearDrops: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (
  <g opacity={k}>{Array.from({length: 4}).map((_, i) => { const ph = ((t * 0.04 + i / 4) % 1); return <path key={i} d={`M ${-30 + i * 20} ${ph * 90} q 6 10 0 14 q -6 -4 0 -14 Z`} fill="#9FD8F0" opacity={1 - ph} />; })}</g>
);

/* noise "nguap" (huruf hoahm) tanpa teks — gelombang kecil keluar */
export const YawnPuff: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (
  <g opacity={k}>{[0, 1, 2].map((i) => { const ph = (t * 0.04 + i / 3) % 1; return <path key={i} d={`M ${ph * 80} ${-10 - ph * 40} q 14 10 0 24`} stroke="#E8ECF4" strokeWidth={4} fill="none" opacity={1 - ph} strokeLinecap="round" />; })}</g>
);

export const randPick = rand;
