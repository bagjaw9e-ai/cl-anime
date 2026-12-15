// ILUSTRASI BARU video "kortisol & magnesium" (semua komponen & desain baru, cek preview/used_assets.md).
// Gaya: flat + outline gelap, objek yang dibahas MENYALA (halo amber/merah/hijau + partikel naik ala ref-1) + label putih kecil, sisanya redup.
// Semua selalu bergerak (t = frame lokal). Origin: objek berdiri = titik tengah bawah (tanah), objek melayang = tengah.
// Konten 18+ HANYA blur + sensor bar + badge (Censor18Kt). Tidak ada ketelanjangan / cairan tubuh.
import React from 'react';
import {AMB, Censor18Kt, KtGlow, KtMotes, KtTag} from '../components/KortisolProps';
import {useSid} from '../components/Phone';
import {mix} from '../theme';

const OUT = '#14161C';
const F = 'Poppins';
const RED = '#E8343E';
const PINK = '#FF5FA8';
const GREEN = '#4BE38A';
const PURPLE = '#B26BFF';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };
const rnd = (s: number) => { const x = Math.sin(s * 91.37 + 17.17) * 43758.5453; return x - Math.floor(x); };
const back = (x: number) => { const c = 1.9; const v = cl(x) - 1; return 1 + (c + 1) * v * v * v + c * v * v; };

/* ============ B1 · jendela kamar mandi: montase siang ↔ malam ============ */
export const DayNightWindowKt: React.FC<{t: number; night: number}> = ({t, night}) => {
  const id = useSid('dnw');
  const W = 380, H = 440, n = cl(night);
  const sunY = -60 + n * 300, moonY = 230 - n * 330;
  return (
    <g>
      <defs>
        <clipPath id={`${id}c`}><rect x={-W / 2 + 22} y={-H / 2 + 22} width={W - 44} height={H - 44} rx={6} /></clipPath>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix('#6EC3FF', '#0B1230', n)} /><stop offset="1" stopColor={mix('#E4F5FF', '#2A2F66', n)} />
        </linearGradient>
      </defs>
      <KtGlow r={300} op={0.35} color={mix('#BFE6FF', '#6F7CFF', n)} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={14} fill="#EDEFF2" stroke={OUT} strokeWidth={5} />
      <g clipPath={`url(#${id}c)`}>
        <rect x={-W / 2} y={-H / 2} width={W} height={H} fill={`url(#${id}s)`} />
        {Array.from({length: 14}, (_, i) => (
          <circle key={i} cx={(rnd(i) - 0.5) * 320} cy={-180 + rnd(i + 9) * 200} r={2 + rnd(i + 3) * 2} fill="#FFFFFF" opacity={n * (0.5 + 0.5 * Math.sin(t * 0.2 + i))} />
        ))}
        <g transform={`translate(70,${sunY})`} opacity={1 - n * 0.8}>
          <circle r={70} fill="#FFE27A" opacity={0.3} /><circle r={46} fill="#FFD84A" stroke="#E8A21A" strokeWidth={3} />
        </g>
        <g transform={`translate(-80,${moonY})`} opacity={0.2 + n * 0.8}>
          <circle r={56} fill="#DDE3FF" opacity={0.18} /><circle r={36} fill="#F4F1DA" />
          <circle cx={14} cy={-8} r={30} fill={mix('#6EC3FF', '#151C44', n)} />
        </g>
        {/* atap kota */}
        <path d="M -200 220 L -200 120 L -140 120 L -140 80 L -80 80 L -80 140 L -20 140 L -20 60 L 50 60 L 50 110 L 110 110 L 110 90 L 200 90 L 200 220 Z"
          fill={mix('#6F8FB5', '#0A0F24', n)} />
        {[[-125, 100], [-60, 120], [0, 80], [20, 100], [75, 125], [140, 110], [170, 130]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width={12} height={14} fill="#FFD66B" opacity={n * (0.6 + 0.4 * Math.sin(t * 0.1 + i))} />
        ))}
        <path d={`M ${-W / 2} ${-40} L ${-40} ${-H / 2} L ${30} ${-H / 2} L ${-W / 2} ${30} Z`} fill="#FFFFFF" opacity={0.16} />
      </g>
      <rect x={-4} y={-H / 2 + 22} width={8} height={H - 44} fill="#EDEFF2" stroke={OUT} strokeWidth={2} />
      <rect x={-W / 2 + 22} y={-4} width={W - 44} height={8} fill="#EDEFF2" stroke={OUT} strokeWidth={2} />
      <rect x={-W / 2 - 20} y={H / 2 - 6} width={W + 40} height={22} rx={6} fill="#D7DBE2" stroke={OUT} strokeWidth={4} />
    </g>
  );
};

