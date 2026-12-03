// KARTU & MOCKUP per beat (semua BARU) — gaya ref-2 (Card.tsx). Semua bergerak: k = progres animasi beat, t = frame.
import React from 'react';
import {Blur18, HandsetTd} from './HandsetTd';
import {BrowserBar, Card, Checkbox, StampTd} from './Card';
import {TissueBoxTd} from '../components/TidurProps';
import {IconBed} from '../illustrations/hookIll';
import {GlowTd, Label, cl, lin, rnd, sm} from '../illustrations/common';

const INK = '#1A1E2A', MUTE = '#7C8496';

/* ================= FASE 1 ================= */
// B10: perbandingan TIDUR ALAMI vs TIDUR PAKSA, kanan dicap merah (stamp 0..1)
export const CompareSleepCard: React.FC<{t: number; stamp?: number}> = ({t, stamp = 0}) => {
  const wave = (x0: number, broken: boolean) => Array.from({length: 33}).map((_, i) => {
    const x = x0 + i * 7.5, u = i / 32;
    const y = broken ? (Math.sin(i * 1.9 + t * 0.2) * 26 * (i % 5 === 0 ? 1.8 : 1) + (i % 7 === 3 ? -40 : 0)) : Math.sin(u * Math.PI * 3 + t * 0.06) * 22;
    return `${x},${y}`;
  }).join(' ');
  return (
    <Card w={680} h={440} t={t} tilt={-2.5} label="PERBANDINGAN · POLA TIDUR">
      <line x1={0} y1={-190} x2={0} y2={160} stroke="#E2DDD2" strokeWidth={3} />
      <Label x={-170} y={-160} text="TIDUR ALAMI" size={30} fill="#1F7A6A" ls={0.06} />
      <Label x={170} y={-160} text="TIDUR PAKSA" size={30} fill="#B8263A" ls={0.06} />
      <g transform="translate(-170,-70)">
        <circle r={44} fill="#20304A" />
        <path d="M 14 -30 A 32 32 0 1 0 14 30 A 24 24 0 1 1 14 -30 Z" fill="#FFE7A6" />
      </g>
      <g transform="translate(170,-70)">
        <circle r={44} fill="#3A1E26" />
        <path d="M -12 -22 l -8 22 l 14 0 l -8 24 l 24 -32 l -14 0 l 8 -14 Z" fill="#FF6A7A" />
      </g>
      <g transform="translate(0,60)">
        <polyline points={wave(-290, false)} fill="none" stroke="#1F9E8A" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={wave(50, true)} fill="none" stroke="#C62F3E" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Label x={-170} y={140} text="gelombang tenang" size={20} fill={MUTE} ls={0.02} weight={600} />
      <Label x={170} y={140} text="gelombang patah" size={20} fill={MUTE} ls={0.02} weight={600} />
      <g transform="translate(196,96)"><StampTd text="PAKSA" k={stamp} r={70} /></g>
    </Card>
  );
};

// B13: mockup layar pengaturan HP: toggle DEEP SLEEP terkunci gembok (k 0 = terkunci, 1 = terbuka)
export const SleepToggleMockup: React.FC<{t: number; k?: number}> = ({t, k = 0}) => (
  <g transform={`rotate(${-3 + Math.sin(t * 0.03) * 0.6}) translate(0,${Math.sin(t * 0.05) * 6})`}>
    <HandsetTd t={t} w={300} h={600} mode="toggle" k={k} glow={0.8} />
  </g>
);

