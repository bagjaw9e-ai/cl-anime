// FASE 2 · ORANG-ORANG PROTES (beat 10-14): jembatan penyeberangan orang (JPO) malam, garis cahaya kendaraan di bawah. Masuk lewat fade gelap
// (Main.tsx) + tilt naik. Bubble komentar (tanpa nama/akun) naik dari jalan; bubble besar scan otak retak; cap jempol + "nggak apa apa";
// meteran LED DOPAMIN di pagar; layar besar "TIDAK ADA KERUSAKAN" ke-glitch. Akhir: dorong ke layar JPO (match cut ke jendela rumah FASE 3).
import React from 'react';
import {SectionDef} from './engine';
import {JPO_SCREEN, PlaceJPO, TONES} from '../places/Places';
import {BigScanBubble, CheckScreen, CommentBubble, OkBubble, ThumbStamp} from '../illustrations/sbIll';
import {LedMeter} from '../components/Led';
import {ill, man} from '../characterTrack';
import {B, W, cl, prog, sm} from './common';

const eob = (x: number) => { const c = 1.7, y = cl(x) - 1; return 1 + (c + 1) * y * y * y + c * y * y; };

// bubble komentar marah beterbangan naik dari jalan (koordinat dunia)
const RISE = [{x: 240, d: 0, s: 2, a: true}, {x: 470, d: 9, s: 5, a: false}, {x: 880, d: 4, s: 3, a: true}, {x: 330, d: 22, s: 7, a: true}, {x: 820, d: 28, s: 1, a: false}];
const Rising: React.FC<{t: number}> = ({t}) => (
  <g>
    {RISE.map((b, i) => {
      const k = cl((t - b.d) / 54);
      if (k <= 0) return null;
      const y = 1140 - sm(k) * (560 + (i % 2) * 120), x = b.x + Math.sin(t * 0.06 + i) * 14;
      return <g key={i} transform={`translate(${x},${y}) scale(${0.5 * eob(k * 2.2)})`} opacity={cl(k * 4) * (1 - cl((t - b.d - 80) / 14))}>
        <CommentBubble w={280} seed={b.s} angry={b.a} t={t} />
      </g>;
    })}
  </g>
);

// "nggak apa apa" + cap jempol muncul di tiap kata penyangkalan
const OK_AT = () => [W(12, 'enggak'), W(12, 'apa-apa'), W(12, 'gua', 1), W(12, 'apa-apa', 1)];
const OK_POS = [{x: 270, y: 540}, {x: 810, y: 500}, {x: 270, y: 800}, {x: 810, y: 770}];
const OkGroup: React.FC<{f: number}> = ({f}) => (
  <g>
    {OK_AT().map((a, i) => {
      const k = cl((f - a) / 10);
      if (k <= 0) return null;
      const st = cl((f - a - 6) / 7), p = OK_POS[i];
      return <g key={i} transform={`translate(${p.x},${p.y})`}>
        <g transform={`scale(${0.62 * eob(k)})`}><OkBubble w={400} /></g>
        {st > 0 && <g transform={`translate(118,-44) rotate(${-14 + i * 8}) scale(${0.62 * (1.6 - 0.6 * eob(st))})`} opacity={cl(st * 3)}><ThumbStamp s={1} /></g>}
      </g>;
    })}
  </g>
);

// jarum DOPAMIN: tetap melonjak tinggi walau karakter geleng-geleng
const DOPA = (f: number) => {
  const base = 0.3 + 0.62 * sm(prog(f, W(13, 'dopamin') - 4, W(13, 'dopamin') + 8));
  const spike = 0.06 * Math.exp(-Math.max(0, f - W(13, 'adiksi')) / 12) * (f >= W(13, 'adiksi') ? 1 : 0);
  return Math.min(1, base + spike + Math.sin(f * 0.9) * 0.015 * base);
};
const METER = {x: 800, y: 1012, s: 0.6};

export const F2: SectionDef = {
  id: 'f2', from: B(10), to: B(15), tones: TONES.jpo,
  place: (tone, f) => (
    <PlaceJPO tone={tone} t={f} screenOn={sm(prog(f, B(14) - 4, B(14) + 14))}
      screen={<CheckScreen w={JPO_SCREEN.w} h={JPO_SCREEN.h} t={f} g={sm(prog(f, W(14, 'lu'), W(14, 'otak') + 6))} />} />
  ),
  cams: [
    // B10 reveal (setelah fade gelap) + tilt naik
    {f: B(10), x: 540, y: 1100, z: 1.12, tone: 0, c: 1, dur: 1},
    {f: B(10) + 6, x: 600, y: 790, z: 1.0, dur: 30},
    // B11 zoom ke bubble besar
    {f: B(11) - 2, x: 450, y: 620, z: 1.4, dur: 16},
    // B12 lepas → push ke karakter
    {f: B(12) - 3, x: 560, y: 790, z: 1.0, dur: 12},
    {f: B(12) + 10, x: 560, y: 740, z: 1.25, dur: 24},
    // B13 lebar → "efek" zoom ke meteran (kontras naik) → "adiksi" sedikit mundur memasukkan karakter geleng-geleng
    {f: B(13), x: 600, y: 800, z: 1.0, dur: 14},
    {f: W(13, 'efek') - 6, x: 700, y: 930, z: 1.5, dur: 18},
    {f: W(13, 'adiksi') - 4, x: 660, y: 870, z: 1.3, dur: 20, tone: 3, c: 1.15},
    // B14 reframe ke karakter angkat bahu + layar → pull-out pelan → dorong ke layar JPO (match cut)
    {f: B(14), x: 680, y: 690, z: 1.3, dur: 14, tone: 1, c: 1.1},
    {f: B(14) + 16, x: 600, y: 770, z: 1.0, dur: 128},
    {f: B(15) - 18, x: JPO_SCREEN.x, y: JPO_SCREEN.y, z: 1.7, dur: 18, tone: 2, c: 1.15},
  ],
  els: [
    man('f2_m10', B(10), B(12), 690, 'typing_angry_comment', [[B(10), 'irritated'], [B(11), 'defensive']], {light: {x: -0.2, y: -0.98}}),
    ill('f2_rise', B(10) + 4, B(11) + 30, 0, 0, 1, (t) => <Rising t={t} />, {enter: 'none', outDur: 12}),
    ill('f2_big', B(11), B(12), 380, 560, 0.66, (_t, _k, f) => <BigScanBubble t={f} crack={prog(f, W(11, 'kerusakan') - 4, W(11, 'otak') + 10)} />, {enter: 'pop'}),
    man('f2_m12', B(12), B(14), 540, 'waving_off_hands_dismissive', [[B(12), 'denial'], [B(13), 'smirk_denial'], [W(13, 'adiksi'), 'defensive']],
      {light: {x: 0, y: -1}, inDur: 10}),
    ill('f2_ok', B(12), B(13) + 6, 0, 0, 1, (_t, _k, f) => <OkGroup f={f} />, {enter: 'none', outDur: 12}),
    ill('f2_meter', B(13) + 4, B(14) + 20, METER.x, METER.y, METER.s, (_t, _k, f) => <LedMeter value={DOPA(f)} t={f} />, {enter: 'glow'}),
    man('f2_m14', B(14), B(15), 820, 'shrugging_whatever', [[B(14), 'smug'], [W(14, 'believe'), 'smirk_denial'], [W(14, 'kerusakan'), 'smug']],
      {light: {x: -0.3, y: -0.95}, rim: '#FFC890', inDur: 10, s: 0.9}),
  ],
};
