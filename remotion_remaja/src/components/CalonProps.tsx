// PROPS & FURNITUR BARU video "calon suami pecandu PMO" (pose suami di Character.tsx, pose istri di WifeCharacter.tsx).
// Semua aset baru (bukan HandsetEm/PhoneKt/Censor18Kt/BedEdge lama). Objek penting menyala KUNING (ala ref-1) + label kecil putih.
// Konten 18+ HANYA BlurCs: bidang blur gaussian pink-peach + sensor bar hitam + badge "18+". Tanpa ketelanjangan/cairan tubuh.
import React from 'react';
import {useSid} from './Phone';

type Pt = {x: number; y: number};
type Arm = {sh: Pt; el: Pt; hand: Pt; a2: number};
export type CsGeo = {cur: string; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; tx: number; pitchDY: number; noProps?: boolean;
  noFurn?: boolean; pelvisY: number; k?: number; ex?: string; back?: number};

export const CS_POSES = [
  'handing_over_seserahan', 'sitting_proper_at_lamaran', 'phone_vibrating_in_pocket', 'lying_in_bed_scrolling_one_hand',
  'turning_away_on_bed_sulking', 'kicking_blanket_angry', 'sneaking_to_bathroom_with_phone', 'flinching_from_mirror',
  'denying_with_both_hands_up', 'fist_on_dining_table', 'glaring_at_wife_over_plate', 'sitting_alone_in_bathroom_corner_phone',
  'nodding_without_listening', 'wearing_headphones_at_patio', 'typing_search_under_table', 'shaking_restless_on_rattan_chair',
  'staring_blank_at_family_shelf',
  // tambahan (dibutuhkan storyboard, juga BARU)
  'laughing_on_bed_edge_with_wife', 'pointing_phone_demanding_on_bed', 'sitting_on_bed_watching_cold', 'promising_with_raised_palm',
] as const;

export const F = 'Poppins';
export const INK = '#14161C';
export const YEL = '#FFC93C';
export const PINKG = '#FF4F9A';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- label kecil putih kapital (ala ref-1) di pill gelap tipis ---------- */
export const TagCs: React.FC<{x: number; y: number; text: string; s?: number; color?: string; bg?: string}> = ({x, y, text, s = 1, color = '#FFFFFF', bg = '#14161C'}) => {
  const w = text.length * 15 + 30;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-w / 2} y={-19} width={w} height={34} rx={17} fill={bg} opacity={0.82} />
      <text y={6} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={20} letterSpacing={2.2} fill={color}>{text}</text>
    </g>
  );
};

/* ---------- cahaya objek penting kuning (halo berlapis, tanpa filter) ---------- */
export const GlowCs: React.FC<{r: number; op?: number; color?: string; x?: number; y?: number}> = ({r, op = 0.55, color = YEL, x = 0, y = 0}) => (
  <g>{[1, 0.68, 0.42].map((f, i) => <circle key={i} cx={x} cy={y} r={r * f} fill={color} opacity={op * (0.14 + i * 0.13)} />)}</g>
);

/* ---------- 18+ BARU: blur gaussian (bidang warna lembut bergerak) + sensor bar + badge ---------- */
export const BlurCs: React.FC<{w: number; h: number; t: number; seed?: number; badge?: number; r?: number}> = ({w, h, t, seed = 2, badge = 1, r}) => {
  const id = useSid('bl');
  const pal = ['#FF9BB5', '#F7B7A3', '#E86A92', '#FFD0C2', '#C9507A'];
  return (
    <g>
      <defs>
        <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r ?? Math.min(w, h) * 0.05} /></clipPath>
        <filter id={`${id}f`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={Math.max(4, w * 0.07)} /></filter>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#E58AA6" />
        <g filter={`url(#${id}f)`}>
          {Array.from({length: 6}).map((_, i) => (
            <ellipse key={i} cx={(rnd(seed + i) - 0.5) * w * 0.9 + Math.sin(t * 0.04 + i) * w * 0.08} cy={(rnd(seed * 3 + i) - 0.5) * h * 0.9 + Math.cos(t * 0.035 + i) * h * 0.06}
              rx={w * (0.22 + rnd(i + seed) * 0.18)} ry={h * (0.14 + rnd(i * 2 + seed) * 0.12)} fill={pal[i % pal.length]} />
          ))}
        </g>
        <rect x={-w / 2} y={-h * 0.08} width={w} height={h * 0.16} fill="#060608" />
      </g>
      {badge > 0 && (
        <g transform={`translate(${w / 2 - Math.max(20, w * 0.17)},${-h / 2 + Math.max(16, h * 0.12)}) scale(${Math.max(0.55, w / 150) * badge})`}>
          <rect x={-26} y={-15} width={52} height={30} rx={15} fill="#FF2E4D" stroke="#FFFFFF" strokeWidth={3} />
          <text y={7} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={18} fill="#FFFFFF">18+</text>
        </g>
      )}
    </g>
  );
};

