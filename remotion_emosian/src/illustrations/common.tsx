// Helper ilustrasi video "sebelum tidur": glow ala ref-1 (salinan blur di belakang), garis putus-putus, ease.
import React from 'react';
import {useSid} from '../components/Phone';

export const cl = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const sm = (v: number) => { const x = cl(v); return x * x * (3 - 2 * x); };
export const lin = (v: number, a: number, b: number) => cl((v - a) / (b - a));
export const bout = (x: number, s = 1.7) => { x = cl(x) - 1; return x * x * ((s + 1) * x + s) + 1; };
export const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// Glow: isi digambar 2x — salinan blur (warna glow) di belakang + aslinya
export const GlowTd: React.FC<{children: React.ReactNode; r?: number; op?: number}> = ({children, r = 10, op = 0.9}) => {
  const id = useSid('gl');
  return (
    <g>
      <defs>
        <filter id={id} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={r} /></filter>
      </defs>
      <g filter={`url(#${id})`} opacity={op}>{children}</g>
      {children}
    </g>
  );
};

// Blur (untuk objek "teredam"/buram)
export const Blurred: React.FC<{children: React.ReactNode; r: number}> = ({children, r}) => {
  const id = useSid('bl');
  if (r < 0.2) return <>{children}</>;
  return (
    <g>
      <defs><filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={r} /></filter></defs>
      <g filter={`url(#${id})`}>{children}</g>
    </g>
  );
};

export const Label: React.FC<{x?: number; y?: number; text: string; size?: number; fill?: string; ls?: number; weight?: number; anchor?: 'middle' | 'start' | 'end'; op?: number}> = ({
  x = 0, y = 0, text, size = 26, fill = '#E8ECF4', ls = 0.12, weight = 800, anchor = 'middle', op = 1,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily="Poppins" fontWeight={weight} fontSize={size} fill={fill} letterSpacing={size * ls} opacity={op}>{text}</text>
);
