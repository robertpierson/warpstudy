export const HEX = '07061a 100c2e 1b1450 2c2a66 3d2f8f 6d4be0 a07bff d6c4ff 0f3f66 0f6f86 19b5a5 7af0c8 5ff2ff c8fbff 4d5a94 9fb4d8 dfe9ff ffffff 5c1746 b32a4a ff5a3c ff9a5a ffc247 ffe9a0 fff1d0 d9b8a0 8a3fb0 e84ab8 ffa3dc 7a4a6a 30406e d8433f'.split(' ');
export const RGB = HEX.map((h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number]);
/** Names for palette numbers, so art reads like words. */
export const C = {
  ink: 0, night: 1, deep: 2, dusk: 3, indigo: 4, violet: 5, lilac: 6, mist: 7, navy: 8, teal: 9, sea: 10, mint: 11, cyan: 12, ice: 13,
  steel: 14, silver: 15, pale: 16, white: 17, plum: 18, crimson: 19, red: 20, orange: 21, gold: 22, butter: 23, cream: 24, tan: 25,
  purple: 26, pink: 27, rose: 28, mauve: 29, slate: 30, brick: 31, none: 255,
} as const;
export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
/** Next darker and lighter color for each palette color, for hand-drawn shapes. */
export const DARK: Record<number, number> = { 17: 15, 16: 15, 15: 14, 14: 30, 24: 25, 23: 22, 22: 21, 21: 20, 20: 19, 19: 18, 27: 26, 28: 27, 12: 9, 13: 12, 11: 10, 10: 9, 9: 8, 6: 5, 5: 4, 7: 6, 25: 29, 26: 4, 31: 19, 30: 3, 29: 18, 8: 2, 4: 3, 3: 2, 18: 1, 2: 1, 1: 0, 0: 0 };
