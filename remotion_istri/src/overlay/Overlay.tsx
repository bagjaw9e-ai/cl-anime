// Lapisan 2D: caption (Montserrat 800, garis luar navy), watermark, label ILUSTRASI. Muncul/hilang langsung tanpa animasi.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FONT} from '../fonts';
let ctx: CanvasRenderingContext2D | null = null;
const measure = (s: string, px: number) => { ctx = ctx ?? document.createElement('canvas').getContext('2d'); ctx!.font = `800 ${px}px ${FONT}`; return ctx!.measureText(s).width; };
export const Caption: React.FC<{words: string[]; active: number; color: string; low?: boolean; y?: number}> = ({words, active, color, low, y}) => {
  const s = words.join(' '), w = measure(s, 96), size = Math.floor(96 * Math.min(1, 900 / w)), yy = y ?? (low ? 1660 : 1390);
  return <div style={{position: 'absolute', left: 0, right: 0, top: yy, transform: 'translateY(-50%)', textAlign: 'center', whiteSpace: 'pre', fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1.1, letterSpacing: '-0.005em', color: '#FFFFFF', WebkitTextStroke: `${(14 * size) / 96}px #141A26`, paintOrder: 'stroke fill', textShadow: '0 5px 14px rgba(14,20,34,0.35)'}}>
    {words.map((q, i) => <span key={i} style={{color: i === active ? color : '#FFFFFF'}}>{q}{i < words.length - 1 ? ' ' : ''}</span>)}</div>;
};
// watermark: logo PMO Savior dipotong ke tulisannya supaya terbaca di kotak 58 px
export const Watermark: React.FC = () => (
  <div style={{position: 'absolute', left: 96, top: 48, width: 58, height: 58, borderRadius: 14, overflow: 'hidden', opacity: 0.5, background: '#000'}}><Img src={staticFile('img/logo-pmo-savior.png')} style={{position: 'absolute', width: 134, height: 134, left: 29 - 67, top: 29 - 67}} /></div>
);
export const LabelIL: React.FC = () => <div style={{position: 'absolute', left: 780, top: 172, width: 245, height: 58, borderRadius: 8, background: 'rgba(33,38,50,0.86)', color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 33, letterSpacing: '0.06em', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>ILUSTRASI</div>;
export const Frame2D: React.FC<{children?: React.ReactNode}> = ({children}) => <AbsoluteFill>{children}</AbsoluteFill>;
