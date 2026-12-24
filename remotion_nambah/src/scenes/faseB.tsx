// FASE B (kalimat 3-9): atap parkiran gedung malam, bulan besar. B3 kap mobil + widget refrakter, B4-7 indikator → badge dopamin → dua meteran → carousel, B8 nyender di kaca mobil, B9 kaca pembesar.
import React from 'react';
import {ModeWidget, RadialBurst, StatusCard, Toggle, GuessCloud, Sparks} from '../components/ui';
import {SWIPES7, pr, tk} from '../characterTrack';
import {WALK9} from '../cameraTrack';
import {CarFront, CarSide, ThumbRoad} from '../illustrations/big';
import {CensorCard, StickerLabel} from '../illustrations/props';
import {Lyr} from '../places/kit';
import {FOOT, Rooftop} from '../places/Places';
import {STK, clamp, eo, io, lerp, popS} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps} from './engine';

export const SetB3: React.FC<SetProps> = ({f, cam, p}) => {
  const s = 0.9, y = FOOT.B + 12 - 330 * s, on = W(3, 'masuk'), g0 = W(3, 'istirahat'), g1 = W(3, 'menurun') + 8, tap = f > on - 6 && f < on + 8 ? Math.sin(((f - on + 6) / 14) * Math.PI) : 0;
  return (
    <g>
      <Rooftop cam={cam} f={f} p={p} />
      <Lyr cam={cam} d={1}>
        <g transform={`translate(540,${y}) scale(${s})`}><CarFront f={f} /></g>
        <Man id="B3" f={f} y={y} s={s} shadow={0} />
        <g transform={`translate(540,${y + 306 * s + tap * 7})`}>
          <ModeWidget text={f >= on ? 'FASE REFRAKTER: ON' : 'FASE REFRAKTER: OFF'} c={f >= on ? '#6CF0A4' : '#8A93B8'} fill="#111" size={45} w={742} dx={-74} t={f - W(3, 'tubuh')} f={f} pct={lerp(1, 0.1, io(pr(f, g0, g1)))} barLabel="GAIRAH FISIK" />
          {f > W(3, 'tubuh') + 6 ? <g transform="translate(290,-5)"><Toggle on={pr(f, on - 2, on + 4)} s={0.86} /></g> : null}
        </g>
      </Lyr>
    </g>
  );
};

