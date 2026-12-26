// 2027 Quadrantids 10-second test timeline (0.00s -> 11.80s, synced to public/quadrantids/voice.mp3)
export const FPS = 30;
export const OLD_TOTAL = 354;
export const WORDS: [string, number, number][] = [
  ['The', 0.30, 0.45], ['first', 0.45, 0.75], ['meteor', 0.75, 1.15], ['shower', 1.15, 1.55],
  ['of', 1.55, 1.75], ['2027', 1.80, 2.65], ['lasts', 2.65, 3.00], ['only', 3.00, 3.25],
  ['a', 3.25, 3.40], ['few', 3.40, 3.65], ['hours.', 3.65, 4.05],
  ['Miss', 5.10, 5.38], ['it,', 5.38, 5.62], ['and', 5.85, 6.02], ['you', 6.02, 6.18],
  ['wait', 6.18, 6.42], ['a', 6.42, 6.52], ['year.', 6.52, 6.82],
  ["It's", 7.70, 7.92], ['called', 7.92, 8.18], ['the', 8.18, 8.32], ['Quadrantids,', 8.32, 8.95],
  ['and', 9.02, 9.18], ['it', 9.18, 9.30], ['peaks', 9.30, 9.62], ['on', 9.62, 9.76],
  ['the', 9.76, 9.88], ['night', 9.88, 10.15], ['of', 10.15, 10.30], ['January', 10.30, 10.72],
  ['3rd', 10.72, 11.00], ['to', 11.00, 11.15], ['4th.', 11.15, 11.45],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 5], [6, 7], [8, 10],
  [11, 12], [13, 15], [16, 17],
  [18, 20], [21, 21], [22, 24], [25, 27], [28, 29], [30, 32],
];
export const SHOT_START: Record<string, number> = {intro: 0, miss: 144, peak: 222};
export const SHOT_REAL: Record<string, number> = {intro: 0.0, miss: 4.8, peak: 7.4};
export const WORDS_REAL = WORDS;
export const END_REAL = 11.8;
export const VOICE_END = 11.6;
export const WARP: [number, number][] = [[0, 0], [11.8, 11.8]];
export const warp = (t: number) => t;
