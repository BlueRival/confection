import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Fresh',
    tag: 'cf-freshness-timestamp',
    settings: { state: 'fresh', label: 'Data as of', time: '9:00 a.m. UTC, October 30, 2026', datetime: '2026-10-30T09:00:00Z' },
    html: '',
  },
  {
    name: 'Stale',
    tag: 'cf-freshness-timestamp',
    settings: {
      state: 'stale',
      label: 'Data as of',
      time: '8:15 a.m. UTC, October 28, 2026',
      datetime: '2026-10-28T08:15:00Z',
      note: 'Older than 24 hours',
    },
    html: '',
  },
  {
    name: 'Failed',
    tag: 'cf-freshness-timestamp',
    settings: {
      state: 'failed',
      label: 'Last refreshed',
      time: '3:00 a.m. UTC, October 30, 2026',
      datetime: '2026-10-30T03:00:00Z',
      note: 'Last refresh failed',
    },
    html: '',
  },
];
