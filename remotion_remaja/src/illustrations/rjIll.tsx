// ILUSTRASI BARU video "sejak remaja" yang berdiri sendiri di dunia (yang menempel di tangan ada di components/RemajaProps.tsx).
// Semua dipakai lewat interaksi karakter: dipungut, dibuka, disemprot, diinjak, ditekan, dst. Titik 0,0 = dasar benda di lantai kecuali disebut lain.
import React from 'react';
import {useSid} from '../components/Phone';
import {Glow} from '../components/Night';
import {PinkSlab, TabSwarm} from '../components/RemajaProps';
import {TubeLed} from '../components/TubeLed';
import {mix} from '../theme';

const F = 'Poppins', PINK = '#FF4FA3';
const cl = (v: number) => Math.max(0, Math.min(1, v));
const rnd = (s: number) => { const x = Math.sin(s * 91.7 + 47.3) * 43758.5453; return x - Math.floor(x); };

/* HP "18+" meluncur di lantai basah: v = kecepatan 0..1 (garis air di belakang, ke kiri) */
export const SlidingPhone: React.FC<{t: number; v?: number}> = ({t, v = 1}) => (
  <g>
    <Glow rx={170} ry={46} y={6} color={PINK} op={0.55} />
    {v > 0.02 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-70 - i * 34} ${-10 + i * 7} q ${-50 - i * 10} ${-20 - rnd(i) * 26} ${-110 - i * 18} ${4}`} stroke="#E6F2FF" strokeWidth={4 - i * 0.5} fill="none" strokeLinecap="round" opacity={v * (0.8 - i * 0.13)} />)}
    {v > 0.02 && Array.from({length: 12}).map((_, i) => { const u = (t * 0.06 + i / 12) % 1; return <circle key={i} cx={-60 - u * 170} cy={-Math.sin(u * Math.PI) * (22 + rnd(i) * 46)} r={3 + rnd(i * 2) * 3} fill="#DCEBFF" opacity={v * (1 - u)} />; })}
    <g transform="translate(0,-12) scale(1,0.52) rotate(74)"><PinkSlab t={t} w={66} glow={0} /></g>
  </g>
);

/* Hidran lapangan: open 0..1 (tutup samping terbuka + semburan bocor pink) — sambungan selang di KANAN */
export const FieldHydrant: React.FC<{t: number; open?: number}> = ({t, open = 1}) => {
  const id = useSid('hy');
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FF7A5A" /><stop offset="0.25" stopColor="#D92C20" /><stop offset="1" stopColor="#6E0F0B" /></linearGradient></defs>
      <Glow y={-90} rx={190} ry={170} color={PINK} op={0.4 * open} /><ellipse cy={4} rx={86} ry={15} fill="#05070B" opacity={0.6} />
      <rect x={-56} y={-20} width={112} height={20} rx={5} fill="#8C1610" /><rect x={-40} y={-168} width={80} height={150} rx={10} fill={`url(#${id})`} /><rect x={-50} y={-176} width={100} height={20} rx={6} fill="#B8221A" />
      <path d="M -42 -176 Q -40 -226 0 -228 Q 40 -226 42 -176 Z" fill={`url(#${id})`} /><g transform={`translate(0,-232) rotate(${open * 200})`}><rect x={-15} y={-10} width={30} height={20} rx={4} fill="#E0B24C" /></g>
      <rect x={-68} y={-122} width={32} height={42} rx={6} fill="#B8221A" /><rect x={-80} y={-114} width={16} height={26} rx={4} fill="#E0B24C" />
      <rect x={36} y={-126} width={36} height={48} rx={6} fill="#B8221A" /><rect x={68} y={-120} width={22} height={36} rx={4} fill="#E0B24C" />
      <circle cy={-102} r={25} fill="#8C1610" stroke="#FF8A6A" strokeWidth={3} /><circle cy={-102} r={11} fill={mix('#3A0806', PINK, open)} />
      <path d="M -34 -160 V -26" stroke="#FFC0A0" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      {open > 0.05 && Array.from({length: 14}).map((_, i) => { const u = (t * 0.045 + i / 14) % 1, a = -0.7 + rnd(i) * 1.5; return <circle key={i} cx={90 + Math.cos(a) * u * 74} cy={-102 + Math.sin(a) * u * 60 + u * u * 80} r={2.5 + rnd(i * 3) * 3.5} fill={i % 3 ? '#FF9CD0' : '#FFFFFF'} opacity={open * (1 - u)} />; })}
    </g>
  );
};
/* genangan pink bercahaya yang meluas: k 0..1 */
export const PinkFlood: React.FC<{t: number; k?: number; w?: number}> = ({t, k = 1, w = 520}) => {
  const W = w * (0.12 + 0.88 * cl(k));
  return <g opacity={cl(k * 4)}><Glow rx={W * 1.15} ry={W * 0.26} color={PINK} op={0.5} /><path d={`M ${-W} 0 C ${-W * 0.9} ${-W * 0.13} ${-W * 0.4} ${-W * 0.09} 0 ${-W * 0.12} C ${W * 0.5} ${-W * 0.15} ${W * 0.95} ${-W * 0.08} ${W} ${W * 0.01} C ${W * 0.9} ${W * 0.13} ${W * 0.3} ${W * 0.1} ${-W * 0.1} ${W * 0.13} C ${-W * 0.6} ${W * 0.15} ${-W * 0.98} ${W * 0.1} ${-W} 0 Z`} fill={PINK} opacity={0.62} /><path d={`M ${-W * 0.7} ${-W * 0.03} Q ${-W * 0.1} ${-W * 0.1} ${W * 0.6} ${-W * 0.05}`} stroke="#FFE0F0" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
    {[0, 1, 2, 3].map((i) => { const p = ((t + i * 13) % 52) / 52; return <ellipse key={i} cx={W * (-0.55 + i * 0.36)} cy={W * 0.03 * (i % 2 ? 1 : -1)} rx={8 + p * 54} ry={(8 + p * 54) * 0.2} fill="none" stroke="#FFD6EA" strokeWidth={2.4} opacity={1 - p} />; })}</g>;
};
/* api kecil "NGGAK NYAMAN": k = besar api 1..0 */
export const WorryFire: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const fl = (o: number, a: number) => Math.sin(t * 0.33 + o) * a + Math.sin(t * 0.71 + o * 2) * a * 0.5;
  const tongue = (w: number, h: number, o: number) => `M ${-w} 0 C ${-w * 1.3} ${-h * 0.35} ${-w * 0.45 + fl(o, 5)} ${-h * 0.5} ${-w * 0.35 + fl(o + 1, 9)} ${-h * 0.86} C ${-w * 0.05} ${-h * 0.7} ${fl(o + 2, 8)} ${-h * 0.8} ${w * 0.1 + fl(o, 12)} ${-h} C ${w * 0.5} ${-h * 0.72} ${w * 0.3 + fl(o + 3, 6)} ${-h * 0.55} ${w * 0.62} ${-h * 0.5} C ${w * 1.35} ${-h * 0.3} ${w * 1.1} 0 ${w} 0 Z`;
  return (
    <g>
      <Glow y={-70} rx={270 * (0.4 + 0.6 * k)} ry={220 * (0.4 + 0.6 * k)} color="#FF7A2A" op={0.6 * k} /><ellipse rx={92} ry={14} fill="#0A0504" />
      <path d="M -74 -2 L 60 -22 M -62 -20 L 76 -2" stroke="#3A2012" strokeWidth={17} strokeLinecap="round" />
      {k > 0.02 && <g transform={`scale(${0.35 + 0.65 * k},${k})`}><path d={tongue(76, 196, 0)} fill="#FF4A1A" /><path d={tongue(54, 146, 2)} fill="#FF9A1F" /><path d={tongue(31, 92, 4)} fill="#FFE27A" />{[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 0.024 + i / 6) % 1; return <circle key={i} cx={-50 + rnd(i) * 100 + Math.sin(u * 9 + i) * 12} cy={-120 - u * 140} r={3.4 * (1 - u) + 1} fill="#FFC24A" opacity={1 - u} />; })}</g>}
      <g transform="translate(0,34)" opacity={0.35 + 0.65 * cl(k * 2)}><rect x={-112} y={-18} width={224} height={40} rx={9} fill="#1A0A06" stroke="#FF8A3A" strokeWidth={3} /><text textAnchor="middle" y={11} fontFamily={F} fontWeight={800} fontSize={25} fill="#FFD9A8">NGGAK NYAMAN</text></g>
    </g>
  );
};
/* tumpukan TUGAS & TAGIHAN (sumber masalah) yang masih berdiri */
export const WorkPile: React.FC<{t: number; smoke?: number}> = ({t, smoke = 0.6}) => (
  <g>
    <Glow y={-120} rx={210} ry={180} color="#FFE2B0" op={0.3} /><ellipse cy={3} rx={150} ry={16} fill="#05070B" opacity={0.6} />
    {Array.from({length: 13}).map((_, i) => { const y = -8 - i * 17, dx = Math.sin(i * 2.1) * 13 + Math.sin(t * 0.07) * i * 0.35, c = ['#F1EBDD', '#E3DBC8', '#F8F3E8', '#D8E2EE'][i % 4]; return <g key={i} transform={`translate(${dx},${y}) rotate(${Math.sin(i * 3.7) * 4})`}><rect x={-104} y={-10} width={208} height={17} rx={2} fill={c} stroke="#8C8470" strokeWidth={1.6} /><path d="M -96 -2 H 60" stroke="#A8A08C" strokeWidth={2} />{i % 5 === 2 && <rect x={62} y={-10} width={24} height={17} fill="#D2342A" />}</g>; })}
    <g transform={`translate(${Math.sin(t * 0.07) * 4 - 4},-232) rotate(-5)`}><rect x={-98} y={-24} width={196} height={44} rx={5} fill="#F8F3E8" stroke="#8C8470" strokeWidth={2} /><text textAnchor="middle" y={11} fontFamily={F} fontWeight={800} fontSize={31} fill="#24407E">TUGAS</text></g>
    <g transform="translate(30,-108) rotate(7)"><rect x={-92} y={-27} width={184} height={52} rx={5} fill="#FFF6DE" stroke="#C04A3A" strokeWidth={3} /><text textAnchor="middle" y={11} fontFamily={F} fontWeight={800} fontSize={31} fill="#C2281E">TAGIHAN</text></g>
    {[0, 1].map((i) => <g key={i} transform={`translate(${i ? 118 : -128},${-8}) rotate(${i ? 16 : -12}) scale(1,0.5)`}><rect x={-34} y={-40} width={68} height={62} rx={2} fill="#EDE6D6" stroke="#8C8470" strokeWidth={2} /></g>)}
    {smoke > 0 && [0, 1, 2, 3].map((i) => { const u = (t * 0.009 + i * 0.25) % 1; return <path key={i} d={`M ${-60 + i * 40} ${-250 - u * 60} q 22 -26 0 -52 q -22 -26 0 -52`} stroke="#DCE4F0" strokeWidth={9} strokeLinecap="round" fill="none" opacity={smoke * 0.34 * Math.sin(u * Math.PI)} />; })}
  </g>
);
/* lampu lantai "JALUR CEPAT": panah menyala berurutan ke kanan (perspektif lantai), 0,0 = tengah jalur; on 0..1 */
export const FastLane: React.FC<{t: number; on?: number; n?: number}> = ({t, on = 1, n = 7}) => (
  <g opacity={0.25 + 0.75 * on}>
    <path d={`M ${-n * 66} -34 H ${n * 66 + 40} L ${n * 66 + 80} 40 H ${-n * 66 - 30} Z`} fill="#0A1A16" opacity={0.75} /><path d={`M ${-n * 66} -34 H ${n * 66 + 40} M ${-n * 66 - 30} 40 H ${n * 66 + 80}`} stroke="#3AF0B0" strokeWidth={6} opacity={on} />
    {Array.from({length: n}).map((_, i) => { const p = ((i - t * 0.28) % 4 + 4) % 4, l = p < 1.2 ? 1 : 0.22; return <g key={i} transform={`translate(${(i - (n - 1) / 2) * 128},2)`}><path d="M -40 -24 H 6 L 48 0 L 10 27 H -44 L -2 0 Z" fill="#3AF0B0" opacity={on * l} />{l === 1 && <Glow rx={100} ry={36} color="#3AF0B0" op={0.5 * on} />}</g>; })}
    <g transform="translate(0,84)"><rect x={-128} y={-26} width={256} height={52} rx={10} fill="#06130F" stroke="#3AF0B0" strokeWidth={4} /><text textAnchor="middle" y={13} fontFamily={F} fontWeight={800} fontSize={35} fill="#C9FFE9">JALUR CEPAT</text></g>
  </g>
);
/* layar laptop melayang "RAM 99%" di belakang kerumunan tab; 0,0 = tengah layar */
export const RamScreen: React.FC<{t: number; tabs?: boolean; pct?: string}> = ({t, tabs, pct = '99'}) => {
  const id = useSid('rs'), fl = Math.sin(t * 0.8) > -0.6 ? 1 : 0.75;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#152244" /><stop offset="1" stopColor="#080D1C" /></linearGradient></defs>
      <Glow rx={400} ry={330} color="#5A8AF0" op={0.45} /><rect x={-262} y={-210} width={524} height={420} rx={20} fill="#1A1C25" stroke="#8A91A6" strokeWidth={5} /><rect x={-244} y={-192} width={488} height={384} rx={9} fill={`url(#${id})`} />
      {Array.from({length: 14}).map((_, i) => { const x = -226 + rnd(i) * 330, y = -88 + rnd(i * 2.2) * 200; return <g key={i} transform={`translate(${x},${y + Math.sin(t * 0.05 + i) * 3})`}><rect width={118} height={70} rx={6} fill="#1C2C54" stroke="#4A68A8" strokeWidth={2.4} /><rect width={118} height={16} rx={6} fill="#34508C" /><rect x={98} y={3} width={13} height={10} rx={3} fill="#E8443A" /></g>; })}
      <g transform="translate(0,-142)"><rect x={-232} y={-42} width={464} height={78} rx={10} fill="#0A0E1A" /><text x={-216} y={12} fontFamily={F} fontWeight={800} fontSize={38} fill="#F4F0E8">RAM</text><rect x={-116} y={-22} width={188} height={36} rx={8} fill="#22283A" /><rect x={-116} y={-22} width={186} height={36} rx={8} fill="#F0332A" opacity={fl} /><text x={222} y={12} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={42} fill="#FF6A5A" opacity={fl}>{pct}%</text></g>
      {tabs && <g transform="translate(-160,330)"><TabSwarm t={t} /></g>}
    </g>
  );
};
/* jam LED "5:00" kecil berpenjepit di pagar/bangku */
export const ClipLed: React.FC<{text: string; h?: number; label?: string}> = ({text, h = 54, label}) => <g><rect x={-10} y={h * 0.7} width={20} height={h * 1.4} fill="#141A26" /><TubeLed text={text} h={h} label={label} /></g>;