export const SetB4: React.FC<SetProps> = ({f, cam, p}) => {
  const tp = W(6, 'dopamin') - 2, s = tk(f, [[0, 0.9], [tp, 0.86], [B(7), 0.92]]), x = tk(f, [[0, 540], [B(7), 412]], 14), y = FOOT.B - 206 * s, dop = W(5, 'dopamin'), hk = W(6, 'hormon'), pad = W(6, 'padahal');
  const words = [W(7, 'video'), W(7, 'wajah'), W(7, 'adegan')], labels = ['VIDEO BARU', 'WAJAH BARU', 'ADEGAN BARU'], cols = [STK.biru, STK.pink, STK.oranye], sat = W(6, 'puas');
  return (
    <g>
      <Rooftop cam={cam} f={f} p={p} />
      <Lyr cam={cam} d={1}>
        {f >= dop - 1 && f < tp + 6 ? <g transform="translate(540,975)"><RadialBurst t={f - dop} f={f} c="#FF9CC4" r={680} hold={0.34 * (1 - pr(f, tp - 6, tp + 6))} id="bB5" /></g> : null}
        <Man id="B4" f={f} x={x} y={y} s={s} look={(q) => q < B(5) ? [0, 0.2] : q < tp ? [0, 0.7] : q < B(7) ? [0.6, 1] : [-0.3, 0.8]}
          o={(q, i) => i === 1 ? {label: q >= B(6) - 2 && q < hk ? 1 : 0} : i === 3 ? {swipe: SWIPES7.reduce((v, a) => v + pr(q, a, a + 9), 0)} : ({} as Record<string, number>)}
          extra={(j, q, i) => i === 0 ? {front: () => <g>
              <g transform={`translate(${j.Lh[0] - 98},${j.Lh[1] - 190})`}><Pop f={q} a={W(4, 'badannya') - 4} b={B(5) - 4}><StatusCard title="BADAN" value="SELESAI" ok f={q} dim={clamp(j.turn)} /></Pop></g>
              <g transform={`translate(${j.Rh[0] + 98},${j.Rh[1] - 190})`}><Pop f={q} a={W(4, 'otaknya') - 5} b={B(5) - 2}><StatusCard title="OTAK" value="MASIH JALAN" ok={false} f={q} dim={clamp(-j.turn)} /></Pop></g></g>}
            : i === 1 && q >= hk ? {front: () => { const u = pr(q, pad + 14, pad + 26); return u >= 1 ? null : <g transform={`translate(${(j.Lh[0] + j.Rh[0]) / 2 + u * 40},${(j.Lh[1] + j.Rh[1]) / 2 + 88 + u * u * 420}) rotate(${u * 34})`} opacity={1 - u * 0.8}><StickerLabel text="HORMON KESENANGAN" size={44} color={STK.kuning} rot={-4} t={q - hk} strike={pr(q, pad, pad + 10)} /></g>; }} : {}} />
        {f >= W(6, 'puas') - 4 && f < B(7) ? <g transform={`translate(${540 + 150 * s},${y - 60})`} opacity={clamp((B(7) - f) / 6)}><StickerLabel text="0%" size={46} color={STK.putih} rot={6} t={f - sat} /></g> : null}
        {/* kartu carousel: tiap kata satu kartu meloncat keluar dari HP lalu numpuk */}
        {words.map((w, i) => { const t = f - w + 2; if (t < 0) return null; const e = eo(t / 12), back = words.filter((q, k) => k > i && f >= q - 2).reduce((v, q) => v + io(pr(f, q - 2, q + 8)), 0);
          return <g key={i} transform={`translate(${lerp(x - 90, 750 + back * 30, e)},${lerp(y - 100, 905 - back * 92, e)}) rotate(${lerp(-24, [-6, 4, -3][i] + Math.sin(f * 0.07 + i) * 1.6, e)}) scale(${popS(t, 10) * (1.2 - back * 0.07)})`}><CensorCard top label={labels[i]} color={cols[i]} seed={i + 1} newT={t - 4} f={f} /></g>; })}
      </Lyr>
    </g>
  );
};

export const SetB8: React.FC<SetProps> = ({f, cam, p}) => {
  const s = 0.86, y = FOOT.B - 278 * s;
  return (
    <g>
      <Rooftop cam={cam} f={f} p={p} lx={700} hx={560} />
      <Lyr cam={cam} d={1}>
        <g transform={`translate(540,${y}) scale(${s})`}><CarSide f={f} tissue={0.45} /></g>
        <Man id="B8" f={f} y={y} s={s} shadow={0} look={() => [0.8, 0.1]} />
        <Pop f={f} a={W(8, 'otaknya') - 6} x={734} y={572} s={0.86}><GuessCloud f={f} /></Pop>
      </Lyr>
    </g>
  );
};

export const SetB9: React.FC<SetProps> = ({f, cam, p}) => {
  const x = 540 + WALK9(f), s = 0.88, y = FOOT.B - 206 * s;
  return (
    <g>
      <Rooftop cam={cam} f={f} p={p} hx={x} lx={1080} />
      <Lyr cam={cam} d={1}>
        <ThumbRoad x0={cam.x - 760} x1={cam.x + 860} y={1296} f={f} />
        <Man id="B9" f={f} x={x} y={y} s={s} look={() => [0.7, 0.9]} />
        <g transform={`translate(${x + 270},${y - 40})`}><Sparks f={f} t={f - B(9)} n={7} w={300} h={360} c={[STK.pink, STK.biru, '#fff']} /></g>
      </Lyr>
    </g>
  );
};
