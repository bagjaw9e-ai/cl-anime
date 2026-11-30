// PANGGUNG PRESENTER (bait 1, bait 2, bridge): navy + kartu konten tengah + presenter setengah badan + chip label.
// Kartu ganti di awal scene (sudah di-snap ke beat di sections.ts); kartu lama keluar cepat (0,22 dtk) saat kartu baru masuk.
import React from 'react';
import {SCENES} from '../sections';
import {CardProps, CardShell, Enter, MonoTag} from '../cards/common';
import {PhoneGrid} from '../cards/PhoneGrid';
import {HusbandIDCard} from '../cards/HusbandIDCard';
import {BathroomDoor} from '../cards/BathroomDoor';
import {ChatWhatsApp} from '../cards/ChatWhatsApp';
import {ChatStack} from '../cards/ChatStack';
import {BrowserHistory} from '../cards/BrowserHistory';
import {PolaroidWife} from '../cards/Polaroid';
import {ToiletCard} from '../cards/ToiletCard';
import {PhoneOff} from '../cards/PhoneOff';
import {MED_DIAG_Y, MedicalReport} from '../cards/MedicalReport';
import {NerveCard} from '../cards/NerveCard';
import {BrainScan} from '../cards/BrainScan';
import {ReactionChart} from '../cards/ReactionChart';
import {DopamineMeter} from '../cards/DopamineMeter';
import {SawtoothChart} from '../cards/SawtoothChart';
import {SplitCard} from '../cards/SplitCard';
import {BrainBeforeAfter} from '../cards/BrainBeforeAfter';
import {FK_ROW_Y, FamilyCard} from '../cards/FamilyCard';
import {LabResult} from '../cards/LabResult';
import {StampsBoard} from '../cards/StampsBoard';
import {eio, lin, mix} from '../anim';

export type CardDef = {
  id: string; C: React.FC<CardProps>; w: number; h: number; tilt: number; enter: Enter; tag: string; bg?: string; cy?: number;
  zoom?: (T: number, w: number, h: number) => {s: number; x: number; y: number}; radius?: number; dim?: (T: number) => number; pins?: number;
};
const Z0 = (w: number, h: number) => ({s: 1, x: w / 2, y: h / 2});
const push = (a: number, b: number, s1: number, fx = 0.5, fy = 0.5) => (T: number, w: number, h: number) => ({s: mix(1, s1, eio(lin(T, a, b))), x: w * fx, y: h * fy});

