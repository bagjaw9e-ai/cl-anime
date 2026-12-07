// TEKS KIRI BAWAH BARU "TRACKER CARD" (x 80, y 1470-1570): kartu kaca semi-transparan + backdrop blur, bar aksen vertikal tebal di kiri
// (warna per fase), ikon kecil, teks monospace 36 px, 5 titik progres kecil di bawah teks (menyala sesuai nomor fase).
// Ganti fase: kartu lama FLIP vertikal (rotateX 0 -> 90°), kartu baru muncul dari balik flip (-90° -> 0). Tidak tampil di HOOK.
import React from 'react';
import {MONO} from '../fonts';
import {PHASE_CARDS, PhaseCard, PhaseIcon} from '../phaseCards';

const cl = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const eio = (x: number) => { const c = cl(x); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
export const FLIP_OUT = 7, FLIP_IN = 9;
const LEFT = 80, TOP = 1470, H = 100;

export const PhaseGlyph: React.FC<{icon: PhaseIcon; color: string; t: number}> = ({icon, color, t}) => {
  const st = {fill: 'none', stroke: color, strokeWidth: 3.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  switch (icon) {
    case 'hourglass': {
      const sand = (t % 60) / 60;
      return (<g><path d="M -11 -16 H 11 M -11 16 H 11 M -9 -16 C -9 -4 9 -4 9 0 C 9 4 -9 4 -9 16 M 9 -16 C 9 -4 -9 -4 -9 0 C -9 4 9 4 9 16" {...st} />
        <path d={`M ${-6 + 4 * sand} ${-11 + 9 * sand} H ${6 - 4 * sand} L 0 -2 Z`} fill={color} />
        <path d={`M -6 14 H 6 L 0 ${14 - 8 * sand} Z`} fill={color} /></g>);
    }
    case 'basketball': {
      const b = Math.abs(Math.sin(t * 0.12)) * -3;
      return (<g transform={`translate(0,${b})`}><circle r={15} {...st} /><path d="M -15 0 H 15 M 0 -15 V 15 M -10 -11 C -4 -4 -4 4 -10 11 M 10 -11 C 4 -4 4 4 10 11" {...st} strokeWidth={2.4} /></g>);
    }
    case 'flatline': {
      const x = -16 + ((t * 0.9) % 32);
      return (<g><path d="M -17 0 H -8 L -5 -8 L -2 6 L 1 0 H 17" {...st} /><circle cx={x} cy={0} r={2.6} fill={color} /></g>);
    }
    case 'plug':
      return (<g transform={`rotate(-35) translate(0,${Math.sin(t * 0.15) * 1.5})`}><rect x={-8} y={-6} width={16} height={14} rx={3} {...st} /><path d="M -4 -6 V -14 M 4 -6 V -14 M 0 8 V 17" {...st} /></g>);
    case 'flag': {
      const w = Math.sin(t * 0.2) * 2;
      return (<g><path d="M -10 17 V -16" {...st} /><path d={`M -10 -15 C -2 ${-19 + w} 4 ${-11 - w} 13 -14 V 0 C 4 ${3 - w} -2 ${-5 + w} -10 -1`} {...st} fill={color} fillOpacity={0.35} /></g>);
    }
    case 'footprints':
      return (<g>{[[-6, 8, -12], [6, -6, 12]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x},${y}) rotate(${r})`} opacity={0.55 + 0.45 * Math.max(0, Math.sin(t * 0.14 - i * 1.6))}>
          <ellipse cx={0} cy={2} rx={4.6} ry={7} fill={color} /><circle cx={-3} cy={-8} r={1.7} fill={color} /><circle cx={0.5} cy={-9.5} r={1.7} fill={color} /><circle cx={3.6} cy={-7.6} r={1.5} fill={color} />
        </g>))}</g>);
  }
};

const CardFace: React.FC<{p: PhaseCard; f: number; litK: number}> = ({p, f, litK}) => {
  const [a, b] = p.text.split(' · ');
  const dots = Math.min(5, p.n);
  return (
    <div style={{height: H, display: 'flex', alignItems: 'stretch', borderRadius: 16, overflow: 'hidden',
      background: 'linear-gradient(135deg, rgba(255,255,255,0.13), rgba(255,255,255,0.05))', backdropFilter: 'blur(14px) saturate(1.3)',
      border: '1.5px solid rgba(255,255,255,0.22)', boxShadow: '0 12px 30px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.25)'}}>
      <div style={{width: 12, background: p.accent, boxShadow: `0 0 18px ${p.accent}`}} />
      <div style={{width: 74, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width={54} height={54} viewBox="-27 -27 54 54" style={{overflow: 'visible'}}>
          <circle r={25} fill={p.accent} opacity={0.14} />
          <PhaseGlyph icon={p.icon} color={p.accent} t={f} />
        </svg>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingRight: 30, gap: 11}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 36, lineHeight: 1, color: '#FFFFFF', whiteSpace: 'nowrap', letterSpacing: 0.5,
          textShadow: '0 2px 8px rgba(0,0,0,0.6)'}}>
          {a}{b && <><span style={{color: p.accent, opacity: 0.9}}> · </span>{b}</>}
        </div>
        <div style={{display: 'flex', gap: 9}}>
          {Array.from({length: 5}, (_, i) => {
            const on = i < dots;
            const fresh = i === dots - 1 ? cl(litK) : 1;
            return <div key={i} style={{width: 13, height: 13, borderRadius: 7, border: `2px solid ${on ? p.accent : 'rgba(255,255,255,0.35)'}`,
              background: on ? p.accent : 'transparent', opacity: on ? 0.35 + 0.65 * fresh : 1, transform: `scale(${on && fresh < 1 ? 0.6 + 0.6 * fresh : 1})`,
              boxShadow: on ? `0 0 ${8 * fresh}px ${p.accent}` : 'none'}} />;
          })}
        </div>
      </div>
    </div>
  );
};

export const TrackerCard: React.FC<{f: number}> = ({f}) => {
  const i = PHASE_CARDS.findIndex((p) => f >= p.from && f < p.to);
  if (i < 0) return null;
  const p = PHASE_CARDS[i], prev = PHASE_CARDS[i - 1];
  const k = f - p.from;
  let face = p, rot = 0;
  if (k < FLIP_OUT && prev) { face = prev; rot = 90 * eio(k / FLIP_OUT); }                 // kartu lama terbalik ke atas
  else { const kk = k - (prev ? FLIP_OUT : 0); rot = -90 * (1 - eio(kk / FLIP_IN)); }       // kartu baru muncul dari balik flip
  const litK = (k - (prev ? FLIP_OUT : 0) - FLIP_IN + 2) / 8;
  return (
    <div style={{position: 'absolute', left: LEFT, top: TOP, height: H, perspective: 700}}>
      <div style={{transform: `rotateX(${rot}deg)`, transformOrigin: '50% 50%', backfaceVisibility: 'hidden', opacity: Math.abs(rot) > 88 ? 0 : 1}}>
        <CardFace p={face} f={f} litK={face === p ? litK : 1} />
      </div>
    </div>
  );
};
