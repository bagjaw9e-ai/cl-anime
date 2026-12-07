// KARTU / MOCKUP BARU video "30 hari v3" (gaya ref-2): kartu rapi miring ±3°, bayangan lembut besar, melayang pelan, sudut 14-18 px,
// bisa "ditempel" (selotip) atau "difoto" (bingkai polaroid + flash putih). Klik = lingkaran teal. Semua isi fiktif & aman (18+ = blur + sensor + badge).
// (0,0) = pusat kartu. t = frame lokal, k = progres aksi 0..1.
import React from 'react';
import {useSid} from '../components/Phone';
import {Censor18Th, PropTag, YEL, YGlow} from '../components/ThirtyProps';

const F = 'Poppins', MONO = '"JetBrains Mono", monospace';
const OUT = '#14161C', TEAL = '#3FD0C0';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };
const back = (x: number) => { const c = 2.2; const v = cl(x) - 1; return 1 + (c + 1) * v * v * v + c * v * v; };

/* ---------- bingkai kartu ---------- */
export type Finish = 'plain' | 'tape' | 'photo';
// shell: bayangan lembut + idle float + selotip / polaroid + flash "difoto" (flash = 0..1 sisa kilat)
export const CardShellTh: React.FC<{w: number; h: number; t: number; tilt?: number; finish?: Finish; fill?: string; r?: number; flash?: number; children: React.ReactNode}> = ({
  w, h, t, tilt = -3, finish = 'plain', fill = '#F6F4EE', r = 18, flash = 0, children,
}) => {
  const id = useSid('cs');
  const fy = Math.sin(t * 0.07) * 6, fr = Math.sin(t * 0.05) * 0.8;
  const P = finish === 'photo' ? 22 : 0, PB = finish === 'photo' ? 70 : 0;
  return (
    <g transform={`translate(0,${fy}) rotate(${tilt + fr})`}>
      <defs><filter id={`${id}s`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={22} /></filter>
        <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={finish === 'photo' ? 4 : r} /></clipPath></defs>
      <rect x={-w / 2 - P + 18} y={-h / 2 - P + 34} width={w + P * 2} height={h + P + PB} rx={r} fill="#000" opacity={0.5} filter={`url(#${id}s)`} />
      {finish === 'photo' && <rect x={-w / 2 - P} y={-h / 2 - P} width={w + P * 2} height={h + P + PB} rx={6} fill="#FBFAF6" stroke="#D8D2C4" strokeWidth={2} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={finish === 'photo' ? 4 : r} fill={fill} />
      <g clipPath={`url(#${id}c)`}>{children}</g>
      {finish === 'tape' && [[-w / 2 + 40, -h / 2 - 6, -28], [w / 2 - 40, -h / 2 - 6, 26]].map(([x, y, a], i) => (
        <g key={i} transform={`translate(${x},${y}) rotate(${a})`}>
          <path d="M -58 -18 L 58 -18 L 54 -10 L 60 0 L 54 10 L 58 18 L -58 18 L -54 10 L -60 0 L -54 -10 Z" fill="#F2E6B8" opacity={0.78} />
        </g>
      ))}
      {flash > 0 && <rect x={-w / 2 - P - 30} y={-h / 2 - P - 30} width={w + P * 2 + 60} height={h + P + PB + 60} rx={20} fill="#FFFFFF" opacity={flash} />}
    </g>
  );
};
// lingkaran klik teal (ref-2)
export const ClickRing: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => k <= 0 || k >= 1 ? null : (
  <g opacity={1 - k}><circle cx={x} cy={y} r={20 + k * 50} fill="none" stroke={TEAL} strokeWidth={8} /><circle cx={x} cy={y} r={16} fill={TEAL} opacity={0.5} /></g>
);
// stempel karet (masuk menghentak: besar → pas + getar)
const Stamp: React.FC<{text: string; k: number; color: string; w?: number; rot?: number; size?: number}> = ({text, k, color, w = 300, rot = -12, size = 64}) => {
  if (k <= 0) return null;
  const s = k < 0.5 ? 2.2 - 1.2 * sm(k * 2) : 1 + 0.05 * Math.sin((k - 0.5) * 30) * (1 - k);
  return (
    <g transform={`rotate(${rot}) scale(${s})`} opacity={cl(k * 3)}>
      <rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.5} rx={14} fill="none" stroke={color} strokeWidth={9} />
      <rect x={-w / 2 + 10} y={-size * 0.75 + 10} width={w - 20} height={size * 1.5 - 20} rx={8} fill="none" stroke={color} strokeWidth={3} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={size} fill={color} letterSpacing={4}>{text}</text>
    </g>
  );
};
// layar HP 18+ (blur pink + sensor + badge)
const Screen18: React.FC<{w: number; h: number; t: number}> = ({w, h, t}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="#FF4F9A" opacity={0.55 + 0.1 * Math.sin(t * 0.3)} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={-w / 4 + i * w / 4} cy={-h / 6 + (i % 2) * h / 4} rx={w / 3} ry={h / 5} fill={['#FF8FC0', '#C9407E', '#FFB0D0'][i]} opacity={0.35} />)}
    <Censor18Th w={w * 0.7} h={h * 0.5} t={t} />
    <rect x={-w / 2 + 8} y={-14} width={w - 16} height={28} fill="#0B0D12" />
  </g>
);
const Phone: React.FC<{w: number; t: number; children: React.ReactNode}> = ({w, children}) => {
  const h = w * 2;
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.16} fill="#1A1D24" stroke="#3A3F4A" strokeWidth={5} />
      <rect x={-w * 0.13} y={-h / 2 + 12} width={w * 0.26} height={12} rx={6} fill="#0B0D12" />
      <g transform="translate(0,6)">{children}</g>
    </g>
  );
};

