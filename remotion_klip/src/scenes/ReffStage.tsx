// Orkestrasi REFF + INTERLUDE + FINALE. Kamera punch-in 1.00 -> 1.03 -> 1.00 di tiap downbeat (+ punch kecil di kick).
import React from 'react';
import {SCENES} from '../sections';
import {DOWNBEATS, KICKS} from '../beats';
import {eio, lin, mix, pulse} from '../anim';
import {CamState} from '../cameraTrack';
import {CorkBoard, DarkRoomSlam, Dust, HeartInk, Letterbox, Level, PaperHeart, SceneTag, WarmRoom, WeddingTear, slamShake} from './reffScenes';

export const punch = (T: number) => {
  let p = 0;
  for (const d of DOWNBEATS) { const dt = T - d; if (dt >= 0 && dt < 0.6) p = Math.max(p, pulse(dt, 0.05, 0.42)); }
  let k = 0;
  for (const x of KICKS) { const dt = T - x; if (dt >= 0 && dt < 0.4) k = Math.max(k, pulse(dt, 0.03, 0.25)); }
  return 1 + 0.03 * p + 0.008 * k;
};
const levelOf = (sec: string): Level => (sec === 'reff1' ? 1 : sec === 'reff2' || sec === 'interlude' ? 2 : 3);

type Kind = 'board' | 'tear' | 'slam' | 'heart' | 'finale';
export const reffSceneAt = (T: number) => {
  const list = SCENES.filter((s) => s.sec.startsWith('reff'));
  const sc = [...list].reverse().find((s) => T >= s.start);
  if (!sc) return null;
  const idx = list.filter((s) => s.sec === sc.sec).indexOf(sc);
  const kind: Kind = (['board', 'tear', 'slam', sc.sec === 'reff3' ? 'finale' : 'heart'] as Kind[])[idx];
  return {sc, kind, level: levelOf(sc.sec), t: T - sc.start};
};

const Cam: React.FC<{s: number; x?: number; y?: number; fx?: number; fy?: number; blur?: number; children: React.ReactNode}> = ({s, x = 0, y = 0, fx = 540, fy = 960, blur = 0, children}) => (
  <g style={{filter: blur > 0.2 ? `blur(${blur}px)` : undefined}} transform={`translate(${x},${y}) translate(${fx},${fy}) scale(${s}) translate(${-fx},${-fy})`}>{children}</g>
);

// kamera track: titik fokus (fx,fy) dibawa ke pusat layar, zoom s, roll rot (derajat); x,y = guncangan
const CamT: React.FC<{c: {s: number; fx: number; fy: number; rot: number}; x?: number; y?: number; blur?: number; children: React.ReactNode}> = ({c, x = 0, y = 0, blur = 0, children}) => (
  <g style={{filter: blur > 0.2 ? `blur(${blur}px)` : undefined}} transform={`translate(${540 + x},${960 + y}) rotate(${c.rot}) scale(${c.s}) translate(${-c.fx},${-c.fy})`}>{children}</g>
);
// hati di papan (finale) — koordinat papan
const HEART_ON_BOARD = {x: 540, y: 1215, s: 0.48};

