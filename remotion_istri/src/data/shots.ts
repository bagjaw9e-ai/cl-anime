// Urutan & panjang shot dibaca dari timing.json (hasil suara), naskah dari script.ts.
import T from './timing.json';
import M from './mouth.json';
import {SHOTS, Shot, Who} from './script';
export type Word = [string, number, number];
export type Cut = Shot & {from: number; dur: number; words: Word[]};
export const FPS = T.fps, FRAMES = T.frames;
export const CUTS: Cut[] = T.shots.map((q) => ({...SHOTS[q.n - 1], from: q.from_, dur: q.dur, words: q.words as unknown as Word[]}));
export const mouth = (who: Who | undefined, f: number) => (who ? (M as Record<string, number[]>)[who]?.[f] ?? 0 : 0);
export const cutAt = (f: number) => { let i = 0; while (i < CUTS.length - 1 && f >= CUTS[i + 1].from) i++; return CUTS[i]; };
