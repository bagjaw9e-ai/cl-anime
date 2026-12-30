export {PAL} from './theme';
/** frame lokal paling mewakili tiap shot (untuk lembar cek) */
export const SHOT_PEAK: Record<number, number> = {1: 60, 2: 48, 3: 56, 4: 22, 5: 58, 6: 40, 7: 26, 8: 14, 9: 74, 10: 26, 11: 14, 12: 56, 13: 25, 14: 40, 15: 64, 16: 18, 17: 16, 18: 38, 19: 50, 20: 14, 21: 32, 22: 8, 23: 66, 24: 32, 25: 18, 26: 26, 27: 12, 28: 48, 29: 62};
for (const n of Object.keys(SHOT_PEAK).map(Number)) { SHOT_PEAK[n + 100] = SHOT_PEAK[n]; SHOT_PEAK[n + 200] = SHOT_PEAK[n]; }