/* ---------- HP BARU: casing ungu-tua doff, bingkai tipis, notch pil, lensa ganda di belakang ---------- */
export type CsPhoneMode = 'adult' | 'search' | 'off' | 'back' | 'scroll' | 'lock';
export const PhoneCs: React.FC<{w?: number; t: number; mode?: CsPhoneMode; glow?: number; glowColor?: string; k?: number}> = ({
  w = 70, t, mode = 'adult', glow = 1, glowColor = PINKG, k = 0,
}) => {
  const h = w * 2.05, r = w * 0.16, sw = w * 0.88, sh = h * 0.9, u = w / 100;
  return (
    <g>
      {glow > 0 && mode !== 'off' && <GlowCs r={h * 0.95} op={0.55 * glow} color={glowColor} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#2A2436" stroke="#0C0A12" strokeWidth={u * 3} />
      {mode === 'back' ? (
        <g>
          <rect x={-w / 2 + u * 10} y={-h / 2 + u * 10} width={w * 0.42} height={w * 0.42} rx={u * 10} fill="#3A334A" />
          {[0, 1].map((i) => <circle key={i} cx={-w / 2 + u * 21 + i * u * 20} cy={-h / 2 + u * 21 + i * u * 20} r={u * 8} fill="#0C0A12" stroke="#5A5270" strokeWidth={u * 2} />)}
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={glowColor} opacity={0.12 + 0.06 * Math.sin(t * 0.4)} />
        </g>
      ) : (
        <g>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={r * 0.75} fill={mode === 'off' ? '#0E0C14' : '#14101C'} />
          {mode === 'adult' && <BlurCs w={sw * 0.92} h={sh * 0.62} t={t} badge={1} />}
          {mode === 'adult' && (
            <g>
              <rect x={-sw * 0.42} y={sh * 0.36} width={sw * 0.84} height={u * 4} rx={u * 2} fill="#4A2A3A" />
              <rect x={-sw * 0.42} y={sh * 0.36} width={sw * 0.84 * ((t / 180) % 1)} height={u * 4} rx={u * 2} fill="#FF4F9A" />
            </g>
          )}
          {mode === 'scroll' && (() => {
            const off = (t * 2.2) % (sh * 0.5);
            return (
              <g>
                <clipPath id="csScrollClip"><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={r * 0.75} /></clipPath>
                <g clipPath="url(#csScrollClip)">
                  {[-1, 0, 1, 2].map((i) => (
                    <g key={i} transform={`translate(0,${i * sh * 0.5 - off})`}>
                      <BlurCs w={sw * 0.9} h={sh * 0.42} t={t + i * 30} seed={i + 5} badge={i === 0 ? 1 : 0.8} />
                    </g>
                  ))}
                </g>
              </g>
            );
          })()}
          {mode === 'search' && (
            <g>
              <rect x={-sw * 0.44} y={-sh * 0.4} width={sw * 0.88} height={u * 16} rx={u * 8} fill="#F2EEF6" />
              <circle cx={-sw * 0.32} cy={-sh * 0.4 + u * 8} r={u * 4.5} fill="none" stroke="#6A6478" strokeWidth={u * 2} />
              <g transform={`translate(${-sw * 0.12},${-sh * 0.4 + u * 8})`}>
                {Array.from({length: Math.min(6, Math.floor((t / 4) % 9))}).map((_, i) => <rect key={i} x={i * u * 9} y={-u * 3} width={u * 7} height={u * 6} rx={u * 2} fill="#C9C2D6" />)}
              </g>
              {[0, 1, 2].map((i) => <g key={i} transform={`translate(0,${-sh * 0.12 + i * sh * 0.22})`}><BlurCs w={sw * 0.84} h={sh * 0.17} t={t} seed={i * 4 + 1} badge={i === 0 ? 0.7 : 0} /></g>)}
            </g>
          )}
          {mode === 'lock' && (
            <g>
              <text y={-sh * 0.22} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={u * 22} fill="#F2EEF6">23:47</text>
              <rect x={-sw * 0.4} y={-sh * 0.05} width={sw * 0.8} height={u * 26} rx={u * 6} fill="#2E2840" />
              <rect x={-sw * 0.34} y={0} width={sw * 0.5} height={u * 5} rx={u * 2.5} fill="#8A80A0" />
            </g>
          )}
          <rect x={-u * 12} y={-sh / 2 + u * 4} width={u * 24} height={u * 6} rx={u * 3} fill="#05040A" />
          <path d={`M ${-sw / 2 + u * 6} ${-sh / 2 + u * 30} L ${-sw / 2 + u * 30} ${-sh / 2 + u * 6}`} stroke="#FFFFFF" strokeWidth={u * 5} opacity={0.1} strokeLinecap="round" />
          {k > 0 && <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={r * 0.75} fill="#FFFFFF" opacity={0.6 * k} />}
        </g>
      )}
      <rect x={w / 2 - u * 1} y={-h * 0.22} width={u * 3} height={h * 0.12} rx={u} fill="#0C0A12" />
    </g>
  );
};

/* ---------- SESERAHAN: nampan hantaran rotan-emas + kain songket + kotak berpita + bunga melati ---------- */
export const SeserahanCs: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <GlowCs r={130} op={0.25} color="#FFE2A8" />
    <path d="M -110 10 L 110 10 L 96 34 L -96 34 Z" fill="#C9973E" stroke="#7A5420" strokeWidth={3} />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-96 + i * 24} 12 L ${-88 + i * 24} 32`} stroke="#8E6428" strokeWidth={2.5} />)}
    <path d="M -96 10 Q -60 -20 -4 -14 Q 60 -22 96 10 Z" fill="#7A1E3A" />
    <path d="M -86 6 Q -50 -12 0 -8 Q 50 -14 86 6" stroke="#E8C46A" strokeWidth={3} fill="none" strokeDasharray="6 5" />
    <g transform={`translate(0,${-44 + Math.sin(t * 0.08) * 1.5})`}>
      <rect x={-50} y={-34} width={100} height={60} rx={8} fill="#F4E9D2" stroke="#B8945A" strokeWidth={3} />
      <rect x={-50} y={-34} width={100} height={14} rx={6} fill="#E9D8B4" />
      <rect x={-6} y={-34} width={12} height={60} fill="#C0283A" />
      <path d="M 0 -36 C -26 -60 -34 -36 -6 -34 M 0 -36 C 26 -60 34 -36 6 -34" stroke="#C0283A" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
    {[-80, -64, 66, 82].map((x, i) => (
      <g key={i} transform={`translate(${x},${-4 - (i % 2) * 10})`}>
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-6} rx={4} ry={7} fill="#FFFFFF" transform={`rotate(${a})`} />)}
        <circle r={3.4} fill="#F2D06A" />
      </g>
    ))}
  </g>
);

/* ---------- kotak cincin beludru merah terbuka + cincin berkilau ---------- */
export const RingBoxCs: React.FC<{t: number; s?: number; open?: number}> = ({t, s = 1, open = 1}) => (
  <g transform={`scale(${s})`}>
    <GlowCs r={70} op={0.35} color="#FFE7A0" />
    <path d="M -36 0 L 36 0 L 32 30 L -32 30 Z" fill="#A3192E" stroke="#5A0A18" strokeWidth={3} />
    <g transform={`rotate(${-70 * open},-34,0)`}><path d="M -36 0 L 36 0 L 32 -26 L -32 -26 Z" fill="#C0283A" stroke="#5A0A18" strokeWidth={3} /></g>
    <rect x={-28} y={2} width={56} height={18} rx={6} fill="#5A0A18" />
    <ellipse cx={0} cy={-4} rx={13} ry={11} fill="none" stroke="#F2D06A" strokeWidth={5} />
    <path d="M -6 -18 L 0 -26 L 6 -18 L 0 -12 Z" fill="#DFF6FF" stroke="#9FD8F0" strokeWidth={1.5} />
    {[0, 1, 2].map((i) => { const ph = ((t / 30) + i / 3) % 1; return (
      <path key={i} d="M 0 -7 L 1.6 -1.6 L 7 0 L 1.6 1.6 L 0 7 L -1.6 1.6 L -7 0 L -1.6 -1.6 Z" fill="#FFFFFF" opacity={Math.sin(ph * Math.PI)}
        transform={`translate(${-14 + i * 14},${-30 - i * 4}) scale(${0.6 + Math.sin(ph * Math.PI) * 0.8})`} />
    ); })}
  </g>
);

/* ---------- kursi tamu kayu jati ukir (lamaran) ---------- */
export const GuestChairCs: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-96} y={-150} width={192} height={30} rx={10} fill="#7A4A2A" />
    <rect x={-100} y={-160} width={200} height={26} rx={12} fill="#C9A36A" />
    <path d="M -90 -160 L -94 -400 Q 0 -440 94 -400 L 90 -160 Z" fill="#6E4226" stroke="#4A2C18" strokeWidth={4} />
    <path d="M -64 -190 L -66 -370 Q 0 -398 66 -370 L 64 -190 Z" fill="#C9A36A" />
    <path d="M -40 -290 Q 0 -340 40 -290 Q 0 -250 -40 -290 Z" fill="#B08850" />
    {[-82, 82].map((x) => <rect key={x} x={x - 7} y={-130} width={14} height={130} rx={4} fill="#5A361E" />)}
  </g>
);

/* ---------- KASUR samping (rangka kayu, kasur, bantal, selimut) ---------- */
export const BedCs: React.FC<{w?: number; top?: number; t?: number; blanket?: number; pillow?: boolean; head?: 'left' | 'right'}> = ({w = 620, top = -200, t = 0, blanket = 1, pillow = true, head = 'left'}) => {
  const hx = head === 'left' ? -w / 2 : w / 2;
  return (
    <g>
      <rect x={-w / 2} y={top + 46} width={w} height={-top - 66} rx={8} fill="#5A3826" />
      {[-w / 2 + 14, w / 2 - 28].map((x) => <rect key={x} x={x} y={-30} width={14} height={30} fill="#3E2618" />)}
      <rect x={hx - (head === 'left' ? 26 : 0)} y={top - 170} width={26} height={-top + 170 - 20} rx={8} fill="#6E4630" />
      <rect x={-w / 2 + 10} y={top} width={w - 20} height={58} rx={18} fill="#ECE6F2" />
      <rect x={-w / 2 + 10} y={top + 40} width={w - 20} height={14} fill="#C9C0D6" />
      {pillow && <ellipse cx={hx + (head === 'left' ? 90 : -90)} cy={top - 12} rx={84} ry={30} fill="#FFFFFF" stroke="#D8D0E2" strokeWidth={3} />}
      {blanket > 0 && (
        <path d={`M ${head === 'left' ? -w / 2 + 170 : -w / 2 + 6} ${top - 6} Q ${0} ${top - 20 + Math.sin(t * 0.05) * 3} ${head === 'left' ? w / 2 - 6 : w / 2 - 170} ${top - 4} L ${w / 2 - 6} ${top + 70} L ${-w / 2 + 6} ${top + 70} Z`}
          fill="#5E6FB8" opacity={blanket} />
      )}
    </g>
  );
};

/* ---------- tepi kasur (duduk) ---------- */
export const BedSeatCs: React.FC<{w?: number}> = ({w = 360}) => (
  <g>
    <rect x={-w / 2} y={-112} width={w} height={92} rx={8} fill="#5A3826" />
    <rect x={-w / 2 - 6} y={-158} width={w + 12} height={56} rx={18} fill="#ECE6F2" />
    <path d={`M ${-w / 2 - 6} -120 Q 0 -96 ${w / 2 + 6} -120 L ${w / 2 + 6} -70 L ${-w / 2 - 6} -70 Z`} fill="#5E6FB8" />
  </g>
);

/* ---------- kursi ROTAN teras (anyaman, sandaran melengkung, sandaran tangan) ---------- */
export const RattanChairCs: React.FC<{s?: number; front?: boolean}> = ({s = 1, front}) => (
  <g transform={`scale(${s})`}>
    {!front && (
      <g>
        <path d="M -130 -150 Q -150 -380 0 -400 Q 150 -380 130 -150 Z" fill="#B98A4E" stroke="#7A5428" strokeWidth={5} />
        {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${-110 + i * 30} -170 Q ${-100 + i * 28} -300 ${-50 + i * 15} -380`} stroke="#8E6432" strokeWidth={3} fill="none" opacity={0.7} />)}
        {Array.from({length: 6}).map((_, i) => <path key={i} d={`M -124 ${-180 - i * 36} Q 0 ${-196 - i * 36} 124 ${-180 - i * 36}`} stroke="#D6AC6E" strokeWidth={3} fill="none" opacity={0.6} />)}
        <rect x={-130} y={-166} width={260} height={34} rx={14} fill="#E9DCC0" />
      </g>
    )}
    {front && (
      <g>
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M ${sd * 150} -260 Q ${sd * 170} -200 ${sd * 140} -150 L ${sd * 140} 0`} stroke="#9A6E38" strokeWidth={18} fill="none" strokeLinecap="round" />
            <path d={`M ${sd * 150} -260 Q ${sd * 170} -200 ${sd * 140} -150`} stroke="#C99A58" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <rect x={-136} y={-138} width={272} height={20} rx={8} fill="#9A6E38" />
        {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-124 + i * 31} -120 L ${-116 + i * 31} -12`} stroke="#9A6E38" strokeWidth={6} />)}
      </g>
    )}
  </g>
);

