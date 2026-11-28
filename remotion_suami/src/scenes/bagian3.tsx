// BAGIAN 3 "KEPALA KELUARGA" (beat 21-26): RUANG MAKAN + RUANG KELUARGA malam. Fokus pindah pakai zoom/pan/shake di satu tempat;
// tone: ungu otak -> hangat -> dingin -> merah (marah) -> redup. Marah = ekspresi + gestur + garis suara + sendok jatuh (tanpa memukul).
import React from 'react';
import {ShotDef} from './types';
import {makeTrack} from '../cameraTrack';
import {Vis, pr} from './kit2';
import {bf} from './beats';
import {kp} from '../kit';
import {FLOOR_Y as F} from '../theme';
import {Halo, LitCharacter, LitChild, LitFemale} from '../components/Lit';
import {DiningChair, DiningTable, FAM, PlaceFamily} from '../components/PlacesSuami';
import {SofaFg} from '../illustrations/nk/furniture';
import {MeterBar} from '../illustrations/sp/ui';
import {BrainSide} from '../illustrations/sp/medical';
import {FallingLabel, FamilyPassers, FrostZone, WarmZone} from '../illustrations/sp/family';
import {CHILD, HUSBAND, WF, WIFE} from '../characterTrack';

const b = (i: number, o = 0) => bf(i, o);
const HX = -60, WX = 380, CX = 560, OXY = {x: -330, y: F - 30};
const tr = makeTrack([
  [b(21), 210, 830, 1.15, 'famDim'],
  [b(21, 16), 200, 810, 1.55, 'famBrain'],          // zoom ke otak (PFC)
  [b(22), 200, 812, 1.6],
  [b(22, 16), 210, 920, 0.95, 'famWarm'],           // pull-out ke meja makan
  [WF.musnah - 14, 40, 960, 1.3, 'famDim'],         // mikro: zoom ke suami & label kursi
  [b(23), 45, 960, 1.32],
  [b(23, 14), -150, 930, 1.35, 'famCold'],          // zoom ke bar OKSITOSIN + pelukan tak dibalas
  [b(24), -150, 930, 1.36],
  [b(24, 14), 140, 930, 1.12, 'famCold'],           // pan dingin -> hangat
  [b(25), 180, 930, 1.12, 'famWarm'],
  [b(25, 6), 170, 925, 1.2, 'famRed'],              // marah (shake)
  [b(26), 172, 925, 1.2],
  [b(26, 14), 1240, 990, 1.42, 'famDim'],           // zoom ke sofa
  [b(27), 1245, 990, 1.48],
], [[b(25, 2), 14, 16]]);
export const shotFamily: ShotDef = {
  id: 'family', from: b(21), to: b(27), enter: 'whip', trLen: 12, cam: tr.cam, tone: tr.tone,
  blur: (f) => (f < b(22) ? 2.5 : 1.2), dim: (f) => (f < b(22) + 6 ? 0.42 : 0.12),
  bg: (f, tone) => <PlaceFamily tone={tone} t={f} tv={f >= b(26) ? 1 : 0.6} />,
  fg: (f, tone) => {
    const wifeTalkX = WX, hug = f >= b(23) && f < b(24);
    return (
      <g>
        <Vis f={f} a={b(22) - 4} b={b(26) + 14} fin={10} fout={10}>
          <g transform={`translate(-40,960)`}><FrostZone t={f} k={f >= b(24) && f < b(25) ? pr(f, b(24), b(24) + 10) : 0} w={420} h={600} /></g>
          <g transform={`translate(470,960)`}><WarmZone t={f} k={f >= b(24) && f < b(25) ? pr(f, b(24) + 4, b(24) + 14) : 0} w={480} h={600} /></g>
          <g transform={`translate(${HX},${F})`}><DiningChair tone={tone} /></g>
          <Halo x={HX} y={960} rx={240} ry={320} color={f >= b(24) && f < b(25) ? '#9FD0FF' : '#FFC070'} op={0.18} />
          {/* pelukan hangat yang tidak dibalas: istri berdiri rapat di belakang-samping suami, kepala bersandar */}
          {hug && <Vis f={f} a={b(23)} b={b(24) + 2} fin={6} fout={4}><LitFemale id="b3h" x={HX + 140} y={F} scale={0.9} pose="warm_hug_unreturned" expression={WIFE.b3Expr} haloColor="#FFB3C8" /></Vis>}
          <LitCharacter id="b3m" x={HX} y={F} scale={0.9} pose={HUSBAND.b3Pose} expression={HUSBAND.b3Expr}
            haloColor={f >= b(24) && f < b(25) ? '#BFE0FF' : f >= b(25) ? '#FF6A4A' : '#FFC070'} rimColor2={f >= b(24) && f < b(25) ? '#9FD0FF' : undefined} />
          <Vis f={f} a={b(22) - 4} b={b(23) + 4} fin={1} fout={5}><LitFemale id="b3w" x={wifeTalkX} y={F} scale={0.9} pose={WIFE.b3Pose} expression={WIFE.b3Expr} haloColor="#FFC070" halo={0.7} /></Vis>
          <Vis f={f} a={b(24) - 2} b={b(26) + 14} fin={5} fout={8}><LitFemale id="b3w2" x={wifeTalkX} y={F} scale={0.9} pose={WIFE.b3Pose} expression={WIFE.b3Expr} haloColor="#FFC070" halo={0.7} /></Vis>
          <LitChild id="b3c" x={CX} y={F} scale={0.9} pose={CHILD.b3Pose} expression={CHILD.b3Expr} haloColor="#FFC070" halo={0.7} />
                  </Vis>
        {/* sofa: suami rebahan menatap langit-langit, keluarga lewat di belakang tanpa dia */}
        <Vis f={f} a={b(25) + 4} b={b(27) + 20} fin={6} fout={1}>
          <g transform={`translate(${FAM.sofa},${F - 30})`}><FamilyPassers t={f} span={760} k={pr(f, b(26) + 4, b(26) + 14)} /></g>
          <g transform={`translate(${FAM.sofa},${F})`}><SofaFg tone={tone} w={760} /></g>
          <LitCharacter id="b3s" x={FAM.sofa + 30} y={F - 175} scale={0.9} pose="lying_on_sofa_staring" expression="lethargic" haloColor="#C8B8A0" />
        </Vis>
      </g>
    );
  },
  front: (f, tone) => (
    <g>
      <Vis f={f} a={b(21)} b={b(22) + 10} fin={10} fout={10}>
        <g transform="translate(200,810) scale(0.82)"><BrainSide t={f} hi={{pfc: 1 - pr(f, WF.menyusut - 16, WF.menyusut + 8)}} shrink={pr(f, WF.menyusut - 16, WF.menyusut + 8)} labels={{pfc: pr(f, b(21) + 8, b(21) + 18)}} /></g>
      </Vis>
      <Vis f={f} a={b(22) - 4} b={b(26) + 14} fin={10} fout={10}>
        <g transform={`translate(${FAM.table + 30},${F + 20})`}><DiningTable tone={tone} w={720} t={f} spoon={pr(f, b(25) + 2, b(25) + 14)} /></g>
        <g transform={`translate(${HX - 120},1020)`}><FallingLabel text="KEPALA KELUARGA" fall={pr(f, WF.musnah - 4, WF.musnah + 20)} size={20} /></g>
      </Vis>
      <Vis f={f} a={b(23) + 4} b={b(24) + 4} fin={8} fout={6}>
        <MeterBar x={OXY.x} y={OXY.y} w={80} h={360} value={kp(f, [[b(23) + 6, 0.62], [WF.mati, 0.4], [b(24) - 6, 0.0]])} label="OKSITOSIN" color="#FF8AB0" t={f} />
      </Vis>
    </g>
  ),
};
