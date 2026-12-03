// Ilustrasi BARU video promo "Stop PMO" (non-kartu). Semua bergerak: k = progres beat, t = frame. Glow/halo ala ref-1 dipasang di scene.
import React from 'react';
import {useSid} from '../components/Phone';
import {PhonePromo} from '../assets/PhonePromo';
import {TimeLockBox, WallOutlet} from '../components/PromoProps';
import {GlowTd, Label, lin, rnd, sm} from './common';

/* ---------- 1. CLOSE-UP COLOKAN DICABUT: stop kontak besar, kepala charger keluar, HP 18+ mati (layar menyusut jadi garis) ---------- */
export const UnplugCloseUp: React.FC<{t: number; k: number}> = ({t, k}) => {
  const pull = sm(lin(k, 0, 0.4)), dead = lin(k, 0.35, 0.65);
  const px = 60 + pull * 150;
  return (
    <g>
      <rect x={-330} y={-260} width={660} height={520} rx={12} fill="#2A2420" />
      {Array.from({length: 7}).map((_, i) => <line key={i} x1={-330 + i * 110} y1={-260} x2={-330 + i * 110} y2={260} stroke="#000" strokeWidth={3} opacity={0.15} />)}
      <rect x={-330} y={190} width={660} height={70} fill="#4A382A" />
      <g transform="translate(-20,-40) scale(2.2)"><WallOutlet /></g>
      {/* kabel dari colokan ke HP (kendur saat tercabut) */}
      <path d={`M ${px + 40} -40 C ${px + 140} ${-40 + pull * 90} 220 160 200 120`} stroke="#F4F4F2" strokeWidth={9} fill="none" strokeLinecap="round" />
      <g transform={`translate(${px},-40) rotate(${pull * 10})`}>
        <rect x={-40} y={-34} width={80} height={68} rx={14} fill="#F4F4F2" stroke="#C9CED8" strokeWidth={3} />
        {[-14, 14].map((dy) => <rect key={dy} x={-64} y={dy - 5} width={28} height={10} rx={3} fill="#B8BEC8" opacity={pull > 0.05 ? 1 : 0} />)}
        <rect x={-10} y={-24} width={20} height={6} rx={3} fill="#3FD67A" opacity={1 - dead} />
      </g>
      {pull > 0.02 && pull < 0.5 && [0, 1, 2, 3].map((i) => <circle key={i} cx={-20 + (rnd(i) - 0.5) * 50 + pull * 60} cy={-40 + (rnd(i + 3) - 0.5) * 60} r={3} fill="#E8E2D6" opacity={1 - pull * 2} />)}
      {/* HP: 18+ -> layar menyusut jadi garis -> hitam */}
      <g transform="translate(200,130) rotate(-12)">
        <PhonePromo t={t} w={120} h={250} mode={dead < 1 ? 'adult' : 'off'} glow={1 - dead} />
        {dead > 0 && dead < 1 && (
          <g>
            <rect x={-54} y={-119} width={108} height={238} rx={18} fill="#000" opacity={Math.min(1, dead * 1.6)} />
            <rect x={-50} y={-2 * (1 - dead)} width={100} height={4 * (1 - dead) + 1} fill="#FFFFFF" opacity={1 - dead} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---------- 2. KOTAK PENGUNCI BERWAKTU besar (k: 0-0,45 HP masuk, 0,45-0,7 tutup menutup + klik, >0,7 timer jalan) ---------- */
export const TimeLockScene: React.FC<{t: number; k: number}> = ({t, k}) => {
  const drop = sm(lin(k, 0, 0.4)), lid = sm(lin(k, 0.42, 0.68)), run = Math.max(0, k - 0.7);
  return (
    <g>
      {drop < 1 && <g transform={`translate(0,${-260 + drop * 190}) rotate(${90 - drop * 0})`}><PhonePromo t={t} w={70} h={146} mode="off" /></g>}
      <g transform="scale(1.9)"><TimeLockBox t={t} lid={lid} secs={7200 - Math.floor(run * 400)} phone={drop >= 1} /></g>
      {lid > 0.98 && <circle cx={175} cy={11} r={40 + 10 * Math.sin(t * 0.3)} fill="#3FD67A" opacity={0.15} />}
    </g>
  );
};

/* ---------- 3. CERMIN WASTAFEL: bingkai bulat-panjang + lampu LED, embun hilang dari tengah (fog), isi pantulan = children ---------- */
export const BathMirror: React.FC<{t: number; fog?: number; w?: number; h?: number; children?: React.ReactNode}> = ({t, fog = 0, w = 520, h = 640, children}) => {
  const id = useSid('mr');
  return (
    <g>
      <defs>
        <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.45} /></clipPath>
        <radialGradient id={`${id}f`} cx="0.5" cy="0.45" r="0.6"><stop offset={0.3 * (1 - fog)} stopColor="#E8F2F6" stopOpacity={0} /><stop offset="1" stopColor="#E8F2F6" stopOpacity={0.85 * fog + 0.1} /></radialGradient>
      </defs>
      <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={w * 0.5} fill="#C9A86A" />
      <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + 20} rx={w * 0.47} fill="#FFF4D8" opacity={0.85 + 0.1 * Math.sin(t * 0.2)} />
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#3A5462" />
        <rect x={-w / 2} y={h * 0.15} width={w} height={h * 0.35} fill="#5A7A88" />
        {children}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}f)`} />
        <path d={`M ${-w * 0.35} ${-h * 0.3} L ${-w * 0.1} ${-h * 0.5}`} stroke="#FFFFFF" strokeWidth={w * 0.06} opacity={0.15} />
        {Array.from({length: 10}).map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * w * 0.9} cy={(rnd(i + 5) - 0.5) * h * 0.9 + ((t * 0.4 + i * 20) % 30)} r={3 + rnd(i + 9) * 3} fill="#FFFFFF" opacity={0.25 * fog} />)}
      </g>
    </g>
  );
};

/* ---------- 4. CAHAYA PAGI: matahari + sinar berputar pelan + lens flare diagonal + debu cahaya (k = intensitas) ---------- */
export const MorningFlare: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (
  <g opacity={k}>
    <circle r={260} fill="#FFE7A6" opacity={0.18} />
    <g transform={`rotate(${t * 0.15})`}>
      {Array.from({length: 12}).map((_, i) => <path key={i} d="M -14 -60 L 14 -60 L 4 -420 L -4 -420 Z" fill="#FFF4D0" opacity={0.25} transform={`rotate(${i * 30})`} />)}
    </g>
    <GlowTd r={30} op={0.9}><circle r={90} fill="#FFF8E6" /></GlowTd>
    {[[180, 140, 34, '#FFD27A'], [300, 230, 18, '#9FD0FF'], [420, 320, 46, '#FFB648'], [520, 400, 12, '#FFFFFF']].map(([x, y, r, c], i) => (
      <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} opacity={0.22 + 0.08 * Math.sin(t * 0.1 + i)} />
    ))}
    {Array.from({length: 14}).map((_, i) => {
      const ph = ((t * 0.5 + i * 23) % 120) / 120;
      return <circle key={`d${i}`} cx={-250 + rnd(i) * 500} cy={200 - ph * 400} r={2 + rnd(i + 2) * 2.5} fill="#FFFFFF" opacity={Math.sin(ph * Math.PI) * 0.7} />;
    })}
  </g>
);

/* ---------- 5. PAPAN RENCANA HARIAN (habit tracker 4 minggu x 7 hari, kotak dicentang sampai k) ---------- */
export const DayPlanBoard: React.FC<{t: number; k: number}> = ({t, k}) => {
  const n = Math.floor(k * 28 + 0.0001);
  return (
    <g transform={`rotate(${-2 + Math.sin(t * 0.03) * 0.5})`}>
      <rect x={-250} y={-200} width={500} height={400} rx={14} fill="#F7F5F0" stroke="#5A6170" strokeWidth={10} />
      <Label y={-150} text="RENCANA HARIAN" size={30} fill="#1A1E2A" ls={0.1} />
      {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((d, i) => <Label key={i} x={-180 + i * 60} y={-100} text={d} size={20} fill="#7C8496" ls={0} />)}
      {Array.from({length: 28}).map((_, i) => {
        const c = i % 7, r = Math.floor(i / 7), on = i < n, now = i === n;
        return (
          <g key={i} transform={`translate(${-180 + c * 60},${-60 + r * 62})`}>
            <rect x={-22} y={-22} width={44} height={44} rx={8} fill={on ? '#3FD67A' : '#FFFFFF'} stroke={now ? '#FFB648' : '#C9C3B6'} strokeWidth={now ? 4 : 2} />
            {on && <path d="M -11 0 L -3 9 L 12 -10" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        );
      })}
      <rect x={-40} y={-214} width={80} height={22} rx={6} fill="#5A6170" />
    </g>
  );
};

/* ---------- 6. STOPWATCH (run 0/1: jarum berputar; klik tombol di awal) ---------- */
export const StopwatchTd: React.FC<{t: number; run?: number; t0?: number}> = ({t, run = 1, t0 = 0}) => {
  const sec = Math.max(0, t - t0) / 30 * run;
  return (
    <g>
      <rect x={-18} y={-196} width={36} height={34} rx={8} fill="#5A6170" />
      <rect x={-30} y={-212} width={60} height={22} rx={8} fill={run > 0 && t - t0 < 8 ? '#FFB648' : '#8A90A0'} transform={`translate(0,${run > 0 && t - t0 < 6 ? 6 : 0})`} />
      <g transform="rotate(38)"><rect x={-12} y={-186} width={24} height={20} rx={6} fill="#8A90A0" /></g>
      <circle r={168} fill="#2A2E38" />
      <circle r={150} fill="#F7F5F0" />
      {Array.from({length: 60}).map((_, i) => <rect key={i} x={-2} y={-142} width={4} height={i % 5 ? 10 : 22} fill="#2A2E38" transform={`rotate(${i * 6})`} />)}
      <circle cx={0} cy={56} r={34} fill="#E8E2D6" />
      <rect x={-2} y={30} width={4} height={26} fill="#C62F3E" transform={`rotate(${sec * 6},0,56)`} />
      <text y={-40} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={30} fill="#1A1E2A">{String(Math.floor(sec / 60)).padStart(2, '0')}:{String(Math.floor(sec % 60)).padStart(2, '0')}</text>
      <rect x={-4} y={-130} width={8} height={140} rx={4} fill="#C62F3E" transform={`rotate(${sec * 6})`} />
      <circle r={12} fill="#C62F3E" />
      <path d="M -100 -96 Q -60 -126 -10 -132" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.4} strokeLinecap="round" />
    </g>
  );
};

/* ---------- 7. GELAS AIR PUTIH: air bergoyang, gelembung naik, embun di kaca, pantulan cahaya lampu ---------- */
export const WaterGlass: React.FC<{t: number}> = ({t}) => {
  const id = useSid('wg');
  const lv = -40 + Math.sin(t * 0.08) * 4;
  return (
    <g>
      <defs><clipPath id={id}><path d="M -90 -170 L 90 -170 L 74 170 Q 74 186 58 186 L -58 186 Q -74 186 -74 170 Z" /></clipPath></defs>
      <ellipse cx={0} cy={196} rx={100} ry={16} fill="#000" opacity={0.25} />
      <g clipPath={`url(#${id})`}>
        <rect x={-100} y={-200} width={200} height={400} fill="#DCEFFF" opacity={0.12} />
        <path d={`M -100 ${lv} Q -40 ${lv - 8 + Math.sin(t * 0.1) * 6} 0 ${lv} T 100 ${lv} L 100 200 L -100 200 Z`} fill="#9FD8FF" opacity={0.45} />
        {Array.from({length: 8}).map((_, i) => {
          const ph = ((t * 0.6 + i * 17) % 70) / 70;
          return <circle key={i} cx={-50 + rnd(i) * 100} cy={170 - ph * (210 + lv)} r={2 + rnd(i + 4) * 3} fill="#FFFFFF" opacity={0.6 * (1 - ph)} />;
        })}
        <rect x={-60} y={-170} width={14} height={340} fill="#FFFFFF" opacity={0.3} />
      </g>
      <path d="M -90 -170 L 90 -170 L 74 170 Q 74 186 58 186 L -58 186 Q -74 186 -74 170 Z" fill="none" stroke="#DCEFFF" strokeWidth={6} opacity={0.85} />
      <ellipse cx={0} cy={-170} rx={90} ry={12} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
      {Array.from({length: 10}).map((_, i) => <circle key={`c${i}`} cx={-70 + rnd(i + 30) * 140} cy={-150 + rnd(i + 40) * 300} r={2.5} fill="#FFFFFF" opacity={0.35} />)}
    </g>
  );
};

/* ---------- 8. BUKU CATATAN SPIRAL + GRAFIK PROGRES (garis naik pelan sesuai k) ---------- */
export const ProgressNotebook: React.FC<{t: number; k: number}> = ({t, k}) => {
  const pts = Array.from({length: 9}).map((_, i) => [-180 + i * 45, 60 - (i * i * 2.4 + i * 6) * k + Math.sin(i * 1.7) * 6 * k]);
  const shown = Math.max(2, Math.ceil(k * 9));
  const d = pts.slice(0, shown).map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');
  const last = pts[shown - 1];
  return (
    <g transform={`rotate(${-3 + Math.sin(t * 0.03) * 0.4})`}>
      <rect x={-270} y={-200} width={540} height={400} rx={10} fill="#FBF8F2" stroke="#C9C3B6" strokeWidth={3} />
      {Array.from({length: 11}).map((_, i) => <line key={i} x1={-250} y1={-150 + i * 32} x2={250} y2={-150 + i * 32} stroke="#BFD4E6" strokeWidth={2} />)}
      <line x1={-200} y1={-200} x2={-200} y2={200} stroke="#F2A0A8" strokeWidth={2} />
      {Array.from({length: 10}).map((_, i) => <circle key={`s${i}`} cx={-230 + i * 51} cy={-200} r={12} fill="none" stroke="#5A6170" strokeWidth={5} />)}
      <Label x={-180} y={-118} text="PROGRES PULIH" size={24} fill="#1A1E2A" ls={0.08} anchor="start" />
      <line x1={-190} y1={110} x2={200} y2={110} stroke="#5A6170" strokeWidth={3} />
      <line x1={-190} y1={110} x2={-190} y2={-90} stroke="#5A6170" strokeWidth={3} />
      <GlowTd r={6} op={0.6}><path d={d} stroke="#1F9E8A" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></GlowTd>
      <circle cx={last[0]} cy={last[1]} r={10 + Math.sin(t * 0.3) * 2} fill="#FFB648" />
      {pts.slice(0, shown).map((p, i) => <circle key={`p${i}`} cx={p[0]} cy={p[1]} r={5} fill="#1F9E8A" />)}
    </g>
  );
};

/* ---------- 9. LAPTOP: folder "RAHASIA" diekstrak, file (dokumen/video/checklist) melompat keluar lalu berjejer rapi (k) ---------- */
export const FileIcon: React.FC<{kind: 'doc' | 'video' | 'check' | 'audio'; s?: number}> = ({kind, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -40 -52 L 22 -52 L 40 -34 L 40 52 L -40 52 Z" fill="#FFFFFF" stroke="#C9CED8" strokeWidth={2} />
    <path d="M 22 -52 L 22 -34 L 40 -34" fill="#E8ECF4" stroke="#C9CED8" strokeWidth={2} />
    {kind === 'doc' && [0, 1, 2, 3].map((i) => <rect key={i} x={-28} y={-30 + i * 16} width={56 - (i % 2) * 18} height={7} rx={3} fill="#8A90A0" />)}
    {kind === 'video' && <g><rect x={-30} y={-26} width={60} height={42} rx={6} fill="#22314F" /><path d="M -8 -16 L 12 -5 L -8 6 Z" fill="#FFFFFF" /></g>}
    {kind === 'check' && [0, 1, 2].map((i) => <g key={i}><rect x={-30} y={-30 + i * 22} width={14} height={14} rx={3} fill="#3FD67A" /><rect x={-10} y={-27 + i * 22} width={36} height={7} rx={3} fill="#8A90A0" /></g>)}
    {kind === 'audio' && <path d="M -26 0 L -16 0 L -10 -18 L -2 18 L 6 -10 L 12 6 L 26 0" stroke="#FF8FBE" strokeWidth={5} fill="none" />}
    <rect x={-40} y={36} width={80} height={16} fill={{doc: '#3A6FD8', video: '#C62F3E', check: '#1F9E8A', audio: '#B24FA8'}[kind]} />
  </g>
);
export const SecretLaptop: React.FC<{t: number; k: number}> = ({t, k}) => {
  const open = sm(lin(k, 0, 0.25));
  const kinds: Array<'doc' | 'video' | 'check' | 'audio'> = ['doc', 'video', 'check', 'audio', 'doc', 'check'];
  return (
    <g>
      <path d="M -330 190 L 330 190 L 370 220 L -370 220 Z" fill="#9AA0AC" />
      <rect x={-310} y={-230} width={620} height={420} rx={18} fill="#1A1E28" />
      <rect x={-290} y={-210} width={580} height={380} rx={8} fill="#12233A" />
      <rect x={-290} y={-210} width={580} height={34} fill="#1E3352" />
      <Label x={-270} y={-186} text="Arsip · RAHASIA.zip" size={18} fill="#9FB4E0" ls={0.02} anchor="start" weight={600} />
      {/* folder diekstrak (ritsleting terbuka) */}
      <g transform={`translate(0,${-30 - open * 20}) scale(${1 + 0.06 * Math.sin(t * 0.2) * (1 - open)})`}>
        <path d="M -110 -70 L -40 -70 L -20 -50 L 110 -50 L 110 70 L -110 70 Z" fill="#E8A83A" />
        <path d={`M -110 ${-30 - open * 40} L 110 ${-30 - open * 40} L 110 70 L -110 70 Z`} fill="#FFC85A" />
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={-8} y={-40 + i * 13} width={16} height={6} fill="#5A4420" opacity={1 - open} />)}
        <Label y={40} text="RAHASIA" size={30} fill="#5A3A10" ls={0.1} />
      </g>
      {/* file melompat keluar -> berjejer rapi di bawah */}
      {kinds.map((kd, i) => {
        const p = sm(lin(k, 0.25 + i * 0.08, 0.5 + i * 0.08));
        if (p <= 0) return null;
        const tx = -225 + i * 90, ty = 120;
        const x = tx * p, y = -40 + (ty + 40) * p - Math.sin(p * Math.PI) * 160;
        return <g key={i} transform={`translate(${x},${y}) rotate(${(1 - p) * (i % 2 ? 40 : -40)})`}><FileIcon kind={kd} s={0.7} /></g>;
      })}
    </g>
  );
};
