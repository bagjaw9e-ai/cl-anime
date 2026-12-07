// PROPS & FURNITUR POSE BARU video promo "Stop PMO" (rig pria Character). Semua props selalu bergerak (t = frame), k = propK (progres aksi).
// Layer: ppOuterBack (frame luar, asal = tanah, tanpa rim: furnitur di belakang), ppMid (frame torso, di belakang lengan),
// ppFront (frame torso, paling depan: barang di tangan), ppHead (frame kepala), ppOuterFront (frame luar, paling depan: meja/wastafel).
import React from 'react';
import {PhonePromo} from '../assets/PhonePromo';

type Pt = {x: number; y: number};
type Arm = {sh: Pt; el: Pt; hand: Pt; a2: number};
export type PpGeo = {cur: string; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; tx: number; pitchDY: number; noProps?: boolean;
  pelvisY: number; k?: number; ex?: string; back?: number};

export const PP_POSES = [
  'unplugging_charger', 'locking_phone_box', 'washing_face_looking_up', 'throwing_curtains_open', 'writing_in_notebook',
  'opening_laptop_reveal', 'tapping_skip', 'holding_phone_scrolling_product', 'showing_phone_to_camera', 'tapping_bio_link',
] as const;
const kOf = (g: PpGeo, def: number) => ((g.k ?? 0) > 0 ? (g.k as number) : def);
const F = 'Poppins';

/* ---------- kotak pengunci HP berwaktu (time-lock box) BARU: badan logam gelap, layar timer, tutup engsel ---------- */
export const TimeLockBox: React.FC<{t: number; lid: number; secs?: number; s?: number; phone?: boolean}> = ({t, lid, secs = 7200, s = 1, phone = true}) => {
  const hh = String(Math.floor(secs / 3600)).padStart(2, '0'), mm = String(Math.floor((secs % 3600) / 60)).padStart(2, '0'), ss = String(Math.floor(secs % 60)).padStart(2, '0');
  const ang = (1 - lid) * -105;
  const locked = lid > 0.98;
  return (
    <g transform={`scale(${s})`}>
      <rect x={-120} y={-80} width={240} height={160} rx={18} fill="#2B303B" />
      <rect x={-120} y={-80} width={240} height={24} rx={12} fill="#3A404C" />
      {phone && lid < 0.95 && <g transform="translate(0,-62) rotate(90)"><PhonePromo t={t} w={46} h={96} mode="off" /></g>}
      <rect x={-70} y={-24} width={140} height={60} rx={10} fill="#0B0F14" stroke="#4A5060" strokeWidth={3} />
      <text y={16} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={locked ? '#3FD67A' : '#FF8A5A'}>{hh}:{mm}:{ss}</text>
      <circle cx={92} cy={6} r={12} fill={locked ? '#3FD67A' : '#5A6170'} opacity={locked ? 0.7 + 0.3 * Math.sin(t * 0.3) : 1} />
      <rect x={-112} y={50} width={224} height={10} rx={5} fill="#1C2028" />
      {/* tutup berengsel di belakang (y -80): terbuka = panel dalam berdiri di atas kotak (tampak depan), tertutup = bilah tutup */}
      {lid < 0.98 ? (
        <g>
          <path d={`M -120 -80 L 120 -80 L ${112 - (1 - lid) * 8} ${-80 - 26 - (1 - lid) * 120} L ${-112 + (1 - lid) * 8} ${-80 - 26 - (1 - lid) * 120} Z`} fill="#1C2028" stroke="#5A6170" strokeWidth={3} />
          <rect x={-90} y={-80 - 18 - (1 - lid) * 110} width={180} height={(1 - lid) * 90} rx={6} fill="#2B303B" opacity={0.8} />
        </g>
      ) : (
        <g>
          <rect x={-126} y={-110} width={252} height={34} rx={12} fill="#3A404C" stroke="#5A6170" strokeWidth={3} />
          <rect x={-30} y={-102} width={60} height={14} rx={7} fill="#1C2028" />
        </g>
      )}
    </g>
  );
};

