// PRESENTER setengah badan (rig Character, suami bomber navy) di zona bawah y 1150-1660.
// Badan di bawah y ±1610 memudar ke latar sehingga 260 px bawah (UI TikTok/Reels) kosong.
import React from 'react';
import {Character, Expression, KF, PoseName} from './Character';
import {PRESENTER} from '../klipTheme';

export const Presenter: React.FC<{
  pose: KF<PoseName>; expression: KF<Expression>; talking?: boolean; dx?: number; dy?: number; lookAt?: {x: number; y: number};
  id?: string; opacity?: number; rim?: [string, string];
}> = ({pose, expression, talking = false, dx = 0, dy = 0, lookAt, id = 'pres', opacity = 1, rim = ['#DCEBFF', '#2EC4B6']}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', opacity}}>
    <defs>
      <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1920" gradientUnits="userSpaceOnUse">
        <stop offset={1610 / 1920} stopColor="#fff" />
        <stop offset={1700 / 1920} stopColor="#000" />
      </linearGradient>
      <mask id={`${id}-mask`}><rect width={1080} height={1920} fill={`url(#${id}-fade)`} /></mask>
      <radialGradient id={`${id}-halo`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#6FA8DC" stopOpacity={0.22} /><stop offset="1" stopColor="#6FA8DC" stopOpacity={0} />
      </radialGradient>
    </defs>
    {/* halo lembut di belakang kepala supaya rambut/jaket navy terbaca di latar navy */}
    <ellipse cx={PRESENTER.x + dx} cy={1400 + dy} rx={440} ry={380} fill={`url(#${id}-halo)`} />
    <g mask={`url(#${id}-mask)`}>
    <Character x={PRESENTER.x + dx} y={PRESENTER.groundY + dy} scale={PRESENTER.scale} pose={pose} expression={expression}
      talking={talking} lookAt={lookAt} rim rimColor={rim[0]} rimColor2={rim[1]} id={id} noShadow />
    </g>
  </svg>
);
