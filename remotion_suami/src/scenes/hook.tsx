// HOOK (0 - 4,56 dtk): QUICK CUT ke 4 TEMPAT BEDA, frame 0 langsung bergerak (tanpa fade-in). Tiap cut ada gerak cepat
// (snap zoom / pull-out / whip / snap push + shake), animasi masuk cepat dengan overshoot. Tanpa chip label.
import React from 'react';
import {ShotDef} from './types';
import {makeTrack} from '../cameraTrack';
import {pr} from './kit2';
import {bf, be} from './beats';
import {backOut, kp, ramp} from '../kit';
import {FLOOR_Y as F} from '../theme';
import {Halo, LitCharacter, LitFemale} from '../components/Lit';
import {NameTag} from '../components/SuamiProps';
import {HideDoor, PlaceBathMirror, PlaceComplex, PlaceDarkBedroom, PlaceHallway, SinkFront} from '../components/PlacesSuami';
import {HandsetNk} from '../illustrations/nk/shared';
import {Counter} from '../illustrations/sp/ui';

// 1. "Bokep dan onani" — KAMAR GELAP: snap zoom ke HP 18+ di tangan suami (duduk di tepi kasur)
const t1 = makeTrack([[0, 560, 930, 1.04, 'hkRoom'], [13, 596, 1010, 2.35, 'hkRoomZ'], [be(1), 600, 1016, 2.5]]);
const shot1: ShotDef = {
  id: 'h1', from: 0, to: bf(2), enter: 'cut', trLen: 0, cam: t1.cam, tone: t1.tone, blur: () => 2, dim: () => 0.12,
  bg: (f, tone) => <PlaceDarkBedroom tone={tone} t={f} />,
  fg: (f) => {
    const pop = backOut(ramp(f, 2, 11));
    return (
      <g>
        <Halo x={600} y={1000} rx={300} ry={300} color="#FF4FA8" op={0.3} />
        <LitCharacter id="h1m" x={540} y={F} scale={0.95} pose="sitting_on_toilet_lid_with_phone" expression="hooked" noProps phoneColor="#FF4FA8" haloColor="#FF4FA8" />
        <g transform={`translate(600,1020) rotate(${8 - pop * 4}) scale(${0.5 + 0.5 * pop})`}>
          <HandsetNk t={f} w={84} h={158} badge={pop} />
          {f > 20 && <circle cx={8} cy={30} r={6 + (f - 20) * 2.2} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={Math.max(0, 1 - (f - 20) / 10)} />}
        </g>
      </g>
    );
  },
};

// 2. "udah bikin ribuan suami" — DERETAN RUMAH KOMPLEKS: jendela nyala berurutan (siluet suami + glow HP), pull-out cepat, counter 1 -> 1.000+
const A2 = bf(2), B2 = bf(3);
const t2 = makeTrack([[A2, 610, 1060, 1.9, 'hkStreet'], [A2 + 16, 540, 960, 0.8, 'hkStreetW'], [B2, 540, 950, 0.76]]);
const shot2: ShotDef = {
  id: 'h2', from: A2, to: B2, enter: 'cut', trLen: 0, cam: t2.cam, tone: t2.tone, blur: () => 0, dim: () => 0.05,
  bg: (f, tone) => <PlaceComplex tone={tone} t={f} lit={0.06 + 0.94 * pr(f, A2, B2 - 4)} />,
  fg: () => <g />,
  overlay: (f) => {
    const k = backOut(ramp(f, A2 + 2, A2 + 10)), u = pr(f, A2 + 4, B2 - 6);
    const v = Math.round(Math.pow(1000, u));
    return <g transform={`translate(760,600) scale(${k * 0.8})`} opacity={Math.min(1, k * 2)}><Counter label="SUAMI" value={v} suffix={u > 0.98 ? '+' : ''} size={80} w={470} color="#FF7AC0" bump={(f % 3) / 3} /></g>;
  },
};

// 3. "jadi pengecut" — LORONG: whip pan dari istri yang lewat ke suami yang ngumpet di balik pintu (ngintip, ngelirik)
const A3 = bf(3), B3 = bf(4);
const t3 = makeTrack([[A3, 330, 930, 1.2, 'hkHall'], [A3 + 12, 610, 900, 1.32, 'hkHallZ'], [B3, 625, 905, 1.38]]);
const shot3: ShotDef = {
  id: 'h3', from: A3, to: B3, enter: 'whip', trLen: 8, cam: t3.cam, tone: t3.tone, blur: () => 1.5, dim: () => 0.12,
  bg: (f, tone) => <PlaceHallway tone={tone} t={f} />,
  fg: (f) => {
    const wx = kp(f, [[A3 - 6, 170], [B3 + 4, 330]]);
    return (
      <g>
        <LitFemale id="h3w" x={wx} y={F - Math.abs(Math.sin(f * 0.35)) * 6} scale={0.9} pose="standing_still" expression="neutral" haloColor="#FFC98A" halo={0.4} />
        <Halo x={600} y={830} rx={220} ry={220} color="#FFC98A" op={0.25} />
        <LitCharacter id="h3m" x={700} y={F} scale={0.95} pose="hiding_behind_door" expression="shifty" haloColor="#FFC98A" lookAt={{x: -0.8, y: 0}} />
      </g>
    );
  },
  front: (f, tone) => <g transform={`translate(640,${F})`}><HideDoor tone={tone} /></g>,
};

// 4. "yang enggak punya harga diri." — CERMIN KAMAR MANDI: kelupas name tag KEPALA KELUARGA -> jatuh ke wastafel (snap push + shake)
const A4 = bf(4), B4 = bf(5);
const PEEL1 = A4 + 16, DROP = A4 + 20, LAND = A4 + 28;
const t4 = makeTrack([[A4, 540, 860, 1.12, 'hkBath'], [A4 + 12, 535, 905, 1.7, 'hkBathZ'], [B4, 540, 930, 1.85]], [[LAND, 10, 14]]);
const shot4: ShotDef = {
  id: 'h4', from: A4, to: B4, enter: 'cut', trLen: 0, cam: t4.cam, tone: t4.tone, blur: () => 1.5, dim: () => 0.12,
  bg: (f, tone) => <PlaceBathMirror tone={tone} t={f} />,
  fg: (f) => {
    const k = f < DROP ? pr(f, A4, PEEL1) : -1;
    return (
      <g>
        <Halo x={540} y={880} rx={260} ry={260} color="#CFF4FF" op={0.22} />
        <LitCharacter id="h4m" x={540} y={F} scale={0.95} pose="peeling_off_badge" expression={[[0, 'guilty'], [LAND, 'avoiding_eye_contact']]} propK={k} haloColor="#CFF4FF" />
      </g>
    );
  },
  front: (f, tone) => {
    const u = pr(f, DROP, LAND), x = 518 + u * 30, y = 930 + u * u * 90;
    return (
      <g>
        <g transform={`translate(540,${F})`}><SinkFront tone={tone} t={f} /></g>
        {f >= DROP && <g transform={`translate(${x},${y}) rotate(${u * 34}) scale(${0.74 - u * 0.16})`}><NameTag s={1} /></g>}
      </g>
    );
  },
};

export const HOOK_SHOTS = [shot1, shot2, shot3, shot4];
