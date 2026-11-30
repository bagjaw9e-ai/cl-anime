// Foto pernikahan (suami jas pengantin + istri busana pengantin, berpakaian lengkap) dalam bingkai foto. Dipakai di kartu dopamin & adegan reff (robek).
import React from 'react';
import {Character} from '../components/Character';
import {FemaleCharacter} from '../components/FemaleCharacter';

export const WeddingPhoto: React.FC<{w: number; h: number; id: string; mood?: 'happy' | 'sad'}> = ({w, h, id, mood = 'happy'}) => (
  <g>
    <defs><clipPath id={`${id}-c`}><rect x={18} y={18} width={w - 36} height={h - 36} /></clipPath>
      <radialGradient id={`${id}-bg`} cx="0.5" cy="0.4" r="0.7"><stop offset="0" stopColor="#F4E6D6" /><stop offset="1" stopColor="#C9A98C" /></radialGradient></defs>
    <rect width={w} height={h} fill="#FBF8F1" />
    <g clipPath={`url(#${id}-c)`}>
      <rect x={18} y={18} width={w - 36} height={h - 36} fill={`url(#${id}-bg)`} />
      {/* dekor janur/bunga sederhana */}
      {Array.from({length: 9}).map((_, i) => <circle key={i} cx={30 + i * (w / 8)} cy={40 + (i % 2) * 14} r={16} fill={i % 2 ? '#F2C6CF' : '#FFFFFF'} opacity={0.8} />)}
      <Character x={w * 0.36} y={h + 0.62 * 330} scale={0.62 * (h / 420)} pose="groom_standing" expression={mood === 'happy' ? 'happy' : 'sad'} outfit="groom" id={`${id}-g`} noShadow />
      <FemaleCharacter x={w * 0.64} y={h + 0.62 * 330} scale={0.6 * (h / 420)} pose="standing_smile" expression={mood === 'happy' ? 'happy' : 'sad'} outfit="bride" />
    </g>
    <rect x={18} y={18} width={w - 36} height={h - 36} fill="none" stroke="#D8CFC0" strokeWidth={2} />
  </g>
);