/* ---------- headphone besar over-ear (hitam + bantalan, not musik bocor) ---------- */
export const HeadphonesCs: React.FC<{t: number; leak?: number}> = ({t, leak = 1}) => (
  <g>
    <path d="M -96 -10 Q -104 -150 0 -150 Q 104 -150 96 -10" stroke="#1C1C24" strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M -90 -40 Q -94 -134 0 -136" stroke="#4A4A58" strokeWidth={5} fill="none" opacity={0.7} />
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${sd * 92},10)`}>
        <rect x={-24} y={-42} width={48} height={84} rx={22} fill="#26262E" stroke="#0C0C10" strokeWidth={3} />
        <rect x={sd > 0 ? -30 : 6} y={-34} width={24} height={68} rx={12} fill="#3A3A46" />
        <circle cx={0} cy={0} r={8} fill="#FF4F9A" opacity={0.6 + 0.4 * Math.sin(t * 0.5)} />
      </g>
    ))}
    {leak > 0 && [0, 1, 2, 3].map((i) => {
      const ph = ((t / 50) + i / 4) % 1, sd = i % 2 ? 1 : -1;
      return (
        <g key={i} opacity={Math.sin(ph * Math.PI) * leak} transform={`translate(${sd * (130 + ph * 70)},${-20 - ph * 110}) rotate(${sd * 14})`}>
          <ellipse cx={0} cy={0} rx={10} ry={7.5} fill="#F4F1EA" transform="rotate(-20)" />
          <rect x={7} y={-34} width={4} height={34} fill="#F4F1EA" />
          {i % 2 === 0 && <path d="M 11 -34 Q 24 -28 20 -14" stroke="#F4F1EA" strokeWidth={4} fill="none" />}
        </g>
      );
    })}
  </g>
);

/* ---------- meja makan (potongan depan) ---------- */
export const DiningTableCs: React.FC<{w?: number; top?: number; t?: number; jump?: number; plate?: boolean}> = ({w = 420, top = -250, t = 0, jump = 0, plate = true}) => (
  <g>
    <rect x={-w / 2} y={top} width={w} height={22} rx={6} fill="#8E5A34" />
    <rect x={-w / 2} y={top + 22} width={w} height={14} fill="#6E4226" />
    {[-w / 2 + 20, w / 2 - 40].map((x) => <rect key={x} x={x} y={top + 30} width={20} height={-top - 30} fill="#5A361E" />)}
    {plate && (
      <g transform={`translate(60,${top - 6})`}>
        <ellipse cx={0} cy={0} rx={70} ry={14} fill="#F4F1EA" stroke="#C9C4BA" strokeWidth={3} />
        <ellipse cx={0} cy={-2} rx={44} ry={8} fill="#E8B46A" />
        <g transform={`translate(${100 + jump * 10},${-jump * 70}) rotate(${-20 + jump * 200})`}>
          <ellipse cx={0} cy={0} rx={12} ry={7} fill="#D9DCE6" stroke="#8A90A0" strokeWidth={2} />
          <rect x={10} y={-2} width={46} height={5} rx={2} fill="#D9DCE6" stroke="#8A90A0" strokeWidth={1.5} />
        </g>
      </g>
    )}
  </g>
);

/* ---------- meja kecil teras (bundar, kaki besi) ---------- */
export const PatioTableCs: React.FC<{top?: number}> = ({top = -250}) => (
  <g>
    <ellipse cx={0} cy={top} rx={170} ry={22} fill="#6E4A2E" />
    <ellipse cx={0} cy={top - 6} rx={170} ry={22} fill="#9A6E44" />
    <path d={`M -10 ${top + 14} L -60 0 M 10 ${top + 14} L 60 0`} stroke="#2A2A32" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/* ---------- pojok kamar mandi (keramik dinding + lantai, keset) ---------- */
export const BathCornerCs: React.FC<{t?: number}> = ({t = 0}) => (
  <g>
    <rect x={-260} y={-560} width={520} height={560} fill="#9FB8C2" />
    {Array.from({length: 8}).map((_, i) => <line key={`h${i}`} x1={-260} y1={-i * 70} x2={260} y2={-i * 70} stroke="#7E98A4" strokeWidth={3} />)}
    {Array.from({length: 8}).map((_, i) => <line key={`v${i}`} x1={-260 + i * 74} y1={-560} x2={-260 + i * 74} y2={0} stroke="#7E98A4" strokeWidth={3} />)}
    <rect x={-170} y={-12} width={340} height={20} rx={8} fill="#6A7E9A" />
    <path d="M 200 -470 Q 200 -440 214 -420" stroke="#C9D2DA" strokeWidth={10} fill="none" strokeLinecap="round" />
    <circle cx={214} cy={-400 + ((t * 3) % 90)} r={5} fill="#BFEAFF" opacity={1 - ((t * 3) % 90) / 90} />
  </g>
);

/* ---------- bantal (dibawa istri) ---------- */
export const PillowCs: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -70 -30 Q -80 0 -70 30 Q 0 42 70 30 Q 80 0 70 -30 Q 0 -42 -70 -30 Z" fill="#FFFFFF" stroke="#D8D0E2" strokeWidth={3} />
    <path d="M -50 -10 Q 0 4 50 -12" stroke="#E6DEEE" strokeWidth={3} fill="none" />
  </g>
);

/* ---------- cangkir teh + uap ---------- */
export const TeaCupCs: React.FC<{t: number; s?: number; saucer?: boolean}> = ({t, s = 1, saucer = true}) => (
  <g transform={`scale(${s})`}>
    {saucer && <ellipse cx={0} cy={22} rx={42} ry={9} fill="#F4F1EA" stroke="#C9C4BA" strokeWidth={2} />}
    <path d="M -28 -16 L 28 -16 Q 26 22 0 24 Q -26 22 -28 -16 Z" fill="#FFFFFF" stroke="#C9C4BA" strokeWidth={3} />
    <ellipse cx={0} cy={-16} rx={28} ry={6} fill="#C98A4A" />
    <path d="M 28 -8 Q 44 -6 40 8 Q 36 16 24 12" stroke="#FFFFFF" strokeWidth={5} fill="none" />
    {[0, 1].map((i) => { const ph = ((t / 60) + i * 0.5) % 1; return (
      <path key={i} d={`M ${-8 + i * 14} -24 q -8 -14 0 -28 q 8 -14 0 -28`} stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={Math.sin(ph * Math.PI) * 0.6}
        transform={`translate(0,${-ph * 20})`} />
    ); })}
  </g>
);

/* ---------- buku rencana keluarga (planner terbuka: rumah, tabungan, sekolah) ---------- */
export const PlannerCs: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -110 -70 L 0 -60 L 0 70 L -110 80 Z" fill="#FBF7EE" stroke="#CFC6B2" strokeWidth={3} />
    <path d="M 110 -70 L 0 -60 L 0 70 L 110 80 Z" fill="#F4EEE0" stroke="#CFC6B2" strokeWidth={3} />
    <text x={-55} y={-36} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={13} fill="#5A4A3A">RENCANA</text>
    <g transform="translate(-55,4)"><path d="M -22 4 L 0 -16 L 22 4 L 22 26 L -22 26 Z" fill="#5FB8A8" /><rect x={-6} y={10} width={12} height={16} fill="#FBF7EE" /></g>
    <g transform="translate(55,-24)"><ellipse rx={22} ry={16} fill="#F2B84A" /><text y={6} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={16} fill="#FFFFFF">Rp</text></g>
    <g transform="translate(55,30)"><path d="M -24 0 L 0 -12 L 24 0 L 0 12 Z" fill="#3A4A7A" /><rect x={14} y={0} width={3} height={16} fill="#F2B84A" /></g>
    <path d={`M 0 -60 L 0 70`} stroke="#CFC6B2" strokeWidth={3} />
    <path d={`M -96 60 l ${20 + 8 * Math.sin(t * 0.1)} 0`} stroke="#C0283A" strokeWidth={3} />
  </g>
);

/* ---------- selimut terlempar (siklus tendang) ---------- */
export const FlyingBlanketCs: React.FC<{t: number; w?: number}> = ({t, w = 360}) => {
  const c = (t / 46) % 1, up = Math.sin(c * Math.PI);
  return (
    <g transform={`translate(${Math.sin(c * Math.PI * 2) * 20},${-up * 120})`}>
      <path d={`M ${-w / 2} 0 Q ${-w / 4} ${-30 - up * 40} 0 ${-10 + Math.sin(t * 0.3) * 10} Q ${w / 4} ${-30 - up * 30} ${w / 2} 0 L ${w / 2 - 20} 50 Q 0 ${70 - up * 30} ${-w / 2 + 20} 50 Z`}
        fill="#5E6FB8" stroke="#3A4888" strokeWidth={4} />
      <path d={`M ${-w / 3} 24 Q 0 ${36 - up * 20} ${w / 3} 20`} stroke="#8A9AE0" strokeWidth={4} fill="none" opacity={0.7} />
    </g>
  );
};

/* cermin berdiri bingkai kayu (kanan) + pantulan siluet navy kabur + kilau sapuan */
export const MirrorCs: React.FC<{t: number; x?: number}> = ({t, x = 250}) => {
  const sw = ((t / 30) * 0.35) % 1;
  const cid = useSid('mir');
  return (
    <g transform={`translate(${x},0)`}>
      <rect x={-8} y={-60} width={16} height={60} fill="#5A361E" />
      <rect x={-60} y={-8} width={120} height={10} rx={5} fill="#5A361E" />
      <ellipse cx={0} cy={-330} rx={96} ry={260} fill="#6E4226" />
      <clipPath id={cid}><ellipse cx={0} cy={-330} rx={82} ry={246} /></clipPath>
      <g clipPath={`url(#${cid})`}>
        <rect x={-90} y={-590} width={180} height={520} fill="#9FB4CC" />
        <rect x={-90} y={-590} width={180} height={520} fill="#22304A" opacity={0.35} />
        <g opacity={0.55} transform="translate(-20,-80)">
          <rect x={-40} y={-300} width={80} height={170} rx={30} fill="#1F2747" />
          <circle cx={0} cy={-350} r={52} fill="#D9A882" />
          <path d="M -52 -360 Q -40 -410 0 -404 Q 46 -404 52 -360 Q 30 -380 -52 -360 Z" fill="#14100E" />
        </g>
        <rect x={-200 + sw * 400} y={-600} width={36} height={560} fill="#FFFFFF" opacity={0.35} transform={`rotate(18 0 -330)`} />
      </g>
      <ellipse cx={0} cy={-330} rx={82} ry={246} fill="none" stroke="#3A2414" strokeWidth={4} />
    </g>
  );
};