/* ============ B2 · meja kerja kamar + tong kecil penuh tisu di bawah meja ============ */
export const StudyDeskKt: React.FC<{t: number}> = ({t}) => (
  <g>
    {/* monitor mati */}
    <g transform="translate(-70,-312)">
      <rect x={-12} y={-40} width={24} height={40} fill="#2A2E38" stroke={OUT} strokeWidth={3} />
      <rect x={-60} y={-6} width={120} height={10} rx={5} fill="#2A2E38" stroke={OUT} strokeWidth={3} />
      <rect x={-150} y={-230} width={300} height={190} rx={12} fill="#1A1D25" stroke={OUT} strokeWidth={5} />
      <rect x={-138} y={-218} width={276} height={166} rx={6} fill="#0C0E13" />
      <path d="M -138 -120 L -60 -218 L -20 -218 L -138 -70 Z" fill="#FFFFFF" opacity={0.06} />
      <circle cx={130} cy={-52} r={3} fill="#5FC8E8" opacity={0.5 + 0.5 * Math.sin(t * 0.15)} />
    </g>
    {/* daun meja + laci */}
    <rect x={-310} y={-318} width={620} height={30} rx={6} fill="#6B4A34" stroke={OUT} strokeWidth={5} />
    <rect x={-300} y={-318} width={600} height={7} fill="#8C6447" />
    <rect x={-296} y={-288} width={150} height={288} fill="#5A3E2C" stroke={OUT} strokeWidth={5} />
    {[0, 1, 2].map((i) => (
      <g key={i}><rect x={-284} y={-276 + i * 92} width={126} height={80} rx={4} fill="#664632" stroke={OUT} strokeWidth={3} />
        <rect x={-238} y={-240 + i * 92} width={34} height={8} rx={4} fill="#C9B9A6" stroke={OUT} strokeWidth={2} /></g>
    ))}
    <rect x={272} y={-288} width={24} height={288} fill="#5A3E2C" stroke={OUT} strokeWidth={5} />
    {/* mug + kabel */}
    <g transform="translate(200,-318)">
      <rect x={-26} y={-58} width={52} height={58} rx={8} fill="#D9DDE3" stroke={OUT} strokeWidth={4} />
      <path d="M 26 -44 Q 46 -40 42 -22 Q 38 -10 26 -14" fill="none" stroke={OUT} strokeWidth={4} />
    </g>
    <path d={`M -70 -288 Q -40 -150 ${20 + Math.sin(t * 0.05) * 4} -20`} stroke="#2A2E38" strokeWidth={5} fill="none" />
  </g>
);
export const TissueBinKt: React.FC<{t: number; glow?: number}> = ({t, glow = 1}) => {
  const blobs = [[-44, -150, 30], [-8, -166, 34], [30, -150, 30], [54, -170, 24], [-30, -188, 26], [14, -196, 28], [-62, -170, 20]];
  return (
    <g>
      {glow > 0 && <KtGlow r={150} y={-120} op={0.45 * glow} />}
      {glow > 0 && <g transform="translate(0,-160)"><KtMotes t={t} w={150} h={180} n={5} seed={21} /></g>}
      {/* tisu jatuh di lantai */}
      {[[-96, -14, 18], [88, -12, 15]].map(([x, y, r], i) => <Crumple key={`f${i}`} x={x} y={y} r={r} seed={40 + i} />)}
      <path d="M -74 -146 L 74 -146 L 60 0 L -60 0 Z" fill="#3B4252" stroke={OUT} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-46 + i * 26} y={-120} width={12} height={90} rx={6} fill="#262B36" />)}
      {blobs.map(([x, y, r], i) => <Crumple key={i} x={x + Math.sin(t * 0.04 + i) * 1.2} y={y} r={r} seed={i} />)}
      <rect x={-80} y={-152} width={160} height={14} rx={6} fill="#4A5266" stroke={OUT} strokeWidth={4} />
    </g>
  );
};
const Crumple: React.FC<{x: number; y: number; r: number; seed: number}> = ({x, y, r, seed}) => {
  const pts = Array.from({length: 9}, (_, i) => { const a = (i / 9) * Math.PI * 2, rr = r * (0.78 + rnd(seed * 7 + i) * 0.34); return `${Math.cos(a) * rr},${Math.sin(a) * rr * 0.86}`; });
  return (
    <g transform={`translate(${x},${y}) rotate(${rnd(seed) * 60})`}>
      <polygon points={pts.join(' ')} fill="#F5F5F2" stroke="#9AA0AA" strokeWidth={2.5} strokeLinejoin="round" />
      <path d={`M ${-r * 0.5} ${-r * 0.1} L ${-r * 0.1} ${r * 0.2} L ${r * 0.3} ${-r * 0.2} M ${-r * 0.2} ${-r * 0.5} L 0 ${-r * 0.1}`} stroke="#C2C7D0" strokeWidth={2} fill="none" />
    </g>
  );
};

/* ============ B4/B18/B21 · balon KORTISOL besar: mengembang / kempes ============ */
export const KortisolBalloonBigKt: React.FC<{t: number; inflate?: number; limp?: number; string?: number}> = ({t, inflate = 1, limp = 0, string = 240}) => {
  const sz = (0.18 + 0.82 * cl(inflate)) * (1 - 0.55 * cl(limp));
  const sc = sz * 2.4; // badan dasar ±168 px → ±400 px saat penuh
  const sway = Math.sin(t * 0.05) * (4 + limp * 3) + limp * 24;
  const top = -string;
  return (
    <g>
      <path d={`M 0 0 C ${Math.sin(t * 0.07) * 24} ${top * 0.3} ${-Math.sin(t * 0.06) * 24} ${top * 0.7} ${Math.sin(sway * Math.PI / 180) * -60} ${top}`}
        stroke="#E8ECF4" strokeWidth={3} fill="none" opacity={0.9} />
      <g transform={`translate(${Math.sin(sway * Math.PI / 180) * -60},${top}) rotate(${sway}) scale(${sc},${sc * (1 - 0.25 * limp)})`}>
        <KtGlow r={120} y={-10} op={0.55 * (1 - 0.6 * limp)} color="#FF4B4B" />
        <path d="M 0 0 L -6 -8 L 6 -8 Z" fill="#B8202B" stroke={OUT} strokeWidth={2.5 / sc} />
        <path d="M 0 -8 C -78 -38 -84 -158 0 -170 C 84 -158 78 -38 0 -8 Z" fill={mix(RED, '#A8222C', limp)} stroke={OUT} strokeWidth={4 / sc * 2.2} />
        {limp > 0.05 && [[-40, -100, -10, -90], [20, -60, 46, -80], [-20, -140, 10, -130]].map(([a, b, c, d], i) => (
          <path key={i} d={`M ${a} ${b} Q ${(a + c) / 2} ${b + 16} ${c} ${d}`} stroke="#7A0E16" strokeWidth={6} fill="none" strokeLinecap="round" opacity={limp} />
        ))}
        <ellipse cx={-28} cy={-124} rx={14} ry={24} fill="#FFFFFF" opacity={0.35} transform="rotate(20,-28,-124)" />
        <text y={-82} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={22} fill="#FFFFFF" stroke="#7A0E16" strokeWidth={3.5} paintOrder="stroke">KORTISOL</text>
      </g>
    </g>
  );
};

