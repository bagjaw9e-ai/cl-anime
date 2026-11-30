// [14-15] "Di dunia medis ... memicu porn-induced erectile dysfunction": dokumen HASIL KONSULTASI DOKTER (kop klinik fiktif);
// baris diagnosis di-stabilo kuning saat "porn-induced..." (zoom diatur di scene).
import React from 'react';
import {CardProps, Highlighter, Txt} from './common';
import {lin} from '../anim';
import {K} from '../klipTheme';

export const MED_DIAG_Y = 392; // y baris diagnosis (untuk zoom)
export const MedicalReport: React.FC<CardProps> = ({T, w, h}) => {
  const hl = lin(T, 41.85, 42.9);
  const rows: Array<[string, string]> = [['Nama pasien', 'Tn. S (fiktif), 29 th'], ['Tanggal', '12 / 11 / 2026'], ['Keluhan', 'gairah ke pasangan menurun']];
  return (
    <svg width={w} height={h}>
      <rect width={w} height={h} rx={10} fill={K.paper} />
      {/* kop klinik */}
      <g transform="translate(40,36)">
        <rect width={64} height={64} rx={14} fill="#1E8F7E" />
        <path d="M 24 12 h 16 v 12 h 12 v 16 h -12 v 12 h -16 v -12 h -12 v -16 h 12 Z" fill="#fff" />
        <Txt x={84} y={30} s={28} w={800} c="#1E5F56">KLINIK SEHAT KELUARGA</Txt>
        <Txt x={84} y={58} s={17} w={600} c="#6A7A74">Poli Andrologi &amp; Psikologi · alamat fiktif · bukan klinik nyata</Txt>
      </g>
      <line x1={40} y1={122} x2={w - 40} y2={122} stroke="#1E5F56" strokeWidth={4} />
      <line x1={40} y1={130} x2={w - 40} y2={130} stroke="#1E5F56" strokeWidth={1.5} />
      <Txt x={w / 2} y={182} s={34} w={800} c={K.ink} a="middle" ls={2}>HASIL KONSULTASI DOKTER</Txt>
      {rows.map(([k, v], i) => (
        <g key={k} transform={`translate(60,${232 + i * 46})`}>
          <Txt x={0} y={0} s={22} w={600} c="#6A6A6A">{k}</Txt><Txt x={200} y={0} s={22} w={700} c={K.ink}>: {v}</Txt>
        </g>
      ))}
      <Txt x={60} y={MED_DIAG_Y - 30} s={20} w={800} c="#8A8274" ls={3}>DIAGNOSIS</Txt>
      <Highlighter x={52} y={MED_DIAG_Y - 6} w={w - 104} h={50} k={hl} />
      <Txt x={60} y={MED_DIAG_Y + 30} s={29} w={800} c={K.ink}>Porn-Induced Erectile Dysfunction (PIED)</Txt>
      <Txt x={60} y={MED_DIAG_Y + 92} s={20} w={800} c="#8A8274" ls={3}>SARAN</Txt>
      {['Hentikan konsumsi pornografi & onani', 'Konseling suami-istri', 'Kontrol ulang 30 hari'].map((s, i) => (
        <Txt key={s} x={60} y={MED_DIAG_Y + 130 + i * 36} s={22} w={600} c="#3A3A3A">• {s}</Txt>
      ))}
      <g transform={`translate(${w - 230},${h - 60})`}>
        <path d="M 0 -20 q 20 -30 40 0 t 40 -6 t 50 4" stroke="#2A4A8A" strokeWidth={3} fill="none" />
        <Txt x={0} y={20} s={16} w={600} c="#6A6A6A">dr. (fiktif), Sp.And</Txt>
      </g>
    </svg>
  );
};
