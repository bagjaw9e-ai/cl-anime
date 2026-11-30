// Ilustrasi MEDIS (bagian 2 & 3) — diagram flat ala papan dokter: papan diagnosis, siluet tubuh BERPAKAIAN + jalur saraf (panggul
// hanya lingkaran glow, tanpa detail anatomi), otak tampak samping (visual cortex / striatum / PFC), konten panel reaksi,
// grafik Coolidge effect (kartu blur BARU/SAMA -> grafik gergaji), otak rewire emas (CTA). (0,0) = pusat elemen.
import React from 'react';
import {rand} from '../../theme';
import {HandsetNk} from '../nk/shared';
import {DashLine, MeterBar, SmallLabel} from './ui';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sm = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x); };

/* PAPAN DIAGNOSIS (whiteboard dokter): judul + 3 kotak; kotak "PIED" di-highlight stabilo kuning + dilingkari spidol (k) */
export const DiagnosisBoard: React.FC<{t: number; k?: number; w?: number}> = ({t, k = 0, w = 560}) => {
  const h = w * 0.66, hk = sm(k / 0.5), ck = sm((k - 0.35) / 0.65);
  const rows = [['STRES KERJA', false], ['HORMON', false], ['PIED', true]] as const;
  return (
    <g>
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={10} fill="#8A929E" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="#F4F6F8" />
      <text x={-w / 2 + 30} y={-h / 2 + 56} fontFamily="Poppins" fontWeight={800} fontSize={36} letterSpacing={4} fill="#2A3446">DIAGNOSIS</text>
      <line x1={-w / 2 + 30} y1={-h / 2 + 72} x2={-w / 2 + 250} y2={-h / 2 + 72} stroke="#2F5FA8" strokeWidth={5} strokeLinecap="round" />
      {rows.map(([txt, hot], i) => {
        const y = -h / 2 + 110 + i * 82;
        return (
          <g key={i} opacity={hot ? 1 : 0.55}>
            {hot && <rect x={-w / 2 + 26} y={y - 4} width={(w - 52) * hk} height={62} rx={8} fill="#FFE45C" opacity={0.85} />}
            <rect x={-w / 2 + 30} y={y} width={w - 60} height={54} rx={8} fill="none" stroke={hot ? '#C8202E' : '#5A6478'} strokeWidth={hot ? 5 : 3} />
            <text x={-w / 2 + 52} y={y + 38} fontFamily="Poppins" fontWeight={800} fontSize={30} fill={hot ? '#B3141E' : '#3A4458'}>{txt}</text>
            {!hot && <line x1={-w / 2 + 44} y1={y + 27} x2={-w / 2 + 44 + 260} y2={y + 27} stroke="#5A6478" strokeWidth={4} opacity={0.7} />}
            {hot && ck > 0 && <ellipse cx={0} cy={y + 27} rx={w * 0.5} ry={48} fill="none" stroke="#C8202E" strokeWidth={6} strokeDasharray={`${ck * 1900} 3000`} transform={`rotate(-3,0,${y + 27})`} />}
          </g>
        );
      })}
      {k > 0 && k < 1 && <circle cx={-w / 2 + 26 + (w - 52) * hk} cy={-h / 2 + 300} r={6} fill="#C8202E" opacity={0.6 + 0.4 * Math.sin(t)} />}
    </g>
  );
};

/* DIAGRAM SARAF: siluet tubuh pria BERPAKAIAN (kemeja + celana), otak bercahaya di kepala, jalur saraf turun lewat tulang belakang
   ke area panggul (hanya LINGKARAN glow). dmg 0..1 = sinyal makin putus-putus & meredup. scan 0..1 = sinyal turun (tilt ikut). */