/* ============ B5 · mesin tinju arcade "STRES" (angka naik sampai 999) ============ */
export const PunchMachineKt: React.FC<{t: number; hit?: number; val?: number}> = ({t, hit = 0, val = 0}) => {
  const v = Math.round(Math.min(999, val)), maxed = v >= 999;
  const sw = sm(hit < 0.35 ? hit / 0.35 : 1 - (hit - 0.35) / 0.65);
  return (
    <g>
      <KtGlow r={230} y={-860} op={0.5} color={maxed ? '#FF4B4B' : AMB} />
      <rect x={-150} y={-130} width={300} height={130} rx={12} fill="#2A1F3D" stroke={OUT} strokeWidth={5} />
      <rect x={-110} y={-760} width={220} height={640} fill="#3A2A5C" stroke={OUT} strokeWidth={5} />
      {Array.from({length: 12}, (_, i) => [-1, 1].map((sd) => (
        <circle key={`${i}${sd}`} cx={sd * 96} cy={-740 + i * 52} r={7} fill={PURPLE} opacity={((i + Math.floor(t / 4)) % 3 === 0) ? 1 : 0.3} />
      )))}
      <rect x={-60} y={-260} width={120} height={70} rx={8} fill="#1A1328" stroke={OUT} strokeWidth={3} />
      <rect x={-8} y={-246} width={16} height={42} rx={4} fill="#FFC24A" opacity={0.85} />
      {/* layar angka */}
      <rect x={-175} y={-990} width={350} height={230} rx={20} fill="#1A1328" stroke={OUT} strokeWidth={6} />
      <rect x={-175} y={-990} width={350} height={230} rx={20} fill="none" stroke={PURPLE} strokeWidth={4} opacity={0.8} />
      <text x={0} y={-940} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} letterSpacing={6} fill="#FFFFFF">STRES</text>
      <rect x={-140} y={-920} width={280} height={130} rx={10} fill="#0B0710" />
      <text x={0} y={-818} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={112} fill={maxed ? '#FF4B4B' : '#FFC24A'}
        opacity={maxed && Math.floor(t / 4) % 2 ? 0.55 : 1}>{String(v).padStart(3, '0')}</text>
      {/* bantalan tinju (berayun ke belakang saat dipukul) */}
      <g transform={`rotate(${-sw * 48},-104,-660)`}>
        <line x1={-104} y1={-660} x2={-146} y2={-540} stroke={OUT} strokeWidth={30} strokeLinecap="round" /><line x1={-104} y1={-660} x2={-146} y2={-540} stroke="#8A919E" strokeWidth={20} strokeLinecap="round" /><circle cx={-104} cy={-660} r={16} fill="#5A6170" stroke={OUT} strokeWidth={4} />
        <ellipse cx={-150} cy={-520} rx={78} ry={96} fill="#D8323C" stroke={OUT} strokeWidth={6} />
        <ellipse cx={-172} cy={-556} rx={22} ry={34} fill="#FFFFFF" opacity={0.25} />
        <path d="M -200 -520 Q -150 -500 -100 -520" stroke="#8E1B24" strokeWidth={4} fill="none" />
      </g>
      {hit > 0.25 && hit < 0.75 && (
        <g transform="translate(-250,-540)" opacity={Math.sin(((hit - 0.25) / 0.5) * Math.PI)}>
          {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 30} y1={Math.sin(a) * 30} x2={Math.cos(a) * 70} y2={Math.sin(a) * 70} stroke="#FFE27A" strokeWidth={7} strokeLinecap="round" />; })}
        </g>
      )}
    </g>
  );
};

/* ============ B6 · mesin capit: bola pink "DOPAMIN" (tombol, TANPA joystick) ============ */
export const ClawMachineKt: React.FC<{t: number; claw?: number}> = ({t, claw = 0}) => {
  const id = useSid('claw');
  const c = cl(claw);
  const tx = 50; // bola target
  const gx = -70 + (tx + 70) * sm(c / 0.15);
  const drop = c < 0.15 ? 0 : c < 0.45 ? sm((c - 0.15) / 0.3) : c < 0.55 ? 1 : 1 - sm((c - 0.55) / 0.35);
  const close = sm((c - 0.42) / 0.12);
  const clawY = -740 + drop * 290;
  const balls = [[-140, -366], [-70, -366], [0, -366], [70, -366], [140, -366], [-105, -428], [-35, -428], [tx, -432], [115, -428], [-70, -488], [10, -490]];
  return (
    <g>
      <defs><clipPath id={`${id}g`}><rect x={-196} y={-800} width={392} height={470} /></clipPath></defs>
      <rect x={-215} y={-340} width={430} height={340} rx={14} fill="#3B1F5E" stroke={OUT} strokeWidth={5} />
      <path d="M -215 -340 L 215 -340 L 230 -290 L -230 -290 Z" fill="#4A2A72" stroke={OUT} strokeWidth={5} />
      {/* tombol (tanpa joystick) */}
      <g transform="translate(-60,-318)"><ellipse rx={34} ry={14} fill="#8E1B24" /><ellipse cy={-6} rx={30} ry={12} fill={RED} stroke={OUT} strokeWidth={3} /></g>
      <g transform="translate(40,-318)"><ellipse rx={24} ry={10} fill="#1F3F8A" /><ellipse cy={-5} rx={21} ry={9} fill="#4E8BFF" stroke={OUT} strokeWidth={3} /></g>
      <text x={140} y={-308} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={20} fill="#FFFFFF">AMBIL</text>
      <rect x={70} y={-200} width={110} height={130} rx={8} fill="#140B22" stroke={OUT} strokeWidth={4} />
      <rect x={-170} y={-230} width={150} height={60} rx={8} fill="#2A1546" stroke={OUT} strokeWidth={3} />
      <rect x={-150} y={-212} width={110} height={8} rx={4} fill="#FFC24A" opacity={0.6 + 0.4 * Math.sin(t * 0.2)} />
      {/* kotak kaca */}
      <rect x={-205} y={-810} width={410} height={480} rx={8} fill="#1A1030" stroke={OUT} strokeWidth={5} />
      <g clipPath={`url(#${id}g)`}>
        <KtGlow r={230} y={-420} op={0.55} color={PINK} />
        {balls.map(([x, y], i) => {
          const picked = x === tx && c > 0.55;
          const by = picked ? clawY + 70 : y + Math.sin(t * 0.08 + i) * 1.5;
          const bx = picked ? gx : x;
          return (
            <g key={i} transform={`translate(${bx},${by})`}>
              <circle r={34} fill={i % 3 === 0 ? '#FF8CC6' : PINK} stroke={OUT} strokeWidth={3.5} />
              <ellipse cx={-11} cy={-13} rx={9} ry={6} fill="#FFFFFF" opacity={0.5} />
              {(i % 2 === 0 || x === tx) && <text y={5} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={11.5} fill="#FFFFFF" stroke="#8E1B5A" strokeWidth={2.5} paintOrder="stroke">DOPAMIN</text>}
            </g>
          );
        })}
        {/* rel + kabel + capit */}
        <rect x={-200} y={-790} width={400} height={16} fill="#5A6170" stroke={OUT} strokeWidth={3} />
        <rect x={gx - 26} y={-796} width={52} height={28} rx={6} fill="#8A919E" stroke={OUT} strokeWidth={3} />
        <line x1={gx} y1={-768} x2={gx} y2={clawY} stroke="#C9CED8" strokeWidth={4} />
        <g transform={`translate(${gx},${clawY})`}>
          <rect x={-22} y={-10} width={44} height={26} rx={8} fill="#C9CED8" stroke={OUT} strokeWidth={3.5} />
          {[-1, 0, 1].map((sd) => (
            <path key={sd} d={`M ${sd * 14} 14 Q ${sd * (40 - close * 18)} 46 ${sd * (26 - close * 14)} 80`} stroke="#C9CED8" strokeWidth={8} fill="none" strokeLinecap="round" />
          ))}
        </g>
        <path d="M -205 -810 L -60 -810 L -205 -560 Z" fill="#FFFFFF" opacity={0.07} />
      </g>
      <rect x={-205} y={-810} width={410} height={480} rx={8} fill="none" stroke={PURPLE} strokeWidth={6} />
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={-180 + i * 45} cy={-810} r={6} fill="#FFE27A" opacity={(i + Math.floor(t / 5)) % 2 ? 1 : 0.3} />)}
      {/* papan atas */}
      <rect x={-225} y={-920} width={450} height={100} rx={18} fill="#1A1328" stroke={OUT} strokeWidth={5} />
      <text x={0} y={-852} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={50} letterSpacing={6} fill={PINK} stroke="#4A0E30" strokeWidth={4} paintOrder="stroke">HADIAH</text>
    </g>
  );
};

