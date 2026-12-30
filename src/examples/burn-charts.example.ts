import type { Example } from '../../spec-support/sample.ts';

const BURN_DOWN = [
  { label: '2026-10-05', values: { left: 54, ideal: 54.0 } },
  { label: '2026-10-06', values: { left: 50, ideal: 49.1 } },
  { label: '2026-10-07', values: { left: 47, ideal: 44.2 } },
  { label: '2026-10-08', values: { left: 41, ideal: 39.3 } },
  { label: '2026-10-09', values: { left: 38, ideal: 34.4 } },
  { label: '2026-10-10', values: { left: 38, ideal: 29.5 } },
  { label: '2026-10-11', values: { left: 38, ideal: 24.5 } },
  { label: '2026-10-12', values: { left: 33, ideal: 19.6 } },
  { label: '2026-10-13', values: { left: 29, ideal: 14.7 } },
  { label: '2026-10-14', values: { left: null, ideal: 9.8 } },
  { label: '2026-10-15', values: { left: null, ideal: 4.9 } },
  { label: '2026-10-16', values: { left: null, ideal: 0.0 } },
];
const BURN_UP = [
  { label: '2026-10-05', values: { done: 0, scope: 40, ideal: 0.0 } },
  { label: '2026-10-06', values: { done: 3, scope: 40, ideal: 2.9 } },
  { label: '2026-10-07', values: { done: 5, scope: 40, ideal: 5.8 } },
  { label: '2026-10-08', values: { done: 8, scope: 40, ideal: 8.6 } },
  { label: '2026-10-09', values: { done: 11, scope: 40, ideal: 11.5 } },
  { label: '2026-10-10', values: { done: 11, scope: 40, ideal: 14.4 } },
  { label: '2026-10-11', values: { done: 11, scope: 40, ideal: 17.2 } },
  { label: '2026-10-12', values: { done: 15, scope: 40, ideal: 20.1 } },
  { label: '2026-10-13', values: { done: 18, scope: 40, ideal: 23.0 } },
  { label: '2026-10-14', values: { done: 20, scope: 46, ideal: 25.9 } },
  { label: '2026-10-15', values: { done: 24, scope: 46, ideal: 28.8 } },
  { label: '2026-10-16', values: { done: 27, scope: 46, ideal: 31.6 } },
  { label: '2026-10-17', values: { done: null, scope: 46, ideal: 34.5 } },
  { label: '2026-10-18', values: { done: null, scope: 46, ideal: 37.4 } },
  { label: '2026-10-19', values: { done: null, scope: 46, ideal: 40.2 } },
  { label: '2026-10-20', values: { done: null, scope: 46, ideal: 43.1 } },
  { label: '2026-10-21', values: { done: null, scope: 46, ideal: 46.0 } },
];

export const example: Example = {
  title: 'Burn-down and burn-up',
  group: 'Charts',
  description:
    'The work of a sprint or a project against its plan. Both are a `chart` with `type="line"`: the measured series is a line in color, and the series with `plan: true` is the dashed ideal line. Dates that have not come yet hold `null`, so the measured line stops at today.',
  samples: [
    {
      name: 'Burn-down: the work that is left',
      tag: 'cf-chart',
      settings: {
        type: 'line',
        label: 'Story points remaining, sprint 41',
        series: [
          { key: 'left', label: 'Story points remaining' },
          { key: 'ideal', label: 'Ideal', plan: true },
        ],
        data: BURN_DOWN,
        min: 0,
        summary: 'On October 13, 29 of 54 story points remain. The ideal line is at 15.',
      },
      html: '',
    },
    {
      name: 'Burn-up: the work that is done, against a scope that grew',
      tag: 'cf-chart',
      settings: {
        type: 'line',
        label: 'Roadmap items completed, portal project',
        series: [
          { key: 'done', label: 'Completed' },
          { key: 'scope', label: 'Scope', color: 2 },
          { key: 'ideal', label: 'Ideal', plan: true },
        ],
        data: BURN_UP,
        min: 0,
        annotations: [{ at: '2026-10-14', series: 'scope', text: 'Scope grew by 6 items' }],
        summary: 'On October 16, 27 of 46 items are done. Scope grew by 6 items on October 14.',
      },
      html: '',
    },
    {
      name: 'Burn-down, small',
      tag: 'cf-chart',
      settings: {
        type: 'line',
        label: 'Story points remaining, sprint 41',
        size: 'sm',
        series: [
          { key: 'left', label: 'Remaining' },
          { key: 'ideal', label: 'Ideal', plan: true },
        ],
        data: BURN_DOWN,
        min: 0,
        summary: 'On October 13, 29 of 54 story points remain.',
      },
      html: '',
    },
  ],
};
