import type { Sample } from '../../../../spec-support/sample.ts';

const DATES = Array.from({ length: 26 }, (_, i) => `2026-10-${String(5 + i).padStart(2, '0')}`);
const build = (done: number[], change: { index: number; from: number; to: number }): { date: string; done: number | null; scope: number }[] =>
  DATES.map((date, i) => ({ date, done: done[i] ?? null, scope: i >= change.index ? change.to : change.from }));

export const samples: readonly Sample[] = [
  {
    name: 'Scope grew mid-project',
    tag: 'cf-burn-up-chart',
    settings: {
      label: 'Roadmap items completed, document intake project',
      doneLabel: 'Items completed',
      data: build([0, 2, 3, 6, 8, 8, 8, 11, 13, 15, 17, 19, 19, 19, 22, 25, 27], { index: 9, from: 40, to: 46 }),
      annotations: [{ date: '2026-10-14', series: 'scope', text: 'Six items added' }],
      summary: 'On October 21, 27 of 46 items are done. Scope grew by 6 items on October 14.',
    },
    html: '',
  },
  {
    name: 'Fixed scope, large',
    tag: 'cf-burn-up-chart',
    settings: {
      label: 'Roadmap items completed, billing project',
      size: 'lg',
      data: build([0, 3, 5, 8, 11, 11, 11, 15, 18, 20, 24, 27, 27, 27, 30, 34, 36, 38, 40], { index: 99, from: 40, to: 40 }),
      summary: 'On October 23, all 40 items are done.',
    },
    html: '',
  },
  {
    name: 'Project just started, small',
    tag: 'cf-burn-up-chart',
    settings: {
      label: 'Roadmap items completed, search project',
      size: 'sm',
      doneLabel: 'Done',
      data: build([0, 1, 2, 4], { index: 99, from: 24, to: 24 }),
      summary: 'On October 8, 4 of 24 items are done.',
    },
    html: '',
  },
];
