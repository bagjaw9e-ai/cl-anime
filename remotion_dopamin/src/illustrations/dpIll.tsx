// ILUSTRASI BARU video "diguyur dopamin" (gaya sama dengan karakter: gelap, objek yang dibahas PALING TERANG + glow, label kecil di objek boleh).
// 18+ = HANYA blur + sensor bar + badge "18+" (tanpa gambar orang).
import React from 'react';
import {useSid} from '../components/Phone';
import {Glow, LED} from '../components/Night';
import {mix} from '../theme';

const F = 'Poppins';
const rnd = (s: number) => { const x = Math.sin(s * 57.3 + 9.1) * 43758.5453; return x - Math.floor(x); };
const cl = (v: number) => Math.max(0, Math.min(1, v));
export const PINK = '#FF4FA3';

/* ---------------- ONE SHOT ---------------- */
// kotak tisu di meja warung (beat 1B)
export const TissueBox: React.FC<{t: number; lit?: number}> = ({t, lit = 0.6}) => (
  <g>
    <ellipse cx={0} cy={4} rx={86} ry={10} fill="#000" opacity={0.5} />
    <path d="M -80 0 L -80 -70 L 80 -70 L 80 0 Z" fill="#D9D4CC" />
    <path d="M -80 -70 L -56 -92 L 104 -92 L 80 -70 Z" fill="#F0ECE4" />
    <path d="M 80 0 L 104 -22 L 104 -92 L 80 -70 Z" fill="#A8A29A" />
    <rect x={-60} y={-52} width={110} height={34} rx={6} fill="#7AA6C8" opacity={0.7} />
    <ellipse cx={22} cy={-82} rx={44} ry={7} fill="#5A554E" />
    <path d={`M 4 -84 C ${-6 + Math.sin(t * 0.05) * 6} -130 ${30 + Math.sin(t * 0.06) * 8} -150 ${16 + Math.sin(t * 0.04) * 10} -176 C 40 -150 52 -120 44 -84 Z`} fill="#FFFFFF" />
    <path d="M -80 -70 L 80 -70" stroke="#FFF4D8" strokeWidth={2} opacity={lit} />
  </g>
);

// tanda tanya NEON TABUNG besar berputar pelan (rotasi 3D di sumbu Y: skala x = cos)
export const NeonQuestion: React.FC<{t: number; s?: number; on?: number; color?: string}> = ({t, s = 1, on = 1, color = '#FF6AD0'}) => {
  const a = Math.sin((t / 30) * 2 * Math.PI * 0.08) * 0.95, sx = Math.cos(a), back = Math.sin(a) > 0.6; // goyang-putar pelan ±55°, selalu kebaca
  const flick = on * (0.92 + 0.08 * Math.sin(t * 1.9));
  const d = 'M -62 -96 C -62 -150 -20 -176 18 -176 C 62 -176 92 -146 92 -104 C 92 -60 56 -44 30 -26 C 10 -12 4 0 4 30';
  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={-60} rx={260} color={color} op={0.35 * flick} />
      <g transform={`scale(${Math.max(0.08, Math.abs(sx))},1)`}>
        {/* braket + kabel */}
        <path d={d} stroke="#1A1018" strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d={d} stroke={color} strokeWidth={18} fill="none" strokeLinecap="round" opacity={(back ? 0.55 : 1) * flick} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
        <path d={d} stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85 * flick} />
        <circle cx={4} cy={78} r={17} fill={color} opacity={flick} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
        <circle cx={4} cy={78} r={7} fill="#FFFFFF" opacity={0.85 * flick} />
      </g>
      <line x1={0} y1={-176} x2={0} y2={-320} stroke="#0E0A0E" strokeWidth={3} />
    </g>
  );
};