/* ================= HOOK pose suami (dipanggil dari Character.tsx) ================= */
const kOf = (g: CsGeo, def: number) => ((g.k ?? 0) > 0 ? (g.k as number) : def);
const SIT_FURN = ['sitting_proper_at_lamaran', 'phone_vibrating_in_pocket'];
const RATTAN = ['nodding_without_listening', 'wearing_headphones_at_patio', 'shaking_restless_on_rattan_chair', 'typing_search_under_table'];
const BEDSIT = ['laughing_on_bed_edge_with_wife', 'pointing_phone_demanding_on_bed', 'sitting_on_bed_watching_cold'];

export const csOuterBack = (g: CsGeo, liftY: number) => {
  const {cur, t} = g;
  if (g.noProps || g.noFurn) return null;
  if (SIT_FURN.includes(cur)) return <GuestChairCs s={1} />;
  if (RATTAN.includes(cur)) return <RattanChairCs />;
  if (BEDSIT.includes(cur)) return <BedSeatCs />;
  switch (cur) {
    case 'lying_in_bed_scrolling_one_hand':
    case 'kicking_blanket_angry':
    case 'turning_away_on_bed_sulking': return <g transform="translate(40,0)"><BedCs w={720} top={-170} t={t} blanket={0} /></g>;
    case 'sitting_alone_in_bathroom_corner_phone': return <BathCornerCs t={t} />;
    case 'flinching_from_mirror': return <MirrorCs t={t} />;
    case 'fist_on_dining_table':
    case 'glaring_at_wife_over_plate': return <g><rect x={-60} y={-150} width={120} height={20} rx={6} fill="#6E4226" /><rect x={-50} y={-360} width={20} height={360} rx={6} fill="#5A361E" /></g>;
    default: return null;
  }
};

