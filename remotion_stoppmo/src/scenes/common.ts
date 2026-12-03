import {BEATS, wordInBeat} from '../timeline';

export const bf = (id: number, off = 0) => BEATS[id - 1].f0 + off; // frame awal beat
export const be = (id: number, off = 0) => BEATS[id - 1].f1 + off; // frame akhir beat
export const wf = (beat: number, w: string, nth = 0, off = 0) => wordInBeat(beat, w, nth) + off; // frame kata
export const prog = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)));
export const smooth = (v: number) => v * v * (3 - 2 * v);