export const ReffScene: React.FC<{T: number; kind: Kind; level: Level; t: number; start: number; boardStrings?: number; camOverride?: {s: number; fx: number; fy: number}; cam?: CamState}> = ({T, kind, level, t, start, boardStrings, camOverride, cam}) => {
  const P = punch(T);
  const cut = 1 - lin(t, 0, 0.17); // zoom-blur masuk 5 frame tiap ganti baris
  const cutS = 1 + 0.05 * cut, cutB = 9 * cut;
  const C = cam ?? {s: 1, fx: 540, fy: 960, rot: 0};
  const tc = (k = 1) => ({s: C.s * P * cutS * k, fx: C.fx, fy: C.fy, rot: C.rot});
  if (kind === 'board') {
    const cc = camOverride ? {s: camOverride.s, fx: camOverride.fx, fy: camOverride.fy, rot: 0} : tc();
    return (
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <WarmRoom T={T} red={level === 2 ? 0.35 : level === 3 ? 0.55 : 0} />
        <CamT c={cc} blur={camOverride ? 0 : cutB}>
          <CorkBoard T={T} t={t} level={level} strings={boardStrings ?? lin(t, 0.1, level === 1 ? 2.8 : 2.2)} glowPulse={level >= 2 ? pulse((T - 0.23) % 3.2, 0.05, 0.5) : 0} />
        </CamT>
        <Dust T={T} />
        <Letterbox />
        <SceneTag text="REKONSTRUKSI · FIKTIF" />
      </svg>
    );
  }
  if (kind === 'tear') {
    return (
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <rect width={1080} height={1920} fill="#0C0705" />
        <CamT c={tc()} blur={cutB}><WeddingTear T={T} t={t} level={level} /></CamT>
        <Dust T={T} n={26} />
        <Letterbox />
        <SceneTag text="FOTO PERNIKAHAN · ILUSTRASI" />
      </svg>
    );
  }
  if (kind === 'slam') {
    const sh = slamShake(T, start);
    return (
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <CamT c={tc(1.02)} x={sh.x} y={sh.y} blur={cutB}><DarkRoomSlam T={T} t={t} level={level} start={start} /></CamT>
        <Dust T={T} n={18} op={0.5} />
        <Letterbox />
        <SceneTag text="ADEGAN ILUSTRASI" />
      </svg>
    );
  }
  if (kind === 'heart') {
    return (
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <CamT c={tc()} blur={cutB}><HeartInk T={T} t={t} level={level} /></CamT>
        <Dust T={T} n={22} />
        <Letterbox />
      </svg>
    );
  }
  // FINALE: mulai dekat hati (ditusuk 2 pin) di papan penuh, pull-out pelan nampilin seluruh papan, lampu meredup, sisa titik merah
  const k = eio(lin(t, 0.4, 2.2));
  const s = mix(3.0, 0.94, k) * (1 + (P - 1) * (1 - lin(t, 1.5, 2.2)));
  const fx = mix(HEART_ON_BOARD.x, 540, k), fy = mix(HEART_ON_BOARD.y, 960, k);
  const lamp = 1 - eio(lin(t, 1.5, 2.85));
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <WarmRoom T={T} red={0.55} lamp={lamp} />
      <Cam s={s} fx={fx} fy={fy} x={540 - fx} y={960 - fy}>
        <CorkBoard T={T} t={t} level={3} strings={1} heart={
          <g transform={`translate(${HEART_ON_BOARD.x},${HEART_ON_BOARD.y}) scale(${HEART_ON_BOARD.s})`}><PaperHeart t={t + 1.2} pins={2} /></g>} />
      </Cam>
      <Dust T={T} op={lamp} />
      <rect width={1080} height={1920} fill="#000" opacity={0.96 * (1 - lamp)} />
      <Letterbox />
    </svg>
  );
};

/* INTERLUDE (77,03-88,23): lanjutan papan gabus reff 2 — pull-out pelan, lampu berkedip, benang menyala di downbeat,
   lalu gelap (86,0-86,6) -> panggung navy + presenter muncul (di Main). */
export const InterludeScene: React.FC<{T: number; cam?: CamState}> = ({T, cam}) => {
  const t = T - 77.03;
  const s = mix(1.22, 0.9, eio(lin(t, 0, 9.0))) * punch(T);
  const flick = [1.6, 1.75, 4.9, 5.0, 5.12, 7.4, 8.3, 8.42].some((f) => t > f && t < f + 0.07) ? 0.25 : 1;
  const off = eio(lin(T, 85.9, 86.6));
  const lamp = flick * (1 - off);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <WarmRoom T={T} red={0.35 + 0.25 * pulse((T - 0.23) % 3.2, 0.05, 0.6)} lamp={lamp} />
      <CamT c={{s: s * (cam?.s ?? 1), fx: cam?.fx ?? 540, fy: (cam?.fy ?? 960) - 20, rot: cam?.rot ?? 0}}>
        <CorkBoard T={T} t={10} level={2} strings={1} glowPulse={pulse((T - 0.23) % 0.8, 0.04, 0.4)} heart={
          <g transform="translate(540,1215) scale(0.42)"><PaperHeart t={4} pins={2} /></g>} />
      </CamT>
      <rect width={1080} height={1920} fill="#000" opacity={0.55 * (1 - flick) + 0.97 * off} />
      <Dust T={T} op={1 - off} />
      <Letterbox />
    </svg>
  );
};
