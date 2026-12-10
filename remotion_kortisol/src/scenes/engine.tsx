// ENGINE scene (video kortisol & magnesium): satu SectionDef = satu TEMPAT (place + tone) + kamera + elemen (karakter/ilustrasi/kartu) yang masuk/keluar per beat.
// Masuk: pop (overshoot ala ref-2), slide (kartu naik), tape (kartu "ditempel"), glow (nyala pelan ala ref-1), rise, flash ("difoto").
// Keluar: fade, slideOut (kartu geser keluar), drop. Maks 3 elemen kelihatan bareng (dicek scripts/check_scene.mjs).
import React from 'react';
import {Easing} from 'remotion';
import {CamKey, Shake, camAt, camBlur, camTransform} from '../cameraTrack';
import {HZ, PTone, Texture} from '../places/Places';
import {useSid} from '../components/Phone';
import {Halo, Rise} from '../components/Lit';

export type Enter = 'pop' | 'slide' | 'tape' | 'glow' | 'rise' | 'flash' | 'none';
export type Exit = 'fade' | 'slideOut' | 'drop' | 'none';
export type ElDef = {
  id: string; from: number; to: number; x: number; y: number; s?: number; rot?: number;
  enter?: Enter; exit?: Exit; inDur?: number; outDur?: number; reflect?: boolean; layer?: number;
  glow?: string; glowR?: number; rise?: boolean; // halo + partikel naik ala ref-1 di belakang objek
  node: (t: number, k: number, f: number) => React.ReactNode; // t = frame lokal, k = progres 0..1 dalam [from,to]
};
export type SectionDef = {
  id: string; from: number; to: number; tones: PTone[]; cams: CamKey[]; els: ElDef[]; shakes?: Shake[];
  place: (tone: PTone, f: number) => React.ReactNode; spot?: string; dim?: number; grain?: (f: number) => number; noTexture?: boolean;
  focus?: (f: number) => [number, number, number, number]; // [cx, cy, rx, ry] fokus cahaya layar (default tengah)
  bgBlur?: (f: number) => number; // blur kedalaman (DOF) background saat kartu/objek depan jadi fokus (px)
};

const cl = (v: number) => Math.max(0, Math.min(1, v));
const EOUT = Easing.out(Easing.cubic), EIN = Easing.in(Easing.cubic);
const back = (x: number) => { const c = 1.9; x = cl(x) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };

export const elVisible = (e: ElDef, f: number) => f >= e.from && f < e.to + (e.exit === 'none' ? 0 : e.outDur ?? 10);

const ElView: React.FC<{e: ElDef; f: number}> = ({e, f}) => {
  const t = f - e.from, inD = e.inDur ?? (e.enter === 'glow' ? 16 : 10), outD = e.outDur ?? 10;
  const ki = cl(t / inD), ko = e.exit === 'none' ? (f < e.to ? 0 : 1) : cl((f - e.to) / outD);
  let dx = 0, dy = 0, sc = 1, op = 1, rot = 0;
  switch (e.enter ?? 'pop') {
    case 'pop': sc = back(ki) * 0.999 + 0.001; op = cl(ki * 3); break;
    case 'slide': dy = (1 - EOUT(ki)) * 260; sc = 0.94 + 0.06 * back(ki); op = cl(ki * 2); break;
    case 'tape': dy = (1 - EOUT(ki)) * -200; rot = (1 - EOUT(ki)) * 10; sc = 1.08 - 0.08 * EOUT(ki); op = cl(ki * 2.5); break;
    case 'glow': op = EOUT(ki); sc = 0.96 + 0.04 * EOUT(ki); break;
    case 'rise': dy = (1 - EOUT(ki)) * 180; op = cl(ki * 1.6); break;
    case 'flash': op = ki > 0.25 ? 1 : 0; sc = 1.03 - 0.03 * EOUT(ki); break;
    default: break;
  }
  if (ko > 0) switch (e.exit ?? 'fade') {
    case 'slideOut': dx -= EIN(ko) * 700; op *= 1 - ko; rot -= ko * 6; break;
    case 'drop': dy += EIN(ko) * 400; op *= 1 - ko; break;
    case 'none': op = 0; break;
    default: op *= 1 - EOUT(ko);
  }
  if (op <= 0.001) return null;
  const k = cl((f - e.from) / Math.max(1, e.to - e.from));
  const s = (e.s ?? 1) * sc;
  return (
    <g opacity={op} transform={`translate(${e.x + dx},${e.y + dy}) rotate(${(e.rot ?? 0) + rot}) scale(${s})`}>
      {e.glow && <Halo rx={e.glowR ?? 320} ry={(e.glowR ?? 320) * 0.9} color={e.glow} op={0.3} />}
      {e.glow && e.rise !== false && <Rise y={(e.glowR ?? 320) * 0.5} w={(e.glowR ?? 320) * 1.2} h={(e.glowR ?? 320) * 1.2} n={7} color={e.glow} seed={e.from} op={0.8} t={f} />}
      {e.node(t, k, f)}
    </g>
  );
};

