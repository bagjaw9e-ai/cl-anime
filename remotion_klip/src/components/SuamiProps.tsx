// PROPS POSE BARU video "suami pengecut" — rig pria (Character) & wanita (FemaleCharacter). Semua props selalu bergerak (t = frame).
// Layer pria: spUnder (frame badan, DI BELAKANG kaki), spMid (frame torso, di atas badan & kepala tapi DI BELAKANG lengan: selimut),
// spFront (frame torso, paling depan), spHead (frame kepala). Layer wanita: spFFront (frame torso, depan).
import React from 'react';
import {rand} from '../theme';
import {HandsetNk} from '../illustrations/nk/shared';

type Pt = {x: number; y: number};
type Arm = {sh: Pt; el: Pt; hand: Pt; a2: number};
export type SpGeo = {cur: string; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; tx: number; pitchDY: number; noProps?: boolean; pelvisY: number; k?: number};

export const SP_MALE = [
  'hiding_behind_door', 'peeling_off_badge', 'locking_bathroom_door', 'sitting_on_toilet_lid_with_phone', 'lying_turned_away_fake_yawn',
  'pointing_at_work_bag', 'sleeping_with_phone', 'flushing_toilet', 'sitting_at_doctor_desk', 'lying_limp_on_bed', 'gripping_phone_eyes_wide',
  'sitting_head_of_table_ignored', 'frosty_at_dinner', 'shouting_at_table', 'lying_on_sofa_staring', 'tossing_phone_in_trash', 'hugging_wife_at_window',
] as const;
const PINK = '#FF4FA8';

/* ---------- name tag "KEPALA KELUARGA" (dipakai rig & scene: jatuh ke wastafel) ---------- */
export const NameTag: React.FC<{s?: number; peel?: number}> = ({s = 1, peel = 0}) => (
  <g transform={`scale(${s})`}>
    <rect x={-62} y={-26} width={124} height={52} rx={7} fill="#F6F2EA" stroke="#B8B2A6" strokeWidth={2.5} />
    <rect x={-62} y={-26} width={124} height={16} rx={6} fill="#2F5FA8" />
    <rect x={-62} y={-16} width={124} height={6} fill="#2F5FA8" />
    <text x={0} y={-13} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={10} fill="#FFFFFF" letterSpacing={1}>NAMA</text>
    <text x={0} y={6} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={13.5} fill="#1E2230">KEPALA</text>
    <text x={0} y={21} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={13.5} fill="#1E2230">KELUARGA</text>
    {peel > 0 && <path d={`M 62 -26 L ${62 - 40 * peel} -26 L 62 ${-26 + 34 * peel} Z`} fill="#D9D3C6" />}
  </g>
);

// ---------- DI BELAKANG kaki (frame badan, asal = tanah) ----------
export const spUnder = (g: SpGeo) => {
  const {cur, pelvisY} = g;
  if (g.noProps) return null;
  if (cur === 'sitting_on_toilet_lid_with_phone') {
    // kloset duduk tampak depan: tangki di belakang punggung, tutup kloset tertutup di bawah paha, kaki kloset di antara kaki
    const seat = -pelvisY + 18;
    return (
      <g>
        <rect x={-124} y={seat - 250} width={248} height={170} rx={18} fill="#E9EDF2" stroke="#9AA4B2" strokeWidth={4} />
        <rect x={-134} y={seat - 264} width={268} height={26} rx={10} fill="#F6F8FB" stroke="#9AA4B2" strokeWidth={4} />
        <rect x={84} y={seat - 232} width={30} height={11} rx={4} fill="#B8C0CC" />
        <path d={`M -112 ${seat - 90} Q 0 ${seat - 120} 112 ${seat - 90} L 112 ${seat - 70} Q 0 ${seat - 96} -112 ${seat - 70} Z`} fill="#DDE2EA" stroke="#9AA4B2" strokeWidth={3} />
        <path d={`M -52 ${seat + 20} L -40 -4 L 40 -4 L 52 ${seat + 20} Z`} fill="#DDE2EA" stroke="#9AA4B2" strokeWidth={4} />
        <ellipse cx={0} cy={seat + 6} rx={118} ry={30} fill="#F2F5F9" stroke="#9AA4B2" strokeWidth={4} />
        <ellipse cx={0} cy={seat - 2} rx={112} ry={22} fill="#FFFFFF" />
      </g>
    );
  }
  return null;
};