// B14: kartu instruksi CARA TIDUR: 1 buka 18+ → 2 tisu → 3 tidur, panah nyala berurutan (k 0..1), toggle DEEP SLEEP terbuka di akhir
export const HowToSleepCard: React.FC<{t: number; k?: number}> = ({t, k = 0}) => {
  const step = k * 3.4;
  const row = (i: number, label: string, icon: React.ReactNode) => {
    const on = cl(step - i);
    return (
      <g key={i} transform={`translate(0,${-140 + i * 130})`}>
        <rect x={-270} y={-52} width={540} height={104} rx={14} fill={on > 0.5 ? '#FFF6DE' : '#EFEBE3'} stroke={on > 0.5 ? '#FFB648' : '#E2DDD2'} strokeWidth={3} />
        <circle cx={-220} cy={0} r={28} fill={on > 0.5 ? '#FFB648' : '#C9C3B6'} />
        <Label x={-220} y={11} text={`${i + 1}`} size={30} fill="#FFFFFF" ls={0} />
        <g transform="translate(-120,0)">{icon}</g>
        <Label x={-40} y={12} text={label} size={34} fill={INK} ls={0.02} anchor="start" />
        {i < 2 && (
          <g transform="translate(160,66)" opacity={0.3 + 0.7 * cl(step - i - 0.6)}>
            <GlowTd r={6} op={cl(step - i - 0.6)}><path d="M 0 -18 L 0 14 M -12 2 L 0 16 L 12 2" stroke="#FFB648" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></GlowTd>
          </g>
        )}
      </g>
    );
  };
  return (
    <Card w={600} h={600} t={t} tilt={2} tape label="KARTU INSTRUKSI">
      <Label y={-232} text="CARA TIDUR" size={42} fill={INK} ls={0.1} />
      {row(0, 'Buka 18+', <g><rect x={-38} y={-32} width={76} height={64} rx={6} fill="#15171D" /><Blur18 w={70} h={58} t={t} badge={0.6} /></g>)}
      {row(1, 'Tisu', <g transform="translate(0,22)"><TissueBoxTd t={t} s={0.42} pull={0.3} /></g>)}
      {row(2, 'Tidur', <IconBed s={0.62} />)}
      <g transform="translate(60,206)">
        <Label x={-60} y={10} text="DEEP SLEEP" size={24} fill={MUTE} ls={0.08} />
        <g transform="translate(110,0)">
          <rect x={-34} y={-18} width={68} height={36} rx={18} fill={step > 3.1 ? '#3FD0C0' : '#C9C3B6'} />
          <circle cx={step > 3.1 ? 16 : -16} cy={0} r={14} fill="#FFFFFF" />
        </g>
      </g>
    </Card>
  );
};

/* ================= FASE 2 ================= */
// B20: clipboard flowchart STRES → PMO → TIDUR dicap POLA
export const ClipboardFlowCard: React.FC<{t: number; stamp?: number; k?: number}> = ({t, stamp = 0, k = 1}) => {
  const box = (y: number, txt: string, col: string, i: number) => (
    <g key={txt} transform={`translate(0,${y})`} opacity={cl(k * 3 - i)}>
      <rect x={-130} y={-40} width={260} height={80} rx={14} fill={col} />
      <Label y={13} text={txt} size={38} fill="#FFFFFF" ls={0.1} />
    </g>
  );
  return (
    <g transform={`rotate(${-3 + Math.sin(t * 0.03) * 0.6}) translate(0,${Math.sin(t * 0.05) * 6})`}>
      <rect x={-262} y={-352} width={524} height={704} rx={24} fill="#000" opacity={0.4} transform="translate(12,24)" />
      <rect x={-262} y={-352} width={524} height={704} rx={24} fill="#8A5A34" />
      <rect x={-232} y={-300} width={464} height={626} rx={6} fill="#F6F3EC" />
      <rect x={-84} y={-376} width={168} height={70} rx={14} fill="#B8BEC8" stroke="#6A707E" strokeWidth={4} />
      <circle cx={0} cy={-356} r={12} fill="#6A707E" />
      <Label y={-246} text="POLA MALAM" size={28} fill={MUTE} ls={0.14} />
      {box(-150, 'STRES', '#C26A2A', 0)}
      {box(20, 'PMO', '#C2407E', 1)}
      {box(190, 'TIDUR', '#3A4A7A', 2)}
      {[-90, 80].map((y, i) => <path key={y} d={`M 0 ${y} l 0 34 M -14 ${y + 20} l 14 16 l 14 -16`} stroke="#5A6170" strokeWidth={6} fill="none" strokeLinecap="round" opacity={cl(k * 3 - i - 0.6)} />)}
      <path d="M 140 190 C 230 190 230 -150 140 -150" stroke="#B8263A" strokeWidth={5} fill="none" strokeDasharray="12 10" opacity={cl(k * 3 - 2.4)} />
      <g transform="translate(150,280)"><StampTd text="POLA" k={stamp} r={58} /></g>
    </g>
  );
};

