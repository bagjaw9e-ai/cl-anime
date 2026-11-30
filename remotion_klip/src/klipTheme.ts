// Palet & layout video klip (lihat preview/style_notes.md). Palet rig karakter tetap di theme.ts (C).
export const K = {
  bg0: '#0E1420', bg1: '#16202E', bg2: '#1C2838',
  teal: '#2EC4B6', tealDark: 'rgba(16, 78, 74, 0.55)', tealGlow: 'rgba(46,196,182,0.55)',
  text: '#FFFFFF', textDim: '#C9D1DC', mono: '#8FA0B4',
  red: '#E5484D', redGlow: 'rgba(229,72,77,0.55)', yellow: '#FFE45C',
  paper: '#F3EEE3', paperShade: '#E2DACB', ink: '#1E2430',
  cork: '#B88A55', corkDark: '#8E6538', wood: '#4A3020', lamp: '#FFB866',
};
// zona layout 1080x1920 (safe: 80 px kiri/kanan, 260 px bawah)
export const Z = {
  W: 1080, H: 1920, SAFE_X: 80, SAFE_BOTTOM: 1660,
  captionY: 330, // pusat blok caption (baris 1 ±300, baris 2 ±384)
  cardTop: 440, cardBottom: 1150, cardCX: 540, cardCY: 795,
  presenterTop: 1150, presenterBottom: 1660,
};
// presenter setengah badan: kepala atas ±y 1120, bahu ±1525, dada ±1590; pinggul y 1759 (di bawah safe area, memudar 1610-1700)
export const PRESENTER = {x: 540, groundY: 2101, scale: 1.5};
