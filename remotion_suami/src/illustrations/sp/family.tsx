// Ilustrasi bagian 3 (keluarga) + CTA (rumah subuh). (0,0) = pusat / tengah bawah elemen.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {rand} from '../../theme';
import {HandsetNk} from '../nk/shared';
import {SmallLabel} from './ui';
import {Halo} from '../../components/Lit';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/* label kursi "KEPALA KELUARGA" yang terlepas & jatuh (fall 0..1) */
export const FallingLabel: React.FC<{text: string; fall: number; k?: number; size?: number}> = ({text, fall, k = 1, size = 24}) => {
  const f = clamp(fall);
  return (
    <g transform={`translate(${f * 40},${f * f * 300}) rotate(${f * 70})`} opacity={1 - clamp((f - 0.85) / 0.15) * 0.6}>
      <SmallLabel text={text} size={size} k={k} />
    </g>
  );
};

/* zona DINGIN (sisi suami): kabut biru + kristal es + salju halus. w x h, pusat (0,0) */
export const FrostZone: React.FC<{t: number; k: number; w?: number; h?: number}> = ({t, k, w = 520, h = 560}) => k <= 0 ? null : (
  <g opacity={k}>
    <Halo rx={w * 0.6} ry={h * 0.6} color="#8FC8FF" op={0.3} />
    {Array.from({length: 14}).map((_, i) => {
      const ph = (t * 0.012 + rand(i) ) % 1, x = (rand(i * 3.1) - 0.5) * w;
      return <circle key={i} cx={x + Math.sin(ph * 6 + i) * 12} cy={-h / 2 + ph * h} r={2.5 + rand(i * 2) * 3} fill="#E6F4FF" opacity={Math.sin(ph * Math.PI) * 0.85} />;
    })}
    {Array.from({length: 6}).map((_, i) => {
      const x = (rand(i * 5.3) - 0.5) * w * 0.8, y = (rand(i * 7.7) - 0.5) * h * 0.7, s = 14 + rand(i) * 12;
      return <g key={`c${i}`} transform={`translate(${x},${y}) rotate(${t * 0.5 + i * 20})`} opacity={0.55 + 0.3 * Math.sin(t * 0.1 + i)}>
        {[0, 60, 120].map((r) => <line key={r} x1={-s} x2={s} y1={0} y2={0} stroke="#DDF0FF" strokeWidth={3} transform={`rotate(${r})`} />)}
      </g>;
    })}
  </g>
);
/* zona HANGAT (sisi istri & anak): glow kuning lembut + partikel hangat naik */
export const WarmZone: React.FC<{t: number; k: number; w?: number; h?: number}> = ({t, k, w = 560, h = 560}) => k <= 0 ? null : (
  <g opacity={k}>
    <Halo rx={w * 0.6} ry={h * 0.6} color="#FFC56A" op={0.3} />
    {Array.from({length: 8}).map((_, i) => { const ph = (t * 0.015 + rand(i * 4)) % 1; return <circle key={i} cx={(rand(i * 2.3) - 0.5) * w * 0.8} cy={h / 3 - ph * h * 0.8} r={3 + rand(i) * 3} fill="#FFE2A0" opacity={Math.sin(ph * Math.PI) * 0.8} />; })}
  </g>
);

/* garis "pengabaian": tanda tanya kecil ? di atas kepala orang yang tidak menoleh — tidak dipakai teks; titik-titik obrolan */
export const ChatDots: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (
  <g opacity={k}>
    <path d="M -50 -30 Q -50 -60 0 -60 Q 50 -60 50 -30 Q 50 0 0 0 L -14 18 L -10 0 Q -50 0 -50 -30 Z" fill="#F2F4F8" />
    {[0, 1, 2].map((i) => <circle key={i} cx={-22 + i * 22} cy={-30} r={7} fill="#5A606C" opacity={0.4 + 0.6 * Math.max(0, Math.sin(t * 0.3 - i * 0.8))} />)}
  </g>
);