export const csFront = (g: CsGeo) => {
  const {cur, t, AR, AL} = g;
  if (g.noProps) return null;
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  switch (cur) {
    case 'handing_over_seserahan': return <g transform={`translate(${mid.x},${mid.y - 18})`}><SeserahanCs t={t} s={0.95} /></g>;
    case 'phone_vibrating_in_pocket': {
      // HP di saku celana kanan (kiri layar): bocor glow pink + garis getar + label 18+ blur kecil
      const vib = Math.sin(t * 2.6) * 2.5;
      return (
        <g transform={`translate(${-44 + vib},${16})`}>
          <GlowCs r={80} op={0.75} color={PINKG} />
          <rect x={-22} y={-26} width={44} height={52} rx={8} fill="#1B2240" stroke="#0E1328" strokeWidth={3} />
          <rect x={-16} y={-34} width={32} height={30} rx={5} fill="#2A2436" />
          <rect x={-13} y={-31} width={26} height={22} rx={3} fill={PINKG} opacity={0.75 + 0.25 * Math.sin(t * 0.9)} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${-44 - i * 12} ${-20 + i * 2} q -8 14 0 28 M ${44 + i * 12} ${-20 + i * 2} q 8 14 0 28`} stroke="#FFD0E4" strokeWidth={4} fill="none"
              strokeLinecap="round" opacity={0.3 + 0.6 * Math.abs(Math.sin(t * 0.9 + i))} />
          ))}
        </g>
      );
    }
    case 'lying_in_bed_scrolling_one_hand':
      return <g transform={`translate(${AL.hand.x + 6},${AL.hand.y - 40}) rotate(${28})`}><PhoneCs w={62} t={t} mode="scroll" glow={1.1} /></g>;
    case 'sneaking_to_bathroom_with_phone':
      return <g transform={`translate(${mid.x + 4},${mid.y - 30}) rotate(-6)`}><PhoneCs w={58} t={t} mode="back" glow={1.4} glowColor={YEL} /></g>;
    case 'sitting_alone_in_bathroom_corner_phone':
      return <g transform={`translate(${mid.x},${mid.y - 24}) rotate(-8)`}><PhoneCs w={50} t={t} mode="back" glow={1.3} glowColor={PINKG} /></g>;
    case 'wearing_headphones_at_patio':
      return <g transform={`translate(${AR.hand.x + 4},${AR.hand.y - 40}) rotate(-14)`}><PhoneCs w={54} t={t} mode="back" glow={0.6} /></g>;
    case 'typing_search_under_table':
      return <g transform={`translate(${mid.x},${mid.y - 40})`}><PhoneCs w={56} t={t} mode="search" glow={0.9} /></g>;
    case 'pointing_phone_demanding_on_bed':
      return <g transform={`translate(${AL.hand.x + 4},${AL.hand.y - 52}) rotate(10)`}><PhoneCs w={70} t={t} mode="adult" glow={1.1} /></g>;
    case 'sitting_on_bed_watching_cold':
      return <g transform={`translate(${AR.hand.x + 20},${AR.hand.y - 20}) rotate(-70)`}><PhoneCs w={46} t={t} mode="back" glow={0.5} /></g>;
    default: return null;
  }
};

export const csHead = (g: CsGeo) => {
  const {cur, t} = g;
  if (g.noProps) return null;
  switch (cur) {
    case 'nodding_without_listening':
    case 'wearing_headphones_at_patio': return <HeadphonesCs t={t} leak={1} />;
    default: return null;
  }
};

export const csOuterFront = (g: CsGeo, liftY: number) => {
  const {cur, t} = g;
  if (g.noProps || g.noFurn) return null;
  if (RATTAN.includes(cur) && cur !== 'typing_search_under_table') return <RattanChairCs front />;
  switch (cur) {
    case 'kicking_blanket_angry': return <g transform="translate(150,-300)"><FlyingBlanketCs t={t} /></g>;
    case 'turning_away_on_bed_sulking': return <path d={`M -120 -230 Q 120 ${-262 + Math.sin(t * 0.06) * 4} 380 -228 L 400 -150 L -140 -150 Z`} fill="#5E6FB8" stroke="#3A4888" strokeWidth={4} />;
    case 'lying_in_bed_scrolling_one_hand': return <path d={`M 40 -236 Q 240 ${-256 + Math.sin(t * 0.05) * 3} 400 -228 L 400 -150 L 20 -150 Z`} fill="#5E6FB8" stroke="#3A4888" strokeWidth={4} />;
    case 'fist_on_dining_table':
    case 'glaring_at_wife_over_plate': {
      const k = kOf(g, 0.5), jump = cur === 'fist_on_dining_table' ? Math.max(0, Math.sin(cl((k - 0.5) / 0.3) * Math.PI)) : 0;
      return <g transform="translate(250,0)"><DiningTableCs w={380} top={-250} t={t} jump={jump} /></g>;
    }
    case 'typing_search_under_table': return <g transform="translate(60,0)"><PatioTableCs top={-260} /></g>;
    default: return null;
  }
};