/* ============ B7/B12 · stempel karet: "PALSU" / "NGGAK PRODUKSI" ============ */
// side = 1: stempel datang miring dari kanan atas (tidak lewat di depan wajah karakter yang memegang objek)
export const RubberStampKt: React.FC<{t: number; k: number; text?: string; w?: number; color?: string; side?: number}> = ({t, k, text = 'PALSU', w = 360, color = RED, side = 0}) => {
  const id = useSid('stp');
  const h = w * 0.36;
  const down = k < 0.35 ? sm(k / 0.35) : k < 0.5 ? 1 : 1 - sm((k - 0.5) / 0.3);
  const toolY = -h / 2 - 40 - (1 - down) * 320 * (1 - side * 0.6) + Math.sin(t * 0.3) * (1 - down) * 4;
  const toolX = (1 - down) * 420 * side;
  const mk = k >= 0.35 ? back((k - 0.35) / 0.1) : 0;
  const fs = Math.min(h * 0.62, (w * 1.55) / Math.max(4, text.length));
  return (
    <g>
      <defs>
        <mask id={`${id}m`}>
          <rect x={-w} y={-h} width={w * 2} height={h * 2} fill="#FFFFFF" />
          {Array.from({length: 26}, (_, i) => <circle key={i} cx={(rnd(i) - 0.5) * w} cy={(rnd(i + 30) - 0.5) * h} r={1.5 + rnd(i + 60) * 4} fill="#000" />)}
        </mask>
      </defs>
      {mk > 0 && (
        <g transform={`rotate(-8) scale(${0.85 + 0.15 * mk})`} opacity={cl(mk * 2)} mask={`url(#${id}m)`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={color} opacity={0.12} />
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="none" stroke={color} strokeWidth={9} />
          <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} rx={8} fill="none" stroke={color} strokeWidth={3.5} />
          <text y={fs * 0.36} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={fs} letterSpacing={3} fill={color}>{text}</text>
        </g>
      )}
      {down > 0.02 && (
        <g transform={`translate(${toolX},${toolY}) rotate(${-8 + (1 - down) * 30 * side})`} opacity={k > 0.75 ? 1 - sm((k - 0.75) / 0.15) : 1}>
          <rect x={-w * 0.38} y={-4} width={w * 0.76} height={30} rx={6} fill={color} stroke={OUT} strokeWidth={3} />
          <rect x={-w * 0.4} y={-48} width={w * 0.8} height={46} rx={8} fill="#8A919E" stroke={OUT} strokeWidth={4} />
          <rect x={-22} y={-150} width={44} height={104} rx={10} fill="#9A6440" stroke={OUT} strokeWidth={4} />
          <ellipse cx={0} cy={-162} rx={52} ry={34} fill="#B8784A" stroke={OUT} strokeWidth={4} />
          <ellipse cx={-14} cy={-172} rx={16} ry={9} fill="#FFFFFF" opacity={0.25} />
        </g>
      )}
      {k > 0.35 && k < 0.48 && <ellipse cx={0} cy={h / 2 + 6} rx={w * 0.55} ry={12} fill="#FFFFFF" opacity={(0.48 - k) * 4} />}
    </g>
  );
};

