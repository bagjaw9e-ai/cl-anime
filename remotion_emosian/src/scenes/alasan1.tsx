// ALASAN 1 (beat 5-20, frame 239-1541): RUANG MAKAN + DAPUR TERBUKA malam, tone oranye -> merah (tiap zoom-in ganti tone).
// Layout dunia: dapur kiri (kompor x≈240, rak vas x≈300), meja makan x 540-1100 (lampu gantung di atasnya), lorong gelap kanan (x≈1750).
// Masuk dari one shot lewat MATCH CUT di album + hitung mundur lalu pull-out -> reveal kartu "ALASAN #1".
import React from 'react';
import {SectionDef} from './engine';
import {PlaceKitchen, TONES_EM} from '../places/PlacesEm';
import {AlbumCountdown, DarkHallway, GasStove, PendantLamp, Seismograph, VaseShelf} from '../illustrations/emIll';
import {AlasanCard, AmygdalaAlarmCard, BillsSpread, EegMonitor, NightCounter, PfcScanCard, PhoneMock, ScoreboardEm, TemperSlider} from '../assets/emCards';
import {act, ill, man, setPiece, wife} from '../characterTrack';
import {SpeechBubble, Table, rp} from './setDressing';

const A = 239, Z = 1541;
const TX = 820; // pusat meja
export const ALASAN1: SectionDef = {
  id: 'alasan1', from: A, to: Z, tones: TONES_EM.kitchen, spot: '#FFA04A',
  place: (tone, f) => {
    const flick = f > 1351 && f < 1440 ? ((f * 7) % 11 < 4 ? 1 : 0.15) : 0;
    return (
      <g>
        <PlaceKitchen tone={tone} t={f} />
        <g transform={`translate(${TX},470) scale(0.9)`}><PendantLamp t={f} len={300} flicker={flick} /></g>
      </g>
    );
  },
  cams: [
    // B5 match cut dari album -> pull-out -> push ke kartu ALASAN #1
    {f: A, x: TX, y: 1010, z: 2.6, tone: 2},
    {f: A + 2, x: TX, y: 880, z: 1.0, dur: 26},
    {f: 264, x: TX, y: 680, z: 1.3, dur: 16},
    // B6 HP peta
    {f: 333, x: 620, y: 900, z: 1.0, dur: 14},
    {f: 362, x: 850, y: 800, z: 1.3, dur: 14},
    {f: 405, x: 880, y: 780, z: 1.45, dur: 14},
    // B7 counter malam
    {f: 431, x: 520, y: 880, z: 1.0, dur: 14},
    {f: 452, x: 680, y: 790, z: 1.3, dur: 14},
    // B8 scan PFC
    {f: 503, x: 540, y: 780, z: 1.05, dur: 14},
    {f: 530, x: 620, y: 740, z: 1.4, dur: 16},
    // B9 EEG (tilt)
    {f: 564, x: 560, y: 800, z: 1.1, r: -4, dur: 14},
    {f: 592, x: 560, y: 780, z: 1.3, r: 2, dur: 16},
    // B10 papan skor
    {f: 631, x: 540, y: 790, z: 1.0, r: 0, dur: 14},
    {f: 688, x: 540, y: 750, z: 1.35, dur: 16},
    // B11 amigdala
    {f: 739, x: 540, y: 800, z: 1.0, dur: 14},
    {f: 762, x: 580, y: 800, z: 1.4, dur: 14},
    // B12 seismograf: pan ngikutin kertas
    {f: 815, x: 420, y: 820, z: 1.12, dur: 14},
    {f: 832, x: 680, y: 820, z: 1.26, dur: 76, ease: 'lin'},
    // B13 slider watak + suami kesal di meja
    {f: 915, x: 720, y: 860, z: 1.0, dur: 14},
    {f: 945, x: 780, y: 760, z: 1.3, dur: 14},
    // B14 whip ke kompor
    {f: 986, x: 240, y: 900, z: 1.3, dur: 12, ease: 'snap'},
    // B15 daftar alasan: tilt turun ngikutin kertas
    {f: 1017, x: 560, y: 860, z: 1.0, dur: 14},
    {f: 1048, x: 600, y: 1060, z: 1.3, dur: 34},
    // B16 sentuhan istri (push)
    {f: 1106, x: 640, y: 880, z: 1.0, dur: 12},
    {f: 1112, x: 650, y: 860, z: 1.25, dur: 18},
    // B17 tagihan di meja
    {f: 1139, x: 900, y: 940, z: 1.0, dur: 14},
    {f: 1170, x: TX, y: 980, z: 1.35, dur: 14},
    // B18 menghardik
    {f: 1202, x: 800, y: 900, z: 0.98, dur: 12},
    // B19 kursi dibanting (kiri, jauh dari istri) -> vas pecah
    {f: 1242, x: 700, y: 900, z: 0.92, dur: 14},
    {f: 1302, x: 300, y: 1130, z: 1.5, dur: 22},
    // B20 tilt ke lampu berkedip -> pan ke lorong -> dolly
    {f: 1360, x: TX, y: 640, z: 1.15, dur: 26},
    {f: 1425, x: 1750, y: 880, z: 1.0, dur: 30},
    {f: 1462, x: 1750, y: 880, z: 1.7, dur: 79, ease: 'lin'},
  ],
  shakes: [[1225, 14, 12], [1290, 12, 10], [1337, 10, 8]],
  focus: (f) => (f < 333 ? [540, 820, 540, 640] : [540, 880, 520, 660]),
  els: [
    // ---- set: meja makan (depan karakter duduk)
    setPiece('a1_tbl', A, 1400, () => <Table x={TX} w={560} top={1060} />),
    // B5
    ill('a1_alb', A, 262, TX, 1010, 0.34, (_t, _k, f) => <AlbumCountdown t={f} secs={600 - (f - 134) / 3} hot={1} />, {enter: 'none', layer: 4}),
    man('a1_m1', A, 333, 570, 'sitting_across_silent', 'bored', {s: 0.92, enter: 'none', halo: '#FFB648'}),
    ill('a1_card', 262, 333, TX, 650, 1.2, (t) => <AlasanCard t={t} n={1} />, {enter: 'tape', exit: 'slideOut', glow: '#2FD8C4', glowR: 300}),
    // B6
    man('a1_m2', 333, 431, 600, 'lost_with_gps_phone', 'lost', {s: 0.95}),
    ill('a1_map', 360, 431, 920, 800, 0.85, (t) => <PhoneMock t={t} mode="map" />, {enter: 'slide', glow: '#4FB0FF', glowR: 260}),
    // B7
    man('a1_m3', 431, 503, 470, 'hunched_in_dark_corner_phone', 'hooked', {s: 0.95, halo: '#FF6FB0'}),
    ill('a1_cnt', 440, 503, 760, 780, 0.92, (t, _k, f) => <NightCounter t={t} k={rp(f, 445, 498)} />, {glow: '#FF4F9A', glowR: 280}),
    // B8-B12 kartu otak / monitor (tanpa karakter)
    ill('a1_pfc', 503, 564, 540, 760, 1.0, (t, _k, f) => <PfcScanCard t={t} k={rp(f, 515, 560)} />, {enter: 'slide', exit: 'slideOut', glow: '#FF6A5A'}),
    ill('a1_eeg', 564, 631, 560, 780, 1.0, (t, _k, f) => <EegMonitor t={t} k={rp(f, 575, 628)} />, {enter: 'flash', glow: '#5AE8A0'}),
    ill('a1_score', 631, 739, 540, 760, 1.0, (t, _k, f) => <ScoreboardEm t={t} k={rp(f, 645, 735)} />, {enter: 'tape', exit: 'slideOut', glow: '#FF3A3A'}),
    ill('a1_amy', 739, 815, 560, 790, 1.0, (t, _k, f) => <AmygdalaAlarmCard t={t} k={rp(f, 758, 790)} />, {enter: 'slide', glow: '#FF3A3A'}),
    ill('a1_seis', 815, 915, 560, 820, 0.95, (t, _k, f) => <Seismograph t={t} k={rp(f, 820, 905)} />, {enter: 'glow', glow: '#FF5A4A', glowR: 360}),
    // B13
    man('a1_m4', 915, 986, 570, 'sitting_across_silent', 'irritated', {s: 0.92, halo: '#FF8A4A'}),
    ill('a1_temper', 925, 986, 860, 590, 0.78, (t, _k, f) => <TemperSlider t={t} k={rp(f, 945, 978)} />, {enter: 'tape', exit: 'slideOut', glow: '#E8343E'}),
    // B14 kompor
    ill('a1_stove', 986, 1017, 240, 900, 0.85, (t, _k, f) => <GasStove t={t} k={rp(f, 994, 1004)} />, {enter: 'flash', glow: '#FF8A2A', glowR: 340}),
    // B15 daftar alasan menjuntai
    man('a1_m5', 1017, 1106, 560, 'pointing_at_long_excuse_list', 'defensive', {s: 0.95, k: act(1028, 1092)}),
    // B16-B19 suami satu elemen (duduk -> berdiri membentak -> banting kursi)
    man('a1_m6', 1106, 1351, 570, [[1106, 'sitting_across_silent'], [1202, 'standing_up_yelling'], [1242, 'throwing_plastic_chair_to_floor']],
      [[1106, 'irritated'], [1202, 'explosive']], {s: 0.92, halo: '#FFB648',
        k: (f) => (f < 1202 ? 0 : f < 1242 ? act(1203, 1222)(f) : act(1246, 1300)(f)),
        look: (f) => ({x: f < 1139 ? 0.5 : 0, y: 0})}),
    wife('a1_w1', 1106, 1139, 700, 'gentle_touch_on_shoulder', 'gentle', {s: 0.9, layer: 0, exit: 'fade', outDur: 8}),
    ill('a1_mas', 1112, 1139, 800, 640, 0.9, (t) => <SpeechBubble text="Mas..." t={t} tail={-1} />, {enter: 'pop', layer: 5}),
    wife('a1_w2', 1139, 1242, 1080, 'opening_bills_notebook', [[1139, 'worried'], [1210, 'scared']], {s: 0.9, layer: 0, inDur: 8}),
    ill('a1_bills', 1168, 1202, TX, 1010, 0.5, (t, _k, f) => <BillsSpread t={t} k={rp(f, 1170, 1196)} />, {enter: 'slide', glow: '#FFB23F', layer: 4}),
    // B19 istri mundur ke dinding (jauh dari kursi yang dibanting ke kiri)
    wife('a1_w3', 1242, 1351, 1190, 'shrinking_against_wall', 'scared', {s: 0.88, layer: 0, inDur: 8}),
    ill('a1_vase', 1250, 1420, 300, 700, 0.8, (t, _k, f) => <VaseShelf t={t} k={rp(f, 1296, 1345)} floor={687} />, {enter: 'glow', glow: '#FF4A4A', glowR: 300, rise: false}),
    // B20 lorong gelap menuju kamar
    ill('a1_hall', 1405, Z, 1750, 880, 0.85, (t) => <DarkHallway t={t} />, {enter: 'glow', exit: 'none', glow: '#6FA8FF', glowR: 380, rise: false}),
  ],
};
