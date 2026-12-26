// Full 51s staging: characters ONLY on hilltop scenes; pure 3D toon SPACE scenes have P = [].
import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  shotName: string;
  lf: number;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const skyPoint: [number, number, number] = [25.8, 5.2, 6.0];
  const hourglassPos: [number, number, number] = [24.35, 1.15, 13.45];
  const calendarPos: [number, number, number] = [24.48, 1.24, 13.35];
  const compassPos: [number, number, number] = [24.45, 1.22, 13.4];
  const phonePos: [number, number, number] = [24.35, 1.12, 13.55];

  switch (s.name) {
    case 'introSpace':
      break;

    case 'introHill':
      P.push({
        who: 'youngman',
        p: [23.35, 0, 14.0],
        ...seq(lf, [
          [0, 'think', 'worried'],
          [28, 'shrug', 'worried'],
        ]),
        gaze: hourglassPos,
      });
      break;

    case 'miss':
      // "Miss it, and you wait a year."
      P.push({
        who: 'youngman',
        p: [23.35, 0, 14.0],
        ...seq(lf, [
          [0, 'shrug', 'surprised'],
          [W('miss', 'wait'), 'slump', 'worried'],
        ]),
        sweat: lf >= W('miss', 'wait'),
        gaze: lf < W('miss', 'wait') ? calendarPos : 'cam',
      });
      P.push({
        who: 'youngwoman',
        p: [25.45, 0, 14.25],
        ...seq(lf, [
          [0, 'think', 'worried'],
          [W('miss', 'wait'), 'tired', 'sad'],
        ]),
        gaze: calendarPos,
      });
      break;

    case 'peak':
      // "It's called the Quadrantids, and it peaks on the night of January 3rd to 4th."
      P.push({
        who: 'youngman',
        p: [23.35, 0, 14.0],
        ...seq(lf, [
          [0, 'eureka', 'happy'],
          [W('peak', 'peaks'), 'present', 'proud'],
          [W('peak', 'January'), 'point', 'happy'],
        ]),
        pointUp: lf >= W('peak', 'January'),
        gaze: lf < W('peak', 'January') ? 'cam' : skyPoint,
      });
      P.push({
        who: 'youngwoman',
        p: [25.25, 0, 14.15],
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [W('peak', 'Quadrantids'), 'wave', 'happy'],
          [W('peak', 'January'), 'cheer', 'proud'],
        ]),
        gaze: lf < W('peak', 'January') ? calendarPos : skyPoint,
      });
      break;

    // ---- PURE SPACE SCENES (NO CHARACTERS) ----
    case 'burst':
    case 'constellation':
    case 'comet':
    case 'moon':
      break;

    // ---- HILLTOP VIEWING TIPS & OUTRO ----
    case 'tips_sky':
      // "Go somewhere dark, away from city lights. Look to the northeast and give your eyes 20 minutes to adjust. The best time is usually after midnight, before dawn."
      P.push({
        who: 'youngman',
        p: [23.35, 0, 14.0],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [W('tips_sky', 'northeast'), 'point', 'proud'],
          [W('tips_sky', '20'), 'think', 'happy'],
          [W('tips_sky', 'midnight'), 'eureka', 'happy'],
        ]),
        pointUp: lf >= W('tips_sky', 'northeast') && lf < W('tips_sky', '20'),
        gaze: lf < W('tips_sky', 'northeast') ? 'cam' : lf < W('tips_sky', '20') ? skyPoint : compassPos,
      });
      P.push({
        who: 'youngwoman',
        p: [25.35, 0, 14.2],
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [W('tips_sky', 'northeast'), 'point', 'surprised'],
          [W('tips_sky', 'midnight'), 'cheer', 'happy'],
        ]),
        pointUp: lf >= W('tips_sky', 'northeast') && lf < W('tips_sky', 'midnight'),
        gaze: skyPoint,
      });
      break;

    case 'tips_gear':
      // "Dress warm and keep your phone screen dim."
      P.push({
        who: 'youngman',
        p: [23.35, 0, 14.0],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [W('tips_gear', 'phone'), 'point', 'proud'],
        ]),
        gaze: phonePos,
      });
      break;

    case 'outro':
      // "Will you be watching? Comment yes or no, and follow for more space facts."
      P.push({
        who: 'youngman',
        p: [23.45, 0, 14.0],
        ...seq(lf, [
          [0, 'wave', 'happy'],
          [W('outro', 'Comment'), 'present', 'proud'],
          [W('outro', 'follow'), 'cheer', 'happy'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngwoman',
        p: [25.15, 0, 14.15],
        ...seq(lf, [
          [0, 'wave', 'happy'],
          [W('outro', 'Comment'), 'cheer', 'proud'],
        ]),
        gaze: 'cam',
      });
      break;
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {},
    clock: 0.5 + f / 30 / 120,
    nStoryCars: 0,
    shotName: s.name,
    lf,
  };
}