// B21: kartu labirin dari atas, dinding disobek jadi jalan pintas langsung ke HP 18+ (k 0..1: sobekan + titik meluncur)
const MAZE: Array<[number, number, number, number]> = (() => {
  const out: Array<[number, number, number, number]> = [];
  const N = 8, c = 60;
  for (let i = 0; i <= N; i++) for (let j = 0; j < N; j++) {
    if (rnd(i * 13 + j * 7) > 0.42 || i === 0 || i === N) out.push([-240 + i * c, -240 + j * c, -240 + i * c, -240 + (j + 1) * c]);
    if (rnd(i * 5 + j * 17 + 3) > 0.45 || j === 0) out.push([-240 + j * c, -240 + i * c, -240 + (j + 1) * c, -240 + i * c]);
  }
  return out.filter(([x1, y1, x2, y2]) => !(x1 === -240 && x2 === -240 && y1 === -240) && !(x1 === 240 && x2 === 240 && y1 === 180));
})();
export const MazeShortcutCard: React.FC<{t: number; k?: number}> = ({t, k = 0}) => {
  const tear = sm(lin(k, 0, 0.5)), slide = sm(lin(k, 0.4, 1));
  const tx = -210 + slide * 420, ty = -210 + slide * 420;
  return (
    <Card w={600} h={640} t={t} tilt={-2} label="LABIRIN · JALAN PINTAS">
      <g transform="translate(0,-10)">
        <rect x={-250} y={-250} width={500} height={500} fill="#EFEBE3" />
        {MAZE.map(([x1, y1, x2, y2], i) => {
          const onDiag = Math.abs((x1 + x2) / 2 - (y1 + y2) / 2) < 50;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3A3F4C" strokeWidth={7} strokeLinecap="round" opacity={onDiag ? 1 - tear : 1} />;
        })}
        {/* jalur panjang (putus-putus) yang seharusnya */}
        <path d="M -210 -210 L -210 90 L -90 90 L -90 -90 L 30 -90 L 30 150 L 150 150 L 150 -150 L 210 -150 L 210 210" stroke="#1F9E8A" strokeWidth={5} fill="none" strokeDasharray="10 10" opacity={0.6} />
        {/* sobekan kertas diagonal */}
        {tear > 0 && (
          <g opacity={tear}>
            <path d={`M -230 -200 ${Array.from({length: 12}).map((_, i) => `L ${-200 + i * 38 + (i % 2) * 14} ${-230 + i * 38 - (i % 2) * 14}`).join(' ')} L 230 200 ${Array.from({length: 12}).map((_, i) => `L ${200 - i * 38 - (i % 2) * 14} ${230 - i * 38 + (i % 2) * 14}`).join(' ')} Z`}
              fill="#1A1E2A" transform={`scale(${0.2 + tear * 0.8})`} />
          </g>
        )}
        <circle cx={-210} cy={-210} r={22} fill="#C26A2A" />
        <Label x={-210} y={-246} text="STRES" size={20} fill="#C26A2A" ls={0.08} />
        <g transform="translate(210,210) scale(0.32)"><HandsetTd t={t} w={150} h={290} mode="blur18" glow={1} /></g>
        {slide > 0 && slide < 1 && <GlowTd r={10}><circle cx={tx} cy={ty} r={16} fill="#FFB648" /></GlowTd>}
      </g>
    </Card>
  );
};

