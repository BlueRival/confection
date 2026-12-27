import type { Sample } from '../../../../spec-support/sample.ts';

const WEEKS = [
  '2026-07-27',
  '2026-08-03',
  '2026-08-10',
  '2026-08-17',
  '2026-08-24',
  '2026-08-31',
  '2026-09-07',
  '2026-09-14',
  '2026-09-21',
  '2026-09-28',
  '2026-10-05',
  '2026-10-12',
  '2026-10-19',
  '2026-10-26',
];
const COUNTS = [9, 12, 7, 11, 14, 10, 8, 13, 15, 12, 9, 16, 14, 17];
const rows = (count: number): { label: string; value: number }[] =>
  WEEKS.slice(-count).map((label, i) => ({ label, value: COUNTS.slice(-count).at(i) ?? 0 }));

export const samples: readonly Sample[] = [
  {
    name: 'Fourteen weeks, 4-week average',
    tag: 'cf-throughput-chart',
    settings: {
      label: 'Tickets closed each week, July to October 2026',
      itemLabel: 'Tickets closed',
      data: rows(14),
      annotations: [{ label: '2026-09-07', text: 'Labor Day week' }],
      summary: 'The team closed 17 tickets in the week of October 26, its highest week.',
    },
    html: '',
  },
  {
    name: 'Eight weeks, 2-week average, small',
    tag: 'cf-throughput-chart',
    settings: {
      label: 'Tickets closed each week, September and October 2026',
      size: 'sm',
      averageWeeks: 2,
      itemLabel: 'Tickets closed',
      data: rows(8),
      summary: 'The team closed between 8 and 17 tickets a week since September 7.',
    },
    html: '',
  },
  {
    name: 'Ten weeks, large',
    tag: 'cf-throughput-chart',
    settings: {
      label: 'Tickets closed each week, August to October 2026',
      size: 'lg',
      itemLabel: 'Tickets closed',
      data: rows(10),
      summary: 'Weekly closed tickets rose from 14 to 17 over ten weeks.',
    },
    html: '',
  },
];
