// ILUSTRASI BARU video "suami emosian" (non-kartu/mockup). Semua flat vector, origin = tengah objek, selalu bergerak (t = frame),
// k = progres aksi 0..1 (dikendalikan scene). Objek yang dibahas diberi glow/halo oleh scene (Halo, Rise di Lit.tsx).
import React from 'react';
import {cl, lin, rnd, sm} from './common';
import {Censor18} from '../assets/HandsetEm';

const F = 'Poppins';
type IP = {t: number; k?: number};

/* B4 · album foto pernikahan tertutup di meja + jam hitung mundur digital ditempel di sampul (angka merah turun) */
export const AlbumCountdown: React.FC<IP & {secs?: number; hot?: number}> = ({t, secs = 600, hot = 0}) => {
  const s = Math.max(0, Math.floor(secs)), mm = String(Math.floor(s / 60)).padStart(2, '0'), ss = String(s % 60).padStart(2, '0');
  const blink = (t % 30) < 15;
  return (
    <g>
      {/* album (perspektif meja, sedikit miring) */}
      <g transform="skewX(-8)">
        <rect x={-250} y={-150} width={500} height={330} rx={14} fill="#4A2A30" />
        <rect x={-250} y={160} width={500} height={24} rx={8} fill="#F4EEE2" />
        {[0, 1, 2].map((i) => <rect key={i} x={-246} y={166 + i * 6} width={492} height={2} fill="#D8CFC0" />)}
        <rect x={-238} y={-140} width={476} height={308} rx={12} fill="#6E3A44" />
        <rect x={-210} y={-114} width={420} height={256} rx={10} fill="none" stroke="#D9B46A" strokeWidth={4} />
        <text x={0} y={138} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={22} fill="#E8C98A" letterSpacing={4}>OUR WEDDING</text>
        {/* foto kecil pasangan di sampul */}
        <g transform="translate(0,62) scale(0.78)">
          <rect x={-70} y={-60} width={140} height={110} rx={6} fill="#F4EEE2" />
          <rect x={-62} y={-52} width={124} height={86} fill="#C9A7A0" />
          {[-18, 18].map((x, i) => <g key={x}><circle cx={x} cy={-22} r={12} fill="#3A2A2E" /><path d={`M ${x - 18} 34 Q ${x} -8 ${x + 18} 34 Z`} fill={i ? '#FFFFFF' : '#2A2E40'} /></g>)}
        </g>
      </g>
      {/* jam hitung mundur ditempel selotip */}
      <g transform={`translate(10,-62) rotate(-4) scale(${0.86 + hot * 0.035 * Math.sin(t * 0.9)})`}>
        <rect x={-150} y={-62} width={300} height={124} rx={16} fill="#121418" stroke="#2E323A" strokeWidth={6} />
        <rect x={-134} y={-46} width={268} height={92} rx={8} fill="#1A0608" />
        <text y={30} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={800} fontSize={78} fill="#FF2A2A">{mm}<tspan opacity={blink ? 1 : 0.25}>:</tspan>{ss}</text>
        <rect x={-134} y={-46} width={268} height={92} rx={8} fill="#FF2A2A" opacity={0.06 + hot * 0.06 * (blink ? 1 : 0)} />
        {/* kabel ke "bom": dua kabel merah-biru menjuntai ke tepi album */}
        <path d={`M -150 30 C -200 50 -210 110 -180 150`} stroke="#E8343E" strokeWidth={6} fill="none" />
        <path d={`M -150 44 C -230 70 -240 130 -220 170`} stroke="#3F7FD8" strokeWidth={6} fill="none" />
        {[[-170, -70, -20], [140, 52, 18]].map(([x, y, r], i) => <rect key={i} x={x} y={y} width={58} height={24} fill="#F2E6B8" opacity={0.85} transform={`rotate(${r},${x + 29},${y + 12})`} />)}
      </g>
    </g>
  );
};