// B34: timer hitung mundur 05.00 → 00.00 (k 0..1)
export const TimerCard: React.FC<{t: number; k?: number}> = ({t, k = 0}) => {
  const sec = Math.max(0, Math.round(300 * (1 - k)));
  const mm = String(Math.floor(sec / 60)).padStart(2, '0'), ss = String(sec % 60).padStart(2, '0');
  const done = sec === 0;
  return (
    <Card w={520} h={360} t={t} variant="dark" tilt={2.5} label="TIMER · EFEK SESAAT">
      <circle cx={0} cy={-10} r={130} fill="none" stroke="#2A3248" strokeWidth={16} />
      <circle cx={0} cy={-10} r={130} fill="none" stroke={done ? '#FF5A6A' : '#7CF2D6'} strokeWidth={16} strokeDasharray={817} strokeDashoffset={817 * k} transform="rotate(-90,0,-10)" strokeLinecap="round" />
      <GlowTd r={10} op={done ? 1 : 0.6}><text y={20} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={84} fill={done ? '#FF5A6A' : '#E8ECF4'}>{mm}.{ss}</text></GlowTd>
      <Label y={70} text={done ? 'HABIS' : 'TENANG'} size={22} fill={done ? '#FF5A6A' : '#7CF2D6'} ls={0.2} op={done ? 0.6 + 0.4 * Math.sin(t * 0.6) : 1} />
    </Card>
  );
};

// B35: notifikasi bertumpuk (n = jumlah yang sudah muncul, boleh pecahan)
const NOTIFS: Array<[string, string, string, string]> = [
  ['PLN', 'Tagihan listrik jatuh tempo', 'Rp 487.500 · hari ini', '#FFB648'],
  ['Email', 'DEADLINE laporan besok 09.00', 'dari: kantor', '#6FB4FF'],
  ['Bos', 'Revisi malam ini ya, urgent', 'baru saja', '#3A6FD8'],
  ['Leasing', 'Cicilan motor bulan ini', 'Rp 1.250.000', '#C62F3E'],
  ['Bank', 'Tagihan kartu kredit', 'minimum Rp 900.000', '#FF8FBE'],
  ['Email', 'Pengingat: rapat 08.00', 'dari: tim', '#6FB4FF'],
];
export const NotifStack: React.FC<{t: number; n?: number}> = ({t, n = 6}) => (
  <g>
    {NOTIFS.map(([app, title, sub, col], i) => {
      const a = cl(n - i);
      if (a <= 0) return null;
      const y = -250 + i * 104 + (1 - a) * -40;
      return (
        <g key={i} transform={`translate(${(rnd(i) - 0.5) * 30},${y + Math.sin(t * 0.05 + i) * 3}) rotate(${(rnd(i + 2) - 0.5) * 5}) scale(${0.9 + 0.1 * a})`} opacity={a}>
          <rect x={-300} y={-44} width={600} height={92} rx={22} fill="#000" opacity={0.35} transform="translate(6,12)" />
          <rect x={-300} y={-44} width={600} height={92} rx={22} fill="#1E2434" opacity={0.96} stroke="#2E3850" strokeWidth={2} />
          <rect x={-280} y={-26} width={56} height={56} rx={14} fill={col} />
          <Label x={-252} y={12} text={app[0]} size={30} fill="#FFFFFF" ls={0} />
          <Label x={-204} y={-8} text={title} size={24} fill="#F2F4F8" ls={0} anchor="start" />
          <Label x={-204} y={24} text={`${app} · ${sub}`} size={18} fill="#8A90A0" ls={0} anchor="start" weight={600} />
          <Label x={282} y={-10} text="baru" size={16} fill="#8A90A0" ls={0} anchor="end" weight={600} />
        </g>
      );
    })}
  </g>
);