// selimut (frame torso, asal = pinggul): menutup dari dada/pinggang sampai kaki, naik-turun napas; lengan digambar di atasnya
const Blanket: React.FC<{t: number; top: number; bottom: number; c1?: string; c2?: string}> = ({t, top, bottom, c1 = '#4A5578', c2 = '#E8E2D6'}) => {
  const br = Math.sin(t * 0.13) * 4;
  return (
    <g>
      <path d={`M -124 ${top - br} Q 0 ${top - 26 - br} 124 ${top - br} L 134 ${bottom} Q 0 ${bottom + 22} -134 ${bottom} Z`} fill={c1} />
      <path d={`M -124 ${top - br} Q 0 ${top - 26 - br} 124 ${top - br} L 124 ${top + 30 - br} Q 0 ${top + 6 - br} -124 ${top + 30 - br} Z`} fill={c2} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-86 + i * 70} ${top + 66} q 20 ${70 + i * 18} 0 ${170 + i * 30}`} stroke="#323C5A" strokeWidth={5} fill="none" opacity={0.6} />)}
    </g>
  );
};
// ---------- di atas badan, DI BELAKANG lengan (frame torso) ----------
export const spMid = (g: SpGeo) => {
  const {cur, t, torsoH, pelvisY} = g;
  if (g.noProps) return null;
  if (cur === 'lying_turned_away_fake_yawn' || cur === 'pointing_at_work_bag' || cur === 'sleeping_with_phone')
    return <Blanket t={t} top={-torsoH + 66} bottom={pelvisY + 12} />;
  if (cur === 'lying_limp_on_bed') return <Blanket t={t} top={-18} bottom={pelvisY + 12} />;
  return null;
};

// ---------- DEPAN badan & lengan (frame torso) ----------
export const spFront = (g: SpGeo) => {
  const {cur, t, AR, AL, torsoH} = g;
  if (g.noProps) return null;
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  switch (cur) {
    case 'peeling_off_badge': {
      // k (propK) 0..1: 0-0,55 sudut terkelupas makin lebar (masih menempel di dada), 0,55-1 terlepas di jepitan jari; k < 0 = disembunyikan
      if ((g.k ?? 0) < 0) return null;
      const k = g.k && g.k > 0 ? g.k : (t * 0.012) % 1;
      const chest = {x: -40, y: -torsoH + 78};
      if (k < 0.55) {
        const p = k / 0.55;
        return <g transform={`translate(${chest.x},${chest.y}) rotate(${-4 - p * 10})`}><NameTag s={0.78} peel={p} /></g>;
      }
      const p = (k - 0.55) / 0.45;
      return <g transform={`translate(${AR.hand.x + 26},${AR.hand.y - 8}) rotate(${-18 + p * 26 + Math.sin(t * 0.3) * 4})`}><NameTag s={0.78} /></g>;
    }
    case 'locking_bathroom_door': {
      // HP di tangan kanan (glow pink ke dada) + tangan kiri memutar kunci (anak kunci berputar)
      const turn = Math.min(1, ((t * 0.02) % 1) * 2);
      return (
        <g>
          <g transform={`translate(${AR.hand.x + 6},${AR.hand.y - 30}) rotate(-12)`}><HandsetNk t={t} w={52} h={98} back badge={0.8} color={PINK} /></g>
          <g transform={`translate(${AL.hand.x + 14},${AL.hand.y - 4}) rotate(${-90 * turn})`}>
            <rect x={-4} y={-30} width={8} height={30} rx={3} fill="#D9B46A" />
            <circle cx={0} cy={-34} r={9} fill="none" stroke="#D9B46A" strokeWidth={5} />
          </g>
        </g>
      );
    }
    case 'sitting_on_toilet_lid_with_phone':
    case 'gripping_phone_eyes_wide': {
      const j = cur === 'gripping_phone_eyes_wide' ? Math.sin(t * 1.9) * 2 : 0;
      return <g transform={`translate(${mid.x + j},${mid.y - 34}) rotate(${j * 2})`}><HandsetNk t={t} w={58} h={110} back badge={0.9} color={PINK} /></g>;
    }
    case 'sleeping_with_phone': {
      // HP hampir lepas dari tangan di atas selimut, layar masih menyala redup
      const sl = Math.sin(t * 0.05) * 3;
      return <g transform={`translate(${AL.hand.x + 10},${AL.hand.y - 22 + sl}) rotate(${70 + sl})`}><HandsetNk t={t} w={48} h={90} on={0.55} badge={0.7} color={PINK} /></g>;
    }
    case 'frosty_at_dinner': {
      // embun beku di bahu: kristal es + uap dingin naik
      return (
        <g>
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`translate(${sd * 66},${-torsoH + 14})`}>
              {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-26 + i * 16} 0 l 5 ${12 + (i % 2) * 10} l 5 ${-12 - (i % 2) * 10} Z`} fill="#CFE8FF" opacity={0.85} />)}
              <path d="M -30 -2 Q 0 -10 30 -2" stroke="#EAF6FF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
            </g>
          ))}
          {Array.from({length: 6}).map((_, i) => {
            const ph = ((t * 0.02 + i / 6) % 1);
            const x = -90 + rand(i * 3.1) * 180;
            return <circle key={i} cx={x + Math.sin(ph * 6 + i) * 10} cy={-torsoH + 10 - ph * 220} r={3 + rand(i) * 3} fill="#DDF0FF" opacity={(1 - ph) * 0.8} />;
          })}
        </g>
      );
    }
    default:
      return null;
  }
};