/* lampu gantung ruang makan (kap kuning) — flicker 0..1 = berkedip */
export const PendantLamp: React.FC<IP & {flicker?: number; len?: number}> = ({t, flicker = 0, len = 260}) => {
  const on = flicker > 0 ? ((rnd(Math.floor(t / 3)) > 0.35 * flicker) ? 1 : 0.15) : 1;
  return (
    <g>
      <line x1={0} y1={-len} x2={0} y2={0} stroke="#2A2420" strokeWidth={4} />
      <path d="M -110 70 L -40 0 L 40 0 L 110 70 Z" fill="#3A2E22" />
      <path d="M -104 70 Q 0 86 104 70" stroke="#C9A06A" strokeWidth={5} fill="none" />
      <ellipse cx={0} cy={72} rx={40} ry={16} fill="#FFE2A0" opacity={on} />
      <path d="M -100 76 L -300 640 L 300 640 L 100 76 Z" fill="#FFD27A" opacity={0.1 * on} />
    </g>
  );
};

/* B12 · seismograf: drum kertas berputar, jarum bergerak liar, kertas penuh coretan merah keluar ke kanan */
export const Seismograph: React.FC<IP> = ({t, k = 1}) => {
  const amp = 20 + 110 * k;
  const trace = Array.from({length: 90}).map((_, i) => {
    const x = -240 + i * 7, tt = t * 0.9 - i * 0.9;
    const a = amp * (0.35 + 0.65 * Math.abs(Math.sin(tt * 0.07))) * (i < 6 ? 1 : 0.92);
    return `${x},${60 + Math.sin(tt * 0.9) * a * 0.6 + Math.sin(tt * 2.3 + 1) * a * 0.4}`;
  }).join(' ');
  const needle = Math.sin(t * 0.9) * amp * 0.6 + Math.sin(t * 2.07 + 1) * amp * 0.4;
  return (
    <g>
      <rect x={-300} y={-150} width={600} height={360} rx={22} fill="#2E3038" />
      <rect x={-284} y={-134} width={568} height={40} rx={10} fill="#3E414C" />
      <text x={-266} y={-106} fontFamily={F} fontWeight={800} fontSize={22} fill="#FF6A5A" letterSpacing={3}>AMIGDALA</text>
      <circle cx={250} cy={-114} r={10} fill="#FF2A2A" opacity={(t % 14) < 7 ? 1 : 0.3} />
      {/* kertas */}
      <rect x={-260} y={-70} width={520} height={260} fill="#F6F2E8" />
      {Array.from({length: 9}).map((_, i) => <line key={i} x1={-260} y1={-50 + i * 28} x2={260} y2={-50 + i * 28} stroke="#D8D0C0" strokeWidth={1.5} />)}
      {Array.from({length: 14}).map((_, i) => <line key={`v${i}`} x1={-260 + ((i * 40 + t * 6.3) % 520)} y1={-70} x2={-260 + ((i * 40 + t * 6.3) % 520)} y2={190} stroke="#E4DCCC" strokeWidth={1.5} />)}
      <polyline points={trace} fill="none" stroke="#D81E2A" strokeWidth={4} strokeLinejoin="round" />
      {/* lengan jarum */}
      <g transform={`translate(-240,${60 + needle})`}>
        <line x1={-80} y1={-needle * 0.7} x2={0} y2={0} stroke="#1E2026" strokeWidth={8} strokeLinecap="round" />
        <circle r={7} fill="#D81E2A" />
      </g>
      <circle cx={-320} cy={60} r={16} fill="#1E2026" />
      {/* kertas keluar menjuntai ke kanan-bawah */}
      <path d={`M 260 160 Q 330 200 ${310 + Math.sin(t * 0.08) * 8} 300 L ${250 + Math.sin(t * 0.08) * 8} 300 Q 270 220 200 190 Z`} fill="#F6F2E8" />
      <path d={`M 220 196 q 20 30 50 60`} stroke="#D81E2A" strokeWidth={3} fill="none" />
    </g>
  );
};