// render dunia satu section pada frame f (svg 1080x1920)
export const SectionWorld: React.FC<{s: SectionDef; f: number; blur?: boolean}> = ({s, f, blur = true}) => {
  const id = useSid('sw');
  const cam = camAt(f, s.cams, s.tones, s.shakes);
  const mb = blur ? camBlur(f, s.cams, s.tones) : {bx: 0, by: 0};
  const vis = s.els.filter((e) => elVisible(e, f)).sort((a, b) => (a.layer ?? 0) - (b.layer ?? 0));
  const refl = vis.filter((e) => e.reflect);
  const useBlur = mb.bx > 0.6 || mb.by > 0.6;
  const bf = useBlur ? `url(#${id}mb)` : undefined;
  const con = cam.tone.con ?? 1, toneFx = Math.abs(con - 1) > 0.01 || Math.abs(cam.tone.sat - 1) > 0.01;
  const dof = s.bgBlur ? s.bgBlur(f) : 0;
  const bgFilter = [toneFx ? `contrast(${con}) saturate(${cam.tone.sat})` : '', dof > 0.3 ? `blur(${dof.toFixed(1)}px)` : ''].join(' ').trim();
  const blurDef = useBlur && <filter id={`${id}mb`} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={`${mb.bx} ${mb.by}`} /></filter>;
  return (
    <>
      {/* LAPIS 1: tempat (background) — tone + kontras/saturasi per zoom HANYA kena background */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, filter: bgFilter || undefined}}>
        <defs>{blurDef}</defs>
        <g filter={bf}>
          <g transform={camTransform(cam)}>
            {s.place(cam.tone, f)}
            {cam.tone.dim > 0 && <rect x={-900} y={-800} width={2880} height={3600} fill="#000" opacity={cam.tone.dim} />}
            {!s.noTexture && <Texture tone={cam.tone} t={f} />}
          </g>
        </g>
      </svg>
      {/* LAPIS 2: pantulan elemen di lantai mengkilap + elemen (karakter, ilustrasi, kartu) */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          {blurDef}
          <linearGradient id={`${id}rg`} x1="0" y1={HZ} x2="0" y2={HZ + 420} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" stopOpacity={1} /><stop offset="1" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
          <mask id={`${id}rm`} maskUnits="userSpaceOnUse" x={-3000} y={HZ} width={8000} height={430}><rect x={-3000} y={HZ} width={8000} height={420} fill={`url(#${id}rg)`} /></mask>
        </defs>
        <g filter={bf}>
          <g transform={camTransform(cam)}>
            {refl.length > 0 && (
              <g mask={`url(#${id}rm)`} opacity={0.26}>
                <g transform={`translate(0,${2 * HZ}) scale(1,-1)`}>{refl.map((e) => <ElView key={e.id} e={e} f={f} />)}</g>
              </g>
            )}
            {vis.map((e) => <ElView key={e.id} e={e} f={f} />)}
          </g>
        </g>
      </svg>
    </>
  );
};
export const sectionCam = (s: SectionDef, f: number) => camAt(f, s.cams, s.tones, s.shakes);
