// set dressing scene (meja makan, bubble kecil, catatan "JANGAN GANGGU") + util waktu.
import React from 'react';
import {HZ} from '../places/Places';

export const rp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)));
export const smo = (v: number) => v * v * (3 - 2 * v);

// meja makan (di DEPAN karakter duduk): papan, kaki, taplak
export const Table: React.FC<{x: number; w: number; top: number}> = ({x, w, top}) => (
  <g>
    <rect x={x - w / 2} y={top} width={w} height={26} rx={8} fill="#6A4A30" />
    <rect x={x - w / 2} y={top} width={w} height={6} rx={3} fill="#FFFFFF" opacity={0.12} />
    <path d={`M ${x - w / 2 + 30} ${top + 26} L ${x - w / 2 + 50} ${HZ} M ${x + w / 2 - 30} ${top + 26} L ${x + w / 2 - 50} ${HZ}`} stroke="#4A3020" strokeWidth={22} />
    <path d={`M ${x - w * 0.3} ${top} L ${x + w * 0.3} ${top} L ${x + w * 0.26} ${top + 90} L ${x - w * 0.26} ${top + 90} Z`} fill="#E8DCC8" opacity={0.85} />
  </g>
);

// bubble ucapan kecil (teks bagian dari ilustrasi), ekor ke kiri-bawah / kanan-bawah
export const SpeechBubble: React.FC<{text: string; tail?: -1 | 1; t: number; w?: number}> = ({text, tail = -1, t, w = 220}) => (
  <g transform={`translate(0,${Math.sin(t * 0.08) * 4})`}>
    <rect x={-w / 2} y={-56} width={w} height={96} rx={44} fill="#FFFFFF" />
    <path d={`M ${tail * 30} 36 L ${tail * 70} 86 L ${tail * 70 - tail * 50} 36 Z`} fill="#FFFFFF" />
    <text y={6} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={42} fill="#3A2A30">{text}</text>
  </g>
);

// kertas "JANGAN GANGGU" ditempel selotip (miring)
export const DoNotDisturb: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${-6 + Math.sin(t * 0.05) * 1})`}>
    <rect x={-150} y={-90} width={300} height={180} rx={6} fill="#000" opacity={0.3} transform="translate(8,10)" />
    <rect x={-150} y={-90} width={300} height={180} rx={6} fill="#FFF8E6" />
    <rect x={-50} y={-108} width={100} height={34} fill="#E8E0B0" opacity={0.85} transform="rotate(4)" />
    <text y={-10} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={44} fill="#C0283A">JANGAN</text>
    <text y={46} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={44} fill="#C0283A">GANGGU</text>
  </g>
);
