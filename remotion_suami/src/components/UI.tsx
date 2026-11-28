import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT} from '../fonts';
import {FPS_T, WORDS} from '../timeline';
import {Callout, calloutAt, chunkAt} from '../subtitles';
import {chipAt} from '../chipLabels';

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const backOut = (v: number) => { const c = 1.6, x = clamp(v) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };
// lebar teks Poppins 800 (canvas measureText; font dimuat lewat delayRender di fonts.ts)
let ctx: CanvasRenderingContext2D | null = null;
const measure = (txt: string, size: number) => {
  if (typeof document === 'undefined') return txt.length * size * 0.7;
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  ctx!.font = `800 ${size}px Poppins`;
  return ctx!.measureText(txt).width;
};

/* Subtitle karaoke maks 3 kata, pusat y 1390. Putih + shadow + stroke tipis gelap; kata aktif kuning neon + glow + scale 1.08; pop kecil. */
export const Subtitle: React.FC = () => {
  const f = useCurrentFrame();
  if (calloutAt(f)) return null;
  const ch = chunkAt(f);
  if (!ch) return null;
  const t = f / FPS_T;
  const k = (f - ch.s * FPS_T) / 5;
  const sc = 0.82 + 0.18 * backOut(k);
  const txt = ch.words.map((wi) => WORDS[wi].w).join(' ');
  const fs = Math.min(76, (900 / (measure(txt, 100) + 22 * (ch.words.length - 1) * 1.3)) * 100);
  let active = -1;
  ch.words.forEach((wi) => { if (WORDS[wi].s <= t + 0.02) active = wi; });
  if (t > WORDS[ch.words[ch.words.length - 1]].e + 0.15) active = -1;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1390 - 60, height: 120, display: 'flex', justifyContent: 'center', alignItems: 'center',
        gap: 22 * fs / 76, transform: `scale(${sc})`, opacity: clamp(k * 2), fontFamily: FONT, fontWeight: 800, fontSize: fs, letterSpacing: -0.5, whiteSpace: 'nowrap'}}>
        {ch.words.map((wi) => {
          const on = wi === active;
          return (
            <span key={wi} style={{color: on ? '#F5FF3B' : '#FFFFFF', transform: `scale(${on ? 1.08 : 1})`, display: 'inline-block', WebkitTextStroke: '2px rgba(10,10,20,0.85)', paintOrder: 'stroke fill',
              textShadow: on ? '0 0 18px rgba(245,255,59,0.75), 0 0 40px rgba(245,255,59,0.35), 0 4px 10px rgba(0,0,0,0.6)' : '0 4px 14px rgba(0,0,0,0.7)'}}>
              {WORDS[wi].w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* TEKS POIN PENTING 💬 (KeyPointText): MEDIUM 80-92 px di dalam KOTAK rounded (gelap semi-solid / kuning / merah, teks kontras),
   layer PALING DEPAN, pusat di tengah frame ilustrasi (KEY_POS per beat). Masuk tegas (pop / slam kecil), keluar cepat 6 frame. */
const KEY_POS: Record<number, [number, number]> = {}; // beat -> [pusat x, pusat y] layar; diisi lewat setKeyPos()
export const setKeyPos = (m: Record<number, [number, number]>) => Object.assign(KEY_POS, m);
const OUT_F = 6;
const BOX = {
  dark: {bg: 'rgba(14,18,28,0.88)', border: 'rgba(255,255,255,0.16)', text: '#FFFFFF', accent: '#F5FF3B'},
  yellow: {bg: '#F5D33B', border: 'rgba(255,255,255,0.35)', text: '#14161E', accent: '#B3141E'},
  red: {bg: '#D8263A', border: 'rgba(255,255,255,0.28)', text: '#FFFFFF', accent: '#FFE45C'},
};
export const KeyPointText: React.FC<{c: Callout; cx: number; cy: number}> = ({c, cx, cy}) => {
  const f = useCurrentFrame();
  const f0 = Math.round(c.s * FPS_T), f1 = Math.round(c.e * FPS_T);
  const k = f - f0;
  const out = clamp((f1 - f) / OUT_F);
  const B = BOX[c.box];
  const size = Math.min(90, ...c.lines.map((l) => (800 / measure(l, 100)) * 100));
  const lh = size * 1.12, padX = size * 0.42, padY = size * 0.26;
  const w = Math.max(...c.lines.map((l) => measure(l, size))) + padX * 2, h = lh * c.lines.length + padY * 2;
  let tr = '', op = clamp(k / 2);
  if (c.style === 'pop') { const p = clamp(k / 9); const sc = p < 0.55 ? (p / 0.55) * 1.12 : 1.12 - 0.12 * ((p - 0.55) / 0.45); tr = `scale(${Math.max(0.05, sc)})`; }
  else { const d = clamp(k / 6); tr = `translateY(${(1 - d * d) * -260}px) scale(${1.15 - 0.15 * d})`; const sh = k >= 6 && k < 15 ? Math.sin(k * 2.8) * (15 - k) * 1.1 : 0; tr += ` translateX(${sh}px)`; }
  const outS = 0.8 + 0.2 * out;
  const top = Math.min(Math.max(cy - h / 2, 300), 1300 - h);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: cx - w / 2, top, width: w, height: h, opacity: op * out, transform: `${tr} scale(${outS})`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: size * 0.3, background: B.bg, border: `3px solid ${B.border}`,
          boxShadow: '0 14px 40px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,0,0,0.25)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: padY, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: size,
          lineHeight: `${lh}px`, letterSpacing: -0.5, whiteSpace: 'nowrap', color: B.text}}>
          {c.lines.map((l, li) => (
            <div key={li}>
              {l.split(' ').map((wd, wi, arr) => {
                const acc = c.accent.includes(wd);
                return <span key={wi} style={{color: acc ? B.accent : B.text, marginRight: wi < arr.length - 1 ? size * 0.24 : 0,
                  textShadow: c.box === 'yellow' ? 'none' : acc ? `0 0 ${size * 0.18}px ${B.accent}99` : '0 3px 8px rgba(0,0,0,0.45)'}}>{wd}</span>;
              })}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
export const CalloutView: React.FC = () => {
  const f = useCurrentFrame();
  const c = calloutAt(f);
  if (!c) return null;
  const [cx, cy] = KEY_POS[c.beat] ?? [540, 900]; // default: tengah frame ilustrasi
  return <KeyPointText c={c} cx={cx} cy={cy} />;
};

/* CHIP LABEL BAGIAN ala referensi: pill abu gelap di atas tengah (pusat y 200), teks putih. Masuk fade + slide turun kecil,
   ganti teks = chip lama mengecil-pudar lalu chip baru pop. Overlay (tidak ikut kamera). */
export const ChipLabel: React.FC = () => {
  const f = useCurrentFrame();
  const c = chipAt(f);
  if (!c) return null;
  return <ChipPill text={c.text} k={clamp((f - c.from) / 10)} />;
};
export const ChipPill: React.FC<{text: string; k?: number}> = ({text, k = 1}) => {
  const c = {text};
  const e = 1 - (1 - k) * (1 - k);
  const size = 40, w = measure(c.text, size) + 2 * 34 + c.text.length * 2;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 540 - w / 2, top: 200 - 34 - (1 - e) * 16, width: w, height: 68, borderRadius: 34,
        background: 'rgba(58,63,70,0.88)', border: '1.5px solid rgba(255,255,255,0.10)', boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: e, transform: `scale(${0.9 + 0.1 * e})`,
        fontFamily: FONT, fontWeight: 700, fontSize: size, letterSpacing: 2, color: '#FFFFFF'}}>{c.text}</div>
    </AbsoluteFill>
  );
};