/* ---------------- FASE 1: pasar malam ---------------- */
// mesin gulali/kembang gula: drum stainless berputar + awan gula pink menyala
export const CottonCandyMachine: React.FC<{t: number; spin?: number; glow?: number}> = ({t, spin = 1, glow = 1}) => {
  const id = useSid('cc');
  const r = (t * 14 * spin) % 360;
  return (
    <g>
      <defs><radialGradient id={`${id}c`} cx="0.45" cy="0.4" r="0.6"><stop offset="0" stopColor="#FFE0F0" /><stop offset="0.6" stopColor="#FF8AC8" /><stop offset="1" stopColor="#E0408E" stopOpacity={0.6} /></radialGradient></defs>
      <Glow x={0} y={-170} rx={300} ry={220} color={PINK} op={0.45 * glow} />
      {/* gerobak */}
      <rect x={-150} y={-60} width={300} height={170} rx={10} fill="#3A2A34" stroke="#6A4A5A" strokeWidth={4} />
      <rect x={-130} y={-36} width={260} height={30} rx={4} fill="#5A1E3E" />
      <text x={0} y={-14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} fill="#FFC0E0" letterSpacing={3}>GULALI</text>
      {[-110, 110].map((x) => <g key={x}><circle cx={x} cy={124} r={26} fill="#111" stroke="#4A4A50" strokeWidth={5} /><circle cx={x} cy={124} r={6} fill="#6A6A70" /></g>)}
      {/* mangkuk + awan gula */}
      <path d="M -140 -60 Q -140 -150 0 -150 Q 140 -150 140 -60 Z" fill="#B8C2CC" opacity={0.35} stroke="#DDE4EA" strokeWidth={3} />
      <ellipse cx={0} cy={-120 + Math.sin(t * 0.1) * 4} rx={118 + Math.sin(t * 0.13) * 6} ry={72} fill={`url(#${id}c)`} opacity={0.95} />
      {Array.from({length: 7}).map((_, i) => {
        const a = ((r + i * 51) * Math.PI) / 180;
        return <path key={i} d={`M ${Math.cos(a) * 30} ${-110 + Math.sin(a) * 12} Q ${Math.cos(a + 0.6) * 90} ${-130 + Math.sin(a + 0.6) * 30} ${Math.cos(a + 1.1) * 110} ${-110 + Math.sin(a + 1.1) * 26}`}
          stroke="#FFFFFF" strokeWidth={2.5} fill="none" opacity={0.55} />;
      })}
      {/* drum tengah berputar */}
      <ellipse cx={0} cy={-76} rx={34} ry={12} fill="#8A929C" />
      <rect x={-34} y={-90} width={68} height={14} fill="#A8B0BA" />
      {[0, 1, 2, 3].map((k) => { const x = Math.cos(((r + k * 90) * Math.PI) / 180) * 30; return <line key={k} x1={x} x2={x} y1={-90} y2={-76} stroke="#5A626C" strokeWidth={3} />; })}
      {/* stik gulali yang sudah jadi */}
      {[-70, 74].map((x, i) => <g key={i} transform={`translate(${x},-150) rotate(${i ? 12 : -14})`}><line x1={0} y1={0} x2={0} y2={-120} stroke="#E8D8B0" strokeWidth={5} />
        <ellipse cx={0} cy={-150} rx={40} ry={46} fill={`url(#${id}c)`} /></g>)}
    </g>
  );
};