/* ============ B8/B9 · kabinet arcade "18+" + lubang koin "RESEPTOR" (penyok → RUSAK) ============ */
export const TokenCabinetKt: React.FC<{t: number; n?: number; dent?: number; feed?: boolean}> = ({t, n = 0, dent = 0, feed = true}) => {
  const d = cl(dent);
  const blink = d > 0.5 && Math.floor(t / 6) % 2 === 0;
  const plate = d < 0.05
    ? 'M -110 -380 L 110 -380 L 110 -210 L -110 -210 Z'
    : `M -110 -380 L ${-20 + d * 10} ${-380 + d * 26} L 110 -380 L ${110 - d * 16} ${-300 + d * 12} L 110 -210 L ${10 - d * 6} ${-210 - d * 22} L -110 -210 L ${-110 + d * 18} ${-290 - d * 10} Z`;
  const coinPh = (t % 14) / 14;
  return (
    <g>
      <KtGlow r={250} y={-640} op={0.5} color={PINK} />
      <path d="M -190 0 L -190 -470 L -160 -500 L -175 -780 L -190 -800 L -190 -880 L 190 -880 L 190 -800 L 175 -780 L 160 -500 L 190 -470 L 190 0 Z" fill="#24183A" stroke={OUT} strokeWidth={5} />
      {/* marquee 18+ */}
      <rect x={-170} y={-870} width={340} height={78} rx={10} fill="#3A0E1C" stroke={OUT} strokeWidth={3} />
      <text x={0} y={-813} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={56} fill="#FF3B5C" stroke="#FFFFFF" strokeWidth={1.5}>18+</text>
      {/* layar blur */}
      <rect x={-162} y={-772} width={324} height={260} rx={14} fill="#0B0D12" stroke={OUT} strokeWidth={4} />
      <g transform="translate(0,-642)"><Censor18Kt w={296} h={232} t={t} /></g>
      {/* deck + counter koin */}
      <path d="M -190 -470 L 190 -470 L 205 -420 L -205 -420 Z" fill="#3A2A5C" stroke={OUT} strokeWidth={4} />
      <g transform="translate(110,-446)">
        <rect x={-56} y={-20} width={112} height={40} rx={8} fill="#0B0710" stroke={AMB} strokeWidth={2.5} />
        <circle cx={-34} cy={0} r={11} fill="#FFC24A" stroke={OUT} strokeWidth={2} />
        <text x={14} y={10} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={28} fill="#FFC24A">x{Math.round(n)}</text>
      </g>
      {/* pelat lubang koin RESEPTOR */}
      <KtGlow r={120} y={-295} op={0.45} color={d > 0.5 ? '#FF4B4B' : AMB} />
      <path d={plate} fill={mix('#E2B84A', '#9A7A2A', d)} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <text x={0} y={-342} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} letterSpacing={2} fill="#3A2A0A">RESEPTOR</text>
      <path d={d < 0.05 ? 'M -14 -320 L 14 -320 L 14 -236 L -14 -236 Z' : `M -14 -320 L 14 -320 L ${14 + d * 14} -290 L ${4 - d * 10} -262 L 14 -236 L -14 -236 L ${-4 + d * 8} -270 L ${-14 - d * 12} -296 Z`}
        fill="#14100A" stroke={OUT} strokeWidth={3} />
      {d > 0.2 && <path d="M -60 -380 L -44 -340 L -64 -300 M 70 -230 L 50 -262 L 66 -290 M -96 -250 L -70 -262" stroke="#3A2A0A" strokeWidth={3} fill="none" opacity={d} />}
      {feed && d < 0.4 && <g transform={`translate(0,${-420 + coinPh * 120})`} opacity={coinPh < 0.75 ? 1 : 0}><rect x={-20} y={-6} width={40} height={12} rx={6} fill="#FFD84A" stroke={OUT} strokeWidth={2.5} /></g>}
      {d > 0.5 && (
        <g transform="translate(0,-160)" opacity={blink ? 1 : 0.35}>
          <rect x={-90} y={-30} width={180} height={56} rx={10} fill={RED} stroke="#FFFFFF" strokeWidth={3} />
          <text y={12} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={36} letterSpacing={3} fill="#FFFFFF">RUSAK</text>
        </g>
      )}
      <rect x={-150} y={-110} width={300} height={70} rx={8} fill="#1A1328" stroke={OUT} strokeWidth={3} />
    </g>
  );
};

/* ============ B10 · papan lampu arcade: padam bertahap saat tuas KORTISOL ditarik ============ */
export const MarqueeBulbsKt: React.FC<{t: number; on?: number}> = ({t, on = 1}) => {
  const N = 16;
  return (
    <g>
      <KtGlow r={300} op={0.4 * on} color={PURPLE} />
      <path d="M -320 70 L -320 -40 Q 0 -190 320 -40 L 320 70 Z" fill="#1A1328" stroke={OUT} strokeWidth={6} />
      <text y={34} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={84} letterSpacing={10} fill={mix('#3A2A5C', '#E8C8FF', on)}
        stroke={mix('#1A1328', PURPLE, on)} strokeWidth={4} paintOrder="stroke">ARCADE</text>
      {Array.from({length: N}, (_, i) => {
        const u = i / (N - 1), x = -300 + u * 600, y = -40 - Math.sin(u * Math.PI) * 120 + 8;
        const lit = u <= on + 0.001 ? ((i + Math.floor(t / 4)) % 2 ? 1 : 0.7) : 0;
        return (
          <g key={i}>
            {lit > 0 && <circle cx={x} cy={y} r={20} fill="#FFE27A" opacity={0.3 * lit} />}
            <circle cx={x} cy={y} r={10} fill={lit > 0 ? '#FFE27A' : '#3A3448'} stroke={OUT} strokeWidth={2.5} />
          </g>
        );
      })}
    </g>
  );
};