/* ---------- B3 · mockup HP "Hapus aplikasi?" (tap Hapus → ClickRing) ---------- */
export const UninstallMock: React.FC<{t: number; k: number}> = ({t, k}) => {
  const w = 300, sw = w - 28, sh = w * 2 - 60, tap = cl((k - 0.55) / 0.3);
  return (
    <g>
      <Phone w={w} t={t}>
        <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={30} fill="#232838" />
        {Array.from({length: 12}).map((_, i) => <rect key={i} x={-sw / 2 + 26 + (i % 4) * 62} y={-sh / 2 + 40 + Math.floor(i / 4) * 70} width={44} height={44} rx={12}
          fill={['#5A7AE8', '#5BE37A', '#FFB23F', '#9F7BFF'][i % 4]} opacity={0.35} />)}
        <g transform={`translate(0,${-sh / 2 + 40 + 70 + 22})`}><g transform="translate(-27,0) scale(0.32)"><Screen18 w={140} h={140} t={t} /></g></g>
        <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={30} fill="#000" opacity={0.45} />
        <g transform={`translate(0,60) scale(${back(k * 2.2)})`}>
          <rect x={-120} y={-90} width={240} height={180} rx={22} fill="#F6F4EE" />
          <text y={-38} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill="#1A1D24">Hapus aplikasi?</text>
          <text y={-6} textAnchor="middle" fontFamily={F} fontWeight={600} fontSize={14} fill="#6A707C">data akan dihapus permanen</text>
          <line x1={-120} y1={30} x2={120} y2={30} stroke="#D8D2C4" strokeWidth={2} /><line x1={0} y1={30} x2={0} y2={90} stroke="#D8D2C4" strokeWidth={2} />
          <text x={-60} y={68} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={20} fill="#6A707C">Batal</text>
          <rect x={6} y={36} width={108} height={48} rx={10} fill="#E8343E" opacity={tap > 0 ? 0.25 + 0.6 * (1 - tap) : 0} />
          <text x={60} y={68} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={20} fill="#E8343E">Hapus</text>
          <ClickRing x={60} y={60} k={tap} />
        </g>
      </Phone>
    </g>
  );
};

