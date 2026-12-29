// Hologram otak BARU (tampak samping, garis cahaya cyan): lipatan, titik saraf, dan jalur baru yang tergambar (path 0..1).
import React, {useId} from 'react';
import {HOLO, clamp, sn} from '../theme';
import {Glow} from '../components/light';
const OUT_ = 'M-196,46C-236,10 -238,-56 -198,-92C-196,-140 -140,-176 -92,-164C-58,-198 14,-200 44,-172C92,-186 146,-160 158,-118C202,-104 224,-52 206,-8C218,34 188,72 146,74C128,96 84,98 62,84C30,104 -34,104 -60,84C-104,104 -170,92 -196,46Z';
const FOLD = ['M-176,-60C-140,-92 -118,-54 -84,-76S-66,-138 -34,-128', 'M-190,18C-152,-10 -120,26 -84,6S-46,-46 -8,-32S30,-96 66,-88', 'M-120,66C-92,34 -52,62 -26,40S24,2 58,16S108,-34 146,-24', 'M-20,-176C-4,-148 36,-152 40,-120', 'M96,-154C88,-122 128,-112 126,-82S168,-52 184,-62', 'M66,64C88,38 122,56 150,34', 'M-150,-128C-140,-104 -108,-112 -100,-130'];
export const NODES: [number, number][] = [[-168, 10], [-96, -44], [-34, 12], [22, -70], [84, -14], [130, -84], [176, -20]];
export const HoloBrain: React.FC<{x: number; y: number; s?: number; t: number; path?: number; spin?: number; o?: number; empty?: number; from?: [number, number]}> = ({x, y, s = 1, t, path = 0, spin = 0, o = 1, from}) => {
  const id = 'h' + useId().replace(/[^a-zA-Z0-9]/g, ''), sx = spin ? Math.cos(spin) : 1, asx = Math.sign(sx || 1) * Math.max(0.34, Math.abs(sx)), pts = from ? [from, ...NODES] : NODES, D = pts.map((p, i) => { if (!i) return `M${p}`; const q = pts[i - 1], mx = (p[0] + q[0]) / 2; return `C${mx},${q[1]} ${mx},${p[1]} ${p}`; }).join('');
  return (
    <g transform={`translate(${x},${y + sn(t, 62, 6)}) scale(${s})`} opacity={o}>
      <Glow id={`${id}g`} r={360} c={HOLO.glow} o={0.42} />
      <g transform={`scale(${asx},1)`}>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5FE6FA" stopOpacity="0.55" /><stop offset="1" stopColor="#1487AD" stopOpacity="0.42" /></linearGradient>
        <path d="M78,76C120,72 168,84 170,112C170,140 116,150 84,134C70,124 66,96 78,76Z" fill={`url(#${id})`} stroke={HOLO.line} strokeWidth={5} /><path d="M92,104h58M94,120h48" stroke={HOLO.line} strokeWidth={4} opacity={0.7} strokeLinecap="round" /><path d="M36,88C52,120 46,158 34,192H72C82,152 88,120 80,92Z" fill={`url(#${id})`} stroke={HOLO.line} strokeWidth={5} />
        <path d={OUT_} fill={`url(#${id})`} stroke={HOLO.line} strokeWidth={6.5} strokeLinejoin="round" /><g stroke={HOLO.line} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.72}>{FOLD.map((d) => <path key={d} d={d} />)}</g>
        <path d="M-150,-112C-120,-150 -60,-158 -30,-160" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5} />
        {path > 0 ? <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={D} pathLength={1} strokeDasharray={`${clamp(path)} 2`} stroke="#FFC94D" strokeWidth={26} opacity={0.35} /><path d={D} pathLength={1} strokeDasharray={`${clamp(path)} 2`} stroke="#FFE9A8" strokeWidth={11} /></g> : null}
        {NODES.map((p, i) => { const on = path * NODES.length > i + 0.3; return <g key={i} transform={`translate(${p})`}><circle r={on ? 17 : 9} fill={on ? '#FFD465' : HOLO.line} opacity={on ? 0.45 : 0.7} /><circle r={on ? 10 : 5} fill="#fff" /></g>; })}
      </g>
      {[0, 1, 2].map((i) => { const u = ((t * 0.016 + i / 3) % 1); return <path key={i} d={`M${-230},${-190 + u * 380}H230`} stroke={HOLO.line} strokeWidth={3} opacity={0.22 * Math.sin(u * Math.PI)} />; })}
    </g>
  );
};