// B37: checklist RUTINITAS MALAM dicentang otomatis satu-satu (k 0..1)
export const RoutineChecklistCard: React.FC<{t: number; k?: number}> = ({t, k = 0}) => {
  const rows: Array<[string, React.ReactNode | null]> = [['Buka 18+', <g key="b"><rect x={-34} y={-26} width={68} height={52} rx={6} fill="#15171D" /><Blur18 w={62} h={46} t={t} badge={0.55} /></g>], ['Coli', null], ['Tidur', <IconBed key="bd" s={0.5} />]];
  return (
    <Card w={560} h={560} t={t} tilt={-2} tape label="RUTINITAS · OTOMATIS">
      <Label y={-196} text="RUTINITAS MALAM" size={36} fill={INK} ls={0.1} />
      <line x1={-220} y1={-170} x2={220} y2={-170} stroke="#C9C3B6" strokeWidth={3} />
      {rows.map(([txt, icon], i) => (
        <g key={txt} transform={`translate(0,${-90 + i * 120})`}>
          <Checkbox x={-200} y={0} on={cl(k * 3.2 - i)} s={46} />
          <Label x={-150} y={14} text={txt} size={40} fill={INK} ls={0.02} anchor="start" />
          {icon && <g transform="translate(160,0)">{icon}</g>}
          <line x1={-230} y1={50} x2={230} y2={50} stroke="#E2DDD2" strokeWidth={2} />
        </g>
      ))}
    </Card>
  );
};

/* ================= FASE 3 ================= */
// bar vertikal GAIRAH (value 0..1)
export const ArousalBar: React.FC<{t: number; value: number; h?: number; label?: string; color?: string}> = ({t, value, h = 360, label = 'GAIRAH', color}) => {
  const col = color ?? (value > 0.66 ? '#FF5FA2' : value > 0.33 ? '#FFB648' : '#8A90A0');
  return (
    <g>
      <rect x={-40} y={-h / 2} width={80} height={h} rx={20} fill="#131824" stroke="#2E3850" strokeWidth={3} />
      <GlowTd r={10} op={0.7}><rect x={-30} y={h / 2 - 10 - (h - 20) * value} width={60} height={(h - 20) * value} rx={14} fill={col} /></GlowTd>
      {[0.25, 0.5, 0.75].map((v) => <line key={v} x1={-40} y1={h / 2 - h * v} x2={-26} y2={h / 2 - h * v} stroke="#5A6170" strokeWidth={3} />)}
      <Label y={h / 2 + 44} text={label} size={22} fill="#C9CED8" ls={0.14} />
      <Label y={h / 2 - 20 - (h - 20) * value - 14 + Math.sin(t * 0.2) * 2} text={`${Math.round(value * 100)}`} size={26} fill={col} ls={0} />
    </g>
  );
};

// B39: thumbnail blur yang SAMA muncul 3x (1x/2x/3x) makin pucat, bar GAIRAH turun (k 0..1)
export const RepeatThumbCards: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const n = Math.min(3, Math.floor(k * 3) + 1);
  const val = [0.85, 0.55, 0.25][n - 1] + (1 - cl(k * 3 - (n - 1))) * 0.1;
  return (
    <g>
      {[0, 1, 2].map((i) => i < n && (
        <g key={i} transform={`translate(${-170 + i * 70},${-110 + i * 80}) rotate(${-6 + i * 5})`}>
          <Card w={300} h={210} t={t + i * 20} variant="dark" float={0.6}>
            <Blur18 w={300} h={210} t={t} seed={5} />
            <rect x={-150} y={-105} width={300} height={210} fill="#6A707E" opacity={i * 0.32} />
            <rect x={-140} y={50} width={70} height={44} rx={10} fill="#0B0F17" opacity={0.85} />
            <Label x={-105} y={82} text={`${i + 1}x`} size={28} fill="#FFFFFF" ls={0} />
          </Card>
        </g>
      ))}
      <g transform="translate(330,0)"><ArousalBar t={t} value={val} /></g>
    </g>
  );
};