export const NerveDiagram: React.FC<{t: number; dmg?: number; k?: number}> = ({t, dmg = 0, k = 1}) => {
  const body = '#3A4458', edge = '#8A98B4';
  const pts = [[0, -470], [0, -360], [2, -230], [-2, -140], [0, -40]];
  const path = `M ${pts.map((p) => p.join(' ')).join(' L ')}`;
  const pelvisGlow = 0.85 - dmg * 0.6;
  return (
    <g opacity={k}>
      {/* siluet berpakaian */}
      <circle cx={0} cy={-520} r={70} fill={body} stroke={edge} strokeWidth={5} />
      <path d="M -120 -420 Q 0 -450 120 -420 L 140 -120 Q 0 -100 -140 -120 Z" fill={body} stroke={edge} strokeWidth={5} />
      <path d="M -60 -440 L 0 -380 L 60 -440" stroke={edge} strokeWidth={4} fill="none" />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 120} -410 L ${sd * 175} -200 L ${sd * 165} -60`} stroke={body} strokeWidth={58} strokeLinecap="round" fill="none" />)}
      {[-1, 1].map((sd) => <path key={`e${sd}`} d={`M ${sd * 120} -410 L ${sd * 175} -200 L ${sd * 165} -60`} stroke={edge} strokeWidth={4} fill="none" opacity={0.5} />)}
      <path d="M -140 -120 L 140 -120 L 150 60 L 20 60 L 0 -10 L -20 60 L -150 60 Z" fill="#2E3648" stroke={edge} strokeWidth={5} strokeLinejoin="round" />
      {[-1, 1].map((sd) => <path key={`l${sd}`} d={`M ${sd * 85} 40 L ${sd * 90} 380`} stroke="#2E3648" strokeWidth={110} strokeLinecap="round" />)}
      {[-1, 1].map((sd) => <path key={`le${sd}`} d={`M ${sd * 140} 60 L ${sd * 140} 380 M ${sd * 30} 60 L ${sd * 36} 380`} stroke={edge} strokeWidth={4} opacity={0.45} />)}
      {/* otak bercahaya kecil */}
      <ellipse cx={0} cy={-540} rx={46} ry={34} fill="#FFB3C8" opacity={0.85} />
      <ellipse cx={0} cy={-540} rx={90} ry={70} fill="#FF8AB0" opacity={0.25} />
      <path d="M -30 -548 q 15 -14 30 0 t 30 0 M -26 -530 q 14 10 26 0 t 24 0" stroke="#C86A88" strokeWidth={4} fill="none" />
      {/* jalur saraf + cabang punggung bawah */}
      <path d={path} stroke="#FFE6A0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.25} />
      <path d={path} stroke="#FFD27A" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={dmg > 0 ? `${60 - dmg * 40} ${10 + dmg * 36}` : undefined} opacity={0.9 - dmg * 0.45} />
      {[-1, 1].map((sd) => <path key={`b${sd}`} d={`M 0 -90 Q ${sd * 60} -70 ${sd * 120} -50 M 0 -190 Q ${sd * 60} -170 ${sd * 110} -160`} stroke="#FFD27A" strokeWidth={4} fill="none" opacity={(0.7 - dmg * 0.4)} strokeDasharray={dmg > 0.3 ? '14 18' : undefined} />)}
      {/* pulsa sinyal turun: terputus di celah saat rusak */}
      {Array.from({length: 4}).map((_, i) => {
        const ph = (t * 0.022 + i / 4) % 1, y = -470 + ph * 430;
        const broken = dmg > 0 && rand(Math.floor(t / 6) * 7 + i) < dmg * 0.8;
        const fade = ph > 0.55 ? 1 - dmg * clamp((ph - 0.55) * 3) : 1;
        return broken ? null : <g key={i} opacity={fade}><circle cx={0} cy={y} r={22} fill="#FFE6A0" opacity={0.3} /><circle cx={0} cy={y} r={9} fill="#FFF6D6" /></g>;
      })}
      {/* putus: percikan kecil di titik putus */}
      {dmg > 0.2 && [[-2, -230], [0, -110]].map(([x, y], i) => (
        <g key={i} opacity={(0.4 + 0.6 * Math.abs(Math.sin(t * 0.5 + i))) * dmg}>
          <path d={`M ${x - 22} ${y - 10} L ${x - 6} ${y} L ${x - 20} ${y + 10} M ${x + 22} ${y - 10} L ${x + 6} ${y} L ${x + 20} ${y + 10}`} stroke="#FF5A5A" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* area panggul: hanya lingkaran glow (tanpa detail anatomi) */}
      {/* area panggul = cincin glow lebar setinggi PINGGANG/sabuk (tanpa detail anatomi) */}
      <ellipse cx={0} cy={-40} rx={190} ry={80} fill="#FF8A5A" opacity={0.12 * pelvisGlow + 0.04 * Math.sin(t * 0.2)} />
      <ellipse cx={0} cy={-40} rx={160} ry={56} fill="none" stroke="#FFB07A" strokeWidth={6} opacity={pelvisGlow} strokeDasharray={dmg > 0.3 ? '26 18' : undefined} />
    </g>
  );
};

/* OTAK TAMPAK SAMPING (depan = kiri layar). hi: {vc, st, pfc} 0..1 menyala; shrink 0..1 = PFC menyusut & meredup; labels */
const BRAIN = 'M -250 20 C -262 -96 -168 -196 -36 -198 C 86 -206 214 -150 252 -46 C 276 18 250 84 196 104 C 160 120 118 116 88 108 C 36 140 -64 142 -124 116 C -202 100 -246 70 -250 20 Z';
export const BrainSide: React.FC<{t: number; hi?: {vc?: number; st?: number; pfc?: number}; shrink?: number; labels?: {vc?: number; st?: number; pfc?: number}; dim?: number}> = ({
  t, hi = {}, shrink = 0, labels = {}, dim = 0,
}) => {
  const vc = hi.vc ?? 0, st = hi.st ?? 0, pfc = hi.pfc ?? 0;
  const pul = 0.85 + 0.15 * Math.sin(t * 0.25);
  const ps = 1 - 0.38 * sm(shrink);
  return (
    <g opacity={1 - dim * 0.5}>
      {/* batang otak + otak kecil */}
      <path d="M 60 100 Q 70 180 96 250 L 150 250 Q 128 180 128 100 Z" fill="#B88A96" stroke="#7A4E5C" strokeWidth={5} />
      <ellipse cx={176} cy={128} rx={86} ry={52} fill="#C99AA6" stroke="#7A4E5C" strokeWidth={5} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${110 + i * 4} ${112 + i * 16} Q 176 ${100 + i * 18} 250 ${114 + i * 14}`} stroke="#9A6A78" strokeWidth={3} fill="none" />)}
      {/* otak besar */}
      <path d={BRAIN} fill="#E2BCC4" stroke="#7A4E5C" strokeWidth={6} />
      <g stroke="#B8848F" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85}>
        <path d="M -40 -196 Q -10 -120 -60 -60 Q -100 -10 -40 40" /><path d="M 60 -190 Q 30 -120 80 -70" /><path d="M -170 -120 Q -120 -100 -140 -40" />
        <path d="M 140 -140 Q 170 -90 150 -30" /><path d="M -220 40 Q -160 30 -120 70 Q -60 96 0 80 Q 60 64 110 90" /><path d="M -110 -160 Q -80 -120 -100 -90" />
        <path d="M 200 -40 Q 180 10 220 50" /><path d="M 10 -100 Q 50 -60 20 -10" />
      </g>
      {/* PFC (depan): menyala / menyusut */}
      {(pfc > 0 || shrink > 0) && (
        <g transform={`translate(-168,-40) scale(${ps})`}>
          <ellipse cx={0} cy={0} rx={96} ry={110} fill={shrink > 0 ? '#7A8AA8' : '#FFC23F'} opacity={(shrink > 0 ? 0.55 : 0.5 * pfc * pul)} />
          <ellipse cx={0} cy={0} rx={150} ry={160} fill={shrink > 0 ? '#5A6A88' : '#FFC23F'} opacity={(shrink > 0 ? 0.15 : 0.18 * pfc)} />
          {shrink > 0 && [0, 90, 180, 270].map((r) => <path key={r} d="M 0 -150 L 0 -120 M -10 -132 L 0 -118 L 10 -132" stroke="#E8ECF4" strokeWidth={5} fill="none" strokeLinecap="round" transform={`rotate(${r + 45})`} opacity={0.7 * Math.abs(Math.sin(t * 0.15))} />)}
        </g>
      )}
      {/* visual cortex (belakang) */}
      {vc > 0 && <g><ellipse cx={212} cy={-6} rx={56} ry={78} fill="#FF4FA8" opacity={0.55 * vc * pul} /><ellipse cx={212} cy={-6} rx={100} ry={130} fill="#FF4FA8" opacity={0.15 * vc} /></g>}
      {/* striatum (tengah, dalam): bentuk C */}
      {st > 0 && <g opacity={vc > 0 || st > 0 ? 1 : 0}>
        <path d="M 30 -60 C -50 -80 -80 0 -30 30 C 0 46 40 30 50 10" stroke="#FF4FA8" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.75 * st * pul} />
        <ellipse cx={0} cy={-10} rx={110} ry={90} fill="#FF4FA8" opacity={0.12 * st} />
      </g>}
      {(labels.vc ?? 0) > 0 && <g><DashLine x1={260} y1={-120} x2={222} y2={-40} k={labels.vc} /><SmallLabel x={270} y={-150} text="VISUAL KORTEKS" size={24} k={labels.vc} /></g>}
      {(labels.st ?? 0) > 0 && <g><DashLine x1={-10} y1={190} x2={0} y2={30} k={labels.st} /><SmallLabel x={-10} y={220} text="STRIATUM" size={24} k={labels.st} /></g>}
      {(labels.pfc ?? 0) > 0 && <g><DashLine x1={-230} y1={-210} x2={-190} y2={-120} k={labels.pfc} /><SmallLabel x={-200} y={-240} text="PREFRONTAL KORTEKS" size={24} k={labels.pfc} /></g>}
    </g>
  );
};