/* ---------------- FASE 1 beat 4-5: diguyur dopamin ---------------- */
// ember besar "DOPAMIN" berikon hati; tilt 0..1 (miring menuang), pour 0..1 (aliran cairan pink menyala ke bawah sepanjang len)
export const DopaminBucket: React.FC<{t: number; tilt?: number; pour?: number; len?: number}> = ({t, tilt = 0, pour = 0, len = 360}) => {
  const id = useSid('bk');
  const a = tilt * 62; // miring ke kanan: bibir kanan jadi titik terendah -> cairan keluar dari kanan
  const lipX = 150, lipY = -150; // bibir kanan ember (lokal sebelum rotasi)
  const ra = (a * Math.PI) / 180;
  const lx = lipX * Math.cos(ra) - lipY * Math.sin(ra), ly = lipX * Math.sin(ra) + lipY * Math.cos(ra);
  const wob = Math.sin(t * 0.4) * 5;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}b`} x1="-150" y1="0" x2="150" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5A6270" /><stop offset="0.35" stopColor="#C8D0DA" /><stop offset="0.6" stopColor="#8A929E" /><stop offset="1" stopColor="#3A404A" /></linearGradient>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2={len} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFB0DA" /><stop offset="1" stopColor={PINK} stopOpacity={0.85} /></linearGradient>
      </defs>
      {/* aliran cairan (di koordinat dunia, dari bibir ember turun) */}
      {pour > 0.01 && (
        <g>
          <Glow x={lx + 30} y={ly + len * 0.5} rx={140} ry={len * 0.6} color={PINK} op={0.5 * pour} />
          <path d={`M ${lx - 6} ${ly} Q ${lx + 40} ${ly + 30} ${lx + 30 + wob} ${ly + len * pour} L ${lx + 70 + wob} ${ly + len * pour} Q ${lx + 70} ${ly + 30} ${lx + 26} ${ly - 8} Z`}
            fill={`url(#${id}p)`} style={{filter: `drop-shadow(0 0 12px ${PINK})`}} />
          <path d={`M ${lx + 20} ${ly + 10} Q ${lx + 46} ${ly + 50} ${lx + 46 + wob * 0.5} ${ly + len * pour}`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} />
          {Array.from({length: 8}).map((_, i) => {
            const ph = ((t * 0.04 + rnd(i)) % 1);
            return <circle key={i} cx={lx + 30 + (rnd(i * 3) - 0.5) * 90} cy={ly + 40 + ph * len * pour} r={4 + rnd(i * 2) * 6} fill="#FFC0E2" opacity={(1 - ph) * pour} />;
          })}
        </g>
      )}
      <g transform={`rotate(${a})`}>
        <Glow x={0} y={-60} rx={260} ry={220} color={PINK} op={0.25} />
        {/* gagang */}
        <path d="M -150 -150 Q 0 -330 150 -150" stroke="#2A2E36" strokeWidth={10} fill="none" />
        <path d="M -150 -150 Q 0 -330 150 -150" stroke="#9AA2AE" strokeWidth={4} fill="none" />
        {/* badan ember (trapesium seng) */}
        <path d="M -150 -150 L 150 -150 L 118 110 L -118 110 Z" fill={`url(#${id}b)`} stroke="#2A2E36" strokeWidth={5} />
        {[-80, 0, 70].map((y) => <path key={y} d={`M ${-150 + (y + 150) * 0.123} ${y} L ${150 - (y + 150) * 0.123} ${y}`} stroke="#4A505A" strokeWidth={4} opacity={0.6} />)}
        <ellipse cx={0} cy={-150} rx={150} ry={26} fill="#2A2E36" />
        <ellipse cx={0} cy={-148} rx={138} ry={20} fill="#FF7AC0" />
        <ellipse cx={-20} cy={-152} rx={70} ry={8} fill="#FFFFFF" opacity={0.45} />
        {/* label: hati + DOPAMIN */}
        <rect x={-104} y={-70} width={208} height={120} rx={14} fill="#F4EEF2" stroke="#2A2E36" strokeWidth={3} />
        <path d="M 0 -6 C -40 -36 -34 -64 -14 -62 C -6 -62 0 -54 0 -50 C 0 -54 6 -62 14 -62 C 34 -64 40 -36 0 -6 Z" fill="#FF2E7A" />
        <text x={0} y={36} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill="#1A1A22" letterSpacing={2}>DOPAMIN</text>
      </g>
    </g>
  );
};

// genangan pink menyebar di lantai (k = luas 0..1) — ellipse datar berkilau + riak
export const PinkPuddle: React.FC<{t: number; k?: number; w?: number}> = ({t, k = 1, w = 420}) => {
  const rx = w * (0.15 + 0.85 * k), ry = rx * 0.18;
  return (
    <g>
      <Glow x={0} y={0} rx={rx * 1.3} ry={ry * 3} color={PINK} op={0.4 * k} />
      <path d={`M ${-rx} 0 C ${-rx} ${-ry * 1.1} ${-rx * 0.3} ${-ry * 1.2} ${rx * 0.1} ${-ry * 0.95} C ${rx * 0.7} ${-ry * 1.25} ${rx * 1.05} ${-ry * 0.5} ${rx} ${ry * 0.1}
        C ${rx * 0.95} ${ry * 0.9} ${rx * 0.2} ${ry * 1.1} ${-rx * 0.3} ${ry * 0.95} C ${-rx * 0.8} ${ry * 1.05} ${-rx * 1.02} ${ry * 0.6} ${-rx} 0 Z`} fill="#D8287A" opacity={0.85} />
      <ellipse cx={-rx * 0.2} cy={-ry * 0.3} rx={rx * 0.5} ry={ry * 0.3} fill="#FF9ACF" opacity={0.6} />
      {Array.from({length: 4}).map((_, i) => {
        const ph = ((t + i * 14) % 56) / 56;
        return <ellipse key={i} cx={(rnd(i) - 0.5) * rx} cy={0} rx={10 + ph * rx * 0.35} ry={(10 + ph * rx * 0.35) * 0.18} fill="none" stroke="#FFD0E8" strokeWidth={2} opacity={(1 - ph) * 0.6 * k} />;
      })}
    </g>
  );
};

