import type { Sample } from '../../../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const SPEND = Array.from({ length: 30 }, (_, i) => ({
  date: day(i + 1),
  values: { spend: Math.round(2230 + 6 * i + (WAVE.at(i % WAVE.length) ?? 0) * 2) },
}));
const STORED = Array.from({ length: 30 }, (_, i) => ({
  date: day(i + 1),
  values: { tb: Math.round((412 + 3.2 * i + (WAVE.at((i + 5) % WAVE.length) ?? 0) / 40) * 10) / 10 },
}));
// October 17, 2026 is a Saturday, so the first two days of each week of this data are the weekend.
const SESSIONS = Array.from({ length: 14 }, (_, i) => ({
  date: day(i + 17),
  values: { sessions: Math.round(5200 + (WAVE.at(i % WAVE.length) ?? 0) * 10 - (i % 7 < 2 ? 2600 : 0)) },
}));

export const samples: readonly Sample[] = [
  {
    name: 'Daily spend with a budget line',
    tag: 'cf-area-chart',
    settings: {
      label: 'Daily spend, October 2026',
      format: 'currency',
      series: [{ key: 'spend', label: 'Storefront', slot: 1 }],
      data: SPEND,
      reference: { value: 2600, label: 'Daily budget' },
      summary: 'Storefront spent between $2,166 and $2,480 a day and stayed under the $2,600 daily budget.',
    },
    html: '',
  },
  {
    name: 'Stored data that only grows, large',
    tag: 'cf-area-chart',
    settings: {
      label: 'Records data lake size, October 2026',
      format: 'number',
      unit: 'TB',
      size: 'lg',
      series: [{ key: 'tb', label: 'Stored data', slot: 2 }],
      data: STORED,
      annotations: [{ date: day(20), series: 'tb', text: 'New archive' }],
      summary: 'The records data lake grew every day of October 2026, from 411 TB to 506 TB.',
    },
    html: '',
  },
  {
    name: 'Weekly pattern, small, no table',
    tag: 'cf-area-chart',
    settings: {
      label: 'Signed-in sessions, last 14 days',
      format: 'number',
      size: 'sm',
      hideTable: true,
      series: [{ key: 'sessions', label: 'Sessions', slot: 3 }],
      data: SESSIONS,
      summary: 'Sessions drop by about half on Saturdays and Sundays.',
    },
    html: '',
  },
];