/* konten panel reaksi: LAYAR (HP 18+ blur -> meter melonjak penuh) / DUNIA NYATA (pemandangan biasa -> meter datar) */
export const ReactionScreen: React.FC<{t: number; v: number}> = ({t, v}) => (
  <g>
    <g transform="translate(-170,6) rotate(-6)"><HandsetNk t={t} w={120} h={226} badge={1} /></g>
    <MeterBar x={30} y={10} w={280} h={44} value={v} horizontal color="#FF4FA8" label="REAKSI OTAK" t={t} />
    {v > 0.9 && <SmallLabel x={170} y={-60} text="MAKS" size={24} k={1} bg="rgba(200,30,80,0.9)" />}
  </g>
);
export const ReactionReal: React.FC<{t: number; v: number}> = ({t, v}) => (
  <g>
    <g transform="translate(-170,30)">
      <rect x={-90} y={-110} width={180} height={150} rx={10} fill="#3A5A78" />
      <circle cx={46} cy={-66} r={20} fill="#FFE6A0" />
      <path d="M -90 40 Q -40 -30 10 10 Q 50 -20 90 30 L 90 40 Z" fill="#4A7A5A" />
      <rect x={-40} y={-20} width={10} height={44} fill="#5A4030" /><circle cx={-35} cy={-30} r={26} fill="#5A9A6A" />
      <path d="M 30 20 l 40 0 M 34 20 l 0 16 M 66 20 l 0 16" stroke="#8A6A50" strokeWidth={5} />
      <circle cx={-60 + Math.sin(t * 0.05) * 30} cy={-80} r={0} fill="none" />
    </g>
    <MeterBar x={30} y={10} w={280} h={44} value={v} horizontal color="#8A90A0" label="REAKSI OTAK" t={t} />
  </g>
);

