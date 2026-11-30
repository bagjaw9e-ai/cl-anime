// [24] "wibawa suami sebagai kepala keluarga langsung musnah": Kartu Keluarga (fiktif), kolom "KEPALA KELUARGA" memudar lalu hilang.
import React from 'react';
import {CardProps, TealFocus, Txt} from './common';
import {hash, lin} from '../anim';

export const FK_ROW_Y = 300;
export const FamilyCard: React.FC<CardProps> = ({T, w, h}) => {
  const fade = lin(T, 94.8, 95.9); // "langsung musnah"
  const cols = [50, 110, 400, 640];
  const rows: Array<[string, string, string]> = [['1', 'SUAMI CONTOH', 'KEPALA KELUARGA'], ['2', 'ISTRI CONTOH', 'ISTRI'], ['3', '—', '—']];
  return (
    <svg width={w} height={h}>
      <rect width={w} height={h} rx={8} fill="#F3F6EE" />
      <rect width={w} height={h} rx={8} fill="none" stroke="#7FA88A" strokeWidth={4} />
      <g transform="translate(40,40)">
        <circle cx={34} cy={34} r={30} fill="none" stroke="#3E6E4E" strokeWidth={4} /><path d="M 20 40 L 34 20 L 48 40 Z" fill="#3E6E4E" />
        <Txt x={84} y={34} s={34} w={800} c="#2E4E3A" ls={3}>KARTU KELUARGA</Txt>
        <Txt x={84} y={64} s={18} w={600} c="#5E7A66" mono>No. 3201-0000-0000-0001 · DOKUMEN FIKTIF</Txt>
      </g>
      <rect x={30} y={150} width={w - 60} height={56} fill="#D6E4D6" />
      {['NO', 'NAMA LENGKAP', 'STATUS HUBUNGAN'].map((c, i) => <Txt key={c} x={cols[i] + (i ? 0 : 0)} y={186} s={19} w={800} c="#2E4E3A" ls={2}>{c}</Txt>)}
      {rows.map((r, i) => {
        const y = 206 + i * 94;
        const isKK = i === 0;
        return (
          <g key={i}>
            <line x1={30} y1={y + 94} x2={w - 30} y2={y + 94} stroke="#C6D6C6" strokeWidth={2} />
            <Txt x={cols[0]} y={y + 58} s={26} w={700} c="#2A2A2A">{r[0]}</Txt>
            <Txt x={cols[1]} y={y + 58} s={26} w={700} c="#2A2A2A">{r[1]}</Txt>
            {isKK ? (
              <g>
                <Txt x={cols[2]} y={y + 58} s={26} w={800} c="#2A2A2A" op={1 - fade}>{r[2]}</Txt>
                {/* partikel debu terbawa saat memudar */}
                {fade > 0 && fade < 1 && Array.from({length: 26}).map((_, j) => {
                  const px = cols[2] + hash(j) * 250 + fade * 120 * hash(j + 3), py = y + 50 - fade * 80 * hash(j + 7);
                  return <rect key={j} x={px} y={py} width={5} height={5} fill="#2A2A2A" opacity={(1 - fade) * 0.8} />;
                })}
              </g>
            ) : <Txt x={cols[2]} y={y + 58} s={26} w={700} c="#2A2A2A">{r[2]}</Txt>}
          </g>
        );
      })}
      <TealFocus x={cols[2] - 16} y={FK_ROW_Y - 80} w={300} h={70} k={lin(T, 93.6, 93.9)} />
      <Txt x={w - 40} y={h - 30} s={16} w={600} c="#7A947E" a="end" mono>CONTOH · BUKAN DATA ASLI</Txt>
    </svg>
  );
};
