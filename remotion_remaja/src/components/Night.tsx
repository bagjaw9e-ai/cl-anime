// Komponen dasar gaya siluet + rim (dipakai ulang dari "seribu adegan" sebagai komponen TEKNIS) (ref: siluet + rim light oranye, satu sumber cahaya, glow biru, lantai basah memantul).
import React from 'react';
import {useSid} from './Phone';
import {Character, CharacterProps} from './Character';

export const NAVY = '#1F2747';
export const RIM = '#FF9A4A';
export const COLD = '#7FB2FF';
export const LED = '#FF2A1F';

// Halo radial lembut (gradien, tanpa blur filter → ringan)
export const Glow: React.FC<{x?: number; y?: number; rx: number; ry?: number; color?: string; op?: number}> = ({x = 0, y = 0, rx, ry, color = RIM, op = 0.5}) => {
  const id = useSid('gl');
  return (
    <g>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={op} />
          <stop offset="0.35" stopColor={color} stopOpacity={op * 0.55} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#${id})`} />
    </g>
  );
};

// Kerucut cahaya dari lampu (x,y) ke lantai: trapesium bergradien + debu melayang di dalamnya
export const LightCone: React.FC<{x: number; y: number; floor: number; w0?: number; w1?: number; color?: string; op?: number; t?: number; dust?: number; skew?: number}> = ({
  x, y, floor, w0 = 30, w1 = 520, color = '#FFC88A', op = 0.32, t = 0, dust = 14, skew = 0,
}) => {
  const id = useSid('cone');
  const h = floor - y;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1={y} x2="0" y2={floor} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={color} stopOpacity={op} />
          <stop offset="0.7" stopColor={color} stopOpacity={op * 0.45} />
          <stop offset="1" stopColor={color} stopOpacity={op * 0.12} />
        </linearGradient>
      </defs>
      <path d={`M ${x - w0 / 2} ${y} L ${x + w0 / 2} ${y} L ${x + skew + w1 / 2} ${floor} L ${x + skew - w1 / 2} ${floor} Z`} fill={`url(#${id})`} />
      {Array.from({length: dust}).map((_, i) => {
        const r = (s: number) => { const v = Math.sin((i + 1) * s * 12.9898) * 43758.5453; return v - Math.floor(v); };
        const k = (r(1.7) + t * (0.0016 + r(2.3) * 0.002)) % 1; // turun pelan
        const yy = y + 30 + k * (h - 40);
        const half = w0 / 2 + ((w1 - w0) / 2) * ((yy - y) / h);
        const xx = x + skew * ((yy - y) / h) + (r(3.1) - 0.5) * 1.8 * half + Math.sin(t * 0.03 + i) * 8;
        return <circle key={i} cx={xx} cy={yy} r={1.4 + r(5.5) * 2.2} fill="#FFE8C8" opacity={(0.25 + r(7.7) * 0.5) * Math.sin(k * Math.PI)} />;
      })}
    </g>
  );
};

// Pantulan lantai basah: isi digambar normal + dicerminkan terhadap garis lantai, memudar + sedikit memanjang (riak air)
export const WetReflect: React.FC<{children: React.ReactNode; floor: number; op?: number; depth?: number; stretch?: number}> = ({children, floor, op = 0.28, depth = 360, stretch = 1.15}) => {
  const id = useSid('wr');
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1={floor} x2="0" y2={floor + depth} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity={1} />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-4000} y={floor} width={9000} height={depth + 10}>
          <rect x={-4000} y={floor} width={9000} height={depth} fill={`url(#${id}g)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}m)`} opacity={op}>
        <use href={`#${id}c`} transform={`translate(0,${floor * (1 + stretch)}) scale(1,${-stretch})`} />
      </g>
      <g id={`${id}c`}>{children}</g>
    </g>
  );
};

// Karakter pria gaya SILUET TERSOROT (video sejak remaja: lebih terang dari VO 14, sil 0,20): kemeja navy lengan digulung, disorot terang -> wajah & baju kebaca jelas,
// sisi jauh dari lampu tetap gelap , rim oranye dari arah lampu + rim biru dingin tipis di sisi lain.
export const SIL_LIT = 0.2;
export const SilMan: React.FC<CharacterProps> = (props) => (
  <Character outfit="rollshirt" sil={SIL_LIT} {...props} />
);
