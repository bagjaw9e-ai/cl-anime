// ILUSTRASI BARU video "calon suami pecandu PMO" — 1 ilustrasi utama per kalimat (beat 1-22). Semua desain baru (cek preview/used_assets.md).
// Konvensi: t = frame lokal/global (untuk gerak idle), k = progres aksi 0..1 (dikendalikan scene), origin = titik dasar/pusat seperti dicatat per komponen.
// Objek penting menyala KUNING (ref-1), 18+ = BlurCs (blur + sensor bar + badge), label kecil putih ala ref-1 (TagCs).
import React from 'react';
import {AmygdalaCharacter, BR, BrainCharacter, MidbrainCharacter} from '../components/BrainCharacter';
import {BlurCs, F, GlowCs, INK, PINKG, PhoneCs, TagCs, YEL} from '../components/CalonProps';
import {Character} from '../components/Character';
import {useSid} from '../components/Phone';

const cl = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };
const seg = (k: number, a: number, b: number) => cl((k - a) / (b - a));
// pop overshoot 0 -> 1.15 -> 1
const pop = (x: number) => { const c = cl(x); return c < 0.6 ? (c / 0.6) * 1.15 : 1.15 - 0.15 * ((c - 0.6) / 0.4); };
const rnd = (s: number) => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

/* ---------- label kecil ala ref-1 (pill putih / gelap) dengan pop masuk ---------- */
export const LabelCs: React.FC<{x?: number; y?: number; text: string; k?: number; s?: number; dark?: boolean; color?: string}> = ({x = 0, y = 0, text, k = 1, s = 1, dark, color}) => (
  <g transform={`translate(${x},${y}) scale(${pop(k) * s})`} opacity={cl(k * 3)}>
    <TagCs x={0} y={0} text={text} s={1} color={dark ? '#FFFFFF' : color ?? INK} bg={dark ? INK : '#FFFFFF'} />
  </g>
);