// stop kontak dinding (2 lubang) — dipakai pose & tempat
export const WallOutlet: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-34} y={-46} width={68} height={92} rx={10} fill="#E8E4DC" stroke="#B8B2A6" strokeWidth={3} />
    {[-16, 16].map((y) => <g key={y}><circle cx={0} cy={y} r={16} fill="#D8D2C6" /><circle cx={-6} cy={y} r={3.4} fill="#3A3F4C" /><circle cx={6} cy={y} r={3.4} fill="#3A3F4C" /></g>)}
  </g>
);
// kepala charger + kabel (k: 0 tertancap .. 1 tercabut, jarak dari stop kontak)
const ChargerPlug: React.FC<{x: number; y: number; ang?: number}> = ({x, y, ang = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${ang})`}>
    <rect x={-22} y={-18} width={44} height={36} rx={8} fill="#F4F4F2" stroke="#C9CED8" strokeWidth={2} />
    {[-8, 8].map((dy) => <rect key={dy} x={20} y={dy - 2.5} width={12} height={5} rx={2} fill="#B8BEC8" />)}
  </g>
);

/* ===================== LUAR BELAKANG (furnitur) ===================== */
export const ppOuterBack = (g: PpGeo) => {
  const {cur, t} = g;
  if (g.noProps) return null;
  switch (cur) {
    case 'unplugging_charger':
      return <g><rect x={-420} y={-24} width={820} height={24} fill="#3A2E24" opacity={0.6} /><g transform="translate(252,-172)"><WallOutlet /></g></g>;
    case 'locking_phone_box': {
      const lid = kOf(g, 0.55), secs = lid > 0.98 ? 7200 - Math.floor(t / 30) : 7200;
      return (
        <g>
          <rect x={160} y={-226} width={260} height={226} rx={10} fill="#5B3F2E" />
          <rect x={150} y={-240} width={280} height={20} rx={8} fill="#7A5640" />
          <rect x={180} y={-190} width={220} height={70} rx={6} fill="#3A281D" />
          <circle cx={290} cy={-155} r={7} fill="#C9A06A" />
          <g transform="translate(290,-322)"><TimeLockBox t={t} lid={lid} secs={secs} s={0.72} /></g>
        </g>
      );
    }
    case 'throwing_curtains_open': {
      const open = kOf(g, 0.75);
      const hx = 205 + 60 * open; // tepi dalam tirai ikut tangan
      return (
        <g>
          <rect x={-330} y={-780} width={660} height={560} fill="#FFF1C8" />
          <rect x={-330} y={-780} width={660} height={560} fill="#9FD0FF" opacity={0.45} />
          <ellipse cx={120} cy={-640} rx={220} ry={220} fill="#FFFFFF" opacity={0.55 * open} />
          {[-1, 1].map((sd) => <line key={sd} x1={sd * 110} y1={-780} x2={sd * 110} y2={-220} stroke="#E8E2D6" strokeWidth={14} />)}
          <line x1={-330} y1={-500} x2={330} y2={-500} stroke="#E8E2D6" strokeWidth={14} />
          <rect x={-350} y={-800} width={700} height={24} fill="#E8E2D6" />
          <rect x={-350} y={-232} width={700} height={22} fill="#D8D2C6" />
          {/* sinar pagi */}
          {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 90} -760 L ${-260 + i * 180} 0 L ${-140 + i * 180} 0 L ${20 + i * 90} -760 Z`} fill="#FFE7A6" opacity={0.12 * open} />)}
          <rect x={-470} y={-830} width={940} height={14} rx={7} fill="#8A6A4A" />
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M ${sd * 470} -820 L ${sd * hx} -820 Q ${sd * (hx - 20)} -480 ${sd * (hx + 10)} -120 L ${sd * 470} -120 Z`} fill="#C9A86A" stroke="#A8854A" strokeWidth={3} />
          ))}
          {[-1, 1].map((sd) => [0, 1, 2].map((i) => (
            <path key={`${sd}${i}`} d={`M ${sd * (hx + 50 + i * 70)} -810 Q ${sd * (hx + 40 + i * 70 + Math.sin(t * 0.08 + i) * 6)} -470 ${sd * (hx + 60 + i * 70)} -130`} stroke="#A8854A" strokeWidth={4} fill="none" opacity={0.6} />
          )))}
        </g>
      );
    }
    case 'opening_laptop_reveal': {
      const open = kOf(g, 0.8), ang = -100 * open;
      return (
        <g>
          <rect x={140} y={-260} width={340} height={20} rx={6} fill="#4A3A30" />
          <rect x={150} y={-240} width={18} height={240} fill="#2E241E" /><rect x={452} y={-240} width={18} height={240} fill="#2E241E" />
          <g transform="translate(310,-262)">
            <rect x={-120} y={-8} width={240} height={14} rx={5} fill="#9AA0AC" />
            <g transform={`rotate(${ang + 100},0,-4) translate(0,-4)`}>
              <g transform={`scale(1,${Math.max(0.05, Math.sin((open * Math.PI) / 2))})`}>
                <rect x={-112} y={-150} width={224} height={150} rx={10} fill="#1A1E28" />
                <rect x={-102} y={-140} width={204} height={130} rx={5} fill="#6FE0D0" opacity={0.25 + 0.35 * open} />
                <rect x={-30} y={-110} width={60} height={46} rx={5} fill="#FFB648" opacity={open} />
                <text x={0} y={-50} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={16} fill="#FFFFFF" opacity={open}>RAHASIA</text>
              </g>
            </g>
          </g>
        </g>
      );
    }
    default: return null;
  }
};

/* ===================== LUAR DEPAN (meja/wastafel) ===================== */
export const ppOuterFront = (g: PpGeo) => {
  const {cur, t} = g;
  if (g.noProps) return null;
  if (cur === 'washing_face_looking_up') {
    return (
      <g>
        <rect x={-30} y={-150} width={60} height={150} fill="#E8EEF2" />
        <path d="M -230 -210 L 230 -210 Q 220 -120 0 -110 Q -220 -120 -230 -210 Z" fill="#F4F8FB" stroke="#B8C4CE" strokeWidth={4} />
        <rect x={-240} y={-222} width={480} height={20} rx={10} fill="#FFFFFF" stroke="#B8C4CE" strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => {
          const ph = (t / 22 + i / 4) % 1;
          return <ellipse key={i} cx={-60 + i * 40} cy={-230 - Math.sin(ph * Math.PI) * 50} rx={5} ry={7} fill="#BFE6FF" opacity={(1 - ph) * 0.8} />;
        })}
      </g>
    );
  }
  if (cur === 'writing_in_notebook') {
    const top = -176;
    return (
      <g>
        <rect x={-360} y={top} width={720} height={22} rx={6} fill="#6A4A34" />
        <rect x={-350} y={top + 22} width={700} height={-top - 22} fill="#3E2C20" />
        <rect x={-330} y={top + 40} width={660} height={6} fill="#6A4A34" opacity={0.5} />
      </g>
    );
  }
  return null;
};

/* ===================== TORSO: di belakang lengan ===================== */
export const ppMid = (g: PpGeo) => {
  const {cur, t} = g;
  if (g.noProps) return null;
  if (cur === 'writing_in_notebook') {
    // buku catatan terbuka di meja (perspektif) + grafik progres naik pelan
    const k = kOf(g, 0.6);
    const pts = Array.from({length: 7}).map((_, i) => `${-10 + i * 18},${-6 - i * i * 1.2 * k - Math.sin(i + t * 0.05) * 1.2}`).join(' ');
    return (
      <g transform="translate(20,-40)">
        <path d="M -120 0 L 0 -6 L 0 34 L -132 40 Z" fill="#F4F1EA" stroke="#C9C3B6" strokeWidth={2} />
        <path d="M 120 0 L 0 -6 L 0 34 L 132 40 Z" fill="#FBF8F2" stroke="#C9C3B6" strokeWidth={2} />
        {[0, 1, 2].map((i) => <line key={i} x1={-112} y1={8 + i * 9} x2={-12} y2={4 + i * 9} stroke="#C9C3B6" strokeWidth={1.5} />)}
        <polyline points={pts} transform="translate(10,32)" fill="none" stroke="#1F9E8A" strokeWidth={3} strokeLinecap="round" />
      </g>
    );
  }
  return null;
};

/* ===================== TORSO: paling depan (barang di tangan) ===================== */
export const ppFront = (g: PpGeo) => {
  const {cur, t, AR, AL} = g;
  if (g.noProps) return null;
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  switch (cur) {
    case 'unplugging_charger': {
      const k = kOf(g, 0.7), h = AL.hand, ph = AR.hand;
      return (
        <g>
          <path d={`M ${h.x - 20} ${h.y + 8} C ${h.x - 60} ${h.y + 80} ${ph.x + 40} ${ph.y + 90} ${ph.x + 4} ${ph.y + 40}`} stroke="#F4F4F2" strokeWidth={6} fill="none" strokeLinecap="round" />
          <ChargerPlug x={h.x + 14} y={h.y - 4} ang={-8} />
          <g transform={`translate(${ph.x + 6},${ph.y - 30}) rotate(-6)`}><PhonePromo t={t} w={58} h={120} mode={k < 0.5 ? 'adult' : 'off'} glow={k < 0.5 ? 0.9 : 0} /></g>
        </g>
      );
    }
    case 'washing_face_looking_up': return null;
    case 'writing_in_notebook': {
      const h = AR.hand;
      return <g transform={`translate(${h.x + 6},${h.y - 10}) rotate(${-38 + Math.sin(t * 0.7) * 5})`}><rect x={-5} y={-64} width={10} height={60} rx={2} fill="#FFD166" /><path d="M -5 -4 L 5 -4 L 0 10 Z" fill="#F1C9A5" /><rect x={-5} y={-72} width={10} height={9} rx={2} fill="#FF8FA0" /></g>;
    }
    case 'tapping_skip':
      return <g transform={`translate(${mid.x},${mid.y - 26}) rotate(90)`}><PhonePromo t={t} w={104} h={214} mode="player" k={kOf(g, 0.3)} glow={0.7} /></g>;
    case 'holding_phone_scrolling_product':
      return <g transform={`translate(${AL.hand.x - 10},${AL.hand.y - 36}) rotate(-6)`}><PhonePromo t={t} w={88} h={182} mode="product" glow={0.8} scroll={0.5 + 0.5 * Math.sin(t * 0.06)} /></g>;
    case 'showing_phone_to_camera':
      return <g transform={`translate(${AL.hand.x + 34},${AL.hand.y - 92}) rotate(${4 + Math.sin(t * 0.05) * 2})`}><PhonePromo t={t} w={140} h={290} mode="product" glow={1} /></g>;
    case 'tapping_bio_link':
      return <g transform={`translate(${AL.hand.x + 18},${AL.hand.y - 66}) rotate(8)`}><PhonePromo t={t} w={104} h={214} mode="social" k={kOf(g, 0.4)} glow={0.9} /></g>;
    default: return null;
  }
};

/* ===================== KEPALA ===================== */
export const ppHead = (g: PpGeo) => {
  const {cur, t, tx, pitchDY} = g;
  if ((g.back ?? 0) > 0.5) return null;
  if (cur === 'washing_face_looking_up') {
    // butir air di wajah & dagu (menetes)
    return (
      <g>
        {[[-50, 20], [46, 30], [-20, 60], [22, 70], [0, 92]].map(([x, y], i) => {
          const ph = (t / 40 + i * 0.21) % 1;
          return <ellipse key={i} cx={x + tx} cy={y + pitchDY + ph * 24} rx={4} ry={6} fill="#BFE6FF" opacity={0.9 * (1 - ph * 0.6)} />;
        })}
        <path d={`M ${-60 + tx} ${-40 + pitchDY} q 6 6 0 12 M ${58 + tx} ${-36 + pitchDY} q 6 6 0 12`} stroke="#BFE6FF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      </g>
    );
  }
  return null;
};