/* B14 · kompor gas: kenop diputar -> api langsung menyembur besar */
export const GasStove: React.FC<IP> = ({t, k = 1}) => {
  const fire = sm(lin(k, 0.15, 0.4));
  const knob = -90 * sm(lin(k, 0, 0.18));
  return (
    <g>
      <rect x={-300} y={20} width={600} height={60} rx={10} fill="#2A2C33" />
      <rect x={-300} y={70} width={600} height={140} rx={8} fill="#3A3C44" />
      {[-150, 150].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={24} rx={110} ry={26} fill="#15161A" />
          {[0, 60, 120].map((r) => <rect key={r} x={x - 100} y={18} width={200} height={10} rx={4} fill="#26272D" transform={`rotate(${r * 0.15},${x},24)`} />)}
          <ellipse cx={x} cy={22} rx={44} ry={12} fill="#2E3038" />
        </g>
      ))}
      {/* api kompor kanan */}
      <g transform="translate(150,14)">
        {Array.from({length: 14}).map((_, i) => {
          const a = (i / 14) * Math.PI * 2, x = Math.cos(a) * 40, h = (40 + 160 * fire) * (0.7 + 0.3 * Math.sin(t * 0.9 + i * 1.7));
          return (
            <g key={i} opacity={0.3 + 0.7 * fire}>
              <path d={`M ${x - 10} 0 Q ${x - 14} ${-h * 0.5} ${x + Math.sin(t * 0.5 + i) * 8} ${-h} Q ${x + 14} ${-h * 0.5} ${x + 10} 0 Z`} fill="#FF8A2A" opacity={0.75} />
              <path d={`M ${x - 5} 0 Q ${x - 6} ${-h * 0.25} ${x} ${-h * 0.4} Q ${x + 6} ${-h * 0.25} ${x + 5} 0 Z`} fill="#4FA8FF" />
            </g>
          );
        })}
        {fire > 0.5 && [0, 1, 2, 3, 4].map((i) => {
          const ph = ((t / 20) + i / 5) % 1;
          return <circle key={i} cx={(rnd(i) - 0.5) * 120} cy={-120 - ph * 160} r={4} fill="#FFD27A" opacity={1 - ph} />;
        })}
      </g>
      {/* kenop */}
      {[-150, 150].map((x, i) => (
        <g key={x} transform={`translate(${x},140) rotate(${i ? knob : 0})`}>
          <circle r={30} fill="#1E2026" /><circle r={24} fill="#C9CED8" />
          <rect x={-5} y={-24} width={10} height={24} rx={4} fill="#1E2026" />
        </g>
      ))}
    </g>
  );
};

