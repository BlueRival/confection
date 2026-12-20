import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Fresh',
    tag: 'cf-freshness-banner',
    settings: { datetime: '2026-10-30T06:00:00Z', label: 'October 30, 2026, 6:00 a.m. UTC', interval: 'Updates every hour.' },
    html: '',
  },
  {
    name: 'Stale, with a detail and an action',
    tag: 'cf-freshness-banner',
    settings: {
      stale: true,
      datetime: '2026-10-30T06:00:00Z',
      label: 'October 30, 2026, 6:00 a.m. UTC',
      interval: 'Updates every hour.',
      late: 'The hourly update is late.',
      detail: 'The figures below may not include the last three hours of spend.',
    },
    html: '<cf-button slot="action" variant="secondary" size="sm">Refresh now</cf-button>',
  },
  {
    name: 'Stale, with the words alone',
    tag: 'cf-freshness-banner',
    settings: {
      stale: true,
      datetime: '2026-10-28T08:15:00Z',
      label: 'October 28, 2026, 8:15 a.m. UTC',
      interval: 'Updates every day.',
      late: 'The daily update is late.',
    },
    html: '',
  },
];
