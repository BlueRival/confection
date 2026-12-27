import type { Sample } from '../../../../spec-support/sample.ts';

const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const DATES = Array.from({ length: 12 }, (_, i) => day(5 + i));
const rows = (remaining: number[]): { date: string; remaining: number | null }[] =>
  DATES.map((date, i) => ({ date, remaining: remaining[i] ?? null }));

export const samples: readonly Sample[] = [
  {
    name: 'Sprint in progress',
    tag: 'cf-burn-down-chart',
    settings: {
      label: 'Story points remaining, sprint 41',
      total: 54,
      remainingLabel: 'Story points remaining',
      data: rows([54, 50, 47, 41, 38, 38, 38, 33, 29]),
      annotations: [{ date: day(10), text: 'Weekend' }],
      summary: 'On October 13, 29 of 54 story points remain, 11 more than the ideal line of 18.',
    },
    html: '',
  },
  {
    name: 'Sprint finished late, large',
    tag: 'cf-burn-down-chart',
    settings: {
      label: 'Story points remaining, sprint 40',
      total: 48,
      size: 'lg',
      remainingLabel: 'Story points remaining',
      data: rows([48, 46, 44, 41, 40, 40, 40, 34, 29, 21, 14, 9]),
      summary: 'The sprint ended with 9 of 48 story points remaining.',
    },
    html: '',
  },
  {
    name: 'Early in the sprint, small',
    tag: 'cf-burn-down-chart',
    settings: {
      label: 'Story points remaining, sprint 42',
      total: 36,
      size: 'sm',
      remainingLabel: 'Points left',
      data: rows([36, 34, 31]),
      summary: 'On October 7, 31 of 36 story points remain.',
    },
    html: '',
  },
];