/* ============ B12 · pabrik kecil "Mg" (di dalam kartu siluet tubuh): pintu gulung menutup ============ */
export const MgFactoryKt: React.FC<{t: number; close?: number}> = ({t, close = 0}) => {
  const c = cl(close);
  return (
    <g>
      <KtGlow r={170} y={-140} op={0.45 * (1 - c * 0.7)} color={GREEN} />
      {/* asap cerobong */}
      {Array.from({length: 4}, (_, i) => { const ph = ((t / 40) + i / 4) % 1; return (
        <circle key={i} cx={120 + Math.sin(ph * 6 + i) * 10 + ph * 30} cy={-340 - ph * 120} r={14 + ph * 22} fill="#E8ECF4" opacity={(1 - ph) * 0.6 * (1 - c)} />
      ); })}
      <rect x={96} y={-340} width={48} height={150} fill="#B9C0CC" stroke={OUT} strokeWidth={4} />
      <rect x={-180} y={-200} width={360} height={200} fill="#EDE7DA" stroke={OUT} strokeWidth={5} />
      <path d="M -180 -200 L -180 -262 L -100 -200 L -100 -262 L -20 -200 L -20 -262 L 60 -200 Z" fill="#D2CBBB" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      {/* plat Mg */}
      <g transform="translate(120,-290)">
        <rect x={-36} y={-24} width={72} height={48} rx={8} fill={GREEN} stroke={OUT} strokeWidth={3} />
        <text y={13} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={32} fill="#0E3A22">Mg</text>
      </g>
      {/* bukaan pintu + isi (krat Mg menyala) */}
      <rect x={-90} y={-150} width={180} height={150} fill="#1C2A22" stroke={OUT} strokeWidth={4} />
      {[[-50, -30], [10, -30], [-20, -80]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x + 20},${y})`} opacity={1 - c}>
          <rect x={-26} y={-24} width={52} height={48} rx={5} fill="#2F8F5A" stroke={OUT} strokeWidth={3} />
          <text y={9} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={22} fill="#D8FFE8">Mg</text>
        </g>
      ))}
      <g>
        <rect x={-90} y={-150} width={180} height={150 * c} fill="#8A919E" stroke={OUT} strokeWidth={4} />
        {Array.from({length: Math.floor(c * 10)}, (_, i) => <line key={i} x1={-88} y1={-150 + (i + 1) * 15} x2={88} y2={-150 + (i + 1) * 15} stroke="#5A6170" strokeWidth={3} />)}
        <rect x={-20} y={-150 + 150 * c - 10} width={40} height={8} rx={3} fill="#5A6170" />
      </g>
      <rect x={-100} y={-162} width={200} height={14} rx={4} fill="#5A6170" stroke={OUT} strokeWidth={3} />
      <KtTag x={-90} y={-220} text="PABRIK" s={0.9} />
    </g>
  );
};

/* ============ B14 · toples almond menggelinding (rebah) ============ */
const Almond: React.FC<{x: number; y: number; r: number; s?: number}> = ({x, y, r, s = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M 0 -16 C 12 -11 12 9 0 16 C -12 9 -12 -11 0 -16 Z" fill="#B8763F" stroke="#5A3216" strokeWidth={2.5} />
    <path d="M -3 -10 Q -6 0 -2 10 M 4 -8 Q 2 0 4 8" stroke="#8A5226" strokeWidth={1.5} fill="none" />
  </g>
);
export const AlmondJarKt: React.FC<{t: number; roll?: number}> = ({t, roll = 0}) => {
  const id = useSid('aj');
  const a = roll * Math.PI * 2;
  const lab = Math.cos(a);
  return (
    <g>
      <KtGlow r={230} y={-110} op={0.5} />
      <g transform="translate(0,-130)"><KtMotes t={t} w={300} h={200} n={6} seed={14} /></g>
      <defs><clipPath id={`${id}c`}><rect x={-170} y={-200} width={300} height={196} rx={40} /></clipPath></defs>
      <rect x={-170} y={-200} width={300} height={196} rx={40} fill="#DDEFF5" opacity={0.35} />
      <g clipPath={`url(#${id}c)`}>
        {Array.from({length: 22}, (_, i) => {
          const ph = a + rnd(i) * Math.PI * 2, rr = 30 + rnd(i + 5) * 50;
          const x = -150 + rnd(i + 11) * 260, y = -102 + Math.sin(ph) * rr * 0.9;
          return <Almond key={i} x={x} y={y + 10} r={ph * 57} s={0.95 + rnd(i) * 0.3} />;
        })}
        {lab > -0.1 && (
          <g transform={`translate(-30,${-102 + Math.sin(a) * 60}) scale(1,${Math.max(0.05, lab)})`}>
            <rect x={-80} y={-34} width={160} height={68} rx={8} fill="#FFF4DA" stroke={OUT} strokeWidth={3} />
            <text y={12} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} letterSpacing={2} fill="#7A4A1E">ALMOND</text>
          </g>
        )}
      </g>
      <rect x={-170} y={-200} width={300} height={196} rx={40} fill="none" stroke={OUT} strokeWidth={5} />
      <path d="M -150 -170 Q -100 -192 -20 -190" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />
      <g transform="translate(150,-102)">
        <rect x={-22} y={-96} width={50} height={192} rx={14} fill="#D9A82E" stroke={OUT} strokeWidth={5} />
        {Array.from({length: 7}, (_, i) => <line key={i} x1={-18} y1={-80 + i * 26 + ((roll * 182) % 26)} x2={24} y2={-80 + i * 26 + ((roll * 182) % 26)} stroke="#A8801E" strokeWidth={3} />)}
      </g>
    </g>
  );
};

