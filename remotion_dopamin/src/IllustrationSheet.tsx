// ILLUSTRATION SHEET video "diguyur dopamin": semua ilustrasi + properti BARU (beat storyboard di label).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BulbLoader, CottonCandyMachine, DopaminBucket, EyesCloseUp, FutureSign, Hurdles, LyingPhone, NationFolder, NeonQuestion, PinkDrops, PinkPuddle, Ripples,
  SlowSignal, Snail, ThoughtLights, TissueBox} from './illustrations/dpIll';
import {LedCounter} from './components/LedCounter';
import {SpongeBrain} from './components/BrainIllustration';
import {BlankMap, CoffeeGlass, HandPhone} from './components/DopaminProps';
import {HangingBulb} from './places/Places';

export const ILL_W = 2400, COLS = 5, CW = 466, CH = 440;
type Item = [string, number, React.ReactNode, number?]; // label, skala, isi, dy
const items = (t: number): Item[] => [
  ['1A · LED "JAM NONTON" naik terus', 0.9, <LedCounter text="02:47" h={110} label="JAM NONTON" />],
  ['1A · HP rendah di bawah meja (blur+sensor+18+)', 1.6, <HandPhone t={t} w={90} mode="adult" on={1} />],
  ['1B · layar HP mati memantulkan wajah', 1.6, <HandPhone t={t} w={90} mode="adult" on={0} />],
  ['1B · kopi dingin (tanpa uap) + kotak tisu', 1.0, <g><g transform="translate(-110,90)"><CoffeeGlass t={t} s={1.6} cold level={0.55} /></g><g transform="translate(90,110)"><TissueBox t={t} /></g></g>],
  ['1B · tanda tanya neon tabung berputar', 0.85, <g transform="translate(0,60)"><NeonQuestion t={t} /></g>],
  ['1 · bohlam gantung warung (match cut)', 1.0, <HangingBulb x={0} y={20} top={-200} t={t} />],
  ['2 · mesin gulali berputar (pink)', 0.8, <g transform="translate(0,120)"><CottonCandyMachine t={t} /></g>],
  ['4 · ember DOPAMIN ber-hati menuang', 0.6, <g transform="translate(-60,-120)"><DopaminBucket t={t} tilt={0.85} pour={1} len={380} /></g>],
  ['4 · otak spons kering → menyerap', 0.6, <g><g transform="translate(-180,0) scale(0.75)"><SpongeBrain t={t} wet={0} /></g><g transform="translate(190,0) scale(0.75)"><SpongeBrain t={t} wet={0.75} drip={0.6} /></g></g>],
  ['5 · genangan pink menyebar', 0.9, <g transform="translate(0,40)"><PinkPuddle t={t} k={1} /></g>],
  ['5 · LED "DOPAMIN" naik → MAX kedip', 0.9, <g><g transform="translate(0,-80) scale(0.7)"><LedCounter text="078" h={110} label="DOPAMIN" /></g><g transform="translate(0,110) scale(0.7)"><LedCounter text="MAX" h={110} label="DOPAMIN" /></g></g>],
  ['6 · HP layar mati di bangku', 2.2, <g transform="translate(0,20)"><LyingPhone /></g>],
  ['7 · riak kecil di air', 1.2, <Ripples t={t} />],
  ['9 · otak spons kepenuhan: berat, melorot, netes', 0.62, <g transform="translate(0,-60)"><SpongeBrain t={t} wet={1} droop={1} drip={1} /></g>],
  ['9 · untai lampu sambungan pikiran utuh', 0.85, <ThoughtLights t={t} brk={0} />],
  ['9 · ... putus di tengah & padam', 0.85, <ThoughtLights t={t} brk={0.7} />],
  ['10 · LED kosong kedip "?"', 0.9, <LedCounter text="?" h={130} label="HASIL" on={Math.sin(t * 0.25) > 0 ? 1 : 0.15} />],
  ['11 · papan "MASA DEPAN" panah berputar', 0.75, <g transform="translate(0,230)"><FutureSign t={t} /></g>],
  ['11 · peta kertas kosong', 1.2, <BlankMap w={230} />],
  ['13 · deretan gawang lari', 0.85, <g transform="translate(-140,140)"><Hurdles n={4} /></g>],
  ['14-15 · loading bohlam tak pernah selesai', 0.9, <BulbLoader t={t} />],
  ['14 · sinyal HP lemot', 1.3, <SlowSignal t={t} />],
  ['14 · siput di trotoar', 1.3, <g transform="translate(0,30)"><Snail t={t} /></g>],
  ['16 · folder KOREA / JEPANG / AMERIKA (blur+sensor+18+)', 0.72, <g><g transform="translate(-190,-70)"><NationFolder label="KOREA" t={t} w={230} /></g><g transform="translate(150,-120)"><NationFolder label="JEPANG" t={t} w={230} /></g><g transform="translate(0,150)"><NationFolder label="AMERIKA" t={t} w={230} /></g></g>],
  ['16 · HP folder menyala', 1.6, <HandPhone t={t} w={90} mode="folders" on={1} />],
  ['17 · close-up mata kosong (lampu di pupil)', 0.34, <EyesCloseUp t={t} />],
  ['19 · sisa tetesan pink jatuh dari rambut', 0.8, <g transform="translate(0,-200)"><PinkDrops t={t} n={8} /></g>],
];
const n = items(0).length;
export const ILL_H = 110 + Math.ceil(n / COLS) * (CH + 20);

export const IllustrationSheet: React.FC = () => {
  const t = useCurrentFrame() + 60;
  return (
    <AbsoluteFill style={{background: '#04050A'}}>
      <svg width={ILL_W} height={ILL_H}>
        <text x={24} y={64} fontFamily="Poppins" fontWeight={800} fontSize={36} fill="#F2EEE6">ILUSTRASI & PROPERTI BARU · gelap + objek dibahas paling terang · LED merah 14-segmen miring + plat putih · 18+ = blur + sensor + badge</text>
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
