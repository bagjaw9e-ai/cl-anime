// ILLUSTRATION SHEET video "seribu adegan": semua ilustrasi + properti BARU (beat storyboard di label).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BigScanBubble, BathWindow, CheckScreen, CommentBubble, CrackedHeart, JaggedVoice, KidBike, LedYears, LightDust, LightStreaks, OkBubble, PasserbyShadow,
  PharmacyCross, Phone18Floor, ResearchPage, ScanPanel, ScatteredToys, ScreenStack, SensorCard, StreamApp, ThumbStamp, TwoScansPanel} from './illustrations/sbIll';
import {LedBox, LedCalendar, LedMeter} from './components/Led';
import {ScanFilm} from './components/ScanFilm';
import {CarFrontSb, CommentPhoneSb, LaptopSb, PorchStepSb, PrescriptionSb} from './components/SeribuProps';
import {RealSignPlate} from './places/Places';
import {Character} from './components/Character';

export const ILL_W = 2400, COLS = 5, CW = 466, CH = 440;
type Item = [string, number, React.ReactNode, number?]; // label, skala, isi, dy
const items = (t: number): Item[] => [
  ['1 · tumpukan layar 18+ (blur+sensor+badge)', 0.62, <ScreenStack n={16} t={t} />],
  ['1 · counter LED → 1000', 0.9, <LedBox text="1000" h={110} />],
  ['1 · bayangan orang lewat (di luar frame)', 0.5, <g transform="translate(-300,220)"><PasserbyShadow k={0.45} t={t} /></g>],
  ['2 · layar pecah → debu cahaya', 0.62, <g><ScreenStack n={16} t={t} shatter={0.45} /><LightDust k={0.5} t={t} /></g>],
  ['2 · poster film fiktif "FILM" (kaca halte)', 1.0, <g transform="translate(0,-20)"><SensorCard w={200} h={290} t={t} seed={5} label="FILM" /></g>],
  ['2 · papan "DUNIA NYATA"', 1.0, <RealSignPlate />],
  ['3 · reklame: halaman RESEARCH', 0.52, <ResearchPage w={820} h={480} t={t} k={1} />],
  ['4 · reklame: streaming generik (tanpa merek)', 0.52, <StreamApp w={820} h={480} t={t} k={1} />],
  ['5 · scan otak samping menggelap + retak', 0.52, <ScanPanel w={820} h={480} t={t} dmg={0.9} crack={1} />],
  ['6 · kalender LED: 3 dari 7 hari', 0.55, <LedCalendar lit={3} t={t} />],
  ['7 · kalender LED: 5 hari', 0.55, <LedCalendar lit={5} t={t} />],
  ['8 · counter tahun 0 → 20', 0.9, <LedBox text="20" h={120} label="TAHUN" />],
  ['9 · 2 scan PMO = KOKAIN (reklame)', 0.52, <TwoScansPanel w={820} h={480} t={t} k={1} />],
  ['9 · lembar scan dipegang', 1.0, <g><g transform="translate(-85,0)"><ScanFilm w={150} h={182} label="PMO" t={t} /></g><g transform="translate(85,0)"><ScanFilm w={150} h={182} label="KOKAIN" t={t} /></g></g>],
  ['10 · garis cahaya kendaraan (bawah JPO)', 0.42, <g transform="translate(-540,-90)"><LightStreaks w={1080} y={0} h={180} t={t + 200} /></g>],
  ['10 · bubble komentar (tanpa nama/akun)', 1.0, <g><g transform="translate(-30,-70)"><CommentBubble w={300} seed={2} angry /></g><g transform="translate(40,60)"><CommentBubble w={260} seed={5} /></g></g>],
  ['11 · bubble besar scan otak retak', 0.62, <BigScanBubble t={t} crack={1} />],
  ['12 · cap jempol + "nggak apa apa"', 1.0, <g><g transform="translate(-10,10)"><OkBubble w={320} /></g><g transform="translate(130,-50)"><ThumbStamp s={0.9} /></g></g>],
  ['13 · meteran LED DOPAMIN (pagar JPO)', 0.95, <LedMeter value={0.92} t={t} />],
  ['14 · "TIDAK ADA KERUSAKAN" ke-glitch', 0.56, <CheckScreen w={760} h={400} t={t} g={0.55} />],
  ['17 · hati bercahaya retak → jatuh', 1.2, <g><g transform="translate(-80,0)"><CrackedHeart crack={0.3} t={t} /></g><g transform="translate(80,10)"><CrackedHeart crack={1} t={t} /></g></g>],
  ['18 · bubble suara bergerigi (tanpa orang)', 0.95, <JaggedVoice w={300} t={t} />],
  ['18 · HP 18+ tergeletak di teras', 1.0, <Phone18Floor t={t} />],
  ['19-20 · sepeda kecil roda 4 jatuh + mainan', 0.82, <g transform="translate(0,80)"><g transform="translate(-60,0)"><KidBike fallen={1} /></g><g transform="translate(40,10) scale(0.8)"><ScatteredToys t={t} /></g></g>],
  ['21 · jendela kamar mandi + bayangan', 0.95, <BathWindow w={300} h={200} t={t}><g transform="translate(-10,240) scale(0.42)"><Character id="bwc" x={0} y={0} sil={1} outfit="nightjacket" pose="pacing_outside_bathroom_window" noShadow /></g></BathWindow>],
  ['22 · jam LED teras 21.00 → 21.48', 0.9, <LedBox text="21:48" h={110} />],
  ['16 · counter LED tiang listrik', 0.9, <LedBox text="07" h={110} label="RUMAH" labelPos="below" />],
  ['23 · laptop layar kosong + kursor', 1.2, <g transform="translate(-30,90)"><LaptopSb t={t} /></g>],
  ['25 · papan salib hijau apotek', 0.95, <PharmacyCross t={t} blink={0} />],
  ['26 · counter LED "20 TAHUN" di kaca', 0.85, <LedYears v={20} />],
  ['27 · kertas resep "DISFUNGSI EREKSI"', 1.2, <PrescriptionSb w={170} t={t} />],
  ['10 · HP komentar marah', 1.5, <CommentPhoneSb t={t} />],
  ['4 · mobil parkir (kap tempat bersandar)', 0.6, <g transform="translate(0,160)"><CarFrontSb t={t} /></g>],
  ['23 · anak tangga teras', 0.7, <g transform="translate(0,60)"><PorchStepSb /></g>],
];
const n = items(0).length;
export const ILL_H = 110 + Math.ceil(n / COLS) * (CH + 20);

