// Staging for 05_quadrantids_10s: two Ricks Clips stargazers on a nighttime hilltop overlooking the valley.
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
  const calendarPos: [number, number, number] = [24.55, 1.25, 13.35];

  switch (s.name) {
    case 'intro':
      // "The first meteor shower of 2027 lasts only a few hours."
      P.push({
        who: 'youngman',
        p: [23.35, 0, 14.0],
        ...seq(lf, [
          [0, 'point', 'surprised'],
          [W('intro', '2027'), 'present', 'happy'],
          [W('intro', 'lasts'), 'think', 'worried'],
        ]),
        pointUp: lf < W('intro', 'lasts'),
        gaze: lf < W('intro', 'lasts') ? skyPoint : hourglassPos,
      });
      P.push({
        who: 'youngwoman',
        p: [25.25, 0, 14.15],
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [W('intro', '2027'), 'cheer', 'surprised'],
          [W('intro', 'lasts'), 'shrug', 'worried'],
        ]),
        gaze: lf < W('intro', 'lasts') ? skyPoint : hourglassPos,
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
