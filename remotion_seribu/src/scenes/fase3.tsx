// FASE 3 · PERNIKAHAN HANCUR (beat 15-24): jalan kompleks perumahan malam dilihat dari LUAR rumah (pagar, halaman, jendela menyala).
// Masuk: match cut layar JPO → jendela rumah (Main.tsx) + dolly maju. Lampu jendela padam satu per satu + counter LED di tiang listrik,
// hati retak melayang dari jendela lalu jatuh ke aspal, bubble suara bergerigi (orangnya tidak kelihatan) + HP 18+ di teras, sepeda kecil roda 4
// terguling + mainan (TANPA anak, tanpa kekerasan: sepeda ditendang menjauh dari jalan setapak), jendela kamar mandi + bayangan mondar-mandir,
// jam LED teras time-lapse 21:00 → 21:48, duduk di teras dengan laptop kosong, semua lampu rumah padam. Akhir: tilt ke lampu jalan (match cut).
import React from 'react';
import {SectionDef} from './engine';
import {BATH_WIN, LAMP_KOMPLEKS, PORCH_CLOCK, POLE_COUNTER, PlaceKompleks, TONES, WINDOWS} from '../places/Places';
import {BathWindow, CrackedHeart, JaggedVoice, KidBike, Phone18Floor, ScatteredToys} from '../illustrations/sbIll';
import {LedBox} from '../components/Led';
import {Character} from '../components/Character';
import {act, ill, man} from '../characterTrack';
import {B, W, cl, pad, prog, sm} from './common';

const OFF = (f: number) => 6 * prog(f, W(16, 'berapa') - 2, W(16, 'hancur') + 16);
const ALL_OFF = (f: number) => sm(prog(f, B(24) + 2, W(24, 'nyata') + 4));
const BATH = (f: number) => (f >= B(21) + 4 && f < B(24) + 4 ? 1 : 0);

// hati bercahaya keluar dari jendela rumah utama → retak → jatuh ke aspal
const HEARTS = [{w: 6, d: 0}, {w: 7, d: 10}, {w: 6, d: 22}];
const Hearts: React.FC<{t: number}> = ({t}) => (
  <g>
    {HEARTS.map((h, i) => {
      const win = WINDOWS.find((x) => x.id === h.w)!, tt = t - h.d;
      if (tt < 0) return null;
      const up = sm(tt / 18), crack = cl((tt - 16) / 16), fall = cl((tt - 30) / 26);
      const x = win.x + (i - 1) * 46 + fall * (i - 1) * 30, y = win.y - up * 60 + fall * fall * (1290 - win.y + 60);
      const op = cl(tt / 6) * (1 - cl((tt - 60) / 10));
      return <g key={i} transform={`translate(${x},${y}) rotate(${fall * (i % 2 ? 40 : -50)})`} opacity={op}><CrackedHeart crack={crack} s={0.72} t={t} /></g>;
    })}
  </g>
);

// sepeda kecil roda 4: terguling → ditendang menjauh ke kanan (bukan ke arah orang)
const HIT = W(20, 'ngamuk-ngamuk') - 2;
const BIKE_X = (f: number) => 610 + 230 * sm(prog(f, HIT, HIT + 18));
const KICK = act(HIT - 28, HIT + 26);

// jam LED teras: time-lapse 21:00 → 21:48 (langkah cepat)
const CLOCK = (f: number) => `21:${pad(48 * prog(f, B(22) + 10, W(22, 'wah') - 6), 2)}`;