/* GRAFIK COOLIDGE EFFECT: baris kartu blur (BARU = kuning, SAMA = abu) + grafik dopamin gergaji yang digambar progresif (k 0..1) */
const SEQ: Array<'BARU' | 'SAMA'> = ['BARU', 'SAMA', 'BARU', 'SAMA', 'BARU', 'SAMA'];
export const CoolidgeGraph: React.FC<{t: number; k: number; w?: number; h?: number}> = ({t, k, w = 760, h = 520}) => {
  const n = SEQ.length, cw = (w - 80) / n, gy0 = h * 0.42, gy1 = h * 0.92;
  // titik grafik: tiap kartu BARU -> lonjakan tinggi, SAMA -> jatuh
  const pts: Array<[number, number]> = [[-w / 2 + 40, gy1 - 20]];
  SEQ.forEach((s, i) => {
    const x = -w / 2 + 40 + (i + 0.5) * cw;
    pts.push([x - cw * 0.15, s === 'BARU' ? gy0 + 10 : gy1 - 60]);
    pts.push([x + cw * 0.35, s === 'BARU' ? gy0 + 70 : gy1 - 10]);
  });
  const shown = k * n;
  let d = '';
  pts.forEach(([x, y], i) => {
    const idx = Math.max(0, Math.ceil(i / 2) - 1), u = clamp(shown - idx);
    if (i === 0) { d += `M ${x} ${y - h / 2}`; return; }
    if (u <= 0) return;
    const [px, py] = pts[i - 1];
    d += ` L ${px + (x - px) * u} ${(py + (y - py) * u) - h / 2}`;
  });
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#1C1F26" stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
      <text x={-w / 2 + 24} y={-h / 2 + 40} fontFamily="Poppins" fontWeight={700} fontSize={24} letterSpacing={4} fill="#C8CCD4">DOPAMIN</text>
      {/* kartu */}
      {SEQ.map((s, i) => {
        const a = clamp(shown - i), x = -w / 2 + 40 + (i + 0.5) * cw;
        if (a <= 0) return null;
        const pop = 1 + (a < 1 ? (1 - a) * 0.3 : 0);
        return (
          <g key={i} transform={`translate(${x},${-h / 2 + 120}) scale(${pop})`} opacity={Math.min(1, a * 2)}>
            <rect x={-cw * 0.36} y={-56} width={cw * 0.72} height={96} rx={8} fill="#3A1030" stroke="#FF7BC0" strokeWidth={3} />
            {Array.from({length: 6}).map((_, j) => <rect key={j} x={-cw * 0.3 + (j % 3) * cw * 0.2} y={-48 + Math.floor(j / 3) * 40} width={cw * 0.18} height={34} fill="#FF7BC0" opacity={0.3 + 0.4 * rand(i * 9 + j + Math.floor(t / 8))} />)}
            <rect x={-cw * 0.36} y={-22} width={cw * 0.72} height={14} fill="#050507" />
            <rect x={-cw * 0.34} y={46} width={cw * 0.68} height={30} rx={15} fill={s === 'BARU' ? '#F5D33B' : '#5A606C'} />
            <text x={0} y={68} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={18} fill={s === 'BARU' ? '#1A1A1A' : '#E8ECF4'}>{s}</text>
          </g>
        );
      })}
      {/* sumbu */}
      <line x1={-w / 2 + 40} y1={gy1 - h / 2} x2={w / 2 - 30} y2={gy1 - h / 2} stroke="#5A606C" strokeWidth={3} />
      <path d={d} stroke="#FFC23F" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke="#FFC23F" strokeWidth={22} fill="none" strokeLinejoin="round" opacity={0.15} />
    </g>
  );
};

