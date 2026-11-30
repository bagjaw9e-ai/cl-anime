// VIDEO KLIP "Bait" 1080x1920 30 fps, durasi = durasi lagu (115,287 dtk = 3459 frame). Audio = lagu saja (tanpa BGM/SFX).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {NavyStage} from './components/NavyStage';
import {Presenter} from './components/Presenter';
import {Caption} from './components/Caption';
import {CARD_SLOTS, CardLayer, TagLayer} from './scenes/PresenterStage';
import {InterludeScene, ReffScene, reffSceneAt} from './scenes/ReffStage';
import {PRESENTER_WINDOWS, exprKF, poseKF} from './presenterTrack';
import {CHUNKS} from './lyrics';
import {cl, eio, eout, lin, mix} from './anim';
import {camAt, camCss} from './cameraTrack';
import {LightRig} from './components/LightRig';

// transisi "kartu terakhir ketarik ke papan gabus" (camera pull-out) sebelum tiap reff
export const TO_BOARD: Array<[number, number, 1 | 2 | 3]> = [[25.13, 25.83, 1], [63.53, 64.23, 2], [101.93, 102.63, 3]];
const inRange = (T: number, a: number, b: number) => T >= a && T < b;
const POSE = poseKF(), EXPR = exprKF();

const RedDot: React.FC<{T: number; op: number; y?: number}> = ({T, op, y = 775}) => {
  const on = Math.sin(T * Math.PI * 2 * 0.9) > -0.2 ? 1 : 0.2;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: op}}>
      <circle cx={540} cy={y} r={70} fill="#FF2A3A" opacity={0.18 * on} />
      <circle cx={540} cy={y} r={16} fill="#FF2A3A" opacity={on} />
    </svg>
  );
};

export const Scene: React.FC<{T: number}> = ({T}) => {
  const tb = TO_BOARD.find(([a, b]) => inRange(T, a, b));
  const reff = reffSceneAt(T);
  const inReff = reff && (reff.sc.sec === 'reff1' ? T < 38.63 : reff.sc.sec === 'reff2' ? T < 77.03 : true) && T >= reff.sc.start;
  const inInter = inRange(T, 77.03, 86.63);
  const navyFade = inRange(T, 86.63, 88.4) ? 1 - lin(T, 86.63, 87.3) : 0;
  const win = PRESENTER_WINDOWS.find(([a, b]) => inRange(T, a, b));
  const presenterVisible = !!win && !(inReff || inInter);
  // presenter masuk dari bawah / keluar turun sebelum transisi ke reff; di interlude muncul dari gelap
  let pdy = 0, pop = 1;
  if (win) {
    if (win[0] === 86.63) { pop = lin(T, 86.63, 87.4); pdy = (1 - eout(lin(T, 86.63, 87.6))) * 60; }
    else pdy = (1 - eout(lin(T, win[0], win[0] + 0.55))) * 560;
    pdy += eio(lin(T, win[1] - 0.75, win[1] - 0.1)) * 600;
  }
  const talking = CHUNKS.some((c) => T >= c.s && T < c.e) && presenterVisible;
  const u = tb ? eio(lin(T, tb[0], tb[1])) : 0;
  const cam = camAt(T);
  // scrim di zona caption bila kamera mendorong kartu ke atas (tepi atas kartu dunia y 450 -> layar)
  const cardTopScreen = 960 + (450 - cam.fy) * cam.s;
  const scrim = !inReff && !inInter ? cl((480 - cardTopScreen) / 150) : 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* --- latar / adegan --- */}
      {inReff && reff ? <>
          <ReffScene T={T} kind={reff.kind} level={reff.level} t={T - reff.sc.start} start={reff.sc.start} cam={cam} />
          <LightRig cam={cam} strength={reff.kind === 'finale' ? 0.25 : 0.55} blend="screen" />
          <LightRig cam={cam} strength={0.5} blend="soft-light" size="120% 90%" />
        </>
        : inInter ? <><InterludeScene T={T} cam={cam} /><LightRig cam={cam} strength={0.5 * (1 - lin(T, 85.9, 86.6))} blend="screen" /></>
        : <>
          {tb && <ReffScene T={T} kind="board" level={tb[2]} t={0} start={tb[1]} boardStrings={0} camOverride={{s: mix(2.6, 1.0, u), fx: 540, fy: 960}} />}
          <div style={{position: 'absolute', inset: 0, opacity: 1 - u}}>
            {/* latar navy ikut kamera dengan parallax 0,35 (tempat sama, terasa ada kedalaman) + cahaya per shot */}
            <div style={{position: 'absolute', width: 1080, height: 1920, transform: camCss(cam, 0.35), transformOrigin: '0 0'}}>
              <div style={{position: 'absolute', inset: 0, transform: 'scale(1.1)', transformOrigin: '540px 960px'}}><NavyStage /></div>
            </div>
            <LightRig cam={cam} strength={1} blend="screen" />
          </div>
        </>}
      {/* --- kartu konten + chip label --- */}
      {/* DUNIA (kartu + presenter) ikut kamera penuh; masker layar menjaga 260 px bawah tetap kosong */}
      <div style={{position: 'absolute', inset: 0, WebkitMaskImage: 'linear-gradient(to bottom, #000 0px, #000 1625px, transparent 1700px)', maskImage: 'linear-gradient(to bottom, #000 0px, #000 1625px, transparent 1700px)'}}>
      <div style={{position: 'absolute', width: 1080, height: 1920, transform: camCss(cam), transformOrigin: '0 0'}}>
      {!inReff && !inInter && (
        <div style={{position: 'absolute', inset: 0}}>
          <CardLayer T={T} override={tb ? (sl, TT) => {
            if (TT < sl.s || TT > sl.e + 0.01) return null;
            const s = mix(1, 0.24, u), cy = sl.def.cy ?? 775;
            return {transform: `translate(0px, ${(960 - cy) * u}px) scale(${s})`, transformOrigin: `540px ${cy}px`, opacity: 1 - lin(u, 0.75, 1)};
          } : undefined} />
        </div>
      )}
      {presenterVisible && <Presenter pose={POSE} expression={EXPR} talking={talking} dy={pdy} opacity={pop} rim={cam.rim} />}
      {!inReff && !inInter && <div style={{opacity: 1 - u}}><TagLayer T={T} /></div>}
      </div>
      </div>
      {!inReff && !inInter && <LightRig cam={cam} strength={0.45 * (1 - u)} blend="soft-light" size="110% 80%" />}
      {scrim > 0 && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(14,20,32,0.92) 0px, rgba(14,20,32,0.8) 380px, rgba(14,20,32,0) 560px)', opacity: scrim}} />}
      {navyFade > 0 && <AbsoluteFill style={{background: '#000', opacity: navyFade}} />}
      {/* titik merah: intro (sebelum kartu 1), interlude -> bridge, outro */}
      {T < 0.45 && <RedDot T={T + 0.3} op={1 - lin(T, 0.25, 0.45)} />}
      {inRange(T, 86.8, 88.5) && <RedDot T={T} op={lin(T, 86.8, 87.2) * (1 - lin(T, 88.25, 88.5))} />}
      {T > 114.3 && <RedDot T={T} op={lin(T, 114.3, 114.6)} />}
      <Caption T={T} />
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Scene T={f / 30} />
      <Audio src={staticFile('song.m4a')} />
    </AbsoluteFill>
  );
};
export const Animatic: React.FC = () => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <div style={{width: 1080, height: 1920, transform: 'scale(0.5)', transformOrigin: '0 0', position: 'relative'}}><Main /></div>
  </AbsoluteFill>
);