export const F3: SectionDef = {
  id: 'f3', from: B(15), to: B(25), tones: TONES.kompleks,
  place: (tone, f) => <PlaceKompleks tone={tone} t={f} off={OFF(f)} allOff={ALL_OFF(f)} bathLit={BATH(f)} lamp={1} />,
  cams: [
    // B15 match cut: mulai di jendela rumah utama yang menyala → buka ke jalan → dolly maju pelan
    {f: B(15), x: 360, y: 620, z: 2.0, tone: 0, c: 1, dur: 1},
    {f: B(15) + 2, x: 540, y: 800, z: 1.0, dur: 18},
    {f: B(15) + 22, x: 540, y: 770, z: 1.14, dur: 128},
    // B16 pan horizontal nyusurin rumah → counter di tiang listrik
    {f: B(16), x: 60, y: 740, z: 1.15, dur: 12, tone: 1},
    {f: B(16) + 12, x: 1010, y: 760, z: 1.15, dur: 50, tone: 1},
    // B17 jendela rumah utama → tilt turun ngikutin hati jatuh
    {f: B(17), x: 540, y: 640, z: 1.2, dur: 14, tone: 1},
    {f: B(17) + 22, x: 540, y: 960, z: 1.2, dur: 44, tone: 1},
    // B18 jendela + bubble suara → "porno" zoom ke HP di teras (warna berubah) + rack focus
    {f: B(18), x: 420, y: 620, z: 1.35, dur: 14},
    {f: W(18, 'porno') - 6, x: 650, y: 1080, z: 1.9, dur: 20},
    // B19 halaman: lebar → push-in ke karakter teriak di pagar
    {f: B(19), x: 540, y: 800, z: 1.0, dur: 14},
    {f: B(19) + 18, x: 480, y: 770, z: 1.3, dur: 40, tone: 2, c: 1.14},
    // B20 tendangan: sedikit geser ke sepeda
    {f: B(20), x: 560, y: 820, z: 1.24, dur: 12, tone: 2, c: 1.2},
    // B21 tilt ke jendela kamar mandi
    {f: B(21), x: 720, y: 880, z: 1.15, dur: 12, tone: 0, c: 1},
    {f: B(21) + 14, x: BATH_WIN.x - 10, y: BATH_WIN.y - 6, z: 1.75, dur: 28},
    // B22 zoom ke jam LED teras (+ jendela kamar mandi tetap menyala), "lama banget" masuk lagi
    {f: B(22), x: 780, y: 826, z: 2.1, dur: 16},
    {f: W(22, 'lama') - 4, x: 750, y: 824, z: 2.4, dur: 14, c: 1.3},
    // B23 duduk di teras: pull-out pelan
    {f: B(23), x: 560, y: 880, z: 1.5, dur: 14, tone: 1, c: 1.1},
    {f: B(23) + 16, x: 540, y: 800, z: 1.05, dur: 76},
    // B24 semua lampu padam → push-in pelan ke karakter (biru gelap) → tilt ke lampu jalan (match cut)
    {f: B(24), x: 530, y: 780, z: 1.3, dur: 24, tone: 3, c: 1.12},
    {f: B(25) - 12, x: LAMP_KOMPLEKS.x + 200, y: LAMP_KOMPLEKS.y + 30, z: 1.5, dur: 12, tone: 3, c: 1.12},
  ],
  bgBlur: (f) => 4 * sm(prog(f, W(18, 'porno') - 2, W(18, 'porno') + 16)) * (f < B(19) ? 1 : 0),
  shakes: [[W(19, 'galak'), 8, 4], [HIT, 12, 8]],
  els: [
    man('f3_m15', B(15), B(18), 540, [[B(15), 'turning_head_following_passerby'], [B(16), 'standing_alone_at_bus_stop']],
      [[B(15), 'serious'], [W(15, 'kerusakan'), 'worried'], [B(16), 'serious'], [B(17), 'sad']],
      {k: act(B(15) + 20, B(16) - 6), light: {x: -0.1, y: -1}}),
    ill('f3_cnt', B(16) + 4, B(17) + 8, POLE_COUNTER.x, POLE_COUNTER.y, 0.5, (_t, _k, f) => <LedBox text={pad(Math.floor(OFF(f) + 0.05), 2)} h={100} label="RUMAH" labelPos="below" />,
      {enter: 'glow'}),
    ill('f3_hearts', B(17) + 2, B(18), 0, 0, 1, (t) => <Hearts t={t} />, {enter: 'none', outDur: 6}),
    ill('f3_voice', B(18), B(19), 360, 470, 0.78, (t) => <JaggedVoice w={300} t={t} />, {enter: 'pop'}),
    ill('f3_phone', B(18) + 6, B(19), 660, 1138, 0.62, (t) => <Phone18Floor t={t} vib={1} />, {enter: 'glow'}),
    man('f3_m19', B(19), B(21), 400, [[B(19), 'standing_at_gate_yelling'], [B(20), 'kicking_away_small_bicycle']],
      [[B(19), 'angry'], [W(19, 'galak'), 'yelling_furious'], [B(20), 'angry']],
      {k: (f) => (f < B(20) ? 0 : KICK(f)), light: {x: 0.25, y: -0.97}}),
    ill('f3_yard', B(19), B(21) + 6, 0, 0, 1, (_t, _k, f) => (
      <g>
        <g transform={`translate(${BIKE_X(f)},1196) scale(0.9)`}><KidBike fallen={1} spin={f >= HIT ? (f - HIT) * 14 * (1 - prog(f, HIT, HIT + 24)) : 0} /></g>
        <g transform="translate(760,1206) scale(0.66)"><ScatteredToys t={f} /></g>
      </g>
    ), {enter: 'none', reflect: true, layer: 1}),
    ill('f3_bath', B(21) + 4, B(23) + 6, BATH_WIN.x, BATH_WIN.y - 10, 0.85, (t) => (
      <BathWindow w={300} h={200} t={t} lit={1}>
        <g transform="translate(-10,240) scale(0.42)"><Character id="bwc" x={0} y={0} sil={1} outfit="nightjacket" pose="pacing_outside_bathroom_window" noShadow /></g>
      </BathWindow>
    ), {enter: 'glow', layer: 1}),
    ill('f3_clock', B(22) - 6, B(23), PORCH_CLOCK.x, PORCH_CLOCK.y, 0.42, (_t, _k, f) => <LedBox text={CLOCK(f)} h={100} />, {enter: 'glow'}),
    man('f3_m23', B(23), B(25), 540, 'sitting_on_porch_laptop_frozen', [[B(23), 'frozen_blank'], [W(23, 'kerja'), 'exhausted'], [B(24), 'frozen_blank']],
      {light: {x: -0.1, y: -1}, inDur: 12}),
  ],
};
