// Collision solids for hilltop overlook props (space scenes are at x = -120 with no walking characters).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [21.95, 22.65, 0, 1.35, 13.25, 13.95, 'telescope'],
];
export const LOGIC_SOLIDS: Box[] = [...SOLIDS];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
