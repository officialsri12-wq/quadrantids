// Camera choreography for 05_quadrantids_10s following Ricks Clips camera grammar (v2: proper 'prop:' framing).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  hourglass: [[24.35, 1.15, 13.45], [0.42, 0.56, 0.42]],
  calendar: [[24.48, 1.24, 13.35], [0.56, 0.62, 0.25]],
  sky: [[24.3, 2.3, 13.5], [1.6, 1.2, 0.8]],
};

export const TAKES: Take[] = [
  {
    name: 'intro',
    why: 'Establish starry hilltop with meteors, then arc-push onto stargazer + draining hourglass',
    keys: [
      K(R.intro, ['youngman', 'youngwoman'], 'FS', 8, 5, 44, {settle: [0.06, 0.45], push: 1.07, sy: -0.14}),
      K(T('intro', 'lasts'), ['youngman', 'prop:hourglass'], 'MS', -10, 4, 42, {move: 'arc', lead: 0.35, dur: 0.85, push: 1.06, sy: -0.06}),
    ],
  },
  {
    name: 'miss',
    why: 'Hard cut on punchline: pull-back reveal as 2027 calendar flips rapidly beside stargazer',
    keys: [
      K(R.miss, ['youngman', 'prop:calendar'], 'MS', 12, 4, 44, {settle: [0.05, 0.25], push: 0.92, sy: -0.06}),
    ],
  },
  {
    name: 'peak',
    why: 'Arc onto JAN 3-4 calendar stamp + stargazer, then widen to both stargazers cheering under Quadrantid streaks',
    keys: [
      K(R.peak, ['youngman', 'prop:calendar'], 'MS', -10, 4, 42, {settle: [0.05, 0.3], push: 1.05, sy: -0.05}),
      K(T('peak', 'January'), ['youngman', 'youngwoman'], 'FS', 10, 3, 44, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.07, sy: -0.14}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.miss, a: 0.012, z: 0.03},
  {t: R.peak, a: 0.01, z: 0.025},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: R.peak, a: 0.22},
];
