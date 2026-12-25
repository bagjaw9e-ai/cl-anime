// Pratinjau tempat dinamis TANPA karakter: tiap fase 75 frame, kamera menyusuri semua sudut + ganti tone. Hanya untuk review, bukan bagian video.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {LivingRoom, WeddingGarden, WorkRoom, ZA, ZB, ZC} from './backgrounds/PlacesABC';
import {BackPorch, Bedroom, FrontRain, FrontYard, ZD, ZE, ZF} from './backgrounds/PlacesDEF';
import {Cam, PlaceProps, mixPal} from './backgrounds/kit';
import {TONES} from './backgrounds/tones';
import {MinimalVignette} from './components/MinimalVignette';
import {clamp, io, lerp} from './theme';
import {Phase} from './timeline';
const P: [Phase, React.FC<any>, number, number][] = [['A', WeddingGarden, ZA.altar, ZA.gate], ['B', LivingRoom, ZB.sofa, ZB.door], ['C', WorkRoom, ZC.desk, ZC.corner], ['D', Bedroom, ZD.bed, ZD.edge], ['E', BackPorch, ZE.door, ZE.garden], ['F', FrontYard, ZF.gate, ZF.open]];
export const REEL = 75;
export const PlaceReel: React.FC = () => { const g = useCurrentFrame(), i = Math.min(5, Math.floor(g / REEL)), t = g - i * REEL, [ph, C, a, b] = P[i], u = io(t / REEL), T = TONES[ph], q = u * (T.length - 1), n = Math.min(T.length - 2, Math.floor(q)), cam: Cam = {x: lerp(a, b, u), y: 838, z: 1 + 0.06 * Math.sin(u * Math.PI), r: 0}; const pp: PlaceProps & {hx: number} = {cam, f: g + 200, p: mixPal(T[n], T[n + 1], io(clamp((q - n) * 1.6))), hx: cam.x}; return (
  <AbsoluteFill style={{background: '#000'}}><svg width="100%" height="100%" viewBox="0 0 1080 1920"><C {...pp} dawn={u} lamp={1} storm={0.6} doorLit={0.6} spread={u * 0.5} />{ph === 'E' ? <FrontRain f={g} cam={cam} k={0.5} /> : null}<MinimalVignette />{t < 6 ? <rect width={1080} height={1920} opacity={1 - t / 6} /> : null}</svg></AbsoluteFill>); };
