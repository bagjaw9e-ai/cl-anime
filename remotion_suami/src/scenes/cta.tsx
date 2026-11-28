// CTA "PMO SAVIOR" (beat 27-29): RUMAH TAMPAK DEPAN MENJELANG SUBUH (pola adegan rumah di referensi). Fade lewat gelap -> reveal rumah
// (lampu mati). Suami keluar rumah buang HP 18+ ke tong SAMPAH; jendela nyala kuning satu-satu; kartu HP bersih PMO SAVIOR + link
// (tilt naik); otak kecil yang sarafnya nyambung lagi emas; suami & istri berdua di jendela; pull-out pelan ke wide, tahan sampai BGM habis.
import React from 'react';
import {ShotDef} from './types';
import {makeTrack} from '../cameraTrack';
import {Vis, pr} from './kit2';
import {bf} from './beats';
import {kp} from '../kit';
import {FLOOR_Y as F, rand} from '../theme';
import {TOTAL_FRAMES} from '../timeline';
import {Halo, LitCharacter, LitFemale} from '../components/Lit';
import {HF, HOUSE_WIN, PlaceHouseFront} from '../components/PlacesSuami';
import {BrainRewire} from '../illustrations/sp/medical';
import {PhoneCardPMO, ThrownPhone, TrashBin} from '../illustrations/sp/family';
import {HUSBAND, WF} from '../characterTrack';
import {useSid} from '../components/Phone';

const b = (i: number, o = 0) => bf(i, o);
const END = TOTAL_FRAMES;
const BIN = HF.bin, WALK0 = b(27, 8), WALK1 = b(27, 50), TOSS = b(27, 64), LAND = TOSS + 18;
const W0 = HOUSE_WIN[0];
const LIGHT_AT = [b(28, 6), b(28, 22), b(28, 38), b(28, 54)];
const tr = makeTrack([
  [b(27), 640, 900, 0.8, 'ctaDawn'],
  [b(27, 20), 640, 900, 0.82],
  [WALK1, 900, 1010, 1.25, 'ctaWarm'],             // zoom ke suami + tong sampah
  [b(28), 905, 1010, 1.3],
  [b(28, 12), 620, 960, 0.86, 'ctaWarm'],          // pull-back: jendela nyala satu-satu
  [WF.pmo - 18, 620, 700, 1.05],
  [WF.pmo, 620, 640, 1.2, 'ctaGold'],              // tilt naik ke kartu PMO SAVIOR
  [b(29), 622, 640, 1.24],
  [b(29, 12), W0[0] + 20, W0[1] - 10, 2.2, 'ctaGold'], // zoom ke jendela: suami & istri
  [b(29, 34), W0[0] + 30, W0[1] - 10, 2.25],
  [b(29, 78), 640, 880, 0.82, 'ctaWarm'],          // pull-out pelan ke wide
  [END, 640, 875, 0.8],
]);
export const shotCta: ShotDef = {
  id: 'cta', from: b(27), to: END, enter: 'dark', trLen: 18, cam: tr.cam, tone: tr.tone,
  blur: () => 0.8, dim: (f) => (f >= b(28) + 12 && f < b(29) ? 0.22 : 0.08),
  bg: (f, tone) => <PlaceHouseFront tone={tone} t={f} dawn={0.25 + pr(f, b(28), END) * 0.5} lights={LIGHT_AT.map((a) => pr(f, a, a + 8))} />,
  fg: (f) => {
    const hx = kp(f, [[WALK0, HF.door], [WALK1, BIN - 230]]);
    return (
      <g>
        <g transform={`translate(${BIN},${F})`}><TrashBin t={f} lid={kp(f, [[TOSS - 6, 0], [TOSS, 0.8], [LAND + 2, 0.8], [LAND + 8, 0]])} shake={f > LAND + 6 && f < LAND + 20 ? 1 : 0} /></g>
        <Vis f={f} a={WALK0 - 2} b={b(29) + 10} fin={6} fout={8}>
          <Halo x={hx} y={980} rx={240} ry={300} color="#FFD27A" op={f > b(28) ? 0.28 : 0.16} />
          <LitCharacter id="ctm" x={hx} y={F} scale={0.9} pose={HUSBAND.ctaPose} expression={HUSBAND.ctaExpr} haloColor="#FFD27A" phoneColor="#FF4FA8" />
        </Vis>
      </g>
    );
  },
  front: (f) => (
    <g>
      <ThrownPhone t={f} u={pr(f, TOSS, LAND)} from={[BIN - 120, 1000]} to={[BIN, F - 240]} />
      {f >= TOSS - 30 && f < b(28) && <SamLabel f={f} />}
      {/* jendela: suami & istri berdua (dipotong bingkai jendela) */}
      <WindowCouple f={f} />
      <Vis f={f} a={WF.neuro - 6} b={b(29) + 10} fin={10} fout={8}><g transform="translate(620,560)"><PhoneCardPMO t={f} k={pr(f, WF.neuro - 6, WF.pmo + 4)} tap={f >= WF.lewat + 14 ? pr(f, WF.lewat + 14, WF.lewat + 24) : 0} w={220} /></g></Vis>
      <Vis f={f} a={b(29) + 30} b={END + 10} fin={14} fout={1}><g transform="translate(1060,720) scale(0.7)"><BrainRewire t={f} k={pr(f, b(29) + 40, b(29) + 90)} /></g></Vis>
    </g>
  ),
};
const SamLabel: React.FC<{f: number}> = ({f}) => {
  const k = pr(f, WALK1 - 10, WALK1);
  return k > 0 ? <g transform={`translate(${BIN},${F - 300})`} opacity={k}><rect x={-80} y={-22} width={160} height={44} rx={6} fill="rgba(16,18,24,0.88)" stroke="rgba(255,255,255,0.18)" strokeWidth={2} />
    <text x={0} y={10} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={26} letterSpacing={3.6} fill="#FFFFFF">SAMPAH</text></g> : null;
};
const WindowCouple: React.FC<{f: number}> = ({f}) => {
  const id = useSid('wc');
  const [x, y, w, h] = W0;
  if (f < b(29) - 4) return null;
  const k = pr(f, b(29), b(29) + 10);
  return (
    <g opacity={k}>
      <defs><clipPath id={id}><rect x={x - w / 2 + 3} y={y - h / 2 + 3} width={w - 6} height={h - 6} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="#FFD23A" />
        <circle cx={x} cy={y} r={90} fill="#FFF2B0" opacity={0.5} />
        <g transform={`translate(${x - 44},${y + 150}) scale(0.32)`}>
          <LitCharacter id="wcm" x={0} y={0} scale={1} pose="hugging_wife_at_window" expression="relieved" haloColor="#FFD27A" halo={0.4} />
          <LitFemale id="wcw" x={250} y={0} scale={1} pose="smiling_at_window" expression="happy" haloColor="#FFD27A" halo={0.4} />
        </g>
      </g>
      <line x1={x} y1={y - h / 2} x2={x} y2={y + h / 2} stroke="#141820" strokeWidth={4} opacity={0.5} />
      {Array.from({length: 4}).map((_, i) => { const ph = (f * 0.02 + i / 4) % 1; return <circle key={i} cx={x - 50 + rand(i) * 100} cy={y - h / 2 - ph * 80} r={3} fill="#FFE6A0" opacity={Math.sin(ph * Math.PI)} />; })}
    </g>
  );
};