/* OTAK REWIRE (CTA): otak kecil, jaringan saraf yang putus lalu NYAMBUNG lagi bercahaya emas (k 0..1) */
export const BrainRewire: React.FC<{t: number; k: number}> = ({t, k}) => {
  const nodes = Array.from({length: 11}).map((_, i) => [-170 + rand(i * 3.3) * 360, -150 + rand(i * 7.1) * 230] as [number, number]);
  const links: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [0, 5], [2, 7], [3, 9], [1, 8]];
  return (
    <g>
      <g transform="scale(0.72)"><BrainSide t={t} dim={0.3} /></g>
      {links.map(([a, b], i) => {
        const u = clamp(k * links.length * 0.8 - i * 0.8 + 0.8);
        const [x1, y1] = nodes[a], [x2, y2] = nodes[b];
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={mx - (mx - x1) * 0.25} y2={my - (my - y1) * 0.25} stroke="#7A7F8C" strokeWidth={4} opacity={1 - u} />
            <line x1={x2} y1={y2} x2={mx - (mx - x2) * 0.25} y2={my - (my - y2) * 0.25} stroke="#7A7F8C" strokeWidth={4} opacity={1 - u} />
            {u > 0 && <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * u} y2={y1 + (y2 - y1) * u} stroke="#FFD27A" strokeWidth={6} strokeLinecap="round" />}
            {u > 0 && <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * u} y2={y1 + (y2 - y1) * u} stroke="#FFD27A" strokeWidth={18} opacity={0.18} strokeLinecap="round" />}
          </g>
        );
      })}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={k > i / nodes.length ? '#FFF2C2' : '#9AA0AC'} />)}
      {k > 0.95 && <circle r={260} fill="#FFD27A" opacity={0.08 + 0.04 * Math.sin(t * 0.2)} />}
    </g>
  );
};