// B40: thumbnail blur BARU + badge "BARU", bar GAIRAH melonjak (k 0..1)
export const NewThumbCard: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const pop = sm(lin(k, 0, 0.35));
  return (
    <g>
      <g transform={`translate(-80,0) scale(${0.6 + pop * 0.4}) rotate(${3 - pop * 3})`} opacity={pop}>
        <Card w={420} h={290} t={t} variant="dark" float={0.6}>
          <Blur18 w={420} h={290} t={t} seed={11} />
        </Card>
        <g transform={`translate(-150,-150) rotate(-12) scale(${1 + 0.08 * Math.sin(t * 0.35)})`}>
          <GlowTd r={10}><rect x={-70} y={-30} width={140} height={60} rx={30} fill="#FFE066" /></GlowTd>
          <Label y={11} text="BARU" size={32} fill={INK} ls={0.1} />
        </g>
      </g>
      <g transform="translate(300,0)"><ArousalBar t={t} value={0.25 + 0.7 * sm(lin(k, 0.3, 0.7))} /></g>
    </g>
  );
};

// B41: kolom pencarian diketik ulang terus, kaca pembesar muter, hasil blur
const QUERIES = ['konten baru', 'yang lebih baru', 'baru lagi', 'terbaru'];
export const SearchCard: React.FC<{t: number}> = ({t}) => {
  const cyc = 54, qi = Math.floor(t / cyc) % QUERIES.length, ph = (t % cyc) / cyc;
  const q = QUERIES[qi];
  const typed = ph < 0.6 ? q.slice(0, Math.ceil((ph / 0.6) * q.length)) : ph < 0.8 ? q : q.slice(0, Math.floor((1 - (ph - 0.8) / 0.2) * q.length));
  return (
    <Card w={640} h={520} t={t} variant="paper" tilt={-1.5} label="SIMULASI · PENCARIAN">
      <BrowserBar w={640} top={-260} url="cari · ••••.com" />
      <rect x={-270} y={-170} width={540} height={70} rx={35} fill="#FFFFFF" stroke="#3FD0C0" strokeWidth={4} />
      <g transform={`translate(-228,-135) rotate(${t * 9})`}><circle cx={-4} cy={-4} r={14} fill="none" stroke="#2A2E38" strokeWidth={5} /><line x1={6} y1={6} x2={16} y2={16} stroke="#2A2E38" strokeWidth={5} strokeLinecap="round" /></g>
      <text x={-190} y={-124} fontFamily="Poppins" fontWeight={600} fontSize={30} fill={INK}>{typed}{Math.floor(t / 8) % 2 ? '|' : ''}</text>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0,${-30 + i * 92})`} opacity={0.4 + 0.6 * ((ph * 3 + i) % 1)}>
          <g transform="translate(-200,0)"><Blur18 w={120} h={76} t={t} seed={qi * 3 + i + 1} badge={0} bar={false} /></g>
          <rect x={-120} y={-24} width={300} height={16} rx={8} fill="#C9CED8" />
          <rect x={-120} y={6} width={200} height={14} rx={7} fill="#E2DDD2" />
        </g>
      ))}
    </Card>
  );
};

// B42: daftar PUTAR BERIKUTNYA (autoplay) tak berujung — baris thumbnail blur terus bertambah (scroll = t)
export const AutoplayQueueCard: React.FC<{t: number}> = ({t}) => {
  const H = 880, rowH = 130, off = (t * 2.2) % rowH;
  return (
    <Card w={560} h={H} t={t} variant="dark" tilt={2} label="AUTOPLAY · TANPA UJUNG">
      {Array.from({length: 8}).map((_, i) => {
        const y = -H / 2 + 140 + i * rowH - off;
        const idx = i + Math.floor((t * 2.2) / rowH);
        return (
          <g key={i} transform={`translate(0,${y})`}>
            <g transform="translate(-150,0)"><Blur18 w={180} h={110} t={t} seed={idx * 1.7 + 2} badge={0.5} bar={false} /></g>
            <rect x={-40} y={-30} width={260} height={18} rx={9} fill="#5A6170" />
            <rect x={-40} y={4} width={170} height={14} rx={7} fill="#3A4152" />
            <Label x={-40} y={46} text={`${(idx % 9) + 3}:${String((idx * 17) % 60).padStart(2, '0')}`} size={16} fill="#8A90A0" ls={0} anchor="start" weight={600} />
          </g>
        );
      })}
      <rect x={-280} y={-H / 2} width={560} height={90} fill="#1E2536" />
      <Label x={-250} y={-H / 2 + 56} text="PUTAR BERIKUTNYA" size={28} fill="#F2F4F8" ls={0.08} anchor="start" />
      <g transform={`translate(200,${-H / 2 + 46})`}>
        <rect x={-46} y={-22} width={92} height={44} rx={22} fill="#C62F3E" />
        <Label y={9} text={`∞ ${12 + Math.floor(t / 20)}`} size={22} fill="#FFFFFF" ls={0} />
      </g>
      <rect x={-280} y={H / 2 - 120} width={560} height={120} fill="#131824" opacity={0.7} />
    </Card>
  );
};

// B43: tab browser berlipat (n tab, boleh pecahan)
export const BrowserTabsCard: React.FC<{t: number; n?: number}> = ({t, n = 12}) => {
  const N = Math.max(1, Math.floor(n)), W = 680, tw = Math.max(46, Math.min(170, (W - 40) / N));
  return (
    <Card w={W} h={420} t={t} variant="dark" tilt={-2} label="TAB · TERUS NAMBAH">
      <rect x={-W / 2} y={-210} width={W} height={60} fill="#0E121C" />
      {Array.from({length: N}).map((_, i) => {
        const a = i === N - 1 ? cl(n - Math.floor(n) + 0.3) : 1;
        return (
          <g key={i} transform={`translate(${-W / 2 + 20 + i * tw},-196)`} opacity={a}>
            <path d={`M 0 46 L 8 4 Q 10 0 16 0 L ${tw - 16} 0 Q ${tw - 10} 0 ${tw - 8} 4 L ${tw} 46 Z`} fill={i === N - 1 ? '#1E2536' : '#161B28'} stroke="#2E3850" strokeWidth={1.5} />
            <circle cx={20} cy={22} r={8} fill="#FF5FA2" />
            {tw > 90 && <rect x={34} y={17} width={tw - 70} height={10} rx={5} fill="#5A6170" />}
          </g>
        );
      })}
      <BrowserBar w={W} top={-150} url="••••.com/baru" dark />
      <g transform="translate(0,60)"><Blur18 w={W - 80} h={230} t={t} seed={N + 3} /></g>
    </Card>
  );
};

// B44: bar MELATONIN ditahan rendah (penjepit), berkedip "TERTAHAN"
export const MelatoninBar: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const v = 0.22 + 0.04 * Math.sin(t * 0.4);
  return (
    <Card w={560} h={250} t={t} variant="dark" tilt={-2} label="HORMON TIDUR">
      <g transform="translate(0,-22)">
      <Label x={-250} y={-36} text="MELATONIN" size={28} fill="#E8ECF4" ls={0.12} anchor="start" />
      <Label x={250} y={-36} text="TERTAHAN" size={22} fill="#6FB4FF" ls={0.12} anchor="end" op={0.5 + 0.5 * Math.sin(t * 0.3)} />
      <rect x={-250} y={0} width={500} height={44} rx={22} fill="#0B0F17" stroke="#2E3850" strokeWidth={2} />
      <GlowTd r={8}><rect x={-246} y={4} width={492 * v} height={36} rx={18} fill="#B98BFF" /></GlowTd>
      <rect x={-250 + 500 * 0.62} y={-6} width={10} height={56} rx={4} fill="#5A6170" opacity={0.6} />
      <g transform={`translate(${-246 + 492 * v + 22},22)`} opacity={k}>
        <rect x={-14} y={-38} width={28} height={76} rx={6} fill="#6FB4FF" />
        <rect x={-6} y={-30} width={12} height={60} rx={4} fill="#DCEBFF" opacity={0.6} />
      </g>
      </g>
    </Card>
  );
};

// B46: timeline tidur 8 JAM digunting jadi 3 JAM (cut 0..1: potongan kanan jatuh)
export const SleepTimelineCard: React.FC<{t: number; cut?: number}> = ({t, cut = 0}) => {
  const fall = sm(lin(cut, 0.25, 1));
  const W = 560, x0 = -280, cx = x0 + (W * 3) / 8;
  const hours = cut > 0.25 ? 3 : 8;
  return (
    <Card w={680} h={360} t={t} variant="paper" tilt={1.5} label="TIMELINE · TIDUR">
      <Label y={-110} text={`${hours} JAM`} size={64} fill={cut > 0.25 ? '#C62F3E' : '#1F7A6A'} ls={0.06} />
      <g transform="translate(0,20)">
        <rect x={x0} y={-30} width={(W * 3) / 8} height={60} rx={12} fill="#3A4A7A" />
        <g transform={`translate(${fall * 30},${fall * 220}) rotate(${fall * 18},${cx},0)`} opacity={1 - fall * 0.5}>
          <rect x={cx} y={-30} width={(W * 5) / 8} height={60} rx={12} fill={cut > 0.25 ? '#8A90A0' : '#3A4A7A'} />
          {Array.from({length: 5}).map((_, i) => <line key={i} x1={cx + 20 + i * 66} y1={-30} x2={cx + 20 + i * 66} y2={30} stroke="#FFFFFF" strokeWidth={2} opacity={0.25} />)}
        </g>
        {cut > 0.1 && <path d={`M ${cx} -46 l -6 12 l 10 10 l -8 12 l 8 12 l -6 12 l 6 12`} stroke="#C62F3E" strokeWidth={4} fill="none" strokeDasharray="6 6" />}
        {['22.00', '01.00', '06.00'].map((s, i) => <Label key={s} x={[x0, cx, x0 + W][i]} y={64} text={s} size={20} fill={MUTE} ls={0} weight={600} />)}
        <Label x={cx - 60} y={-46} text="nyari bacol" size={18} fill="#C62F3E" ls={0.02} weight={600} op={cut > 0.25 ? 1 : 0} />
      </g>
    </Card>
  );
};

// B48: dua bar KEMARIN vs MALAM INI (k 0..1 = naik)
export const TwoNightBars: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const a = sm(lin(k, 0, 0.5)) * 0.42, b = sm(lin(k, 0.3, 1)) * 0.95;
  const bar = (x: number, v: number, label: string, col: string) => (
    <g transform={`translate(${x},0)`}>
      <rect x={-70} y={-260} width={140} height={440} rx={18} fill="#0E121C" />
      <GlowTd r={12} op={0.7}><rect x={-60} y={170 - 420 * v} width={120} height={420 * v} rx={14} fill={col} /></GlowTd>
      <Label y={210 + 22} text={label} size={26} fill="#E8ECF4" ls={0.1} />
      <Label y={160 - 420 * v} text={`${Math.round(v * 100)}%`} size={30} fill={col} ls={0} />
    </g>
  );
  return (
    <Card w={560} h={640} t={t} variant="dark" tilt={-1.5} label="KEBUTUHAN PMO">
      <g transform="translate(0,-20)">
        {bar(-130, a, 'KEMARIN', '#8A90A0')}
        {bar(130, b, 'MALAM INI', '#FF5FA2')}
      </g>
    </Card>
  );
};