/* ===================== BEAT 1 — lamaran ===================== */
// keluarga tamu = siluet abu-abu dewasa duduk (ayah berpeci, ibu bersanggul, paman, bibi). origin = dudukan sofa tengah (y = tanah).
export const GuestSilhouettesCs: React.FC<{t: number; n?: number; gap?: number; col?: string}> = ({t, n = 4, gap = 150, col = '#7C8190'}) => {
  const kinds = ['peci', 'bun', 'short', 'bun2'];
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const x = (i - (n - 1) / 2) * gap, kd = kinds[i % kinds.length];
        const nod = Math.sin(t * 0.06 + i * 1.7) * 2.5, sway = Math.sin(t * 0.035 + i) * 1.5;
        return (
          <g key={i} transform={`translate(${x + sway},0)`} opacity={0.92}>
            <rect x={-34} y={-150} width={68} height={22} rx={10} fill={col} />
            <rect x={-30} y={-130} width={22} height={130} rx={10} fill={col} />
            <rect x={8} y={-130} width={22} height={130} rx={10} fill={col} />
            <path d="M -50 -150 Q -54 -260 0 -268 Q 54 -260 50 -150 Z" fill={col} />
            <g transform={`rotate(${nod},0,-268)`}>
              <circle cx={0} cy={-312} r={44} fill={col} />
              {kd === 'peci' && <rect x={-36} y={-366} width={72} height={30} rx={5} fill="#5A5F6C" />}
              {kd === 'bun' && <circle cx={0} cy={-360} r={22} fill="#5A5F6C" />}
              {kd === 'bun2' && <path d="M -46 -320 Q -40 -366 0 -364 Q 40 -366 46 -320 Q 54 -270 40 -268 L 40 -310 L -40 -310 L -40 -268 Q -54 -270 -46 -320 Z" fill="#5A5F6C" />}
              {kd === 'short' && <path d="M -44 -318 Q -36 -362 0 -360 Q 40 -362 44 -318 Q 20 -336 -44 -318 Z" fill="#5A5F6C" />}
            </g>
            <path d="M -50 -230 Q -76 -170 -40 -150" stroke={col} strokeWidth={22} fill="none" strokeLinecap="round" />
            <path d="M 50 -230 Q 76 -170 40 -150" stroke={col} strokeWidth={22} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

// close-up SAKU celana navy + HP bergetar bocor glow pink + label kecil "18+" blur. flare 0..1 = glow memenuhi layar (sambungan ONE SHOT).
// origin = pusat HP.
export const PocketPhoneCs: React.FC<{t: number; s?: number; flare?: number; vib?: number}> = ({t, s = 1, flare = 0, vib = 1}) => {
  const id = useSid('pk');
  const v = Math.sin(t * 2.7) * 3 * vib * (Math.sin(t * 0.21) > -0.2 ? 1 : 0.15);
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2A3460" /><stop offset="1" stopColor="#141A36" /></linearGradient>
        <radialGradient id={`${id}f`}><stop offset="0" stopColor="#FFE4F0" /><stop offset="0.35" stopColor={PINKG} /><stop offset="1" stopColor={PINKG} stopOpacity={0} /></radialGradient>
      </defs>
      {/* kain celana */}
      <rect x={-300} y={-260} width={600} height={520} rx={40} fill={`url(#${id}d)`} />
      {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${-300 + i * 44} -260 L ${-300 + i * 44 + 40} 260`} stroke="#3A4678" strokeWidth={2} opacity={0.35} />)}
      <GlowCs r={260} op={0.55 + 0.2 * Math.sin(t * 0.5)} color={PINKG} />
      {/* HP masuk separuh di saku */}
      <g transform={`translate(${v},${-40})`}>
        <PhoneCs w={150} t={t} mode="adult" glow={1.2} />
      </g>
      {/* bibir saku (menutup bagian bawah HP) */}
      <path d="M -190 10 Q 0 50 190 10 L 210 260 L -210 260 Z" fill={`url(#${id}d)`} stroke="#0E1328" strokeWidth={5} />
      <path d="M -180 26 Q 0 64 180 26" stroke="#8A93C8" strokeWidth={3} strokeDasharray="10 8" fill="none" />
      <path d="M -176 40 Q 0 78 176 40" stroke="#8A93C8" strokeWidth={3} strokeDasharray="10 8" fill="none" opacity={0.6} />
      {/* garis getar */}
      {[0, 1, 2].map((i) => {
        const o = (Math.sin(t * 0.9 + i) + 1) / 2;
        return <path key={i} d={`M ${-120 - i * 22} ${-170 + i * 6} q -14 30 0 60 M ${120 + i * 22} ${-170 + i * 6} q 14 30 0 60`} stroke="#FFD0E4" strokeWidth={6} fill="none" strokeLinecap="round" opacity={o * vib} />;
      })}
      <LabelCs x={0} y={-260} text="18+" k={1} s={1.1} dark />
      {flare > 0 && <circle r={160 + flare * 1600} fill={`url(#${id}f)`} opacity={cl(flare * 1.6)} />}
    </g>
  );
};

/* ===================== BEAT 2 — zoom out kamar ===================== */
// foto pernikahan UTUH di dinding (bingkai emas, pasangan pengantin + bunga). origin = pusat bingkai.
export const WeddingPhotoCs: React.FC<{t: number; s?: number; lit?: number}> = ({t, s = 1, lit = 0.4}) => (
  <g transform={`scale(${s}) rotate(${Math.sin(t * 0.02) * 0.4})`}>
    <GlowCs r={200} op={0.25 * lit} color="#FFE0A0" />
    <rect x={-150} y={-110} width={300} height={220} rx={8} fill="#C9A14A" stroke="#7A5A22" strokeWidth={5} />
    <rect x={-128} y={-88} width={256} height={176} fill="#EADFCB" />
    <rect x={-128} y={-88} width={256} height={176} fill="#B9A6D6" opacity={0.35} />
    {/* pengantin pria (jas navy) & wanita (kebaya putih + sanggul) */}
    <g transform="translate(-40,88)">
      <rect x={-30} y={-90} width={60} height={90} rx={14} fill="#1F2747" />
      <circle cx={0} cy={-112} r={26} fill="#F1C9A5" /><path d="M -26 -116 Q -22 -142 2 -140 Q 26 -140 26 -116 Q 6 -126 -26 -116 Z" fill="#1A1414" />
      <rect x={-8} y={-88} width={16} height={30} fill="#F4F1EA" />
    </g>
    <g transform="translate(40,88)">
      <path d="M -34 0 L -26 -90 L 26 -90 L 34 0 Z" fill="#F7F1E4" />
      <circle cx={0} cy={-112} r={25} fill="#F1C9A5" /><circle cx={0} cy={-142} r={18} fill="#1A1414" />
      <path d="M -26 -116 Q -22 -140 0 -138 Q 24 -140 26 -116 Q 6 -128 -26 -116 Z" fill="#1A1414" />
      {[-12, 0, 12].map((x) => <circle key={x} cx={x} cy={-150} r={4} fill="#FFFFFF" />)}
    </g>
    {[-100, 100].map((x) => <g key={x} transform={`translate(${x},60)`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-9} rx={6} ry={10} fill="#FFD6E0" transform={`rotate(${a})`} />)}<circle r={5} fill="#F2D06A" /></g>)}
    <rect x={-128} y={-88} width={256} height={40} fill="#FFFFFF" opacity={0.12} />
  </g>
);

// OTAK UTAMA meluk HP erat; AMIGDALA mungil di rongga otak, tangannya NEMPEL (lem kuning lengket) ke HP, ditarik tapi nggak lepas; retak tipis.
// k = progres: 0..0.35 otak muncul, 0.35..0.7 amigdala ditarik/lengket, crack tumbuh. origin = kaki otak.
export const BrainHugPhoneCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const tug = Math.sin(t * 0.27) * 0.5 + 0.5;
  const phone = <g transform="translate(0,-14) rotate(-6)"><PhoneCs w={78} t={t} mode="scroll" glow={1} /></g>;
  return (
    <g transform={`scale(${s * pop(seg(k, 0, 0.3))})`}>
      <BrainCharacter t={t} expr="hooked" pose="hug" s={1} crack={0.35 * seg(k, 0.4, 1)} chamber held={phone} heldY={-10} seed={3}
        inner={<AmygdalaCharacter t={t} pose="stuck" expr="panic" s={0.64} label={false} pullTo={{x: -130, y: -20}} />} />
      {/* lem lengket antara tangan amigdala & HP */}
      <g transform="translate(0,-196)" opacity={seg(k, 0.3, 0.5)}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${40 - i * 4} ${96 + i * 6} Q ${22 - tug * 8} ${110 + i * 10 + tug * 6} ${6} ${100 + i * 8}`} stroke="#FFE27A" strokeWidth={5 - i} fill="none" strokeLinecap="round" />
        ))}
        <circle cx={38} cy={98} r={8} fill="#FFE27A" opacity={0.9} />
      </g>
      <g transform="translate(150,-330)" opacity={seg(k, 0.45, 0.6)}><LabelCs text="NEMPEL" k={seg(k, 0.45, 0.6)} s={0.9} dark /></g>
    </g>
  );
};

/* ===================== BEAT 3/4 — label bulan ===================== */
// sobekan kalender kecil "BULAN n" (kertas putih, pita merah, pin). origin = pusat.
export const MonthTagCs: React.FC<{t: number; n: number; k?: number; s?: number}> = ({t, n, k = 1, s = 1}) => (
  <g transform={`scale(${s * pop(k)}) rotate(${-5 + Math.sin(t * 0.05) * 2})`} opacity={cl(k * 3)}>
    <rect x={-70} y={-70} width={140} height={150} rx={12} fill="#000" opacity={0.25} transform="translate(6,8)" />
    <rect x={-70} y={-70} width={140} height={150} rx={12} fill="#FFFFFF" />
    <rect x={-70} y={-70} width={140} height={40} rx={12} fill="#E8454A" /><rect x={-70} y={-44} width={140} height={14} fill="#E8454A" />
    <text y={-42} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} letterSpacing={2} fill="#FFFFFF">BULAN</text>
    <text y={56} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={76} fill={INK}>{n}</text>
    {[-36, 36].map((x) => <circle key={x} cx={x} cy={-72} r={7} fill="#8A8F9C" />)}
  </g>
);

/* ===================== BEAT 4 — semburan dopamin ===================== */
// otak bermata hati nadah HP (layar blur) di atas mulut; bola cahaya pink "DOPAMIN" mengucur ke mulut, pipi makin penuh. origin = kaki otak.
export const DopamineFeedCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const PX = 120, PY = -470; // posisi HP (frame otak, s=1)
  const MX = 0, MY = -120; // mulut
  const balls = Array.from({length: 12}).map((_, i) => {
    const ph = ((t * 0.035 + i / 12) % 1);
    const x = PX - 20 + (MX - PX + 20) * ph + Math.sin(ph * Math.PI) * -60, y = PY + 70 + (MY - PY - 70) * ph - Math.sin(ph * Math.PI) * 40;
    return {x, y, r: 16 + rnd(i) * 10, o: Math.sin(ph * Math.PI), lab: i % 4 === 0};
  });
  return (
    <g transform={`scale(${s})`}>
      <BrainCharacter t={t} expr="hooked" pose="idle" handsOverride={{R: [80, -250], L: [170, -260]}} puff={0.35 + 0.65 * seg(k, 0.2, 1)} glow={0.6} seed={4} />
      <g transform={`translate(${PX},${PY}) rotate(160)`}>
        <PhoneCs w={96} t={t} mode="adult" glow={1.3} />
      </g>
      <g opacity={seg(k, 0.05, 0.2)}>
        {balls.map((b, i) => (
          <g key={i} transform={`translate(${b.x},${b.y})`} opacity={b.o}>
            <circle r={b.r * 1.8} fill={PINKG} opacity={0.25} />
            <circle r={b.r} fill="#FF8CC0" stroke="#FFE0EE" strokeWidth={3} />
            {b.lab && <text y={-b.r - 8} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} paintOrder="stroke">DOPAMIN</text>}
          </g>
        ))}
      </g>
    </g>
  );
};

/* ===================== BEAT 5 — label OBJEK → hati retak ===================== */
// label gantung "OBJEK" (kertas + tali) turun ke atas istri; k 0.45-0.65 ditolak (geter + coret X), k>0.65 berubah jadi hati retak di dada.
// origin = posisi kepala istri (label di atasnya); chestDY = jarak ke dada.
export const CrackedHeartCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const split = seg(k, 0.4, 1) * 10;
  const beat = 1 + Math.max(0, Math.sin(t * 0.25)) * 0.05;
  return (
    <g transform={`scale(${s * beat * pop(seg(k, 0, 0.4))})`}>
      <GlowCs r={90} op={0.35} color="#FF5A6A" />
      <g transform={`translate(${-split},0) rotate(${-split * 0.8})`}>
        <path d="M 0 -26 C -10 -52 -58 -52 -58 -14 C -58 18 -24 38 0 58 L -8 30 L 6 8 L -8 -10 Z" fill="#E8454A" stroke="#8A1A24" strokeWidth={4} />
      </g>
      <g transform={`translate(${split},0) rotate(${split * 0.8})`}>
        <path d="M 0 -26 C 10 -52 58 -52 58 -14 C 58 18 24 38 0 58 L -8 30 L 6 8 L -8 -10 Z" fill="#E8454A" stroke="#8A1A24" strokeWidth={4} />
      </g>
      <path d="M -30 -30 Q -24 -40 -12 -38" stroke="#FFB0B8" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};
export const ObjectLabelCs: React.FC<{t: number; k?: number; s?: number; chestDY?: number}> = ({t, k = 1, s = 1, chestDY = 230}) => {
  const fall = ease(seg(k, 0, 0.35));
  const rej = seg(k, 0.4, 0.62), morph = seg(k, 0.62, 0.85);
  const shake = rej > 0 && rej < 1 ? Math.sin(t * 2.4) * 8 : 0;
  return (
    <g transform={`scale(${s})`}>
      <g transform={`translate(${shake},${-170 + fall * 40 + morph * chestDY}) scale(${1 - morph * 0.9}) rotate(${Math.sin(t * 0.08) * 4})`} opacity={1 - morph}>
        <path d={`M 0 ${-120 + fall * 40} L 0 -46`} stroke="#D8D1C2" strokeWidth={3} />
        <path d="M -96 -46 L 74 -46 L 104 0 L 74 46 L -96 46 Z" fill="#FFFFFF" stroke="#8A8F9C" strokeWidth={4} />
        <circle cx={70} cy={0} r={9} fill="#14161C" opacity={0.8} />
        <text x={-14} y={14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} letterSpacing={2} fill={INK}>OBJEK</text>
        {rej > 0 && <g stroke="#E8454A" strokeWidth={12} strokeLinecap="round" opacity={rej}>
          <path d={`M -80 -36 L ${-80 + 160 * cl(rej * 2)} ${-36 + 72 * cl(rej * 2)}`} /><path d={`M 80 -36 L ${80 - 160 * cl(rej * 2 - 1)} ${-36 + 72 * cl(rej * 2 - 1)}`} />
        </g>}
      </g>
      <g transform={`translate(0,${chestDY - 130})`} opacity={morph}>
        <CrackedHeartCs t={t} k={seg(k, 0.62, 1)} s={0.9} />
      </g>
    </g>
  );
};

/* ===================== BEAT 6 — lampu gantung ===================== */
// lampu gantung kap kerucut, kabel dari langit-langit, berayun (swing amp), on 0..1 = cahaya kerucut kuning. origin = titik kabel di langit-langit.
export const PendantLampCs: React.FC<{t: number; on?: number; swing?: number; len?: number; s?: number}> = ({t, on = 1, swing = 0, len = 260, s = 1}) => {
  const a = Math.sin(t * 0.14) * 8 * swing + Math.sin(t * 0.05) * 1.2;
  return (
    <g transform={`scale(${s}) rotate(${a})`}>
      <path d={`M 0 0 L 0 ${len}`} stroke="#2A2230" strokeWidth={5} />
      <g transform={`translate(0,${len})`}>
        <path d={`M -170 ${130 + 700} L -40 34 L 40 34 L 170 ${130 + 700} Z`} fill="#FFE08A" opacity={0.12 * on} />
        <path d="M -60 70 L -100 900 L 100 900 L 60 70 Z" fill="#FFE08A" opacity={0.08 * on} />
        <rect x={-10} y={-6} width={20} height={20} rx={4} fill="#3A3040" />
        <path d="M -16 14 L -86 80 L 86 80 L 16 14 Z" fill="#3E3448" stroke="#1E1824" strokeWidth={4} />
        <path d="M -76 76 L 76 76" stroke="#D9B15A" strokeWidth={5} />
        <ellipse cx={0} cy={84} rx={26} ry={14} fill={on > 0.5 ? '#FFF4C8' : '#6A6070'} />
        <GlowCs r={120} op={0.6 * on} y={86} color={YEL} />
      </g>
    </g>
  );
};

/* ===================== BEAT 7 — dengusan ===================== */
// kepulan napas kesal kecil (puff abu-putih) dari hidung; origin = hidung, dir = arah hembus (+1 kanan / -1 kiri).
export const HuffPuffsCs: React.FC<{t: number; dir?: number; s?: number}> = ({t, dir = 1, s = 1}) => (
  <g transform={`scale(${s * dir},${s})`}>
    {[0, 1, 2].map((i) => {
      const ph = (t * 0.03 + i / 3) % 1;
      return <circle key={i} cx={20 + ph * 110} cy={-ph * 30 + Math.sin(ph * 6) * 4} r={10 + ph * 22} fill="#E8ECF4" opacity={(1 - ph) * 0.75} />;
    })}
  </g>
);

/* ===================== BEAT 8 — gelembung khayalan ===================== */
// gelembung pikiran awan 2D tumbuh dari kepala (titik-titik kecil) sampai mentok langit-langit (gepeng). isi = blur pink + 18+.
// origin = ubun-ubun suami; ceil = jarak ke langit-langit (positif, ke atas).
export const FantasyBubbleCs: React.FC<{t: number; k?: number; ceil?: number; s?: number}> = ({t, k = 1, ceil = 760, s = 1}) => {
  const g = ease(seg(k, 0.1, 1));
  const R = 70 + g * 290;
  const cy = -110 - R * 0.75;
  const top = cy - R * 0.72;
  const squash = Math.max(0, -ceil - top) ; // berapa jauh melewati langit-langit
  const sy = squash > 0 ? Math.max(0.55, 1 - squash / (R * 1.6)) : 1 + Math.sin(t * 0.2) * 0.02;
  const wob = 1 + Math.sin(t * 0.17) * 0.025;
  const cloud = 'M -100 0 C -110 -50 -60 -80 -30 -62 C -20 -100 40 -100 50 -64 C 90 -80 120 -40 104 -6 C 130 20 104 60 70 52 C 60 84 0 86 -16 60 C -50 80 -100 60 -90 30 C -120 24 -116 4 -100 0 Z';
  const cyAdj = squash > 0 ? -ceil + (R * 0.72 * sy) : cy;
  return (
    <g transform={`scale(${s})`}>
      {[0, 1, 2].map((i) => <circle key={i} cx={10 + i * 14} cy={-20 - i * 34} r={9 + i * 7} fill="#FFFFFF" stroke="#C9B6E8" strokeWidth={3} opacity={seg(k, i * 0.05, i * 0.05 + 0.1)} />)}
      <g transform={`translate(30,${cyAdj}) scale(${(R / 110) * wob * (squash > 0 ? 1 + (1 - sy) * 0.5 : 1)},${(R / 110) * sy})`} opacity={seg(k, 0.12, 0.2)}>
        <path d={cloud} fill="#FFFFFF" stroke="#C9B6E8" strokeWidth={4 / Math.max(0.6, R / 110)} />
        <g transform="translate(4,0)"><BlurCs w={150} h={90} t={t} seed={5} badge={1} r={18} /></g>
      </g>
      {squash > 0 && [-1, 1].map((sd) => <path key={sd} d={`M ${30 + sd * R * 0.9} ${-ceil + 10} l ${sd * 30} -8 M ${30 + sd * R * 0.8} ${-ceil + 30} l ${sd * 34} 4`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
    </g>
  );
};
// papan kecil berkedip "RUTINITAS LAMA" di atas pintu (kotak gelap, teks kuning, kedip tidak teratur). origin = pusat.
export const BlinkSignCs: React.FC<{t: number; text?: string; k?: number; s?: number}> = ({t, text = 'RUTINITAS LAMA', k = 1, s = 1}) => {
  const on = (Math.sin(t * 0.5) > -0.3 && Math.sin(t * 1.9) > -0.8) ? 1 : 0.25;
  const w = text.length * 22 + 50;
  return (
    <g transform={`scale(${s * pop(k)})`} opacity={cl(k * 3)}>
      <GlowCs r={w * 0.7} op={0.35 * on} color={YEL} />
      <rect x={-w / 2} y={-30} width={w} height={60} rx={14} fill="#1A1622" stroke="#3A3248" strokeWidth={4} />
      <text y={12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={32} letterSpacing={2} fill={YEL} opacity={0.35 + 0.65 * on}>{text}</text>
    </g>
  );
};

/* ===================== BEAT 9 — lampu EMPATI + cermin ===================== */
// lampu bulat kecil di dada bertuliskan "EMPATI": kedip-kedip (k 0.2-0.7) lalu padam + asap tipis. origin = pusat lampu.
export const EmpathyBulbCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const flick = k < 0.2 ? 1 : k < 0.7 ? (Math.sin(t * 2.3) > 0 ? 1 : 0.2) * (1 - seg(k, 0.2, 0.7) * 0.5) : 0;
  const smoke = seg(k, 0.7, 1);
  return (
    <g transform={`scale(${s})`}>
      <GlowCs r={110} op={0.7 * flick} color={YEL} />
      <rect x={-80} y={-34} width={160} height={68} rx={18} fill="#2A2436" stroke="#14101C" strokeWidth={4} />
      <circle cx={-50} cy={0} r={20} fill={flick > 0.5 ? '#FFF1B0' : '#5A5468'} stroke="#14101C" strokeWidth={3} />
      <text x={20} y={8} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} fill={flick > 0.5 ? YEL : '#8A8496'}>EMPATI</text>
      {smoke > 0 && [0, 1].map((i) => <path key={i} d={`M ${-50 + i * 8} -22 q -12 -20 0 -40 q 12 -20 0 -40`} stroke="#B9B4C4" strokeWidth={4} fill="none" strokeLinecap="round" opacity={(1 - smoke) * 0.9}
        transform={`translate(0,${-smoke * 30})`} />)}
    </g>
  );
};
// cermin dapur dinding (bingkai kayu persegi membulat): PANTULAN suami cemberut-galak (rig Character angry), suami asli tidak sadar.
// origin = pusat cermin. w,h ukuran kaca.
export const AngryMirrorCs: React.FC<{t: number; w?: number; h?: number; s?: number; k?: number}> = ({t, w = 230, h = 300, s = 1, k = 1}) => {
  const id = useSid('am');
  const sw = ((t / 30) * 0.3) % 1;
  return (
    <g transform={`scale(${s})`}>
      <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36} rx={30} fill="#7A4A2A" stroke="#3A2414" strokeWidth={4} />
      <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} /></clipPath>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#A9BCD2" />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#3A2A4A" opacity={0.3} />
        <g opacity={0.85 * k}>
          <Character id={`${id}ch`} x={0} y={h * 1.05} scale={0.78} expression="angry" outfit="henley" noProps blinkSeed={9} />
        </g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#C04040" opacity={0.15 * k} />
        <rect x={-w + sw * w * 2} y={-h} width={34} height={h * 2} fill="#FFFFFF" opacity={0.3} transform="rotate(20)" />
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="none" stroke="#3A2414" strokeWidth={4} />
    </g>
  );
};

/* ===================== BEAT 10 — gebrakan ===================== */
// garis impact komik di titik gebrakan (k 0..1 = sesaat setelah pukul) + debu kecil. origin = titik pukul.
export const ImpactBurstCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const a = seg(k, 0, 0.25), b = seg(k, 0.25, 1);
  return (
    <g transform={`scale(${s})`} opacity={1 - b}>
      {Array.from({length: 9}).map((_, i) => {
        const ang = (-170 + i * 20) * Math.PI / 180, r0 = 40 + a * 30, r1 = r0 + 40 + a * 50;
        return <path key={i} d={`M ${Math.cos(ang) * r0} ${Math.sin(ang) * r0} L ${Math.cos(ang) * r1} ${Math.sin(ang) * r1}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />;
      })}
      <path d={`M -60 0 Q 0 ${-10 - a * 10} 60 0`} stroke={YEL} strokeWidth={6} fill="none" opacity={0.8} />
    </g>
  );
};

