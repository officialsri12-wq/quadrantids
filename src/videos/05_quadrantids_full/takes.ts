// Full 51s camera choreography: blends pure 3D toon SPACE scenes (x = -120) and hilltop CHARACTER scenes (x = 24).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // Hilltop props (x ~ 24)
  hourglass: [[24.35, 1.15, 13.45], [0.42, 0.56, 0.42]],
  calendar: [[24.48, 1.24, 13.35], [0.56, 0.62, 0.25]],
  compass: [[24.45, 1.24, 13.4], [0.54, 0.58, 0.25]],
  phone: [[24.35, 1.12, 13.55], [0.44, 0.56, 0.25]],
  // Deep Space props (x = -120)
  spaceIntro: [[-120, 1.8, 0], [1.6, 2.2, 1.2]],
  earthBurst: [[-120, 1.8, 0], [1.7, 2.3, 1.2]],
  constellation: [[-120, 1.8, 0], [1.55, 2.1, 0.9]],
  comet: [[-120, 1.6, 0], [1.55, 2.0, 1.2]],
  moon: [[-120, 1.6, 0], [1.45, 1.9, 1.2]],
};

export const TAKES: Take[] = [
  {
    name: 'introSpace',
    why: 'Open in deep space with Quadrantid meteors streaking over Earth',
    keys: [
      K(R.introSpace, 'prop:spaceIntro', 'FS', 6, 4, 44, {settle: [0.06, 0.45], push: 1.10, arc: -8}),
    ],
  },
  {
    name: 'introHill',
    why: 'Hard cut to hilltop stargazer beside draining brass hourglass',
    keys: [
      K(R.introHill, ['youngman', 'prop:hourglass'], 'MS', -10, 4, 42, {settle: [0.05, 0.3], push: 1.07, sy: -0.06}),
    ],
  },
  {
    name: 'miss',
    why: 'Hard cut: pull-back reveal as 2027 calendar flips rapidly beside worried stargazers',
    keys: [
      K(R.miss, ['youngman', 'prop:calendar'], 'MS', 12, 4, 44, {settle: [0.05, 0.25], push: 0.92, sy: -0.06}),
    ],
  },
  {
    name: 'peak',
    why: 'Snap onto JAN 3-4 calendar stamp, then widen to stargazers cheering under Quadrantid meteors',
    keys: [
      K(R.peak, ['youngman', 'prop:calendar'], 'MS', -10, 4, 42, {settle: [0.05, 0.3], push: 1.05, sy: -0.05}),
      K(T('peak', 'January'), ['youngman', 'youngwoman'], 'FS', 10, 3, 44, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.07, sy: -0.14}),
    ],
  },
  {
    name: 'burst',
    why: 'PURE SPACE: 100 meteors/hour sky burst over Earth horizon, pushing in as 6-hour peak window ticks down',
    keys: [
      K(R.burst, 'prop:earthBurst', 'FS', -8, 6, 44, {settle: [0.06, 0.4], push: 1.08, arc: 10}),
      K(16.4, 'prop:earthBurst', 'MS', 8, 4, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.10}),
    ],
  },
  {
    name: 'constellation',
    why: 'PURE SPACE: glowing Quadrans Muralis constellation lines stamped retired',
    keys: [
      K(R.constellation, 'prop:constellation', 'FS', -6, 3, 42, {settle: [0.05, 0.35], push: 1.08, arc: 10}),
    ],
  },
  {
    name: 'comet',
    why: 'PURE SPACE: hero orbit around tumbling dead comet 2003 EH1 shedding glowing meteoroid trail',
    keys: [
      K(R.comet, 'prop:comet', 'FS', 16, 8, 42, {settle: [0.06, 0.4], push: 1.12, arc: -24}),
    ],
  },
  {
    name: 'moon',
    why: 'PURE SPACE: serene slow push-in on thin waning crescent moon in dark starry sky',
    keys: [
      K(R.moon, 'prop:moon', 'FS', -12, 4, 40, {settle: [0.05, 0.4], push: 1.12, arc: 14}),
    ],
  },
  {
    name: 'tips_sky',
    why: 'Back to dark hilltop: wide dark-sky view, then arc onto NE compass + 20-min / midnight-to-dawn guide',
    keys: [
      K(R.tips_sky, ['youngman', 'youngwoman'], 'FS', 12, 5, 44, {settle: [0.05, 0.35], push: 1.06, sy: -0.14}),
      K(T('tips_sky', 'northeast'), ['youngman', 'prop:compass'], 'MS', -10, 4, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06, sy: -0.05}),
      K(T('tips_sky', 'midnight'), ['youngman', 'youngwoman'], 'FS', 8, 4, 44, {move: 'arc', lead: 0.3, dur: 0.85, push: 1.07, sy: -0.14}),
    ],
  },
  {
    name: 'tips_gear',
    why: 'Close on stargazer beside glowing smartphone dimming to night mode',
    keys: [
      K(R.tips_gear, ['youngman', 'prop:phone'], 'MS', -12, 4, 40, {settle: [0.05, 0.3], push: 1.08, sy: -0.05}),
    ],
  },
  {
    name: 'outro',
    why: 'Grand finale: both stargazers waving and cheering under blazing Quadrantid meteors',
    keys: [
      K(R.outro, ['youngman', 'youngwoman'], 'FS', 6, 4, 44, {settle: [0.06, 0.35], push: 1.12, sy: -0.12}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.miss, a: 0.012, z: 0.03},
  {t: R.peak, a: 0.01, z: 0.025},
  {t: R.burst, a: 0.014, z: 0.035},
  {t: R.comet, a: 0.012, z: 0.03},
  {t: R.outro, a: 0.01, z: 0.025},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: R.peak, a: 0.2},
  {t: R.burst, a: 0.22},
];