/* TONG SAMPAH depan rumah (label SAMPAH): lid 0..1 terbuka; HP yang dibuang digambar scene */
export const TrashBin: React.FC<{t: number; lid?: number; label?: number; shake?: number}> = ({t, lid = 0, label = 0, shake = 0}) => {
  const sx = shake > 0 ? Math.sin(t * 2.2) * 4 * shake : 0;
  return (
    <g transform={`translate(${sx},0)`}>
      <path d="M -80 -230 L 80 -230 L 66 0 L -66 0 Z" fill="#3E5A4A" stroke="#1A2620" strokeWidth={6} strokeLinejoin="round" />
      {[-40, 0, 40].map((x) => <line key={x} x1={x} y1={-210} x2={x * 0.85} y2={-20} stroke="#2E443A" strokeWidth={6} />)}
      <g transform={`rotate(${-lid * 70},-86,-236)`}>
        <rect x={-92} y={-256} width={184} height={26} rx={8} fill="#4E6E5C" stroke="#1A2620" strokeWidth={6} />
        <rect x={-24} y={-272} width={48} height={18} rx={6} fill="#4E6E5C" stroke="#1A2620" strokeWidth={5} />
      </g>
      <SmallLabel x={0} y={-130} text="SAMPAH" size={24} k={label} />
    </g>
  );
};
/* HP 18+ yang dilempar (arc dari tangan ke tong): u 0..1 */
export const ThrownPhone: React.FC<{t: number; u: number; from: [number, number]; to: [number, number]}> = ({t, u, from, to}) => {
  if (u <= 0 || u >= 1) return null;
  const x = from[0] + (to[0] - from[0]) * u, y = from[1] + (to[1] - from[1]) * u - Math.sin(u * Math.PI) * 160;
  return <g transform={`translate(${x},${y}) rotate(${u * 300})`}><HandsetNk t={t} w={56} h={104} badge={1} on={1 - u * 0.5} /></g>;
};

/* KARTU HP BERSIH "PMO SAVIOR" + ikon link (CTA): layar terang bersih (tanpa 18+), logo, tombol link berdenyut */
export const PhoneCardPMO: React.FC<{t: number; k?: number; tap?: number; w?: number}> = ({t, k = 1, tap = 0, w = 340}) => {
  if (k <= 0) return null;
  const h = w * 1.7, e = 1 - Math.pow(1 - clamp(k), 3), pul = 1 + 0.05 * Math.sin(t * 0.25);
  return (
    <g transform={`scale(${0.6 + 0.4 * e})`} opacity={e}>
      <Halo rx={w * 1.2} ry={h * 0.8} color="#FFE6A0" op={0.22} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.13} fill="#14151B" stroke="#E8ECF4" strokeWidth={5} />
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} rx={w * 0.1} fill="#0E1018" />
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h * 0.5} rx={w * 0.1} fill="#1A1C26" />
      <foreignObject x={-w / 2 + 26} y={-h * 0.36} width={w - 52} height={(w - 52) * 0.68}>
        <Img src={staticFile('pmo_savior.png')} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
      </foreignObject>
      {/* tombol link */}
      <g transform={`translate(0,${h * 0.2}) scale(${pul * (1 - tap * 0.08)})`}>
        <rect x={-w * 0.36} y={-34} width={w * 0.72} height={68} rx={34} fill="#E8203A" />
        <g transform={`translate(${-w * 0.2},0) rotate(-45)`} stroke="#FFFFFF" strokeWidth={6} fill="none">
          <rect x={-22} y={-9} width={26} height={18} rx={9} /><rect x={-4} y={-9} width={26} height={18} rx={9} />
        </g>
        <text x={w * 0.06} y={11} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={30} fill="#FFFFFF">LINK</text>
      </g>
      {tap > 0 && <circle cx={0} cy={h * 0.2} r={40 + tap * 80} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={1 - tap} />}
      <rect x={-w * 0.12} y={-h / 2 + 22} width={w * 0.24} height={10} rx={5} fill="#0A0A0E" />
    </g>
  );
};

/* sosok keluarga (siluet sederhana gaya ref: kepala bulat, badan batang) lewat di belakang sofa (bagian 3, beat 26) */
export const FamilyPassers: React.FC<{t: number; k?: number; span?: number}> = ({t, k = 1, span = 900}) => (
  <g opacity={k}>
    {[0, 1].map((i) => {
      const u = ((t * 0.0035 + i * 0.5) % 1), x = -span / 2 + u * span, bob = Math.abs(Math.sin(t * 0.25 + i)) * 6;
      const sc = i === 0 ? 1 : 0.7;
      return (
        <g key={i} transform={`translate(${x},${-bob}) scale(${sc})`} opacity={Math.sin(u * Math.PI)}>
          <circle cx={0} cy={-360} r={44} fill={i === 0 ? '#C98A9B' : '#E8D27A'} stroke="#1A1D22" strokeWidth={5} />
          <path d="M -46 -310 Q 0 -324 46 -310 L 60 -100 L -60 -100 Z" fill={i === 0 ? '#B8A0C0' : '#E8D27A'} stroke="#1A1D22" strokeWidth={5} />
          {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 22} -100 L ${sd * 22 + Math.sin(t * 0.25 + sd + i) * 14} 0`} stroke="#4A4E5C" strokeWidth={22} strokeLinecap="round" />)}
          {i === 0 && <rect x={36} y={-250} width={60} height={40} rx={6} fill="#E8E2D6" stroke="#1A1D22" strokeWidth={4} />}
          {i === 1 && <circle cx={50} cy={-200} r={18} fill="#FF8A5A" stroke="#1A1D22" strokeWidth={4} />}
        </g>
      );
    })}
  </g>
);