/* ============ B15 · kacang dituang dari kantong ke mangkuk ============ */
const Peanut: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x},${y}) rotate(${r})`}>
    <path d="M -15 -7 C -22 -7 -22 7 -15 7 C -9 7 -5 4 0 4 C 5 4 9 7 15 7 C 22 7 22 -7 15 -7 C 9 -7 5 -4 0 -4 C -5 -4 -9 -7 -15 -7 Z" fill="#D9A766" stroke="#7A5226" strokeWidth={2.5} />
    <circle cx={-12} cy={-1} r={1.5} fill="#A87838" /><circle cx={12} cy={1} r={1.5} fill="#A87838" />
  </g>
);
export const PeanutPourKt: React.FC<{t: number; k?: number}> = ({t, k = 0.5}) => {
  const fill = cl(k);
  const nIn = Math.round(5 + fill * 14);
  return (
    <g>
      <KtGlow r={220} y={-140} op={0.5} />
      {/* aliran kacang */}
      {k < 0.98 && Array.from({length: 7}, (_, i) => { const ph = ((t / 16) + i / 7) % 1; return <Peanut key={i} x={-28 + Math.sin(i * 3) * 10 + ph * 18} y={-300 + ph * 210} r={i * 50 + t * 9} />; })}
      {/* kantong miring */}
      <g transform="translate(-110,-380) rotate(118)">
        <path d="M -70 -110 L 70 -110 L 80 100 L -80 100 Z" fill="#C9A06A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -70 -110 L -60 -130 L 60 -130 L 70 -110" fill="#B88C56" stroke={OUT} strokeWidth={4} />
        <rect x={-56} y={-30} width={112} height={60} rx={8} fill="#FFF4DA" stroke={OUT} strokeWidth={3} />
        <text y={10} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={26} fill="#7A4A1E" transform="rotate(-90)">KACANG</text>
      </g>
      {/* mangkuk */}
      {Array.from({length: nIn}, (_, i) => <Peanut key={`b${i}`} x={-100 + rnd(i) * 200} y={-96 - fill * 26 - rnd(i + 7) * 30} r={rnd(i + 3) * 180} />)}
      <path d="M -140 -96 Q -132 0 0 0 Q 132 0 140 -96 Z" fill="#F4F1EA" stroke={OUT} strokeWidth={5} />
      <path d="M -120 -70 Q -80 -20 -20 -14" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
      <ellipse cx={0} cy={-96} rx={140} ry={14} fill="none" stroke={OUT} strokeWidth={4} />
    </g>
  );
};

/* ============ B21 · macet: lampu rem mobil + klakson (lewat kaca taksi) ============ */
const CarRear: React.FC<{t: number; s: number; brake: number; c: string; seed: number}> = ({t, s, brake, c, seed}) => (
  <g transform={`scale(${s})`}>
    <rect x={-150} y={-10} width={300} height={22} rx={6} fill="#0B0D12" opacity={0.6} />
    <path d="M -150 -10 L -150 -110 Q -146 -130 -120 -134 L -96 -200 Q -90 -214 -70 -214 L 70 -214 Q 90 -214 96 -200 L 120 -134 Q 146 -130 150 -110 L 150 -10 Z" fill={c} stroke={OUT} strokeWidth={5} />
    <path d="M -86 -196 L 86 -196 L 104 -140 L -104 -140 Z" fill="#141A26" stroke={OUT} strokeWidth={3} />
    <path d="M -70 -190 L -30 -190 L -60 -146 L -96 -146 Z" fill="#FFFFFF" opacity={0.1} />
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <circle cx={sd * 112} cy={-96} r={60} fill="#FF3B2F" opacity={0.18 + 0.22 * brake} />
        <rect x={sd * 112 - 30} y={-112} width={60} height={30} rx={8} fill={mix('#8E1B24', '#FF4B3A', brake)} stroke={OUT} strokeWidth={3} />
      </g>
    ))}
    <rect x={-50} y={-74} width={100} height={30} rx={4} fill="#EDEFF2" stroke={OUT} strokeWidth={3} />
    <rect x={-36} y={-66} width={72} height={6} fill="#5A6170" opacity={0.6 + 0.2 * Math.sin(t * 0.1 + seed)} />
    {/* pantulan merah di aspal basah */}
    {[-1, 1].map((sd) => <rect key={`r${sd}`} x={sd * 112 - 20} y={14} width={40} height={90} fill="#FF3B2F" opacity={0.18 * (0.6 + brake)} rx={20} />)}
  </g>
);
export const TrafficJamKt: React.FC<{t: number; honk?: number; hornsOnly?: boolean}> = ({t, honk = 1, hornsOnly = false}) => {
  const b = (i: number) => 0.55 + 0.45 * Math.max(0, Math.sin(t * 0.09 + i * 2));
  const hk = (i: number) => honk * (Math.floor((t + i * 11) / 9) % 3 !== 0 ? 1 : 0);
  return (
    <g>
      {!hornsOnly && <>
        <KtGlow r={300} y={-120} op={0.4} color="#FF5A2A" />
        <g transform="translate(-200,-40)"><CarRear t={t} s={0.72} brake={b(1)} c="#3A4456" seed={1} /></g>
        <g transform="translate(210,-50)"><CarRear t={t} s={0.66} brake={b(2)} c="#5A3A2A" seed={2} /></g>
        <g transform="translate(0,0)"><CarRear t={t} s={1} brake={b(0)} c="#2A2F3A" seed={3} /></g>
      </>}
      {(hornsOnly || honk >= 1) && [[-300, -250, 0], [300, -260, 1], [150, -330, 2]].map(([x, y, i]) => hk(i) > 0 && (
        <g key={i} transform={`translate(${x},${y})`}>
          {[0, 1, 2].map((j) => <path key={j} d={`M ${-14 - j * 14} ${-20 - j * 10} Q ${-24 - j * 16} 0 ${-14 - j * 14} ${20 + j * 10}`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85 - j * 0.2} transform={i === 0 ? 'scale(-1,1)' : undefined} />)}
          <text x={i === 0 ? -50 : 40} y={10} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill="#FFFFFF" stroke="#0B0D12" strokeWidth={6} paintOrder="stroke">TIIN!</text>
        </g>
      ))}
    </g>
  );
};

/* ============ B25 · lintasan lari panjang "5 KM" vs HP 18+ di balik pagar ============ */
export const LongTrackKt: React.FC<{t: number; dash?: number}> = ({t, dash = 1}) => (
  <g>
    <path d="M -360 0 C -200 -60 220 -40 260 -150 C 300 -260 -120 -240 -60 -320 C -20 -370 140 -360 180 -380 L 200 -372 C 150 -350 10 -352 -30 -314 C -80 -250 340 -270 300 -140 C 250 -20 -170 -20 -280 0 Z"
      fill="#B8503A" stroke={OUT} strokeWidth={4} />
    <path d="M -320 -4 C -190 -50 250 -30 280 -146 C 310 -262 -100 -248 -46 -318 C -10 -362 150 -356 190 -376" stroke="#FFFFFF" strokeWidth={4} fill="none"
      strokeDasharray="18 14" strokeDashoffset={-t * 2 * dash} opacity={0.8} />
    <g transform="translate(-260,0)">
      <rect x={-6} y={-200} width={12} height={200} fill="#5A6170" stroke={OUT} strokeWidth={3} />
      <rect x={-90} y={-250} width={180} height={70} rx={10} fill="#1E3A2E" stroke={OUT} strokeWidth={4} />
      <text x={-10} y={-203} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill="#FFFFFF">5 KM</text>
      <path d="M 50 -228 L 74 -215 L 50 -202 Z" fill="#FFC24A" />
    </g>
  </g>
);
export const Phone18GroundKt: React.FC<{t: number}> = ({t}) => (
  <g>
    <KtGlow r={170} y={-120} op={0.55} color={PINK} />
    <g transform="translate(0,-60)"><KtMotes t={t} w={160} h={160} n={4} color={PINK} seed={33} /></g>
    {/* batu sandaran */}
    <path d="M 30 0 Q 40 -70 110 -64 Q 150 -40 140 0 Z" fill="#4A5060" stroke={OUT} strokeWidth={4} />
    <g transform={`translate(10,-112) rotate(${12 + Math.sin(t * 0.05) * 1.5})`}>
      <rect x={-56} y={-110} width={112} height={220} rx={16} fill="#151821" stroke={OUT} strokeWidth={5} />
      <g><Censor18Kt w={98} h={198} t={t} /></g>
    </g>
    {/* rumput */}
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${-110 + i * 18} 0 L ${-104 + i * 18 + Math.sin(t * 0.06 + i) * 4} ${-26 - (i % 3) * 8} L ${-98 + i * 18} 0`} fill="#2F6B3A" />)}
  </g>
);