/* ---------- B6 · kartu "CEK TUBUH": Lapar ✗ · Haus ✗ · Sakit ✗ → stempel AMAN ---------- */
export const BodyCheckCard: React.FC<{t: number; k: number; finish?: Finish}> = ({t, k, finish = 'tape'}) => {
  const rows = ['Lapar', 'Haus', 'Sakit'];
  return (
    <CardShellTh w={460} h={520} t={t} tilt={-3} finish={finish}>
      <rect x={-230} y={-260} width={460} height={96} fill="#2F4A6A" />
      <text x={-196} y={-198} fontFamily={F} fontWeight={800} fontSize={44} fill="#FFFFFF" letterSpacing={3}>CEK TUBUH</text>
      <text x={196} y={-198} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={20} fill="#9FC0E8">MALAM 1</text>
      {rows.map((r, i) => {
        const on = cl((k * 1.3 - i * 0.22) / 0.15);
        return (
          <g key={r} transform={`translate(0,${-100 + i * 100})`}>
            <rect x={-190} y={-34} width={380} height={72} rx={14} fill="#EDEAE0" />
            <text x={-160} y={14} fontFamily={F} fontWeight={700} fontSize={38} fill="#2A2E38">{r}</text>
            <g transform={`translate(140,2) scale(${back(on)})`} opacity={on > 0 ? 1 : 0}>
              <circle r={26} fill="#FFFFFF" stroke="#E8343E" strokeWidth={5} />
              <path d="M -11 -11 L 11 11 M 11 -11 L -11 11" stroke="#E8343E" strokeWidth={7} strokeLinecap="round" />
            </g>
          </g>
        );
      })}
      <g transform="translate(60,200)"><Stamp text="AMAN" k={cl((k - 0.72) / 0.28)} color="#2FA36A" w={280} size={66} /></g>
    </CardShellTh>
  );
};

/* ---------- B14 · tablet abstrak jurnal Zhejiang, kalimat kunci di-highlight kuning (k) ---------- */
export const ZhejiangTablet: React.FC<{t: number; k: number}> = ({t, k}) => {
  const W = 620, H = 440, hl = sm(k);
  const line = (y: number, w: number, o = 1) => <rect x={-W / 2 + 60} y={y} width={w} height={14} rx={7} fill="#9AA1AE" opacity={0.6 * o} />;
  return (
    <CardShellTh w={W + 44} h={H + 44} t={t} tilt={3} fill="#1A1D24" r={36}>
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={14} fill="#FBFAF6" />
      <rect x={-W / 2} y={-H / 2} width={W} height={64} fill="#1F4E79" />
      <text x={-W / 2 + 28} y={-H / 2 + 42} fontFamily={F} fontWeight={800} fontSize={24} fill="#FFFFFF">J Zhejiang Univ Sci B</text>
      <text x={W / 2 - 28} y={-H / 2 + 42} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={16} fill="#BFD8F2">ABSTRACT</text>
      {line(-110, 480)}{line(-84, 500)}
      <rect x={-W / 2 + 50} y={-58} width={520 * hl} height={44} rx={6} fill={YEL} opacity={0.75} />
      <text x={-W / 2 + 60} y={-26} fontFamily={F} fontWeight={800} fontSize={26} fill="#1A1D24">hari ke-7 · testosteron ↑ 145,7%</text>
      {line(10, 460)}{line(36, 510)}{line(62, 380)}{line(100, 480, 0.7)}{line(126, 300, 0.7)}
      <g transform="translate(250,160)"><circle r={30} fill="#1F4E79" /><text y={9} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill="#FFFFFF">Z</text></g>
    </CardShellTh>
  );
};

