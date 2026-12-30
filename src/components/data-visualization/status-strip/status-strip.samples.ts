import type { Sample } from '../../../../spec-support/sample.ts';

// 90 days of service status ending on October 31, 2026.
const START = Date.UTC(2026, 7, 3);
const dayOf = (i: number): string => new Date(START + i * 86400000).toISOString().slice(0, 10);
const build = (incidents: Record<string, [string, string]>, gaps: string[] = []): { label: string; status: string; note: string }[] =>
  Array.from({ length: 90 }, (_, i) => {
    const date = dayOf(i);
    const hit = incidents[date];
    if (hit) {
      return { label: date, status: hit[0], note: hit[1] };
    }
    if (gaps.includes(date)) {
      return { label: date, status: 'nodata', note: 'The health check did not report.' };
    }
    return { label: date, status: 'operational', note: '' };
  });
const PLATFORM = build({
  '2026-08-19': ['degraded', 'Slow starts for new instances, 09:40 to 11:05 UTC.'],
  '2026-09-08': ['outage', 'Regional network fault, 02:10 to 04:25 UTC.'],
  '2026-09-09': ['degraded', 'Residual errors for 2 teams, 13:00 to 13:40 UTC.'],
  '2026-10-14': ['degraded', 'Elevated error rate, 14:05 to 15:20 UTC.'],
});
const LOGIN = build(
  {
    '2026-08-26': ['degraded', 'Sign-in codes delayed, 16:00 to 17:30 UTC.'],
    '2026-09-23': ['outage', 'Identity provider certificate expired, 08:15 to 09:05 UTC.'],
    '2026-10-06': ['degraded', 'Slow sign-in for some users, 12:20 to 12:50 UTC.'],
    '2026-10-22': ['outage', 'Sign-in failed for all users, 19:35 to 20:10 UTC.'],
  },
  ['2026-08-03', '2026-08-04', '2026-08-05'],
);

export const samples: readonly Sample[] = [
  {
    name: 'Platform with one outage',
    tag: 'cf-status-strip',
    settings: {
      label: 'Application platform, status for the last 90 days',
      data: PLATFORM,
      summary: 'The platform was operational on 86 of 90 days. The only outage was September 8, 2026.',
    },
    html: '',
  },
  {
    name: 'Login service with gaps in the data',
    tag: 'cf-status-strip',
    settings: {
      label: 'Login service, status for the last 90 days',
      data: LOGIN,
      summary: 'The login service had 2 outages in 90 days, on September 23 and October 22, 2026.',
    },
    html: '',
  },
  {
    name: 'No incidents',
    tag: 'cf-status-strip',
    settings: { label: 'Search service, status for the last 90 days', data: build({}), summary: 'The service was operational on all 90 days.' },
    html: '',
  },
];
