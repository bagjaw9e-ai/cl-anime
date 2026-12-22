// Lembar SCAN MRI otak tampak SAMPING (sagittal) — desain BARU video "seribu adegan" (bukan otak kartun / otak 3D / otak diperban lama).
// Film biru kehitaman, otak abu-kebiruan dengan lipatan girus, serebelum + batang otak; area rusak = bercak gelap + retakan (dmg 0..1).
// Label di strip putih bawah (mis. "PMO" / "KOKAIN"). Bercahaya dari belakang (lightbox) supaya jadi objek paling terang.
import React from 'react';
import {useSid} from './Phone';

const F = 'Poppins';
// kontur otak sagittal (frontal di KIRI), satuan: lebar 200, pusat (0,0)
export const BRAIN_SAG = 'M -92 6 C -100 -30 -82 -66 -48 -82 C -18 -96 22 -96 52 -84 C 82 -72 100 -44 98 -14 C 97 8 90 22 78 30 C 66 38 52 36 44 44 C 34 54 18 54 6 50 C -10 46 -22 52 -40 48 C -62 44 -88 34 -92 6 Z';
const CEREB = 'M 44 44 C 52 36 66 38 78 32 C 90 40 92 58 80 66 C 66 74 48 70 40 60 C 38 54 40 48 44 44 Z';
const STEM = 'M 22 50 C 30 54 36 56 40 60 C 38 76 34 92 30 108 L 16 108 C 18 90 20 70 22 50 Z';
const GYRI = [
  'M -70 -40 C -56 -54 -40 -50 -30 -62', 'M -78 -6 C -62 -20 -50 -10 -38 -26 C -28 -38 -14 -30 -4 -44', 'M -60 24 C -48 12 -34 22 -22 8 C -10 -4 4 6 16 -8',
  'M -14 -70 C 0 -58 14 -72 28 -60', 'M 30 -40 C 42 -52 56 -42 70 -50', 'M 26 -10 C 40 -22 56 -10 72 -20 C 80 -24 88 -18 92 -24',
  'M -36 38 C -22 30 -8 40 6 30 C 18 22 30 30 40 24', 'M -4 -14 C 6 -24 18 -18 26 -28',
];
const CORPUS = 'M -40 -6 C -24 -24 20 -26 40 -8 C 30 -14 -20 -16 -34 0 Z';
// area rusak (dipakai juga untuk pola "sama" PMO vs KOKAIN): frontal-PFC, striatum, temporal
const DMG = [{x: -66, y: -26, rx: 22, ry: 17}, {x: -8, y: 12, rx: 18, ry: 13}, {x: 30, y: 26, rx: 16, ry: 11}, {x: -40, y: 22, rx: 13, ry: 10}];
const CRACKS = ['M -78 -40 L -66 -28 L -72 -16 L -60 -6', 'M -14 0 L -6 10 L -12 20 L -2 28', 'M 24 18 L 32 26 L 28 34'];

export const ScanBrain: React.FC<{dmg?: number; crack?: number; t?: number; tint?: string; s?: number}> = ({dmg = 0, crack = 0, t = 0, tint = '#BFD6F2', s = 1}) => {
  const id = useSid('sb');
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <radialGradient id={`${id}g`} cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor={tint} stopOpacity={0.92} />
          <stop offset="0.7" stopColor={tint} stopOpacity={0.62} />
          <stop offset="1" stopColor={tint} stopOpacity={0.35} />
        </radialGradient>
        <clipPath id={`${id}c`}><path d={BRAIN_SAG} /></clipPath>
      </defs>
      <path d={STEM} fill={tint} opacity={0.5} />
      <path d={CEREB} fill={tint} opacity={0.62} />
      <path d={'M 46 50 C 58 46 70 48 80 52 M 44 58 C 56 56 68 60 78 62'} stroke="#26364F" strokeWidth={2} fill="none" opacity={0.6} />
      <path d={BRAIN_SAG} fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`}>
        {GYRI.map((d, i) => <path key={i} d={d} stroke="#2E4262" strokeWidth={3.2} fill="none" strokeLinecap="round" opacity={0.75} />)}
        <path d={CORPUS} fill="#3A5170" opacity={0.7} />
        {DMG.map((d, i) => (
          <ellipse key={i} cx={d.x} cy={d.y} rx={d.rx * (0.4 + 0.6 * dmg)} ry={d.ry * (0.4 + 0.6 * dmg)} fill="#05070C"
            opacity={dmg * (0.82 + 0.1 * Math.sin(t * 0.08 + i))} />
        ))}
      </g>
      <path d={BRAIN_SAG} fill="none" stroke="#E6F0FF" strokeWidth={2.2} opacity={0.75} />
      {crack > 0 && CRACKS.map((d, i) => (
        <path key={i} d={d} stroke="#FF5A4A" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={60} strokeDashoffset={60 * (1 - Math.min(1, crack * 1.4 - i * 0.2))} opacity={0.95} />
      ))}
    </g>
  );
};

// Lembar film MRI di lightbox (w x h), label di strip bawah
export const ScanFilm: React.FC<{w?: number; h?: number; label?: string; dmg?: number; crack?: number; t?: number; glow?: number; labelColor?: string}> = ({
  w = 150, h = 180, label, dmg = 0.8, crack = 0, t = 0, glow = 1, labelColor = '#0A0D14',
}) => {
  const id = useSid('sf');
  const bh = label ? h * 0.17 : 0;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1A2A44" />
          <stop offset="1" stopColor="#0B1322" />
        </linearGradient>
      </defs>
      {glow > 0 && [1.5, 1.22, 1.06].map((k, i) => (
        <rect key={i} x={(-w / 2) * k} y={(-h / 2) * k} width={w * k} height={h * k} rx={10 * k} fill="#8FC1FF" opacity={glow * (0.05 + i * 0.05)} />
      ))}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={`url(#${id}f)`} stroke="#9CC4F2" strokeWidth={2} strokeOpacity={0.7} />
      {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={-w / 2 + 6} x2={-w / 2 + 16} y1={-h / 2 + h * k * 0.5} y2={-h / 2 + h * k * 0.5} stroke="#9CC4F2" strokeWidth={1.4} opacity={0.5} />)}
      <g transform={`translate(0,${-bh / 2 - h * 0.02})`}><ScanBrain dmg={dmg} crack={crack} t={t} s={(Math.min(w, (h - bh) * 1.05) * 0.82) / 200} /></g>
      {label && (
        <g>
          <rect x={-w / 2 + 6} y={h / 2 - bh - 4} width={w - 12} height={bh} rx={3} fill="#F2F5FA" />
          <text x={0} y={h / 2 - bh / 2 + bh * 0.24} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={bh * 0.66} letterSpacing={1.5} fill={labelColor}>{label}</text>
        </g>
      )}
    </g>
  );
};