/* B19 · vas di rak dinding goyah, jatuh, pecah di lantai (k 0..1); lantai pada y = floor */
export const VaseShelf: React.FC<IP & {floor?: number}> = ({t, k = 1, floor = 420}) => {
  const tip = sm(lin(k, 0, 0.25)), fall = lin(k, 0.25, 0.55), broke = k > 0.55;
  const vy = -40 + fall * fall * (floor - -40 - 40), vr = tip * 24 + fall * 120;
  const ph = lin(k, 0.55, 1);
  return (
    <g>
      <rect x={-200} y={-40} width={300} height={20} rx={4} fill="#6E4830" />
      {[-170, 60].map((x) => <path key={x} d={`M ${x} -20 L ${x} 20 L ${x + 30} -20 Z`} fill="#5A3A26" />)}
      <g transform="translate(-120,-40)"><rect x={-24} y={-70} width={48} height={70} rx={6} fill="#B8C9A8" /><rect x={-18} y={-110} width={36} height={44} rx={4} fill="#E8E0CC" /></g>
      {!broke ? (
        <g transform={`translate(${40 + fall * 30},${vy}) rotate(${vr},0,0)`}>
          <path d="M -30 0 Q -50 -60 -22 -110 L -16 -140 L 16 -140 L 22 -110 Q 50 -60 30 0 Z" fill="#3F8CC8" />
          <path d="M -26 -70 Q 0 -60 26 -70" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7} />
          <path d="M -12 -140 Q -30 -190 -10 -220 M 8 -140 Q 20 -180 40 -200" stroke="#4F9A48" strokeWidth={5} fill="none" />
          <circle cx={-10} cy={-224} r={12} fill="#F07A9A" /><circle cx={40} cy={-204} r={10} fill="#FFD27A" />
        </g>
      ) : (
        <g transform={`translate(70,${floor})`}>
          {Array.from({length: 9}).map((_, i) => {
            const dx = (rnd(i) - 0.5) * 360 * sm(ph), up = Math.sin(Math.min(1, ph * 1.6) * Math.PI) * 80 * rnd(i + 3);
            return <path key={i} d={`M 0 0 l ${26 + rnd(i) * 40} ${-16 - rnd(i + 1) * 30} l ${20 + rnd(i + 2) * 22} ${28} Z`} fill={i % 3 ? '#3F8CC8' : '#FFFFFF'}
              transform={`translate(${dx},${-up}) rotate(${rnd(i) * 360 + ph * 200 * (rnd(i) - 0.5)})`} />;
          })}
          <circle cx={-60 * sm(ph)} cy={-6} r={10} fill="#F07A9A" /><circle cx={70 * sm(ph)} cy={-6} r={9} fill="#FFD27A" />
          {ph < 0.5 && [0, 1, 2, 3, 4, 5].map((i) => <path key={`s${i}`} d={`M ${Math.cos(i) * 40} ${-Math.abs(Math.sin(i)) * 40} l ${Math.cos(i) * 40 * (1 + ph * 2)} ${-Math.abs(Math.sin(i)) * 40 * (1 + ph * 2)}`}
            stroke="#FFE45A" strokeWidth={6} strokeLinecap="round" opacity={1 - ph * 2} />)}
        </g>
      )}
      <line x1={-260} y1={floor} x2={360} y2={floor} stroke="#FFFFFF" strokeWidth={2} opacity={0.08} />
      <rect x={-260} y={floor} width={0} height={0} opacity={t * 0} />
    </g>
  );
};

/* B25 · mesin vending: sekali pencet tombol, HP 18+ (sensor) jatuh ke laci */
export const VendingMachine: React.FC<IP> = ({t, k = 1}) => {
  const press = (t % 45) < 6 ? 1 : 0;
  const cyc = (t % 45) / 45, drop = lin(cyc, 0.12, 0.42);
  return (
    <g>
      <rect x={-220} y={-330} width={440} height={660} rx={22} fill="#C0283A" />
      <rect x={-200} y={-310} width={290} height={470} rx={10} fill="#140A10" />
      <rect x={-200} y={-310} width={290} height={470} rx={10} fill="#FF4F9A" opacity={0.08 + 0.04 * Math.sin(t * 0.2)} />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <g key={`${r}${c}`} transform={`translate(${-152 + c * 96},${-240 + r * 150})`}>
          <rect x={-36} y={-50} width={72} height={100} rx={10} fill="#30343D" />
          <g transform="translate(0,-2)"><Censor18 w={60} h={86} t={t} seed={r * 3 + c} badge={0} /></g>
          <rect x={-40} y={52} width={80} height={8} rx={3} fill="#8A8F9A" />
        </g>
      )))}
      {/* panel tombol */}
      <rect x={106} y={-310} width={96} height={470} rx={10} fill="#2A2C33" />
      <rect x={118} y={-290} width={72} height={44} rx={6} fill="#0E1A12" />
      <text x={154} y={-260} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={800} fontSize={22} fill="#4FFF7A">GRATIS</text>
      {Array.from({length: 6}).map((_, i) => (
        <circle key={i} cx={138 + (i % 2) * 34} cy={-210 + Math.floor(i / 2) * 44} r={13} fill={i === 3 ? '#FF4F9A' : '#4A4E58'} transform={i === 3 && press ? `translate(0,2)` : undefined} />
      ))}
      <g transform="translate(154,-60)">
        <circle r={36} fill="#FF4F9A" opacity={0.25 + 0.2 * Math.sin(t * 0.3)} /><circle r={26} fill="#FF4F9A" transform={press ? 'scale(0.88)' : undefined} />
        <text y={7} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={18} fill="#FFFFFF">1×</text>
      </g>
      {/* laci keluaran + HP yang jatuh */}
      <rect x={-200} y={190} width={290} height={100} rx={10} fill="#0A0B0E" />
      <rect x={-190} y={196} width={270} height={30} rx={6} fill="#2A2C33" />
      <g transform={`translate(-56,${-90 + drop * 330 * drop}) rotate(${drop * 80 * (k > 0 ? 1 : 0)})`} opacity={cyc < 0.1 ? 0 : 1}>
        <rect x={-30} y={-52} width={60} height={104} rx={10} fill="#30343D" /><Censor18 w={52} h={94} t={t} seed={9} badge={0.6} />
      </g>
    </g>
  );
};

