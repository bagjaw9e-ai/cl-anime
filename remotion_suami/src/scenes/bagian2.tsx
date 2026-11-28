// BAGIAN 2 "DI DUNIA MEDIS" (beat 11-20): RUANG KONSULTASI DOKTER. Satu tempat, fokus pindah pakai zoom/tilt/pan; tiap zoom in tone
// latar bergeser (klinik teal -> papan -> biru dalam -> merah layar -> hangat). Ilustrasi muncul di "titik ilustrasi" (dekat papan)
// bergantian (yang lama keluar saat yang baru masuk, maks 3 elemen), panel split ala referensi untuk perbandingan.
import React from 'react';
import {ShotDef} from './types';
import {makeTrack} from '../cameraTrack';
import {Vis, pr} from './kit2';
import {bf} from './beats';
import {kp} from '../kit';
import {FLOOR_Y as F} from '../theme';
import {Halo, LitCharacter, LitFemale} from '../components/Lit';
import {Doctor} from '../components/Doctor';
import {DoctorDesk, PatientChair, PlaceClinic, TONES} from '../components/PlacesSuami';
import {Counter, MeterBar, SmallLabel, SplitPanel} from '../illustrations/sp/ui';
import {BrainSide, CoolidgeGraph, DiagnosisBoard, NerveDiagram, ReactionReal, ReactionScreen} from '../illustrations/sp/medical';
import {HomeBed} from '../illustrations/sp/house';
import {DOCTOR, WF} from '../characterTrack';