export const IllustrationSheet: React.FC = () => {
  const t = useCurrentFrame() + 60;
  return (
    <AbsoluteFill style={{background: '#04050A'}}>
      <svg width={ILL_W} height={ILL_H}>
        <text x={24} y={64} fontFamily="Poppins" fontWeight={800} fontSize={36} fill="#F2EEE6">ILUSTRASI & PROPERTI BARU · gelap + objek dibahas paling terang · LED merah 7-segmen berulang · 18+ = blur + sensor + badge</text>
        {items(t).map(([lb, s, el, dy], i) => {
          const x = 24 + (i % COLS) * (CW + 9), y = 100 + Math.floor(i / COLS) * (CH + 20);
          return (
            <g key={i} transform={`translate(${x},${y})`}>
              <defs><clipPath id={`ic${i}`}><rect width={CW} height={CH} rx={16} /></clipPath>
                <radialGradient id={`ig${i}`} cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor="#151B2E" /><stop offset="1" stopColor="#07090F" /></radialGradient></defs>
              <g clipPath={`url(#ic${i})`}>
                <rect width={CW} height={CH} fill={`url(#ig${i})`} />
                <g transform={`translate(${CW / 2},${CH / 2 - 18 + (dy ?? 0)}) scale(${s})`}>{el}</g>
              </g>
              <text x={CW / 2} y={CH - 14} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={18} fill="#C9CEDA">{lb}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