/* ---------- B23 · kartu diagram otak buku pelajaran: amigdala (bentuk almond) di-stabilo kuning + garis label ---------- */
export const AmygdalaCard: React.FC<{t: number; k: number}> = ({t, k}) => {
  const hl = sm(k * 1.6), lb = sm((k - 0.45) / 0.3);
  return (
    <CardShellTh w={560} h={460} t={t} tilt={-2} finish="tape" fill="#F4F0E4">
      {Array.from({length: 14}).map((_, i) => <line key={i} x1={-280} y1={-200 + i * 32} x2={280} y2={-200 + i * 32} stroke="#9FC0E8" strokeWidth={1.5} opacity={0.5} />)}
      <text x={-240} y={-170} fontFamily={F} fontWeight={800} fontSize={24} fill="#5A6270" letterSpacing={2}>OTAK · TAMPAK SAMPING</text>
      <g transform="translate(-30,30)">
        <path d="M -190 20 C -210 -90 -110 -160 10 -150 C 140 -150 210 -70 190 20 C 180 80 120 100 60 96 C 40 130 0 140 -20 110 C -90 120 -180 100 -190 20 Z" fill="#F2D6CE" stroke="#3A3E48" strokeWidth={4} />
        {[-130, -60, 20, 100].map((x, i) => <path key={x} d={`M ${x} -130 q 20 40 -6 80 q -20 30 6 60`} stroke="#3A3E48" strokeWidth={2.5} fill="none" opacity={0.5} transform={`rotate(${i * 8 - 10},${x},-60)`} />)}
        <path d="M 40 96 C 50 140 60 170 50 200" stroke="#3A3E48" strokeWidth={22} strokeLinecap="round" opacity={0.25} />
        <ellipse cx={30} cy={40} rx={30 + hl * 6} ry={18 + hl * 4} fill={YEL} opacity={0.15 + 0.7 * hl} transform="rotate(-20,30,40)" />
        <ellipse cx={30} cy={40} rx={28} ry={16} fill="#C88070" stroke="#3A3E48" strokeWidth={3} transform="rotate(-20,30,40)" />
        <g opacity={lb}>
          <path d={`M 58 30 L ${58 + 120 * lb} -70`} stroke="#1A1D24" strokeWidth={3} />
          <circle cx={58} cy={30} r={5} fill="#1A1D24" />
          <rect x={170} y={-104} width={150} height={44} rx={8} fill="#1A1D24" />
          <text x={245} y={-74} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} fill={YEL}>AMIGDALA</text>
        </g>
      </g>
    </CardShellTh>
  );
};

