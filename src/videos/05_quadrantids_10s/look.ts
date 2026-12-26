// Nighttime Ricks Clips look: keeps 'day' TOD so InkPass stays ON, while MOOD = 1 shifts lighting, fog, and grade to deep moonlit night.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {
  shots: [] as string[],
  centre: [24, 14] as [number, number],
  pool: [24, 0, 14] as [number, number, number],
  lamp: [24, 2.3, 14] as [number, number, number],
  lampPt: [24, 2.25, 14] as [number, number, number],
  cool: [24, 2.2, 14] as [number, number, number],
  warm: [24, 2.7, 14] as [number, number, number],
};
/** night mood 0..1 (1 = full starry blue night with bloom) */
export const MOOD = (_f: number) => 0.92;