// ---------- frame KEPALA ----------
export const spHead = (g: SpGeo) => {
  const {cur, t, tx, pitchDY} = g;
  if (g.noProps) return null;
  if (cur === 'shouting_at_table') {
    // garis suara bergerigi keluar dari mulut ke kanan (tanpa kata)
    return (
      <g transform={`translate(${tx + 60},${pitchDY + 56})`}>
        {[0, 1, 2].map((i) => {
          const ph = (t * 0.06 + i / 3) % 1, r = 30 + ph * 110;
          return <path key={i} d={`M ${r * 0.55} ${-r * 0.8} L ${r * 0.8} ${-r * 0.3} L ${r * 0.68} 0 L ${r * 0.85} ${r * 0.3} L ${r * 0.55} ${r * 0.8}`}
            stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={(1 - ph) * 0.9} />;
        })}
        {[-1, 1].map((sd) => <path key={sd} d={`M 40 ${sd * 60} l 34 ${sd * 30}`} stroke="#FFD166" strokeWidth={6} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 0.8)} />)}
      </g>
    );
  }
  if (cur === 'frosty_at_dinner') {
    // napas dingin mengepul dari mulut
    return (
      <g transform={`translate(${tx + 20},${pitchDY + 62})`}>
        {[0, 1, 2].map((i) => {
          const ph = (t * 0.025 + i / 3) % 1;
          return <circle key={i} cx={ph * 70} cy={-ph * 30} r={8 + ph * 20} fill="#E6F4FF" opacity={(1 - ph) * 0.45} />;
        })}
      </g>
    );
  }
  if (cur === 'gripping_phone_eyes_wide') {
    // garis "melotot" + keringat terlempar
    return (
      <g>
        {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 96} -70 l ${sd * 26} -18 M ${sd * 104} -40 l ${sd * 30} -4`} stroke="#FFC6E3" strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 0.9 + sd)} />)}
      </g>
    );
  }
  return null;
};

/* =============================== ISTRI =============================== */
export type SpFGeo = {cur: string; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; pelvisY: number; noProps?: boolean};
export const SP_FEMALE = ['sitting_on_bed_waiting', 'reaching_out_hand', 'hugging_pillow_crying', 'standing_in_doorway_dressed_up',
  'back_turned_disappointed', 'warm_hug_unreturned', 'smiling_at_window'] as const;
export const spFFront = (g: SpFGeo) => {
  const {cur, t, AR, AL} = g;
  if (g.noProps) return null;
  if (cur === 'hugging_pillow_crying') {
    // bantal dipeluk erat di dada (jari mencengkeram di atas bantal), bergetar isak
    const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2 + 6};
    const sob = Math.abs(Math.sin(t * 0.55)) * 3;
    return (
      <g transform={`translate(${mid.x},${mid.y + sob})`}>
        <path d="M -92 -44 Q -100 0 -88 44 Q 0 58 88 44 Q 100 0 92 -44 Q 0 -60 -92 -44 Z" fill="#EDE6DC" stroke="#C9BFB2" strokeWidth={4} />
        <path d="M -60 -30 Q 0 -40 60 -30 M -66 26 Q 0 36 66 26" stroke="#D8CFC2" strokeWidth={4} fill="none" />
        <ellipse cx={8} cy={14} rx={26} ry={12} fill="#C9DDE6" opacity={0.5 + 0.2 * Math.sin(t * 0.2)} />
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 52} cy={-6} rx={17} ry={14} fill="#F1C9A5" />)}
      </g>
    );
  }
  if (cur === 'standing_in_doorway_dressed_up') {
    // kilau kecil di bros hijab (berdandan)
    const p = (t * 0.03) % 1;
    return <g transform={`translate(0,${-g.torsoH + 96})`} opacity={Math.sin(p * Math.PI)}>
      {[0, 90].map((r) => <line key={r} x1={-14} x2={14} y1={0} y2={0} stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" transform={`rotate(${r + 45})`} />)}
    </g>;
  }
  return null;
};