/* ---------------- FASE 2: dermaga ---------------- */
// HP tergeletak di bangku (layar mati)
export const LyingPhone: React.FC<{on?: number}> = ({on = 0}) => (
  <g>
    <path d="M -46 0 L 30 0 L 46 -14 L -30 -14 Z" fill="#0B0C12" stroke="#3A3F52" strokeWidth={2} />
    <path d="M -40 -2 L 28 -2 L 41 -12 L -28 -12 Z" fill={mix('#05060A', '#FF4FA3', on)} />
    <path d="M -10 -3 L 16 -11" stroke="#FFFFFF" strokeWidth={2} opacity={0.12} />
  </g>
);

// riak kecil di air (cincin melebar berulang)
export const Ripples: React.FC<{t: number; n?: number; w?: number; color?: string}> = ({t, n = 3, w = 160, color = '#9CC4FF'}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const ph = ((t + (i * 60) / n) % 60) / 60;
      return <ellipse key={i} cx={0} cy={0} rx={10 + ph * w} ry={(10 + ph * w) * 0.22} fill="none" stroke={color} strokeWidth={3 - ph * 2} opacity={(1 - ph) * 0.7} />;
    })}
  </g>
);

// untai lampu kecil = SAMBUNGAN PIKIRAN (antar bohlam kecil). brk 0..1: putus di tengah, ujung putus jatuh, lampu padam merambat dari tengah.
export const ThoughtLights: React.FC<{t: number; brk?: number; w?: number; color?: string}> = ({t, brk = 0, w = 460, color = '#FFE08A'}) => {
  const N = 11, mid = (N - 1) / 2;
  const fall = cl((brk - 0.15) / 0.5);
  const pt = (i: number) => {
    const u = i / (N - 1), x = -w / 2 + u * w;
    let y = Math.sin(u * Math.PI) * 40;
    if (brk > 0.15) { // tiap sisi menggantung dari ujungnya
      const side = i < mid ? -1 : 1, du = Math.abs(i - mid) / mid; // 1 di ujung, 0 di tengah
      y += fall * (1 - du) * 150; const sx = x + side * fall * (1 - du) * -40;
      return {x: sx, y};
    }
    return {x, y};
  };
  const onK = (i: number) => {
    if (brk < 0.1) return 0.85 + 0.15 * Math.sin(t * 0.3 + i);
    if (brk < 0.15) return Math.sin(t * 3) > 0 ? 1 : 0.2;
    const du = Math.abs(i - mid) / mid;
    return cl(1 - (brk - 0.2) * 2.2 + du * 1.1) * (Math.sin(t * 2.7 + i) > -0.6 ? 1 : 0.5);
  };
  const pts = Array.from({length: N}).map((_, i) => pt(i));
  const L = pts.slice(0, Math.floor(mid) + 1), R = pts.slice(Math.ceil(mid));
  const wire = (ps: {x: number; y: number}[]) => ps.map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y - 12}`).join(' ');
  return (
    <g>
      {brk < 0.15 ? <path d={wire(pts)} stroke="#2A2A30" strokeWidth={3} fill="none" /> : <><path d={wire(L)} stroke="#2A2A30" strokeWidth={3} fill="none" /><path d={wire(R)} stroke="#2A2A30" strokeWidth={3} fill="none" /></>}
      {brk >= 0.12 && brk < 0.3 && <g>{Array.from({length: 6}).map((_, k) => <circle key={k} cx={(rnd(k) - 0.5) * 50} cy={30 + rnd(k * 2) * 40 + (brk - 0.12) * 200} r={3} fill="#FFFFFF" opacity={1 - (brk - 0.12) / 0.18} />)}</g>}
      {pts.map((p, i) => {
        if (brk >= 0.15 && i === mid) return null;
        const on = onK(i);
        return (
          <g key={i}>
            {on > 0.05 && <Glow x={p.x} y={p.y} rx={46} color={color} op={0.55 * on} />}
            <circle cx={p.x} cy={p.y} r={10} fill={mix('#2A2620', color, on)} stroke="#FFF4D8" strokeWidth={1} strokeOpacity={0.3} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------------- FASE 3: jalan buntu ---------------- */
// papan penunjuk arah "MASA DEPAN" dengan panah yang berputar tanpa arah (spin = kecepatan)
export const FutureSign: React.FC<{t: number; spin?: number; lit?: number}> = ({t, spin = 1, lit = 1}) => {
  const a = Math.sin(t * 0.05 * spin) * 120 + t * 2.2 * spin + Math.sin(t * 0.17) * 30 * spin;
  return (
    <g>
      <rect x={-9} y={-420} width={18} height={420} fill="#1C1E24" />
      <rect x={-9} y={-420} width={4} height={420} fill="#FFF4D8" opacity={0.3 * lit} />
      <g transform="translate(0,-420)">
        <Glow x={0} y={0} rx={260} ry={120} color="#FFF0C8" op={0.3 * lit} />
        <g transform={`rotate(${a % 360})`}>
          <path d="M -170 -34 L 120 -34 L 170 0 L 120 34 L -170 34 Z" fill="#E8E2CE" stroke="#1C1E24" strokeWidth={5} />
          <text x={-20} y={14} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={36} fill="#17181C" letterSpacing={2}>MASA DEPAN</text>
        </g>
        <circle cx={0} cy={0} r={11} fill="#3A3C44" stroke="#8A8C94" strokeWidth={3} />
      </g>
      {/* gerak berputar: garis blur samar */}
      <g transform="translate(0,-420)" opacity={0.25 * spin}><circle cx={0} cy={0} r={160} fill="none" stroke="#E8E2CE" strokeWidth={3} strokeDasharray="30 40" transform={`rotate(${a * 0.8})`} /></g>
    </g>
  );
};

// deretan gawang lari (perspektif ke ujung jalan): n gawang; lit = sorot
export const Hurdles: React.FC<{n?: number; lit?: number}> = ({n = 4, lit = 1}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const s = 1 - i * 0.2, x = i * 120 * s + i * 40, y = -i * 70;
      return (
        <g key={i} transform={`translate(${x},${y}) scale(${s})`} opacity={1 - i * 0.12}>
          <rect x={-110} y={-170} width={220} height={36} rx={4} fill="#ECE8E0" />
          {Array.from({length: 5}).map((_, k) => <rect key={k} x={-110 + k * 44} y={-170} width={22} height={36} fill="#D83A3A" />)}
          <rect x={-110} y={-172} width={220} height={4} fill="#FFFFFF" opacity={0.6 * lit} />
          {[-96, 96].map((px) => <g key={px}><rect x={px - 6} y={-134} width={12} height={134} fill="#B8B4AC" /><rect x={px - 30} y={-6} width={60} height={10} rx={3} fill="#8A867E" /></g>)}
        </g>
      );
    })}
  </g>
);

// ikon loading BARU: cincin 12 bohlam kecil yang menyala bergiliran (tidak pernah selesai: lingkaran progres maju lalu mundur lagi)
export const BulbLoader: React.FC<{t: number; r?: number; color?: string}> = ({t, r = 110, color = '#FFE08A'}) => {
  const head = (t / 4) % 12;
  const prog = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.03)); // terus "hampir" lalu balik lagi
  return (
    <g>
      <Glow x={0} y={0} rx={r * 2.2} color={color} op={0.25} />
      <circle cx={0} cy={0} r={r + 26} fill="#0C0D12" opacity={0.8} stroke="#2A2C34" strokeWidth={4} />
      <circle cx={0} cy={0} r={r * 0.62} fill="none" stroke="#2A2C34" strokeWidth={10} />
      <circle cx={0} cy={0} r={r * 0.62} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${prog * 2 * Math.PI * r * 0.62} 9999`} transform="rotate(-90)" opacity={0.8} />
      <text x={0} y={14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={r * 0.34} fill="#F4EEDC">{Math.round(prog * 99)}%</text>
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2, d = (head - i + 12) % 12, on = d < 4 ? 1 - d / 4 : 0.08;
        return (
          <g key={i}>
            {on > 0.2 && <Glow x={Math.cos(a) * r} y={Math.sin(a) * r} rx={30} color={color} op={0.6 * on} />}
            <circle cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={11} fill={mix('#2A2620', color, on)} />
          </g>
        );
      })}
    </g>
  );
};