/* ===================== BEAT 11 — PFC rusak + denial ===================== */
// otak PFC retak abu + diperban, tutup kuping geleng-geleng; not musik "la la la". origin = kaki.
export const BrainDenialCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const shake = Math.sin(t * 0.55) * 9;
  return (
    <g transform={`scale(${s * pop(seg(k, 0, 0.25))})`}>
      <g transform={`rotate(${shake},0,-200)`}>
        <BrainCharacter t={t} expr="denial" pose="coverEars" pfc="bandaged" pfcK={1} crack={0.6} seed={6} />
      </g>
      {[0, 1, 2].map((i) => {
        const ph = (t * 0.022 + i / 3) % 1;
        const x = (i - 1) * 110 + Math.sin(ph * 6 + i) * 20, y = -430 - ph * 120;
        return (
          <g key={i} transform={`translate(${x},${y}) rotate(${Math.sin(t * 0.1 + i) * 12})`} opacity={Math.sin(ph * Math.PI) * seg(k, 0.2, 0.4)}>
            <ellipse cx={0} cy={18} rx={14} ry={10} fill="#FFFFFF" transform="rotate(-20,0,18)" />
            <path d="M 12 16 L 12 -26 Q 28 -18 32 -6" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

/* ===================== BEAT 12 — otak tengah menguat ===================== */
// barbel dengan piringan 18+ (blur + badge). origin = pusat batang.
export const Barbell18Cs: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s}) rotate(${Math.sin(t * 0.2) * 2})`}>
    <rect x={-210} y={-8} width={420} height={16} rx={8} fill="#9AA1AE" stroke="#3A3F4A" strokeWidth={3} />
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${sd * 180},0)`}>
        <rect x={-26} y={-66} width={52} height={132} rx={14} fill="#2A2436" stroke="#0C0A12" strokeWidth={4} />
        <g transform="translate(0,0) rotate(90)"><BlurCs w={110} h={34} t={t} seed={sd + 4} badge={0} r={8} /></g>
      </g>
    ))}
    <LabelCs x={0} y={-90} text="18+" s={0.8} dark />
  </g>
);
// otak tengah membesar sambil angkat barbel 18+, otak utama mengecil keringetan di sebelahnya. k = progres tumbuh. origin = tanah di tengah.
export const MidbrainGrowCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const g = ease(k);
  return (
    <g transform={`scale(${s})`}>
      <g transform={`translate(${-210 - g * 20},0)`}>
        <BrainCharacter t={t} expr={g > 0.5 ? 'sweat' : 'panic'} pose="shrug" s={0.62 - g * 0.22} seed={7} />
      </g>
      <g transform={`translate(${110 + g * 40},0)`}>
        <MidbrainCharacter t={t} pose="lift" s={0.62} grow={g} seed={12} barbell={<Barbell18Cs t={t} s={0.95} />} />
      </g>
    </g>
  );
};