/* B27 · AC split di dinding: angka suhu turun ke 16°, hembusan dingin + kristal es kecil */
export const AcUnit: React.FC<IP & {temp?: number}> = ({t, temp = 16}) => (
  <g>
    <rect x={-300} y={-80} width={600} height={170} rx={26} fill="#EEF1F5" />
    <rect x={-300} y={40} width={600} height={50} rx={18} fill="#D6DCE4" />
    {Array.from({length: 7}).map((_, i) => <rect key={i} x={-260} y={52 + i * 5} width={520} height={2} fill="#B8C0CC" />)}
    <path d={`M -270 90 Q 0 ${100 + Math.sin(t * 0.2) * 4} 270 90`} stroke="#B8C0CC" strokeWidth={8} fill="none" />
    <rect x={120} y={-50} width={130} height={60} rx={10} fill="#0E1A26" />
    <text x={185} y={-6} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={800} fontSize={44} fill="#6FD0FF">{Math.round(temp)}°</text>
    <circle cx={100} cy={-20} r={6} fill="#4FB0FF" opacity={(t % 20) < 10 ? 1 : 0.3} />
    {Array.from({length: 7}).map((_, i) => {
      const ph = ((t / 40) + i / 7) % 1;
      return <path key={i} d={`M ${-220 + i * 70} ${110 + ph * 260} q 18 30 0 60 q -18 30 0 60`} stroke="#BFE8FF" strokeWidth={5} fill="none" opacity={(1 - ph) * 0.8} strokeLinecap="round" />;
    })}
    {Array.from({length: 8}).map((_, i) => {
      const ph = ((t / 55) + rnd(i)) % 1, x = -240 + rnd(i + 4) * 480, y = 130 + ph * 300;
      return <g key={`s${i}`} transform={`translate(${x},${y}) rotate(${t * 2 + i * 40})`} opacity={1 - ph}>
        {[0, 60, 120].map((r) => <line key={r} x1={-9} y1={0} x2={9} y2={0} stroke="#E8F8FF" strokeWidth={3} transform={`rotate(${r})`} />)}
      </g>;
    })}
  </g>
);

