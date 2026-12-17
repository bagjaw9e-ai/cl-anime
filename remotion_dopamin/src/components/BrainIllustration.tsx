// OTAK SPONS (baru): otak berpori seperti spons dapur — kering = abu-pink pucat, makin "diguyur" dopamin = menyerap pink menyala, mengembang,
// lalu kepenuhan: berat, melorot (droop), menetes terus. Digambar di pusat (0,0), lebar ±300.
import React from 'react';
import {useSid} from './Phone';
import {Glow} from './Night';
import {mix} from '../theme';

const rnd = (s: number) => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const PINK = '#FF4FA3';

// wet 0..1 = seberapa basah/menyerap, droop 0..1 = melorot kepenuhan (beat 9), drip 0..1 = intensitas tetesan, t = frame
export const SpongeBrain: React.FC<{t: number; wet?: number; droop?: number; drip?: number; glow?: number; s?: number}> = ({t, wet = 0, droop = 0, drip = 0, glow = 1, s = 1}) => {
  const id = useSid('sb');
  const swell = 1 + wet * 0.06 + Math.sin(t * 0.09) * 0.008 * (1 + wet);
  const sy = (1 - droop * 0.16) * swell, sx = (1 + droop * 0.12) * swell;
  const base = mix('#C9A9B4', '#FF7AB8', wet), dark = mix('#7A5866', '#B0206A', wet), hi = mix('#F0DDE2', '#FFD0E8', wet);
  // kontur otak samping (lobus frontal kiri)
  const outline = `M -250 30 C -290 -60 -230 -170 -130 -196 C -60 -236 40 -232 110 -200 C 200 -180 270 -110 262 -20 C 286 30 262 92 206 108
    C 170 150 100 150 60 132 C 30 170 -40 176 -80 150 C -150 160 -230 120 -250 30 Z`;
  const sag = droop * 34;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <clipPath id={`${id}c`}><path d={outline} /></clipPath>
        <radialGradient id={`${id}g`} cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor={hi} /><stop offset="0.55" stopColor={base} /><stop offset="1" stopColor={dark} /></radialGradient>
      </defs>
      {glow > 0 && wet > 0.05 && <Glow x={0} y={-30} rx={420} ry={340} color={PINK} op={0.4 * wet * glow} />}
      <g transform={`translate(0,${sag}) scale(${sx},${sy})`}>
        <path d={outline} fill={`url(#${id}g)`} stroke={mix('#5A3A46', '#FF9AD0', wet)} strokeWidth={6} />
        <g clipPath={`url(#${id}c)`}>
          {/* alur gyrus */}
          {['M -200 -60 C -150 -120 -80 -100 -60 -150', 'M -120 20 C -80 -40 -10 -20 20 -90 C 40 -140 110 -150 150 -110', 'M -220 60 C -160 40 -120 90 -60 70',
            'M 40 40 C 90 0 150 30 200 -10', 'M -20 110 C 10 60 60 90 90 60', 'M 120 -170 C 160 -120 210 -90 240 -40'].map((d, i) => (
            <path key={i} d={d} stroke={dark} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.55} />
          ))}
          {/* pori-pori spons */}
          {Array.from({length: 70}).map((_, i) => {
            const x = -250 + rnd(i) * 510, y = -220 + rnd(i * 3.1) * 380, r = 5 + rnd(i * 7.3) * 13;
            return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * (0.6 + rnd(i * 1.9) * 0.4)} fill={mix('#4A2A36', '#7A0F48', wet)} opacity={0.55} />;
          })}
          {/* bagian bawah yang jenuh lebih gelap/mengkilap */}
          <rect x={-300} y={60 - wet * 200} width={600} height={400} fill={PINK} opacity={0.22 * wet} />
          <path d={`M -300 ${70 - wet * 200} Q 0 ${50 - wet * 200 + Math.sin(t * 0.1) * 6} 300 ${70 - wet * 200}`} stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.3 * wet} />
        </g>
        {/* kilap basah */}
        <path d="M -170 -150 C -120 -190 -40 -200 20 -186" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.25 + wet * 0.4} />
        <circle cx={-150} cy={-110} r={10} fill="#FFFFFF" opacity={0.3 + wet * 0.4} />
        {/* batang otak kecil */}
        <path d="M 20 132 C 30 170 40 200 30 236 L 70 236 C 76 196 80 160 88 128 Z" fill={dark} opacity={0.9} />
      </g>
      {/* tetesan pink jatuh dari bawah otak */}
      {drip > 0 && Array.from({length: 9}).map((_, i) => {
        const per = 34 + rnd(i * 4) * 22, ph = ((t + rnd(i) * per) % per) / per;
        const x = -200 + rnd(i * 2.3) * 400, y0 = 110 + sag + Math.sin((x / 250) * 1.5) * 20;
        const y = y0 + ph * ph * 520;
        return (
          <g key={i} opacity={drip * (1 - ph * 0.6)}>
            <path d={`M ${x} ${y - 22} Q ${x + 9} ${y - 2} ${x} ${y + 6} Q ${x - 9} ${y - 2} ${x} ${y - 22} Z`} fill="#FF7AC0" />
            <circle cx={x - 2} cy={y - 4} r={2.4} fill="#FFFFFF" opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
};
