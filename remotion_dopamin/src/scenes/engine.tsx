// ENGINE scene video "seribu adegan": satu SectionDef = satu TEMPAT outdoor (place + tones) + kamera + elemen (karakter/ilustrasi) yang masuk/keluar.
// Lapis: (1) background tempat — tone & kontras per zoom + DOF blur (bgBlur) HANYA di sini; (2) pantulan elemen di lantai basah + elemen;
// (3) latar depan blur opsional (fg, koordinat layar). Masuk: glow (nyala pelan ala ref), pop, rise, drop, none. Keluar: fade, drop, none.
// Maks 3 elemen kelihatan bareng (scripts/check_scene.mjs).
import React from 'react';
import {Easing} from 'remotion';
import {CamKey, CamState, Shake, camAt, camBlur, camTransform} from '../cameraTrack';
import {FLOOR, Tone} from '../places/Places';
import {useSid} from '../components/Phone';

export type Enter = 'glow' | 'pop' | 'rise' | 'drop' | 'none';
export type Exit = 'fade' | 'drop' | 'none';
export type ElDef = {
  id: string; from: number; to: number; x: number; y: number; s?: number; rot?: number;
  enter?: Enter; exit?: Exit; inDur?: number; outDur?: number; reflect?: boolean; layer?: number; count?: boolean; // count=false: tidak dihitung elemen (set piece)
  node: (t: number, k: number, f: number) => React.ReactNode; // t = frame lokal, k = progres 0..1 dalam [from,to], f = frame global
};
export type SectionDef = {
  id: string; from: number; to: number; tones: Tone[]; cams: CamKey[]; els: ElDef[]; shakes?: Shake[];
  place: (tone: Tone, f: number) => React.ReactNode;
  bgBlur?: (f: number, cam: CamState) => number;           // DOF: blur background (px) saat close-up
  fg?: (f: number, cam: CamState) => React.ReactNode;      // latar depan blur (koordinat LAYAR)
  reflOp?: number;
};

const cl = (v: number) => Math.max(0, Math.min(1, v));
const EOUT = Easing.out(Easing.cubic), EIN = Easing.in(Easing.cubic);
const back = (x: number) => { const c = 1.7; x = cl(x) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };

export const elVisible = (e: ElDef, f: number) => f >= e.from && f < e.to + (e.exit === 'none' ? 0 : e.outDur ?? 10);

const ElView: React.FC<{e: ElDef; f: number}> = ({e, f}) => {
  const t = f - e.from, inD = e.inDur ?? (e.enter === 'pop' ? 12 : 14), outD = e.outDur ?? 10;
  const ki = e.enter === 'none' ? 1 : cl(t / inD), ko = e.exit === 'none' ? (f < e.to ? 0 : 1) : cl((f - e.to) / outD);
  let dx = 0, dy = 0, sc = 1, op = 1;
  switch (e.enter ?? 'glow') {
    case 'pop': sc = back(ki) * 0.999 + 0.001; op = cl(ki * 3); break;
    case 'glow': op = EOUT(ki); sc = 0.97 + 0.03 * EOUT(ki); break;
    case 'rise': dy = (1 - EOUT(ki)) * 120; op = cl(ki * 1.6); break;
    case 'drop': dy = -(1 - EOUT(ki)) * 160; op = cl(ki * 2); break;
    default: break;
  }
  if (ko > 0) switch (e.exit ?? 'fade') {
    case 'drop': dy += EIN(ko) * 300; op *= 1 - ko; break;
    case 'none': op = 0; break;
    default: op *= 1 - EOUT(ko);
  }
  if (op <= 0.001) return null;
  const k = cl((f - e.from) / Math.max(1, e.to - e.from));
  const s = (e.s ?? 1) * sc;
  return (
    <g opacity={op} transform={`translate(${e.x + dx},${e.y + dy}) rotate(${e.rot ?? 0}) scale(${s})`}>
      {e.node(t, k, f)}
    </g>
  );
};

// render dunia satu section pada frame f (svg 1080x1920)
export const SectionWorld: React.FC<{s: SectionDef; f: number; blur?: boolean}> = ({s, f, blur = true}) => {
  const id = useSid('sw');
  const cam = camAt(f, s.cams, s.tones, s.shakes);
  const mb = blur ? camBlur(f, s.cams, s.tones) : {bx: 0, by: 0};
  const vis = s.els.filter((e) => elVisible(e, f)).sort((a, b) => (a.layer ?? 1) - (b.layer ?? 1));
  const refl = vis.filter((e) => e.reflect);
  const useBlur = mb.bx > 0.6 || mb.by > 0.6;
  const bf = useBlur ? `url(#${id}mb)` : undefined;
  const dof = s.bgBlur ? s.bgBlur(f, cam) : 0;
  const bgFilter = [Math.abs(cam.con - 1) > 0.005 ? `contrast(${cam.con.toFixed(3)}) saturate(${(1 + (cam.con - 1) * 0.6).toFixed(3)})` : '',
    dof > 0.3 ? `blur(${dof.toFixed(1)}px)` : ''].join(' ').trim();
  const blurDef = useBlur && <filter id={`${id}mb`} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={`${mb.bx} ${mb.by}`} /></filter>;
  const fg = s.fg ? s.fg(f, cam) : null;
  return (
    <>
      {/* LAPIS 1: tempat — tone, kontras & DOF hanya kena background */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, filter: bgFilter || undefined}}>
        <defs>{blurDef}</defs>
        <g filter={bf}><g transform={camTransform(cam)}>{s.place(cam.tone, f)}</g></g>
      </svg>
      {/* LAPIS 2: pantulan elemen di lantai basah + elemen */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          {blurDef}
          <linearGradient id={`${id}rg`} x1="0" y1={FLOOR} x2="0" y2={FLOOR + 380} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" stopOpacity={1} /><stop offset="1" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
          <mask id={`${id}rm`} maskUnits="userSpaceOnUse" x={-3000} y={FLOOR} width={8000} height={390}><rect x={-3000} y={FLOOR} width={8000} height={380} fill={`url(#${id}rg)`} /></mask>
        </defs>
        <g filter={bf}>
          <g transform={camTransform(cam)}>
            {refl.length > 0 && (
              <g mask={`url(#${id}rm)`} opacity={s.reflOp ?? 0.28}>
                <g transform={`translate(0,${FLOOR * 2.12}) scale(1,-1.12)`}>{refl.map((e) => <ElView key={e.id} e={e} f={f} />)}</g>
              </g>
            )}
            {vis.map((e) => <ElView key={e.id} e={e} f={f} />)}
          </g>
        </g>
      </svg>
      {fg && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{fg}</svg>}
    </>
  );
};
export const sectionCam = (s: SectionDef, f: number) => camAt(f, s.cams, s.tones, s.shakes);