/* B31 · pintu kamar mandi kaca buram TERKUNCI: siluet suami menunduk ke HP (glow pink) di balik kaca + kipas exhaust berputar */
export const LockedBathroom: React.FC<IP> = ({t}) => (
  <g>
    <rect x={-210} y={-420} width={420} height={840} rx={6} fill="#5A6370" />
    <rect x={-190} y={-400} width={380} height={800} fill="#A9B8C6" />
    {/* siluet di balik kaca (blur via opacity berlapis) */}
    <g opacity={0.55}>
      <ellipse cx={-10} cy={-110 + Math.sin(t * 0.06) * 3} rx={70} ry={78} fill="#2A303A" />
      <path d="M -110 -30 Q -10 -70 90 -30 L 110 300 L -120 300 Z" fill="#2A303A" />
      <ellipse cx={40} cy={-20} rx={70} ry={90} fill="#FF4F9A" opacity={0.35 + 0.15 * Math.sin(t * 0.37)} />
    </g>
    <rect x={-190} y={-400} width={380} height={800} fill="#DDE7EF" opacity={0.45} />
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={-180} y={-380 + i * 90} width={360} height={3} fill="#FFFFFF" opacity={0.3} />)}
    <rect x={150} y={-30} width={22} height={110} rx={10} fill="#3A4250" />
    <g transform="translate(161,110)"><circle r={18} fill="#3A4250" /><circle r={9} fill="#E8343E" /></g>
    <text x={161} y={160} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={18} fill="#E8343E">TERKUNCI</text>
    {/* kipas exhaust di atas pintu */}
    <g transform="translate(0,-520)">
      <rect x={-90} y={-70} width={180} height={140} rx={14} fill="#D6DCE4" />
      <circle r={52} fill="#2A2E36" />
      <g transform={`rotate(${t * 21})`}>{[0, 90, 180, 270].map((r) => <path key={r} d="M 0 0 Q 18 -40 6 -48 Q -14 -38 0 0 Z" fill="#9AA4B2" transform={`rotate(${r})`} />)}</g>
      <circle r={9} fill="#C9CED8" />
      {Array.from({length: 5}).map((_, i) => <rect key={i} x={-88} y={-60 + i * 28} width={176} height={6} fill="#B8C0CC" opacity={0.55} />)}
    </g>
  </g>
);

/* B36 · bar PEMULIHAN terisi cahaya amber + kartu kecil garis saraf yang tersambung satu per satu */
export const RecoveryBar: React.FC<IP> = ({t, k = 1}) => {
  const fill = sm(k);
  const nodes = [[-90, -30], [-30, -60], [30, -20], [90, -50], [-60, 40], [10, 50], [80, 30]];
  const links = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [2, 5], [3, 6]];
  return (
    <g>
      <g transform="translate(0,-90)">
        <text y={-50} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#FFD9A0" letterSpacing={4}>PEMULIHAN</text>
        <rect x={-280} y={-30} width={560} height={60} rx={30} fill="#2A1E12" stroke="#6A4A28" strokeWidth={4} />
        <rect x={-272} y={-22} width={544 * fill} height={44} rx={22} fill="#FFB23F" />
        <rect x={-272} y={-22} width={544 * fill} height={14} rx={7} fill="#FFFFFF" opacity={0.35} />
        {fill > 0.05 && <circle cx={-272 + 544 * fill} cy={0} r={26} fill="#FFE2A0" opacity={0.5 + 0.3 * Math.sin(t * 0.4)} />}
        <text x={0} y={72} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#FFFFFF">{Math.round(fill * 100)}%</text>
      </g>
      <g transform="translate(0,140) rotate(-3)">
        <rect x={-150} y={-100} width={300} height={190} rx={16} fill="#1E1710" stroke="#FFB23F" strokeWidth={3} />
        {links.map(([a, b], i) => {
          const on = lin(fill, i / links.length, (i + 1) / links.length);
          const [x1, y1] = nodes[a], [x2, y2] = nodes[b];
          return <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * on} y2={y1 + (y2 - y1) * on} stroke="#FFB23F" strokeWidth={4} strokeLinecap="round" opacity={0.9} />;
        })}
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9 + (fill > i / 7 ? 2 * Math.sin(t * 0.3 + i) : 0)} fill={fill > i / 7 ? '#FFD27A' : '#4A3A28'} />)}
      </g>
    </g>
  );
};