/* ============ B26 · jam tangan 23.59 (close-up, analog + LCD; bukan smartwatch) ============ */
export const WatchCloseKt: React.FC<{t: number}> = ({t}) => {
  const colon = Math.floor(t / 15) % 2 === 0;
  return (
    <g>
      <KtGlow r={260} op={0.5} />
      <rect x={-92} y={-300} width={184} height={600} rx={26} fill="#3A2A20" stroke={OUT} strokeWidth={5} />
      {[-240, -200, 200, 240].map((y) => <rect key={y} x={-14} y={y - 8} width={28} height={16} rx={8} fill="#1E1510" />)}
      <rect x={156} y={-28} width={30} height={56} rx={8} fill="#B9C0CC" stroke={OUT} strokeWidth={4} />
      <circle r={168} fill="#C9CED8" stroke={OUT} strokeWidth={6} />
      <circle r={146} fill="#10141C" stroke="#8A919E" strokeWidth={4} />
      {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * 120} y1={-Math.cos(a) * 120} x2={Math.sin(a) * 136} y2={-Math.cos(a) * 136} stroke="#E8ECF4" strokeWidth={i % 3 ? 3 : 7} />; })}
      <rect x={-92} y={22} width={184} height={74} rx={10} fill="#2A2410" stroke="#8A919E" strokeWidth={3} />
      <text y={82} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={62} fill="#FFC24A">23{colon ? '.' : ' '}59</text>
      {/* jarum 23.59 */}
      <line x1={0} y1={0} x2={-12} y2={-78} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={0} x2={-6} y2={-118} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={18} x2={Math.sin(t * 0.21) * 124} y2={-Math.cos(t * 0.21) * 124} stroke={RED} strokeWidth={3} />
      <circle r={9} fill={RED} stroke={OUT} strokeWidth={2} />
      <path d="M -120 -60 Q -60 -140 40 -146" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.12} strokeLinecap="round" />
    </g>
  );
};

/* ============ B27 · lampu taman amber (menyala saat subuh) ============ */
export const ParkLampKt: React.FC<{t: number; on?: number}> = ({t, on = 1}) => {
  const fl = on > 0 && on < 1 ? (Math.floor(t / 3) % 2 ? on : on * 0.4) : on;
  return (
    <g>
      {fl > 0 && <path d="M -40 -500 L -190 0 L 190 0 L 40 -500 Z" fill="#FFC24A" opacity={0.12 * fl} />}
      {fl > 0 && <KtGlow r={140} y={-520} op={0.7 * fl} />}
      <rect x={-50} y={-14} width={100} height={14} rx={4} fill="#2A2E38" stroke={OUT} strokeWidth={3} />
      <rect x={-10} y={-470} width={20} height={460} fill="#2A2E38" stroke={OUT} strokeWidth={3} />
      <path d="M -46 -470 L 46 -470 L 36 -560 L -36 -560 Z" fill={mix('#3A3A44', '#FFE6A0', fl)} stroke={OUT} strokeWidth={4} />
      <line x1={0} y1={-470} x2={0} y2={-560} stroke={OUT} strokeWidth={3} />
      <path d="M -56 -560 L 56 -560 L 0 -600 Z" fill="#2A2E38" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={0} cy={-608} r={8} fill="#2A2E38" stroke={OUT} strokeWidth={3} />
    </g>
  );
};

/* ============ B27 · papan info taman "NEUROPLASTICITY · LINK DI BIO" ============ */
export const NeuroSignboardKt: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const N = 12;
  const lit = cl(k);
  const bob = Math.sin(t * 0.12) * 6;
  return (
    <g>
      <KtGlow r={360} y={-460} op={0.55 * lit} />
      <g transform="translate(0,-420)"><KtMotes t={t} w={560} h={300} n={8} seed={7} /></g>
      {[-250, 250].map((x) => <rect key={x} x={x - 14} y={-480} width={28} height={480} fill="#5A4030" stroke={OUT} strokeWidth={4} />)}
      <rect x={-310} y={-640} width={620} height={330} rx={20} fill="#1E3A2E" stroke={OUT} strokeWidth={6} />
      <rect x={-292} y={-622} width={584} height={294} rx={12} fill="none" stroke="#F4E9C8" strokeWidth={3} opacity={0.8} />
      {Array.from({length: N}, (_, i) => (
        <circle key={i} cx={-270 + (i * 540) / (N - 1)} cy={-640} r={9} fill={i / (N - 1) <= lit ? '#FFE27A' : '#3A3A44'} stroke={OUT} strokeWidth={2} />
      ))}
      <text x={0} y={-536} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={54} letterSpacing={1} fill="#FFFFFF">NEUROPLASTICITY</text>
      <rect x={-200} y={-506} width={400} height={4} rx={2} fill="#F4E9C8" opacity={0.6} />
      <g transform={`translate(0,${-410})`}>
        <rect x={-210} y={-50} width={420} height={84} rx={42} fill={mix('#2A4A3A', '#FFC24A', lit)} stroke={OUT} strokeWidth={4} />
        <text x={-20} y={10} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} letterSpacing={2} fill={lit > 0.5 ? '#1E1A0E' : '#E8ECF4'}>LINK DI BIO</text>
        <g transform={`translate(160,${-8 + bob * 0.5})`}><path d="M 0 -26 L 22 4 L 8 4 L 8 26 L -8 26 L -8 4 L -22 4 Z" fill={lit > 0.5 ? '#1E1A0E' : '#E8ECF4'} /></g>
      </g>
    </g>
  );
};

/* ============ B28 · matahari terbit di balik siluet kota ============ */
export const SunriseKt: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const id = useSid('sun');
  const sy = 140 - cl(k) * 330;
  const blds = [[-470, 150], [-400, 230], [-330, 180], [-260, 300], [-180, 210], [-110, 260], [-40, 170], [30, 340], [110, 220], [180, 280], [250, 190], [320, 250], [390, 170], [460, 210]];
  return (
    <g>
      <defs><clipPath id={`${id}c`}><rect x={-600} y={-700} width={1200} height={700} /></clipPath></defs>
      <g clipPath={`url(#${id}c)`}>
        <g transform={`translate(0,${sy})`}>
          <g transform={`rotate(${t * 0.25})`} opacity={0.5 * cl(k)}>
            {Array.from({length: 14}, (_, i) => <path key={i} d="M -18 -200 L 0 -520 L 18 -200 Z" fill="#FFE7A0" opacity={0.35} transform={`rotate(${(i / 14) * 360})`} />)}
          </g>
          <KtGlow r={360} op={0.7} color="#FFB648" />
          <circle r={150} fill="#FFD46A" />
          <circle r={124} fill="#FFE7A0" />
        </g>
      </g>
      {blds.map(([x, h], i) => (
        <g key={i}>
          <rect x={x - 34} y={-h} width={68} height={h} fill="#2A1E2E" stroke="#1A121C" strokeWidth={2} />
          {Array.from({length: Math.floor(h / 60)}, (_, j) => (
            <rect key={j} x={x - 18 + (j % 2) * 20} y={-h + 20 + j * 56} width={12} height={16} fill="#FFC24A" opacity={(rnd(i * 9 + j) > 0.55 ? 0.8 : 0.12) * (1 - cl(k) * 0.5)} />
          ))}
        </g>
      ))}
    </g>
  );
};