/* ===================== BEAT 13 — piring biasa vs barbar ===================== */
// piring "BIASA" (nasi/sayur sederhana) dan tudung saji tertutup "BARU & LEBIH BARBAR" (isi blur 18+). origin = pusat piring di meja.
export const PlainPlateCs: React.FC<{t: number; s?: number; seed?: number}> = ({t, s = 1, seed = 0}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={0} rx={78} ry={20} fill="#F4F1EA" stroke="#B9B4AA" strokeWidth={3} />
    <ellipse cx={0} cy={-4} rx={52} ry={12} fill="#E6E1D6" />
    <ellipse cx={-12} cy={-10} rx={26} ry={10} fill="#FFFFFF" />
    <ellipse cx={20} cy={-8} rx={18} ry={7} fill="#7FA35A" />
    <g transform="translate(0,-58)"><TagCs x={0} y={0} text="BIASA" s={0.85} color={INK} bg="#FFFFFF" /></g>
    <path d={`M 40 -22 q 6 -${12 + Math.sin(t * 0.1 + seed) * 3} 0 -24`} stroke="#E8ECF4" strokeWidth={3} fill="none" opacity={0.5} />
  </g>
);
export const BarbarClocheCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 0, s = 1}) => {
  const lift = ease(k) * 70;
  return (
    <g transform={`scale(${s})`}>
      <GlowCs r={170} op={0.4 + 0.15 * Math.sin(t * 0.3)} color={PINKG} y={-40} />
      <ellipse cx={0} cy={0} rx={110} ry={26} fill="#E8E2D8" stroke="#9A948A" strokeWidth={3} />
      <g transform="translate(0,-34)" opacity={seg(k, 0.1, 0.4)}><BlurCs w={150} h={56} t={t} seed={8} badge={1} r={20} /></g>
      <g transform={`translate(${lift * 0.4},${-lift}) rotate(${lift * 0.25})`}>
        <path d="M -100 -4 Q -100 -120 0 -124 Q 100 -120 100 -4 Z" fill="#C9CED8" stroke="#6E7480" strokeWidth={4} />
        <path d="M -70 -40 Q -66 -96 -10 -104" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
        <circle cx={0} cy={-132} r={13} fill="#8A909C" stroke="#6E7480" strokeWidth={3} />
      </g>
      <g transform="translate(0,-196)"><TagCs x={0} y={0} text="BARU & LEBIH BARBAR" s={0.9} color="#FFFFFF" bg="#C2185B" /></g>
    </g>
  );
};
// otak duduk di meja kecil, piring BIASA disodorkan dari kiri & ditolak (bosan), lalu tudung BARBAR → mata hati + ngiler.
// k: 0-0.55 piring biasa (ditolak & tergeser), 0.55-1 tudung barbar. origin = tanah tengah.
export const PlateTasteCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const want = k > 0.62;
  const push = seg(k, 0.15, 0.5);
  return (
    <g transform={`scale(${s})`}>
      <rect x={-110} y={-150} width={220} height={20} rx={6} fill="#5A361E" />
      <g transform="translate(0,-118)"><BrainCharacter t={t} expr={want ? (Math.sin(t * 0.1) > 0 ? 'hooked' : 'drool') : 'bored'} pose={want ? 'reach' : 'shrug'} sit={1} s={0.8} seed={9} /></g>
      <rect x={-330} y={-120} width={660} height={22} rx={8} fill="#7A4A2A" />
      <rect x={-300} y={-98} width={18} height={98} fill="#5A361E" /><rect x={282} y={-98} width={18} height={98} fill="#5A361E" />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${-170 + i * 50 - push * (260 + i * 60)},${-128}) rotate(${-push * 8})`} opacity={1 - seg(k, 0.45, 0.6)}>
          <PlainPlateCs t={t} s={0.85} seed={i} />
        </g>
      ))}
      {k < 0.55 && push > 0.05 && <g transform="translate(-150,-420)" opacity={push}><TagCs x={0} y={0} text="BLEH" s={0.9} color={INK} bg="#FFFFFF" /></g>}
      <g transform={`translate(${380 - seg(k, 0.5, 0.7) * 170},${-128})`} opacity={seg(k, 0.5, 0.62)}>
        <BarbarClocheCs t={t} k={seg(k, 0.7, 0.95)} s={0.85} />
      </g>
    </g>
  );
};

/* ===================== BEAT 14 — keran menetes ===================== */
// keran wastafel + tetesan berkala + riak kecil. origin = ujung keran.
export const FaucetDripCs: React.FC<{t: number; s?: number; drop?: number}> = ({t, s = 1, drop = 90}) => {
  const ph = (t / 45) % 1;
  const y = ph < 0.7 ? 6 + ph * 0 : 6 + ((ph - 0.7) / 0.3) ** 2 * drop;
  const r = ph < 0.7 ? 3 + (ph / 0.7) * 6 : 9;
  const rip = (t / 45 + 0.0) % 1;
  return (
    <g transform={`scale(${s})`}>
      <path d="M -120 -60 L -40 -60 Q 0 -60 0 -20 L 0 0" stroke="#B9C2CE" strokeWidth={22} fill="none" strokeLinecap="round" />
      <rect x={-140} y={-96} width={40} height={60} rx={8} fill="#9AA4B2" />
      <rect x={-136} y={-112} width={32} height={18} rx={6} fill="#C9D2DE" />
      <path d="M -110 -52 L -50 -52" stroke="#FFFFFF" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
      <ellipse cx={0} cy={y} rx={r * 0.8} ry={r} fill="#9FDCF4" opacity={0.9} />
      <ellipse cx={0} cy={drop + 10} rx={10 + rip * 50} ry={3 + rip * 8} fill="none" stroke="#9FDCF4" strokeWidth={3} opacity={(1 - rip) * 0.7} />
    </g>
  );
};

/* ===================== BEAT 15 — perban dibuka + chip PMO SAVIOR + jam ===================== */
// otak diperban → perban dibuka pelan, retakan nyambung, cahaya kuning hangat; chip menyala "PMO SAVIOR · LINK DI BIO" di atas. origin = kaki.
export const SaviorChipCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => (
  <g transform={`scale(${s * pop(k)})`} opacity={cl(k * 3)}>
    <GlowCs r={260} op={0.45 + 0.1 * Math.sin(t * 0.25)} color={YEL} />
    <rect x={-250} y={-42} width={500} height={84} rx={42} fill="#14161C" stroke={YEL} strokeWidth={5} />
    <rect x={-236} y={-30} width={120} height={60} rx={30} fill={YEL} />
    <text x={-176} y={11} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill={INK}>PMO</text>
    <text x={64} y={12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} letterSpacing={1} fill="#FFFFFF">SAVIOR · LINK DI BIO</text>
  </g>
);
export const BrainHealCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const h = ease(seg(k, 0.1, 0.8));
  return (
    <g transform={`scale(${s})`}>
      <BrainCharacter t={t} expr={h > 0.6 ? 'satisfied' : h > 0.2 ? 'smile' : 'cry'} pose={h > 0.7 ? 'cheer' : 'unwrap'} pfc="healing" pfcK={h} crack={0.6 * (1 - h)} glow={0.4 + h * 0.8} seed={10} />
      {Array.from({length: 8}).map((_, i) => {
        const ph = (t * 0.012 + i / 8) % 1;
        return <circle key={i} cx={(rnd(i) - 0.5) * 360} cy={-80 - ph * 420} r={3 + rnd(i + 3) * 4} fill="#FFE27A" opacity={Math.sin(ph * Math.PI) * h} />;
      })}
      <g transform="translate(0,-520)"><SaviorChipCs t={t} k={seg(k, 0.3, 0.55)} s={0.78} /></g>
    </g>
  );
};
// jam dinding bulat + jarum detik berdetak + badge "!" kecil (pengantar fase 3). origin = pusat jam.
export const WallClockAlertCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const sec = Math.floor(t / 30) * 6;
  return (
    <g transform={`scale(${s})`}>
      <circle r={86} fill="#F4F1EA" stroke="#3A3040" strokeWidth={10} />
      {Array.from({length: 12}).map((_, i) => <rect key={i} x={-3} y={-74} width={6} height={i % 3 === 0 ? 16 : 9} fill="#3A3040" transform={`rotate(${i * 30})`} />)}
      <rect x={-4} y={-50} width={8} height={54} rx={4} fill="#14161C" transform="rotate(300)" />
      <rect x={-3} y={-64} width={6} height={68} rx={3} fill="#14161C" transform="rotate(48)" />
      <rect x={-1.5} y={-70} width={3} height={80} fill="#E8454A" transform={`rotate(${sec})`} />
      <circle r={7} fill="#E8454A" />
      <g transform={`translate(72,-72) scale(${pop(k)})`} opacity={cl(k * 3)}>
        <circle r={30} fill="#E8454A" stroke="#FFFFFF" strokeWidth={4} />
        <text y={13} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={38} fill="#FFFFFF">!</text>
      </g>
    </g>
  );
};

/* ===================== BEAT 16 — bubble mantul ===================== */
// bubble chat (titik tiga) keluar dari mulut istri ke kepala suami, NABRAK lalu mantul balik (squash). from/to relatif origin. k 0..1 satu siklus.
export const BounceBubbleCs: React.FC<{t: number; k?: number; from?: {x: number; y: number}; to?: {x: number; y: number}; s?: number}> = ({
  t, k = 1, from = {x: 220, y: 0}, to = {x: -220, y: -20}, s = 1,
}) => {
  const go = ease(seg(k, 0, 0.45)), back = ease(seg(k, 0.5, 1));
  const p = k < 0.5 ? go : 1 - back * 0.85;
  const x = from.x + (to.x - from.x) * p, y = from.y + (to.y - from.y) * p - Math.sin(p * Math.PI) * 60 - (k > 0.5 ? Math.sin(back * Math.PI) * 40 : 0);
  const hit = k > 0.42 && k < 0.6 ? Math.sin(seg(k, 0.42, 0.6) * Math.PI) : 0;
  return (
    <g transform={`scale(${s})`}>
      <g transform={`translate(${x},${y}) scale(${1 - hit * 0.35},${1 + hit * 0.25}) rotate(${(k < 0.5 ? -1 : 1) * 8})`}>
        <path d="M -70 -40 Q -70 -56 -54 -56 L 54 -56 Q 70 -56 70 -40 L 70 20 Q 70 36 54 36 L 10 36 L 26 60 L -12 36 L -54 36 Q -70 36 -70 20 Z" fill="#FFFFFF" stroke="#8A8F9C" strokeWidth={4} />
        {[-28, 0, 28].map((dx, i) => <circle key={i} cx={dx} cy={-10 + Math.sin(t * 0.3 + i) * 3} r={9} fill="#8A8F9C" />)}
      </g>
      {hit > 0 && <g transform={`translate(${to.x},${to.y})`} opacity={hit}>
        {[-40, -10, 20].map((a) => <path key={a} d="M 70 0 L 110 0" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" transform={`rotate(${a + 180})`} />)}
      </g>}
    </g>
  );
};

/* ===================== BEAT 18 — masuk kiri keluar kanan ===================== */
// ikon rencana (rumah, celengan, toga) masuk lewat telinga kiri (layar) → keluar telinga kanan → jatuh ke lantai. origin = pusat kepala.
// earL/earR = posisi telinga relatif pusat kepala; floor = jarak lantai (positif ke bawah).
const PlanIcon: React.FC<{kind: number; s?: number}> = ({kind, s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle r={34} fill="#FFFFFF" stroke="#8A8F9C" strokeWidth={3} />
    {kind === 0 && <g><path d="M -20 0 L 0 -18 L 20 0 Z" fill="#E8454A" /><rect x={-14} y={0} width={28} height={18} fill="#F2C14E" /><rect x={-4} y={6} width={8} height={12} fill="#7A4A2A" /></g>}
    {kind === 1 && <g><ellipse cx={0} cy={4} rx={22} ry={16} fill="#FF9AB0" /><circle cx={-18} cy={0} r={6} fill="#FF9AB0" /><rect x={-6} y={-14} width={12} height={4} rx={2} fill="#7A2A40" /><circle cx={8} cy={-2} r={2.5} fill="#2A1A20" /><rect x={-12} y={16} width={6} height={8} fill="#FF9AB0" /><rect x={6} y={16} width={6} height={8} fill="#FF9AB0" /></g>}
    {kind === 2 && <g><path d="M -24 -4 L 0 -16 L 24 -4 L 0 8 Z" fill="#1F2747" /><path d="M -12 2 L -12 12 Q 0 20 12 12 L 12 2" fill="#2A3460" /><path d="M 20 -2 L 20 14" stroke={YEL} strokeWidth={3} /><circle cx={20} cy={16} r={3} fill={YEL} /></g>}
  </g>
);
export const EarPassCs: React.FC<{t: number; k?: number; earL?: {x: number; y: number}; earR?: {x: number; y: number}; floor?: number; s?: number}> = ({
  t, k = 1, earL = {x: -82, y: 10}, earR = {x: 82, y: 10}, floor = 560, s = 1,
}) => (
  <g transform={`scale(${s})`}>
    {[0, 1, 2].map((i) => {
      const ph = (t * 0.008 + i / 3) % 1;
      let x: number, y: number, o = 1, sc = 0.9, rot = 0;
      if (ph < 0.3) { const q = ph / 0.3; x = earL.x - 260 * (1 - q); y = earL.y - 120 * (1 - q) * (1 - q); sc = 0.9 - q * 0.4; }
      else if (ph < 0.45) { const q = (ph - 0.3) / 0.15; x = earL.x + (earR.x - earL.x) * q; y = earL.y; o = 0; sc = 0.5; }
      else if (ph < 0.6) { const q = (ph - 0.45) / 0.15; x = earR.x + 120 * q; y = earR.y - 30 * Math.sin(q * Math.PI); sc = 0.5 + q * 0.4; }
      else { const q = (ph - 0.6) / 0.4; x = earR.x + 120 + 60 * q; y = earR.y + floor * q * q; rot = q * 200; o = q > 0.9 ? (1 - q) * 10 : 1; }
      return <g key={i} transform={`translate(${x},${y}) rotate(${rot})`} opacity={o * cl(k * 3)}><PlanIcon kind={i} s={sc} /></g>;
    })}
    {/* panah masuk / keluar */}
    <path d={`M ${earL.x - 150} ${earL.y - 50} Q ${earL.x - 60} ${earL.y - 40} ${earL.x - 20} ${earL.y}`} stroke="#FFFFFF" strokeWidth={5} strokeDasharray="12 10" fill="none" opacity={0.6} />
    <path d={`M ${earR.x + 20} ${earR.y} Q ${earR.x + 90} ${earR.y - 30} ${earR.x + 150} ${earR.y + 40}`} stroke="#FFFFFF" strokeWidth={5} strokeDasharray="12 10" fill="none" opacity={0.6} />
  </g>
);

/* ===================== BEAT 19 — otak ngetik pencarian ===================== */
// laptop mini (layar kolom pencarian blur + kaca pembesar), dipakai otak yang duduk ngetik melotot fokus. origin = tanah.
export const MiniLaptopCs: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const cur = Math.floor(t / 8) % 2;
  return (
    <g transform={`scale(${s})`}>
      <GlowCs r={180} op={0.4} color={PINKG} y={-120} />
      <path d="M -120 -16 L 120 -16 L 140 0 L -140 0 Z" fill="#B9C2CE" stroke="#5E6672" strokeWidth={3} />
      <rect x={-112} y={-180} width={224} height={160} rx={10} fill="#2A2436" stroke="#0C0A12" strokeWidth={4} />
      <rect x={-100} y={-168} width={200} height={136} rx={4} fill="#F4F1EA" />
      <rect x={-88} y={-156} width={176} height={30} rx={15} fill="#FFFFFF" stroke="#8A8F9C" strokeWidth={2.5} />
      <circle cx={-70} cy={-141} r={7} fill="none" stroke="#5E6672" strokeWidth={3} /><path d="M -65 -136 L -60 -131" stroke="#5E6672" strokeWidth={3} />
      <g transform="translate(10,-141)"><BlurCs w={110} h={18} t={t} seed={3} badge={0} r={6} /></g>
      {cur === 0 && <rect x={68} y={-150} width={3} height={18} fill={INK} />}
      <g transform="translate(0,-82)"><BlurCs w={176} h={70} t={t} seed={6} badge={1} r={8} /></g>
    </g>
  );
};
export const BrainSearchCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => (
  <g transform={`scale(${s * pop(seg(k, 0, 0.25))})`}>
    <g transform="translate(0,-150)"><BrainCharacter t={t} expr="focus" pose="type" sit={1} s={0.82} seed={11} handsOverride={{R: [-70, 150], L: [70, 150]}} /></g>
    <rect x={-200} y={-12} width={400} height={20} rx={6} fill="#5A361E" />
    <g transform="translate(0,-12)"><MiniLaptopCs t={t} s={0.78} /></g>
    {[0, 1, 2].map((i) => {
      const ph = (t * 0.06 + i / 3) % 1;
      return <text key={i} x={-150 + i * 150} y={-200 - ph * 60} fontFamily={F} fontWeight={800} fontSize={24} fill="#FFFFFF" opacity={Math.sin(ph * Math.PI) * 0.8}>tak</text>;
    })}
  </g>
);

/* ===================== BEAT 20 — amigdala ngamuk minta HP ===================== */
// amigdala hentak-hentak kaki, tangan nadah, keringat; bubble kecil berisi ikon HP. origin = kaki amigdala.
export const AmygdalaTantrumCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => (
  <g transform={`scale(${s * pop(seg(k, 0, 0.25))})`}>
    <AmygdalaCharacter t={t} pose="stomp" expr="rage" s={1} seed={5} />
    {[-1, 1].map((sd) => {
      const ph = (t * 0.05 + (sd > 0 ? 0.5 : 0)) % 1;
      return <path key={sd} d="M 0 -8 q 7 12 0 17 q -7 -5 0 -17 Z" fill="#9FDCF4" transform={`translate(${sd * (60 + ph * 30)},${-150 + ph * 40})`} opacity={1 - ph} />;
    })}
    <g transform={`translate(96,-230) scale(${0.9 + Math.sin(t * 0.3) * 0.05})`}>
      <path d="M -44 -40 Q -44 -56 -28 -56 L 28 -56 Q 44 -56 44 -40 L 44 10 Q 44 26 28 26 L -4 26 L -26 46 L -18 26 L -28 26 Q -44 26 -44 10 Z" fill="#FFFFFF" stroke="#8A8F9C" strokeWidth={3} />
      <rect x={-12} y={-46} width={24} height={46} rx={5} fill="#2A2436" /><rect x={-8} y={-41} width={16} height={34} rx={2} fill={PINKG} />
    </g>
    {[0, 1].map((i) => <path key={i} d={`M ${-60 + i * 120} 6 l ${i ? 20 : -20} 4`} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={Math.abs(Math.sin(t * 0.45 + i * Math.PI))} />)}
  </g>
);

/* ===================== BEAT 21 — jendela pantulan + kalender ===================== */
// jendela malam (kusen, bulan, lampu kota) — di kaca terpantul suami transparan sedang janji (rig Character) + bubble "BESOK BERHENTI". origin = pusat jendela.
export const WindowPromiseCs: React.FC<{t: number; k?: number; w?: number; h?: number; s?: number}> = ({t, k = 1, w = 420, h = 520, s = 1}) => {
  const id = useSid('wp');
  return (
    <g transform={`scale(${s})`}>
      <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={10} fill="#3A2A22" />
      <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#0E1838" />
        <circle cx={w * 0.25} cy={-h * 0.3} r={34} fill="#F4F1DA" /><circle cx={w * 0.25 + 14} cy={-h * 0.3 - 8} r={30} fill="#0E1838" />
        {Array.from({length: 7}).map((_, i) => <rect key={i} x={-w / 2 + i * 64} y={h / 2 - 110 - rnd(i) * 90} width={50} height={200} fill="#1A2550" />)}
        {Array.from({length: 18}).map((_, i) => <rect key={i} x={-w / 2 + 10 + (i % 7) * 64 + 8} y={h / 2 - 90 + Math.floor(i / 7) * 30 - rnd(i % 7) * 60} width={10} height={12} fill="#FFD27A" opacity={rnd(i * 3) > 0.4 ? 0.8 : 0.2} />)}
        <g opacity={0.42 * cl(k * 2)}>
          <Character id={`${id}ch`} x={-30} y={h / 2 + 140} scale={0.7} expression="polite_fake" pose="promising_with_raised_palm" outfit="henley" noProps blinkSeed={4} />
        </g>
        <rect x={-w} y={-h} width={60} height={h * 2} fill="#FFFFFF" opacity={0.08} transform="rotate(22)" />
      </g>
      <rect x={-6} y={-h / 2} width={12} height={h} fill="#3A2A22" /><rect x={-w / 2} y={-6} width={w} height={12} fill="#3A2A22" />
      <g transform={`translate(${w * 0.12},${-h * 0.05}) scale(${pop(seg(k, 0.3, 0.55))})`} opacity={cl(seg(k, 0.3, 0.4) * 3) * 0.9}>
        <path d="M -150 -40 Q -150 -60 -130 -60 L 130 -60 Q 150 -60 150 -40 L 150 10 Q 150 30 130 30 L -70 30 L -100 56 L -90 30 L -130 30 Q -150 30 -150 10 Z" fill="#FFFFFF" opacity={0.88} />
        <text y={-4} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={INK}>BESOK BERHENTI</text>
      </g>
    </g>
  );
};
// kalender dinding grid bulanan; lingkaran merah berlabel "BESOK" terus geser maju satu tanggal (tak pernah sampai). origin = pusat.
export const SlidingCalendarCs: React.FC<{t: number; s?: number; speed?: number}> = ({t, s = 1, speed = 1}) => {
  const step = 40 / speed;
  const n = Math.floor(t / step), f = ease(((t % step) / step - 0.7) / 0.3);
  const pos = (i: number) => ({x: -150 + (i % 7) * 50, y: -40 + Math.floor(i / 7) * 46});
  const i0 = (8 + n) % 28, a = pos(i0), b = pos((i0 + 1) % 28);
  const c = {x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f};
  return (
    <g transform={`scale(${s})`}>
      <rect x={-190} y={-150} width={380} height={340} rx={14} fill="#000" opacity={0.25} transform="translate(8,10)" />
      <rect x={-190} y={-150} width={380} height={340} rx={14} fill="#F4F1EA" />
      <rect x={-190} y={-150} width={380} height={70} rx={14} fill="#2A3460" /><rect x={-190} y={-100} width={380} height={20} fill="#2A3460" />
      {[-120, 120].map((x) => <rect key={x} x={x - 6} y={-166} width={12} height={34} rx={6} fill="#8A8F9C" />)}
      {Array.from({length: 28}).map((_, i) => {
        const p = pos(i);
        return <text key={i} x={p.x} y={p.y + 8} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={20} fill={i < i0 ? '#B9B4AA' : '#3A3F4A'}>{i + 1}</text>;
      })}
      {Array.from({length: 28}).map((_, i) => i < i0 && (i + n) % 3 === 0 ? <path key={i} d={`M ${pos(i).x - 14} ${pos(i).y - 12} L ${pos(i).x + 14} ${pos(i).y + 14}`} stroke="#E8454A" strokeWidth={3} opacity={0.5} /> : null)}
      <circle cx={c.x} cy={c.y} r={24} fill="none" stroke="#E8454A" strokeWidth={5} />
      <g transform={`translate(${c.x},${c.y - 44})`}><TagCs x={0} y={0} text="BESOK" s={0.7} color="#FFFFFF" bg="#E8454A" /></g>
    </g>
  );
};

/* ===================== BEAT 22 — seribu layar + rak kosong ===================== */
// otak kewalahan dikerubungi layar-layar kecil blur 18+ yang mengorbit; counter "1.000" menghitung naik (k). origin = kaki otak.
export const ThousandScreensCs: React.FC<{t: number; k?: number; s?: number}> = ({t, k = 1, s = 1}) => {
  const n = Math.round(8 + 22 * ease(k));
  const cnt = Math.round(1000 * ease(seg(k, 0, 0.9)));
  const items = Array.from({length: n}).map((_, i) => {
    const ring = i % 3, sp = (0.01 + ring * 0.004) * (ring % 2 ? -1 : 1);
    const a = t * sp + (i / n) * Math.PI * 2 * 3 + ring;
    const rx = 230 + ring * 70, ry = 150 + ring * 50;
    return {x: Math.cos(a) * rx, y: -210 + Math.sin(a) * ry, z: Math.sin(a), w: 46 + rnd(i) * 22, i};
  }).sort((p, q) => p.z - q.z);
  const draw = (p: typeof items[number]) => (
    <g key={p.i} transform={`translate(${p.x},${p.y}) scale(${0.75 + (p.z + 1) * 0.2}) rotate(${Math.sin(t * 0.05 + p.i) * 10})`} opacity={0.65 + (p.z + 1) * 0.17}>
      <rect x={-p.w / 2 - 5} y={-p.w * 0.36 - 5} width={p.w + 10} height={p.w * 0.72 + 10} rx={6} fill="#2A2436" />
      <BlurCs w={p.w} h={p.w * 0.72} t={t} seed={p.i} badge={p.i % 4 === 0 ? 1 : 0} r={4} />
    </g>
  );
  return (
    <g transform={`scale(${s})`}>
      {items.filter((p) => p.z < 0).map(draw)}
      <BrainCharacter t={t} expr={k > 0.6 ? 'dazed' : 'panic'} pose="overwhelm" s={0.8} seed={12} />
      {items.filter((p) => p.z >= 0).map(draw)}
      <g transform="translate(0,-560)">
        <rect x={-120} y={-40} width={240} height={80} rx={20} fill="#14161C" stroke="#FFFFFF" strokeWidth={4} />
        <text y={20} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={54} fill="#FFFFFF">{cnt.toLocaleString('id-ID')}</text>
      </g>
    </g>
  );
};
// tiga bingkai foto keluarga di rak — KOSONG (passe-partout krem, tanpa foto). origin = dasar rak tengah.
export const EmptyFramesCs: React.FC<{t: number; s?: number; lit?: number}> = ({t, s = 1, lit = 0.5}) => (
  <g transform={`scale(${s})`}>
    {[[-150, 120, 150, -4], [0, 150, 190, 2], [150, 110, 130, -2]].map(([x, w, h, r], i) => (
      <g key={i} transform={`translate(${x},0) rotate(${r})`}>
        <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={i === 1 ? '#C9A14A' : '#6E4226'} stroke="#3A2414" strokeWidth={4} />
        <rect x={-w / 2 + 14} y={-h + 14} width={w - 28} height={h - 28} fill="#EFE6D4" />
        <rect x={-w / 2 + 26} y={-h + 26} width={w - 52} height={h - 52} fill="#DCD2BE" opacity={0.6} />
        <rect x={-w / 2 + 14} y={-h + 14} width={w - 28} height={(h - 28) * 0.3} fill="#FFFFFF" opacity={0.15 * lit} />
      </g>
    ))}
  </g>
);
// lampu berdiri (kap kain, tiang kayu) — satu-satunya cahaya hangat; on 0..1 meredup. origin = kaki lampu.
export const FloorLampCs: React.FC<{t: number; on?: number; s?: number}> = ({t, on = 1, s = 1}) => {
  const fl = on * (0.96 + 0.04 * Math.sin(t * 0.7));
  return (
    <g transform={`scale(${s})`}>
      <GlowCs r={260} op={0.55 * fl} y={-520} color="#FFB648" />
      <path d="M -120 -380 L -260 0 L 260 0 L 120 -380 Z" fill="#FFB648" opacity={0.07 * fl} />
      <ellipse cx={0} cy={0} rx={70} ry={14} fill="#3A2414" />
      <rect x={-7} y={-470} width={14} height={470} fill="#6E4226" />
      <path d="M -60 -600 L 60 -600 L 92 -460 L -92 -460 Z" fill={fl > 0.3 ? '#F6D9A0' : '#8A7A62'} stroke="#7A5A32" strokeWidth={4} />
      <ellipse cx={0} cy={-460} rx={92} ry={12} fill="#FFE6B0" opacity={fl} />
    </g>
  );
};