export const CARD_PLAN: Record<number, CardDef> = {
  1: {id: 'phone', C: PhoneGrid, w: 760, h: 660, tilt: -2, enter: 'slide', tag: 'SIMULASI · KONTEN 18+ DISENSOR', radius: 0, bg: 'transparent'},
  2: {id: 'idcard', C: HusbandIDCard, w: 840, h: 520, tilt: 2.5, enter: 'pin', tag: 'CONTOH KASUS (FIKTIF)'},
  3: {id: 'door', C: BathroomDoor, w: 600, h: 660, tilt: -3, enter: 'flash', tag: 'FOTO ILUSTRASI', radius: 6, zoom: push(4.23, 7.03, 1.14, 0.5, 0.62)},
  4: {id: 'wa', C: ChatWhatsApp, w: 720, h: 640, tilt: 2, enter: 'slide', tag: 'SIMULASI · CHAT WHATSAPP'},
  5: {id: 'wastack', C: ChatStack, w: 760, h: 680, tilt: -2, enter: 'slide', tag: 'SIMULASI · CHAT WHATSAPP', cy: 782},
  6: {id: 'history', C: BrowserHistory, w: 820, h: 640, tilt: 2, enter: 'slide', tag: 'SIMULASI · RIWAYAT BROWSER', zoom: push(13.6, 15.4, 1.3, 0.45, 0.42)},
  7: {id: 'polaroid', C: PolaroidWife, w: 560, h: 660, tilt: -3.5, enter: 'tape', tag: 'FOTO ILUSTRASI', radius: 4, zoom: push(16.2, 19.4, 1.08, 0.45, 0.5)},
  8: {id: 'toilet', C: ToiletCard, w: 600, h: 640, tilt: 2.5, enter: 'slide', tag: 'ILUSTRASI', zoom: push(20.4, 22.6, 1.16, 0.5, 0.55)},
  9: {id: 'phoneoff', C: PhoneOff, w: 380, h: 660, tilt: -2, enter: 'slide', tag: 'ILUSTRASI', radius: 50, bg: 'transparent', dim: (T) => 0.45 * lin(T, 23.4, 24.6)},
  14: {id: 'med', C: MedicalReport, w: 820, h: 640, tilt: -2, enter: 'slide', tag: 'DOKUMEN FIKTIF · EDUKASI', radius: 10,
    zoom: (T, w, h) => { const k = eio(lin(T, 41.83, 42.3)); return {s: mix(1, 1.55, k), x: mix(w / 2, w * 0.5, k), y: mix(h / 2, MED_DIAG_Y + 12, k)}; }},
  16: {id: 'nerve', C: NerveCard, w: 640, h: 660, tilt: 2, enter: 'slide', tag: 'ILUSTRASI MEDIS',
    zoom: (T, w, h) => { const k = eio(lin(T, 43.2, 44.9)); return {s: 1.22, x: w / 2, y: mix(h * 0.32, h * 0.7, k)}; }},
  17: {id: 'scan', C: BrainScan, w: 820, h: 640, tilt: -2, enter: 'flash', tag: 'ILUSTRASI MEDIS', radius: 8, zoom: push(46.2, 48.4, 1.12)},
  18: {id: 'react', C: ReactionChart, w: 820, h: 600, tilt: 2, enter: 'slide', tag: 'SIMULASI DATA'},
  19: {id: 'dopa', C: DopamineMeter, w: 800, h: 660, tilt: -2, enter: 'slide', tag: 'ILUSTRASI'},
  20: {id: 'coolidge', C: SawtoothChart, w: 840, h: 640, tilt: 2, enter: 'slide', tag: 'SIMULASI DATA'},
  21: {id: 'split', C: SplitCard, w: 820, h: 660, tilt: 0, enter: 'none', tag: 'ILUSTRASI', bg: 'transparent', radius: 0},
  23: {id: 'beforeafter', C: BrainBeforeAfter, w: 840, h: 600, tilt: -2, enter: 'slide', tag: 'ILUSTRASI MEDIS'},
  24: {id: 'kk', C: FamilyCard, w: 840, h: 560, tilt: 2, enter: 'pin', tag: 'DOKUMEN FIKTIF', radius: 8, pins: 2,
    zoom: (T, w, h) => { const k = eio(lin(T, 93.6, 94.3)); return {s: mix(1, 1.45, k), x: mix(w / 2, 560, k), y: mix(h / 2, FK_ROW_Y - 40, k)}; }},
  25: {id: 'lab', C: LabResult, w: 760, h: 560, tilt: -2, enter: 'slide', tag: 'DOKUMEN FIKTIF', radius: 10},
  26: {id: 'stamps', C: StampsBoard, w: 820, h: 620, tilt: 1.5, enter: 'pin', tag: 'CONTOH (FIKTIF)', radius: 10, pins: 2},
};
// scene yang melanjutkan kartu sebelumnya (tanpa masuk ulang)
const CONTINUE: Record<number, number> = {15: 14, 22: 21};

// interval tampil tiap kartu
type Slot = {def: CardDef; s: number; e: number};
export const CARD_SLOTS: Slot[] = (() => {
  const out: Slot[] = [];
  for (const sc of SCENES) {
    const base = CONTINUE[sc.no];
    if (base) { out[out.length - 1].e = sc.end; continue; }
    const def = CARD_PLAN[sc.no];
    if (def) out.push({def, s: sc.no === 1 ? 0.23 : sc.start, e: sc.end}); // kartu 1 masuk di downbeat pertama (titik merah intro dulu)
  }
  return out;
})();

export const CardLayer: React.FC<{T: number; override?: (slot: Slot, T: number) => React.CSSProperties | null}> = ({T, override}) => {
  const els: React.ReactNode[] = [];
  CARD_SLOTS.forEach((sl, i) => {
    const exitT = T - sl.e;
    if (T < sl.s || exitT > 0.25) return;
    const {def} = sl;
    const ov = override?.(sl, T);
    if (ov === null && override) return;
    els.push(
      <div key={i} style={{position: 'absolute', inset: 0, ...(ov ?? {})}}>
        <CardShell w={def.w} h={def.h} tilt={def.tilt} t={T - sl.s} exit={exitT >= 0 && !ov ? exitT : -1} enter={def.enter} cy={def.cy}
          zoom={def.zoom ? def.zoom(T, def.w, def.h) : Z0(def.w, def.h)} bg={def.bg ?? 'transparent'} radius={def.radius ?? 22}
          dim={def.dim ? def.dim(T) : 0} pins={def.pins ?? 1} noShadow={def.bg === 'transparent' && def.id !== 'phoneoff'}>
          <def.C t={T - sl.s} T={T} d={sl.e - sl.s} w={def.w} h={def.h} />
        </CardShell>
      </div>,
    );
  });
  return <>{els}</>;
};
export const TagLayer: React.FC<{T: number}> = ({T}) => {
  const sl = CARD_SLOTS.find((s) => T >= s.s && T < s.e);
  if (!sl) return null;
  return <MonoTag text={sl.def.tag} op={lin(T, sl.s + 0.15, sl.s + 0.4) * (1 - lin(T, sl.e - 0.1, sl.e))} />;
};