/* ---------- B26 · HP 18+ (blur) menembakkan konfeti pink "DOPAMIN" ---------- */
export const DopaminConfettiCard: React.FC<{t: number; k: number}> = ({t, k}) => {
  const pieces = Array.from({length: 26}, (_, i) => ({a: -Math.PI / 2 + (Math.sin(i * 12.9) * 0.9), v: 260 + ((i * 37) % 160), r: (i * 53) % 360, c: ['#FF4F9A', '#FF8FC0', YEL, '#FFFFFF'][i % 4]}));
  const p = sm(k * 1.4);
  return (
    <CardShellTh w={520} h={560} t={t} tilt={3} fill="#2A1626">
      <YGlow r={260} op={0.4} color="#FF4F9A" y={-60} />
      {pieces.map((q, i) => (
        <g key={i} transform={`translate(${Math.cos(q.a) * q.v * p},${40 + Math.sin(q.a) * q.v * p + p * p * 120}) rotate(${q.r + t * 6})`} opacity={p > 0 ? 1 - sm((k - 0.8) / 0.2) * 0.6 : 0}>
          <rect x={-9} y={-5} width={18} height={10} rx={2} fill={q.c} />
        </g>
      ))}
      <g transform="translate(0,90) rotate(-8)"><Phone w={150} t={t}><Screen18 w={128} h={264} t={t} /></Phone></g>
      <g transform={`translate(0,-200) scale(${back(cl((k - 0.15) / 0.3))})`}>
        <rect x={-130} y={-36} width={260} height={66} rx={33} fill="#FF4F9A" />
        <text y={12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={36} fill="#FFFFFF" letterSpacing={3}>DOPAMIN</text>
      </g>
    </CardShellTh>
  );
};

/* ---------- B31 · notifikasi 18+ blur (banner lock screen) ---------- */
export const Notif18Card: React.FC<{t: number; k: number}> = ({t, k}) => {
  const sh = Math.sin(t * 2.2) * 6 * (1 - sm(k));
  return (
    <g transform={`translate(${sh},0)`}>
      <CardShellTh w={600} h={170} t={t} tilt={-2} fill="#F2F2F6" r={34}>
        <g transform="translate(-230,0)"><rect x={-44} y={-44} width={88} height={88} rx={22} fill="#FF4F9A" /><g transform="scale(0.45)"><Censor18Th w={130} h={130} t={t} /></g></g>
        <text x={-160} y={-24} fontFamily={F} fontWeight={800} fontSize={26} fill="#1A1D24">Notifikasi baru</text>
        <rect x={-160} y={4} width={330} height={22} rx={11} fill="#B8BCC6" />
        <rect x={-160} y={36} width={230} height={22} rx={11} fill="#B8BCC6" />
        <rect x={-168} y={-2} width={350} height={66} rx={10} fill="#9AA0AC" opacity={0.55} />
        <text x={250} y={-24} textAnchor="end" fontFamily={F} fontWeight={600} fontSize={18} fill="#6A707C">sekarang</text>
        <g transform="translate(240,30)"><circle r={24} fill="#E8343E" /><text y={7} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={18} fill="#FFFFFF">18+</text></g>
      </CardShellTh>
    </g>
  );
};

/* ---------- B33 · kartu agenda harian kosong → stiker aktivitas ditempel satu per satu (k) ---------- */
const StickerIcon: React.FC<{kind: number}> = ({kind}) => {
  switch (kind) {
    case 0: return <g><ellipse cx={-4} cy={6} rx={30} ry={16} fill="#3A3E48" /><rect x={20} y={0} width={34} height={10} rx={5} fill="#3A3E48" /><ellipse cx={-4} cy={2} rx={22} ry={8} fill="#FFD23F" /></g>; // wajan
    case 1: return <g><path d="M -34 -20 L 0 -12 L 34 -20 L 34 22 L 0 30 L -34 22 Z" fill="#FFFFFF" stroke="#3A3E48" strokeWidth={4} /><line x1={0} y1={-12} x2={0} y2={30} stroke="#3A3E48" strokeWidth={3} /></g>; // buku
    case 2: return <g><circle r={26} fill="#FFFFFF" stroke="#3A3E48" strokeWidth={4} /><path d="M -12 -14 L 4 -4 L -4 8 L 12 20 M 4 -4 L 16 -10" stroke="#3A3E48" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-12} cy={-20} r={6} fill="#3A3E48" /></g>; // lari
    default: return <g><path d="M -22 -16 L 22 -16 L 18 24 L -18 24 Z" fill="#FFFFFF" stroke="#3A3E48" strokeWidth={4} /><path d="M 22 -6 q 16 0 14 14 q -2 10 -16 8" stroke="#3A3E48" strokeWidth={4} fill="none" /><path d="M -8 -26 q 6 -8 0 -16 M 6 -26 q 6 -8 0 -16" stroke="#9AA0AC" strokeWidth={3} fill="none" /></g>; // kopi
  }
};
export const AgendaCard: React.FC<{t: number; k: number}> = ({t, k}) => {
  const items: Array<[string, string, string]> = [['07.00', 'MASAK', '#FFB23F'], ['10.00', 'BACA', '#6FA8FF'], ['16.00', 'OLAHRAGA', '#5BE37A'], ['19.00', 'NGOPI BARENG', '#FF8FC0']];
  return (
    <CardShellTh w={560} h={600} t={t} tilt={2} finish="tape">
      <text x={-240} y={-236} fontFamily={F} fontWeight={800} fontSize={40} fill="#1A1D24" letterSpacing={2}>AGENDA</text>
      <text x={240} y={-236} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#6A707C">MINGGU KE-3</text>
      {items.map(([tm, lb, c], i) => {
        const on = cl((k * 1.25 - i * 0.22) / 0.14), y = -150 + i * 116;
        const s = on < 1 ? 1.6 - 0.6 * back(on) : 1;
        return (
          <g key={lb} transform={`translate(0,${y})`}>
            <text x={-240} y={12} fontFamily={MONO} fontWeight={700} fontSize={24} fill="#8A909C">{tm}</text>
            <line x1={-140} y1={44} x2={250} y2={44} stroke="#D8D2C4" strokeWidth={2} />
            {on > 0 && <g transform={`translate(54,0) rotate(${(i % 2 ? 3 : -3)}) scale(${s})`} opacity={cl(on * 3)}>
              <rect x={-180} y={-40} width={360} height={80} rx={40} fill={c} stroke="#FFFFFF" strokeWidth={6} />
              <g transform="translate(-130,0) scale(0.8)"><StickerIcon kind={i} /></g>
              <text x={20} y={12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={lb.length > 8 ? 26 : 32} fill="#1A1D24">{lb}</text>
            </g>}
          </g>
        );
      })}
    </CardShellTh>
  );
};

/* ---------- B41 · kartu "NORMAL ✓" (mimpi basah = proses alami tubuh) ---------- */
export const NormalCard: React.FC<{t: number; k: number}> = ({t, k}) => {
  const ck = sm(k * 1.8);
  return (
    <CardShellTh w={500} h={380} t={t} tilt={-3} finish="photo" flash={cl(1 - k * 8)}>
      <rect x={-250} y={-190} width={500} height={380} fill="#E6F6EE" />
      <text x={0} y={-112} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={26} fill="#4A7A62" letterSpacing={3}>MIMPI BASAH</text>
      <g transform="translate(-90,30)">
        <circle r={80} fill="#2FA36A" />
        <path d={`M -38 4 L -10 32 L 42 -26`} stroke="#FFFFFF" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={140} strokeDashoffset={140 * (1 - ck)} />
      </g>
      <text x={110} y={50} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={60} fill="#1E6A46">NORMAL</text>
      <text x={110} y={100} textAnchor="middle" fontFamily={F} fontWeight={600} fontSize={22} fill="#4A7A62">proses alami tubuh</text>
    </CardShellTh>
  );
};

/* ---------- B42 · infografis kaca: gelas terisi pelan lalu meluap ALAMI, label "ORGANIK" ---------- */
export const OrganikGlassCard: React.FC<{t: number; k: number}> = ({t, k}) => {
  const lvl = sm(k / 0.75), over = cl((k - 0.7) / 0.3), wob = Math.sin(t * 0.2) * 3;
  const top = -130, bot = 130, y = bot - (bot - top) * lvl;
  return (
    <CardShellTh w={520} h={600} t={t} tilt={2} fill="#14262C">
      <rect x={-260} y={-300} width={520} height={600} fill="#FFFFFF" opacity={0.04} />
      <text x={0} y={-226} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#BFE8F2" letterSpacing={3}>CARA TUBUH</text>
      {/* tetes dari keran di atas, pelan */}
      <g transform="translate(0,-190)"><rect x={-40} y={-16} width={80} height={24} rx={8} fill="#8A96A4" /><rect x={-8} y={8} width={16} height={18} fill="#8A96A4" /></g>
      {[0, 1].map((i) => { const ph = ((t / 24) + i * 0.5) % 1; return <ellipse key={i} cx={0} cy={-160 + ph * (y + 140)} rx={6} ry={9} fill="#6FD0FF" opacity={k < 0.95 ? 0.9 : 0} />; })}
      <g transform="translate(0,20)">
        <path d={`M -100 ${top} L 100 ${top} L 80 ${bot} L -80 ${bot} Z`} fill="#FFFFFF" opacity={0.08} />
        <path d={`M ${-100 + (y - top) / (bot - top) * 20} ${y} Q 0 ${y + wob} ${100 - (y - top) / (bot - top) * 20} ${y} L 80 ${bot} L -80 ${bot} Z`} fill="#4FB8E0" opacity={0.85} />
        {over > 0 && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 100} ${top} q ${sd * 16} 10 ${sd * 14} ${40 + over * 200}`} stroke="#4FB8E0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />)}
        {over > 0 && <ellipse cx={0} cy={bot + 20} rx={60 + over * 140} ry={12} fill="#4FB8E0" opacity={0.5} />}
        <path d={`M -100 ${top} L 100 ${top} L 80 ${bot} L -80 ${bot} Z`} fill="none" stroke="#DDF4FA" strokeWidth={6} />
        <path d={`M -80 ${top + 20} L -66 ${bot - 20}`} stroke="#FFFFFF" strokeWidth={8} opacity={0.3} strokeLinecap="round" />
      </g>
      <g transform={`translate(0,232) scale(${back(cl((k - 0.75) / 0.2))})`}>
        <rect x={-130} y={-34} width={260} height={64} rx={32} fill="#5BE37A" />
        <text y={12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#10301C" letterSpacing={3}>ORGANIK</text>
      </g>
    </CardShellTh>
  );
};

/* ---------- B43 · kartu: HP 18+ (blur) + kotak tisu, distempel merah "PAKSAAN" ---------- */
export const PaksaanCard: React.FC<{t: number; k: number}> = ({t, k}) => (
  <CardShellTh w={560} h={480} t={t} tilt={-3} finish="tape" fill="#EDEAE2">
    <g transform="translate(-110,0) rotate(-6)"><Phone w={130} t={t}><Screen18 w={110} h={228} t={t} /></Phone></g>
    <g transform="translate(120,90)">
      <path d="M -90 -70 L 90 -70 L 90 50 L -90 50 Z" fill="#7FB8E8" stroke={OUT} strokeWidth={5} />
      <path d="M -40 -70 Q 0 -90 40 -70" fill="none" stroke={OUT} strokeWidth={4} />
      <path d="M -14 -72 Q -4 -120 18 -110 Q 30 -90 14 -72 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={3} />
      <path d="M -90 -10 L 90 -10" stroke="#5A90C8" strokeWidth={8} />
    </g>
    <g transform="translate(10,10)"><Stamp text="PAKSAAN" k={k} color="#D8262E" w={420} size={72} rot={-14} /></g>
  </CardShellTh>
);

/* ---------- B28 · chip "LINK DI BIO" melayang + kartu fisik PMO SAVIOR (GlowCardTh di tangan dari pose) ---------- */
export const LinkBioChip: React.FC<{t: number; k: number}> = ({t, k}) => (
  <g transform={`translate(0,${Math.sin(t * 0.1) * 8}) scale(${back(k * 2)})`}>
    <YGlow r={160} op={0.4} color="#FFB23F" />
    <rect x={-190} y={-44} width={380} height={88} rx={44} fill="#1A1208" stroke="#FFB23F" strokeWidth={5} />
    <g transform="translate(-130,0)"><path d="M -18 6 a 12 12 0 0 1 0 -17 l 10 -10 a 12 12 0 0 1 17 17 l -5 5 M 18 -6 a 12 12 0 0 1 0 17 l -10 10 a 12 12 0 0 1 -17 -17 l 5 -5" stroke="#FFD27A" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
    <text x={24} y={14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={38} fill="#FFE7A6" letterSpacing={3}>LINK DI BIO</text>
    <PropTag x={0} y={80} text="NEUROPLASTICITY" />
  </g>
);