// sinyal HP lemot: ikon batang sinyal yang naik-turun pelan + titik-titik
export const SlowSignal: React.FC<{t: number}> = ({t}) => {
  const lvl = Math.floor(((t / 22) % 4));
  return (
    <g>
      <rect x={-70} y={-60} width={140} height={90} rx={18} fill="#14161C" stroke="#3A3E4A" strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-50 + i * 26} y={10 - i * 16 - 14} width={18} height={14 + i * 16} rx={3} fill={i <= lvl - 1 ? '#F4EEDC' : '#3A3E4A'} />)}
      <text x={0} y={60} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={22} fill="#8A90A0">{'.'.repeat(1 + (Math.floor(t / 12) % 3))}</text>
    </g>
  );
};

// siput di trotoar (merayap sangat pelan, cangkang berkilat)
export const Snail: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const stretch = 1 + Math.sin(t * 0.08) * 0.06;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={4} rx={80} ry={8} fill="#000" opacity={0.5} />
      <path d={`M -70 0 Q -74 -18 -50 -20 L ${40 * stretch} -18 Q ${70 * stretch} -18 ${76 * stretch} -40 L ${84 * stretch} -46 Q ${84 * stretch} -12 ${60 * stretch} 0 Z`} fill="#8A7A66" />
      <line x1={76 * stretch} y1={-40} x2={86 * stretch} y2={-72} stroke="#8A7A66" strokeWidth={4} /><circle cx={86 * stretch} cy={-74} r={5} fill="#2A2220" />
      <line x1={70 * stretch} y1={-38} x2={70 * stretch} y2={-66} stroke="#8A7A66" strokeWidth={4} /><circle cx={70 * stretch} cy={-68} r={5} fill="#2A2220" />
      <circle cx={-6} cy={-58} r={46} fill="#6A4A2E" stroke="#3A2616" strokeWidth={4} />
      <path d="M -6 -58 m -30 0 a 30 30 0 1 1 30 30 a 20 20 0 1 1 -12 -28 a 10 10 0 1 1 10 8" stroke="#C89A5A" strokeWidth={5} fill="none" />
      <circle cx={-24} cy={-82} r={7} fill="#FFFFFF" opacity={0.45} />
      <path d="M -160 2 L -70 2" stroke="#9CC4FF" strokeWidth={3} opacity={0.35} />
    </g>
  );
};