/* B40 · adu panco (tampak samping): siku di meja, tangan bergenggaman di tengah; NAFSU (merah, kiri) menjatuhkan EMPATI + SETIA (biru, kanan) */
export const ArmWrestle: React.FC<IP> = ({t, k = 1}) => {
  const win = sm(k), jit = Math.sin(t * 1.7) * 4 * (1 - win);
  const ang = ((win * 68 + jit) * Math.PI) / 180, R = 190;
  const P = {x: Math.sin(ang) * R, y: 60 - Math.cos(ang) * R};
  const eR = {x: -130, y: 56}, eB = {x: 130 + win * 10, y: 56};
  return (
    <g>
      <rect x={-340} y={60} width={680} height={36} rx={10} fill="#6E4830" />
      <rect x={-320} y={96} width={40} height={180} fill="#4A3020" /><rect x={280} y={96} width={40} height={180} fill="#4A3020" />
      {/* lengan biru (kanan) */}
      <path d={`M 400 -170 L ${eB.x} ${eB.y} L ${P.x + 20} ${P.y + 6}`} stroke="#3F7FD8" strokeWidth={64} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M 400 -170 L ${eB.x} ${eB.y}`} stroke="#6FA4F0" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.6} transform="translate(0,-14)" />
      <g transform={`translate(${(400 + eB.x) / 2 + 70},${(-170 + eB.y) / 2 - 30})`}>
        <text textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#CFE2FF">EMPATI</text>
        <text y={34} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill="#CFE2FF">+ SETIA</text>
      </g>
      {/* lengan merah (kiri), lebih besar, menang */}
      <path d={`M -400 -170 L ${eR.x} ${eR.y} L ${P.x} ${P.y}`} stroke="#D8283A" strokeWidth={80} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M -400 -170 L ${eR.x} ${eR.y}`} stroke="#FF6A70" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.6} transform="translate(0,-16)" />
      <text x={(-400 + eR.x) / 2 - 70} y={(-170 + eR.y) / 2 - 40} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill="#FF8A8A">NAFSU</text>
      {/* kepalan bergenggaman */}
      <circle cx={P.x + 18} cy={P.y + 4} r={40} fill="#3F7FD8" />
      <circle cx={P.x} cy={P.y} r={52} fill="#C0283A" />
      <path d={`M ${P.x - 30} ${P.y - 26} q 30 -18 60 0`} stroke="#FF8A8A" strokeWidth={8} fill="none" strokeLinecap="round" />
      {win > 0.85 && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${P.x + 40 + i * 22} ${80 - i * 4} l ${26} ${-24 + i * 10}`} stroke="#FFE45A" strokeWidth={6} strokeLinecap="round" opacity={0.85} />)}
    </g>
  );
};

/* B49 · panah besar melengkung: keluar dari suami (kiri) lalu memutar balik menunjuk istri (kanan) — digambar bertahap */
export const ReverseArrow: React.FC<IP> = ({t, k = 1}) => {
  const d = 'M -260 120 C -260 -260 260 -260 260 -40 C 260 60 160 90 80 40';
  const L = 1400, dash = L * (1 - sm(k));
  const tip = sm(lin(k, 0.85, 1));
  return (
    <g>
      <path d={d} stroke="#FF3A5A" strokeWidth={70} fill="none" opacity={0.18} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={dash} />
      <path d={d} stroke="#FF3A5A" strokeWidth={40} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={dash} />
      <path d={d} stroke="#FFB0BC" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={dash} opacity={0.7} transform="translate(-6,-8)" />
      <g transform={`translate(80,40) rotate(${210 + Math.sin(t * 0.3) * 4}) scale(${tip})`}>
        <path d="M 0 -60 L 70 0 L 0 60 Z" fill="#FF3A5A" />
      </g>
    </g>
  );
};

/* B50 · lampu interogasi gantung + kerucut cahaya + label "TERLALU CURIGA" ditempel ke kartu */
export const InterrogationLamp: React.FC<IP & {label?: number}> = ({t, k = 1, label = 1}) => {
  const on = sm(lin(k, 0, 0.2));
  return (
    <g>
      <line x1={0} y1={-460} x2={0} y2={-300} stroke="#1A1C20" strokeWidth={6} />
      <path d="M -90 -230 L -40 -300 L 40 -300 L 90 -230 Z" fill="#2A2E36" />
      <ellipse cx={0} cy={-230} rx={90} ry={18} fill="#FFFBE6" opacity={0.3 + 0.7 * on} />
      <path d="M -88 -228 L -300 420 L 300 420 L 88 -228 Z" fill="#FFF6D0" opacity={0.2 * on * (0.92 + 0.08 * Math.sin(t * 9))} />
      <ellipse cx={0} cy={420} rx={300} ry={40} fill="#FFF6D0" opacity={0.3 * on} />
      {label > 0 && (
        <g transform={`translate(290,60) rotate(${6 + Math.sin(t * 0.05) * 1.5}) scale(${label})`}>
          <rect x={-120} y={-80} width={240} height={160} rx={10} fill="#F4F1EA" />
          <rect x={-60} y={-92} width={120} height={26} fill="#F2E6B8" opacity={0.85} />
          <rect x={-104} y={-26} width={208} height={64} rx={8} fill="none" stroke="#C0283A" strokeWidth={5} transform="rotate(-6)" />
          <text y={-6} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill="#C0283A" transform="rotate(-6)">TERLALU</text>
          <text y={26} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill="#C0283A" transform="rotate(-6)">CURIGA</text>
        </g>
      )}
    </g>
  );
};

/* B37 · ujung lorong panti rehab: pintu bernomor "3" dengan cahaya ungu bocor dari celah, lampu neon plafon padam satu-satu */
export const Door3: React.FC<IP> = ({t, k = 1}) => {
  const lights = 5;
  return (
    <g>
      {Array.from({length: lights}).map((_, i) => {
        const off = k > (i + 1) / (lights + 1);
        const y = -420 + i * 28, w = 300 - i * 44;
        return <g key={i}>
          <rect x={-w / 2} y={y} width={w} height={10} rx={5} fill={off ? '#2A2E36' : '#F4FAFF'} />
          {!off && <rect x={-w / 2} y={y - 6} width={w} height={22} rx={11} fill="#E8F4FF" opacity={0.25} />}
        </g>;
      })}
      <rect x={-150} y={-260} width={300} height={520} rx={6} fill="#3A2E4A" />
      <rect x={-130} y={-240} width={260} height={500} rx={4} fill="#2A2238" />
      <path d="M -150 260 L 150 260 L 330 460 L -330 460 Z" fill="#B86AF0" opacity={0.18 + 0.06 * Math.sin(t * 0.2)} />
      <rect x={-130} y={252} width={260} height={8} fill="#E0A8FF" opacity={0.9} />
      {[-1, 1].map((sd) => <rect key={sd} x={sd > 0 ? 130 : -136} y={-240} width={6} height={500} fill="#C98AF8" opacity={0.7} />)}
      <circle cx={0} cy={-120} r={62} fill="#B86AF0" opacity={0.25 + 0.15 * Math.sin(t * 0.25)} />
      <text y={-90} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={100} fill="#E8C8FF">3</text>
      <circle cx={100} cy={20} r={12} fill="#C9A6E0" />
    </g>
  );
};

/* B20 · lorong gelap dari ruang makan menuju pintu kamar (dolly target): bingkai lorong berlapis + pintu kamar setengah terbuka bercahaya biru */
export const DarkHallway: React.FC<IP> = ({t}) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const s = 1 - i * 0.2;
      return <rect key={i} x={-300 * s} y={-460 * s} width={600 * s} height={860 * s} fill="none" stroke="#2A2430" strokeWidth={30 * s} opacity={0.9 - i * 0.15} />;
    })}
    <rect x={-80} y={-180} width={160} height={320} fill="#0E1626" />
    <path d="M -80 -180 L 20 -160 L 20 150 L -80 140 Z" fill="#3A2E28" />
    <rect x={20} y={-160} width={60} height={310} fill="#6FA8FF" opacity={0.3 + 0.08 * Math.sin(t * 0.15)} />
    <path d="M 80 150 L 300 400 L 140 400 L 20 150 Z" fill="#6FA8FF" opacity={0.08} />
  </g>
);
export const _clamp = cl;