const b = (i: number, o = 0) => bf(i, o);
const IX = 330, PAT = 1010, BAR = {x: 1230, y: F - 30};
const tr = makeTrack([
  [b(11), 640, 920, 0.95, 'clinic'],
  [b(11, 40), 600, 930, 1.05],                      // mikro: dorong pelan ke dokter + pasien
  [WF.porn - 14, 340, 870, 1.5, 'clinicBoard'],    // zoom ke papan diagnosis
  [b(12), 345, 872, 1.55],
  [b(12, 6), 330, 690, 1.75, 'clinicDeep'],         // nerve: mulai dari kepala/otak
  [b(13) - 4, 330, 940, 1.75],                      // tilt turun ngikutin jalur saraf
  [b(13, 12), 445, 880, 1.45, 'clinicRed'],         // zoom ke counter
  [b(14), 450, 878, 1.48],
  [b(14, 16), 335, 850, 1.7, 'clinicDeep'],         // zoom ke otak
  [b(15), 335, 850, 1.75],
  [b(15, 12), 330, 720, 1.5, 'clinicRed'],          // panel atas LAYAR
  [b(16) - 8, 330, 1030, 1.5, 'clinicDeep'],        // tilt ke bawah DUNIA NYATA
  [b(16, 14), 330, 860, 1.5, 'clinicWarm'],         // zoom ke istri di ambang pintu
  [b(17), 330, 850, 1.62],
  [b(17, 16), 1080, 1000, 1.2, 'clinicDeep'],       // ke pasien + bar dopamin
  [WF.dopamin - 2, 1150, 960, 1.5, 'clinicBoard'],  // zoom ke bar
  [b(18), 1150, 958, 1.52],
  [b(18, 14), 420, 860, 1.32, 'clinicRed'],         // grafik Coolidge: pan horizontal
  [b(19) - 2, 840, 860, 1.32],
  [b(19, 14), 640, 1140, 1.5, 'clinicDeep'],        // tilt ke panel bawah RANJANG
  [b(20), 640, 1140, 1.52],
  [b(20, 14), 640, 730, 1.42, 'clinicRed'],          // tilt ke panel atas LAYAR
  [b(21), 640, 730, 1.52],                           // push
]);
const P = (i: number) => [b(i), b(i + 1)];
export const shotClinic: ShotDef = {
  id: 'clinic', from: b(11), to: b(21), enter: 'dark', trLen: 16, cam: tr.cam, tone: tr.tone,
  blur: (f) => (f < b(12) ? 1.2 : 2.2), dim: (f) => (f < b(12) ? 0.12 : f >= b(15) && f < b(16) || f >= b(19) ? 0.5 : 0.32),
  bg: (f, tone) => <PlaceClinic tone={tone} t={f} />,
  fg: (f, tone) => (
    <g>
      <Vis f={f} a={b(11) - 10} b={b(13) + 6} fin={1} fout={10}>
        <Halo x={420} y={900} rx={420} ry={360} color={TONES.clinic.glow} op={0.16} />
        <Doctor x={660} y={F} scale={0.92} pose={DOCTOR.pose} />
      </Vis>
      <g transform={`translate(${PAT},${F})`}><PatientChair tone={tone} /></g>
      <LitCharacter id="b2p" x={PAT} y={F} scale={0.9} pose="sitting_at_doctor_desk" expression={[[0, 'embarrassed'], [b(17), 'blank']]} haloColor="#E6FFF6"
        halo={f >= b(17) && f < b(18) ? 1 : 0.5} />
    </g>
  ),
  front: (f, tone) => {
    const [a11, e11] = P(11), [a12, e12] = P(12), [a13, e13] = P(13), [a14, e14] = P(14), [a15, e15] = P(15), [a16, e16] = P(16), [a17, e17] = P(17), [a18] = P(18);
    const jam = Math.round(kp(f, [[a13 + 2, 2], [a13 + 12, 5], [a13 + 22, 14], [a13 + 32, 30]]));
    const dopa = kp(f, [[a17 + 10, 0.02], [WF.memicu17 + 4, 0.24], [WF.dopamin + 6, 0.2], [WF.ketegangan + 6, 0.03]]);
    return (
      <g>
        <g transform={`translate(860,${F + 10})`}><DoctorDesk tone={tone} w={300} /></g>
        {/* 11 papan diagnosis */}
        <Vis f={f} a={a11 - 8} b={e11 + 6} fin={1} fout={8}><g transform={`translate(${IX},800)`}><DiagnosisBoard t={f} k={pr(f, WF.porn - 4, WF.porn + 30)} w={470} /></g></Vis>
        {/* 12 diagram saraf (lightbox) */}
        <Vis f={f} a={a12} b={e12 + 4} fin={8} fout={6}>
          <rect x={IX - 230} y={560} width={460} height={680} rx={18} fill="#101722" stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
          <g transform={`translate(${IX},958) scale(0.6)`}><NerveDiagram t={f} dmg={pr(f, WF.merusak - 6, WF.merusak + 20) * 0.85} /></g>
        </Vis>
        {/* 13 counter jam nonton + suami kecil hooked */}
        <Vis f={f} a={a13} b={e13 + 4} fin={6} fout={6}>
          <Counter x={IX + 70} y={800} label="JAM NONTON / MINGGU" value={jam} suffix={jam >= 30 ? '+' : ''} size={78} w={480} color="#FFC23F" bump={(f - a13) % 10 < 3 ? 1 : 0} />
          <LitCharacter id="b2s" x={IX + 330} y={F} scale={0.55} pose="holding_phone" expression="hooked" phoneColor="#FF4FA8" haloColor="#FF4FA8" />
        </Vis>
        {/* 14 otak: visual cortex & striatum menyala */}
        <Vis f={f} a={a14} b={e14 + 4} fin={8} fout={6}>
          <g transform={`translate(${IX + 10},840) scale(0.8)`}><BrainSide t={f} hi={{vc: pr(f, WF.visual, WF.visual + 8), st: pr(f, WF.striatum, WF.striatum + 8)}}
            labels={{vc: pr(f, WF.visual + 4, WF.visual + 12), st: pr(f, WF.striatum + 4, WF.striatum + 12)}} /></g>
        </Vis>
        {/* 15 panel split LAYAR vs DUNIA NYATA */}
        <Vis f={f} a={a15} b={e15 + 4} fin={4} fout={6}>
          <SplitPanel x={IX - 290} y={560} w={580} h={310} label="LAYAR" warm k={pr(f, a15, a15 + 10)} focus={f < e15 - 30 ? 1 : 0.4}>
            <g transform="translate(300,170)"><ReactionScreen t={f} v={pr(f, a15 + 10, a15 + 24)} /></g>
          </SplitPanel>
          <SplitPanel x={IX - 290} y={890} w={580} h={310} label="DUNIA NYATA" k={pr(f, a15 + 6, a15 + 16)} focus={f < e15 - 30 ? 0.4 : 1}>
            <g transform="translate(300,170)"><ReactionReal t={f} v={0.06 + 0.03 * Math.sin(f * 0.3)} /></g>
          </SplitPanel>
        </Vis>
        {/* 16 istri sah berdandan di ambang pintu kamar (kartu kenangan, lampu hangat) */}
        <Vis f={f} a={a16} b={e16 + 4} fin={8} fout={6}>
          <rect x={IX - 250} y={560} width={500} height={660} rx={18} fill="#2A1E18" stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
          <rect x={IX - 130} y={640} width={260} height={580} fill="#FFD9A0" opacity={0.75} />
          <rect x={IX - 146} y={626} width={16} height={594} fill="#4A3426" /><rect x={IX + 130} y={626} width={16} height={594} fill="#4A3426" /><rect x={IX - 146} y={618} width={292} height={18} fill="#4A3426" />
          <Halo x={IX} y={960} rx={260} ry={340} color="#FFD27A" op={0.35} />
          <LitFemale id="b2w" x={IX} y={1210} scale={0.85} pose="standing_in_doorway_dressed_up" expression="hopeful" outfit="dressed" haloColor="#FFD27A" />
          <SmallLabel x={IX + 150} y={720} text="ISTRI SAH" size={26} k={pr(f, a16 + 8, a16 + 16)} />
        </Vis>
        {/* 17 bar dopamin di samping suami */}
        <Vis f={f} a={a17 + 6} b={e17 + 4} fin={8} fout={6}><MeterBar x={BAR.x} y={BAR.y} w={84} h={380} value={dopa} label="DOPAMIN" color="#FFC23F" t={f} /></Vis>
        {/* 18 grafik Coolidge effect */}
        <Vis f={f} a={a18} b={b(19) + 4} fin={6} fout={6}><g transform="translate(640,860) scale(0.85)"><CoolidgeGraph t={f} k={pr(f, a18 + 6, b(19) - 4)} /></g></Vis>
        {/* 19-20 panel split RANJANG (loyo) vs LAYAR (beringas) */}
        <Vis f={f} a={b(19)} b={b(21) + 10} fin={4} fout={1}>
          <SplitPanel x={280} y={520} w={720} h={400} label="LAYAR" warm k={pr(f, b(19), b(19) + 10)} focus={f >= b(20) ? 1 : 0.35}>
            <rect x={0} y={0} width={720} height={400} fill="#3A2238" />
            {Array.from({length: 8}).map((_, i) => <line key={i} x1={i * 100} y1={0} x2={i * 100} y2={400} stroke="#FFFFFF" strokeWidth={2} opacity={0.06} />)}
            <Halo x={360} y={200} rx={260} ry={220} color="#FF4FA8" op={0.35} />
            <LitCharacter id="b2g" x={360} y={400} scale={0.52} pose="gripping_phone_eyes_wide" expression="wide_eyed_obsessed" phoneColor="#FF4FA8" haloColor="#FF4FA8" />
          </SplitPanel>
          <SplitPanel x={280} y={940} w={720} h={400} label="RANJANG" k={pr(f, b(19) + 6, b(19) + 16)} focus={f >= b(20) ? 0.35 : 1}>
            <g transform="translate(380,390) scale(0.62)"><HomeBed tone={TONES.b1Night} head="left" /></g>
            <LitCharacter id="b2l" x={400} y={330} scale={0.58} pose="lying_limp_on_bed" expression={[[0, 'embarrassed'], [WF.loyo, 'sweaty']]} haloColor="#9FB4E0" />
            <LitFemale id="b2d" x={600} y={390} scale={0.58} pose="back_turned_disappointed" expression="disappointed" haloColor="#FFB3C8" />
          </SplitPanel>
        </Vis>
      </g>
    );
  },
};