/* ---------------- FASE 4: taman ---------------- */
// folder melayang menyala berlabel negara; isinya HANYA blur + sensor bar + badge 18+ (tidak ada gambar orang)
export const NationFolder: React.FC<{label: string; t: number; w?: number; color?: string}> = ({label, t, w = 250, color = '#E04CFF'}) => {
  const id = useSid('nf');
  const h = w * 0.74, bob = Math.sin(t * 0.07 + label.length) * 6;
  return (
    <g transform={`translate(0,${bob})`}>
      <defs><filter id={`${id}b`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={w * 0.05} /></filter>
        <clipPath id={`${id}c`}><rect x={-w / 2 + 14} y={-h / 2 + 30} width={w - 28} height={h - 46} rx={8} /></clipPath></defs>
      <Glow x={0} y={0} rx={w * 0.95} ry={h * 0.9} color={color} op={0.4} />
      {/* bagian belakang folder + tab */}
      <path d={`M ${-w / 2} ${-h / 2 + 10} L ${-w / 2} ${-h / 2 - 14} Q ${-w / 2} ${-h / 2 - 22} ${-w / 2 + 10} ${-h / 2 - 22} L ${-w * 0.12} ${-h / 2 - 22} L ${-w * 0.02} ${-h / 2 - 6} L ${w / 2 - 10} ${-h / 2 - 6} Q ${w / 2} ${-h / 2 - 6} ${w / 2} ${-h / 2 + 4} L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} Z`}
        fill={mix(color, '#2A0A30', 0.45)} stroke={mix(color, '#FFFFFF', 0.4)} strokeWidth={3} />
      {/* isi: kertas blur pink */}
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#3A0F2A" />
        <g filter={`url(#${id}b)`}>
          <ellipse cx={-w * 0.12} cy={-h * 0.02} rx={w * 0.2} ry={h * 0.2} fill="#FF8AC0" />
          <ellipse cx={w * 0.18} cy={h * 0.08} rx={w * 0.22} ry={h * 0.16} fill="#FFB8D8" />
          <ellipse cx={0} cy={h * 0.22} rx={w * 0.3} ry={h * 0.08} fill="#C2357A" />
        </g>
        <rect x={-w * 0.6} y={-h * 0.02} width={w * 1.2} height={h * 0.16} fill="#050507" transform="rotate(-8)" />
      </g>
      {/* depan folder (setengah) */}
      <path d={`M ${-w / 2} ${h * 0.08} L ${w / 2} ${h * 0.08} L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} Z`} fill={mix(color, '#1A0620', 0.3)} stroke={mix(color, '#FFFFFF', 0.4)} strokeWidth={3} />
      <text x={0} y={h * 0.38} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={w * 0.15} fill="#FFFFFF" letterSpacing={2}>{label}</text>
      <circle cx={w / 2 - 10} cy={-h / 2 + 10} r={w * 0.11} fill="#E8203A" stroke="#FFFFFF" strokeWidth={2.5} />
      <text x={w / 2 - 10} y={-h / 2 + 10 + w * 0.04} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={w * 0.09} fill="#FFFFFF">18+</text>
    </g>
  );
};

// CLOSE-UP EKSTREM mata kosong (strip wajah karakter: kulit, alis, poni hitam) dengan lampu taman terpantul di pupil
export const EyesCloseUp: React.FC<{t: number; w?: number; lamp?: string; lid?: number; tall?: number}> = ({t, w = 1300, lamp = '#FFE0A0', lid = 0.32, tall = 0.5}) => {
  const id = useSid('ec');
  const h = w * tall, blink = (t % 150) > 144 ? 1 : 0;
  const L = lid + (1 - lid) * blink;
  const eye = (cx: number, side: number) => {
    const ew = w * 0.17, eh = w * 0.075;
    const almond = `M ${cx - ew} 0 Q ${cx} ${-eh * 1.5} ${cx + ew} 0 Q ${cx} ${eh} ${cx - ew} 0 Z`;
    return (
      <g key={side}>
        <defs><clipPath id={`${id}${side}`}><path d={almond} /></clipPath></defs>
        <path d={almond} fill="#EDE6E0" />
        <g clipPath={`url(#${id}${side})`}>
          <circle cx={cx + side * 4} cy={-eh * 0.15} r={eh * 0.95} fill="#4A2B1C" />
          <circle cx={cx + side * 4} cy={-eh * 0.15} r={eh * 0.55} fill="#0E0808" />
          {/* pantulan lampu taman di pupil (bola + tiang kecil) */}
          <circle cx={cx + side * 4 + eh * 0.28} cy={-eh * 0.42} r={eh * 0.17} fill={lamp} />
          <rect x={cx + side * 4 + eh * 0.26} y={-eh * 0.26} width={eh * 0.04} height={eh * 0.4} fill={lamp} opacity={0.7} />
          <circle cx={cx + side * 4 + eh * 0.28} cy={-eh * 0.42} r={eh * 0.32} fill={lamp} opacity={0.25} />
          <circle cx={cx + side * 4 - eh * 0.35} cy={eh * 0.2} r={eh * 0.08} fill="#FFFFFF" opacity={0.5} />
          {/* kelopak atas setengah turun (tatapan kosong) */}
          <rect x={cx - ew - 4} y={-eh * 1.6} width={ew * 2 + 8} height={eh * 1.6 * L + eh * 0.2} fill="#D9A882" />
          <path d={`M ${cx - ew} ${-eh * 1.6 + eh * 1.6 * L + eh * 0.2} L ${cx + ew} ${-eh * 1.6 + eh * 1.6 * L + eh * 0.2}`} stroke="#2A1A14" strokeWidth={5} />
        </g>
        <path d={`M ${cx - ew} 0 Q ${cx} ${-eh * 1.5} ${cx + ew} 0`} stroke="#2A1A14" strokeWidth={6} fill="none" />
        <path d={`M ${cx - ew * 0.9} ${-eh * 1.9} Q ${cx} ${-eh * 2.4} ${cx + ew * 0.95} ${-eh * 1.95}`} stroke="#17141C" strokeWidth={w * 0.022} fill="none" strokeLinecap="round" />
        <path d={`M ${cx - ew * 0.7} ${eh * 0.9} Q ${cx} ${eh * 1.4} ${cx + ew * 0.7} ${eh * 0.9}`} stroke="#B08868" strokeWidth={3} fill="none" opacity={0.6} />
      </g>
    );
  };
  return (
    <g mask={`url(#${id}m)`}>
      <defs>
        <linearGradient id={`${id}v`} x1="0" y1={-h / 2} x2="0" y2={h / 2} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity={0} /><stop offset="0.18" stopColor="#fff" stopOpacity={1} /><stop offset="0.82" stopColor="#fff" stopOpacity={1} /><stop offset="1" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-w / 2} y={-h / 2} width={w} height={h}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}v)`} /></mask>
      </defs>
      <defs><linearGradient id={`${id}s`} x1={-w / 2} y1="0" x2={w / 2} y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#3A2418" /><stop offset="0.3" stopColor="#D9A882" /><stop offset="0.55" stopColor="#F1C9A5" /><stop offset="1" stopColor="#6A4630" /></linearGradient></defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}s)`} />
      {/* poni rambut hitam belah samping */}
      <path d={`M ${-w / 2} ${-h / 2} L ${w / 2} ${-h / 2} L ${w / 2} ${-w * 0.18} C ${w * 0.2} ${-w * 0.15} ${-w * 0.1} ${-w * 0.21} ${-w / 2} ${-w * 0.11} Z`} fill="#17141C" />
      <path d={`M ${-w * 0.3} ${-h / 2} C ${-w * 0.1} ${-h * 0.42} ${w * 0.1} ${-h * 0.4} ${w * 0.3} ${-h * 0.45}`} stroke="#3A3446" strokeWidth={6} fill="none" opacity={0.6} />
      {eye(-w * 0.22, -1)}
      {eye(w * 0.22, 1)}
      {/* pangkal hidung */}
      <path d={`M ${-w * 0.02} ${-h * 0.05} Q ${w * 0.03} ${h * 0.25} ${-w * 0.01} ${h * 0.5}`} stroke="#B08868" strokeWidth={5} fill="none" opacity={0.55} />
      {/* rim oranye dari lampu taman di sisi kiri */}
      <rect x={-w / 2} y={-h / 2} width={w * 0.06} height={h} fill="#FF9A4A" opacity={0.3} />
    </g>
  );
};

// sisa tetesan pink menyala jatuh pelan dari rambut (callback beat 4); area lokal lebar ±120 di atas kepala
export const PinkDrops: React.FC<{t: number; n?: number; fallH?: number; spread?: number}> = ({t, n = 6, fallH = 420, spread = 110}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const per = 90 + rnd(i * 5) * 60, ph = ((t + rnd(i) * per) % per) / per;
      const x = (rnd(i * 2.2) * 2 - 1) * spread, y = ph * ph * fallH;
      return (
        <g key={i} opacity={Math.sin(ph * Math.PI) * 0.9 + 0.1}>
          <Glow x={x} y={y} rx={22} color={PINK} op={0.6} />
          <path d={`M ${x} ${y - 16} Q ${x + 7} ${y} ${x} ${y + 5} Q ${x - 7} ${y} ${x} ${y - 16} Z`} fill="#FF8AC8" />
          <circle cx={x - 1.5} cy={y - 2} r={1.8} fill="#FFFFFF" />
        </g>
      );
    })}
  </g>
);

// lampu sorot kecil LED "?" (beat 10) = LedCounter dipakai langsung; helper label kecil untuk tanda di objek
export const SmallTag: React.FC<{text: string; color?: string}> = ({text, color = '#ECEAE2'}) => (
  <g>
    <rect x={-text.length * 9 - 14} y={-20} width={text.length * 18 + 28} height={40} rx={8} fill={color} />
    <text x={0} y={9} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill="#15161A">{text}</text>
  </g>
);
export {LED};
