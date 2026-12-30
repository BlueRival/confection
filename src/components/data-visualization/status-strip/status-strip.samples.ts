import type { Sample } from '../../../../spec-support/sample.ts';

// What went wrong with one service in a year. The strip gets only these ranges: every other minute was operational.
const PLATFORM = [
  { start: '2026-01-17T22:00Z', end: '2026-01-18T03:00Z', status: 'maintenance', note: 'Database upgrade.' },
  { start: '2026-02-24T09:40Z', end: '2026-02-24T11:05Z', status: 'degraded', note: 'Slow starts for new instances.' },
  { start: '2026-04-11T22:00Z', end: '2026-04-12T01:30Z', status: 'maintenance', note: 'Network upgrade.' },
  { start: '2026-05-06T13:20Z', end: '2026-05-06T15:10Z', status: 'partial', note: 'Two of six regions did not answer.' },
  { start: '2026-07-19T06:15Z', end: '2026-07-21T10:00Z', status: 'degraded', note: 'Slow file uploads after a storage fault.' },
  { start: '2026-09-08T01:48Z', end: '2026-09-08T02:10Z', status: 'degraded', note: 'Rising error rate.' },
  { start: '2026-09-08T02:10Z', end: '2026-09-08T04:25Z', status: 'outage', note: 'Regional network fault.' },
  { start: '2026-09-08T04:25Z', end: '2026-09-08T06:00Z', status: 'partial', note: 'Regions came back one by one.' },
  { start: '2026-09-08T13:00Z', end: '2026-09-08T13:40Z', status: 'degraded', note: 'Errors for 2 teams.' },
  { start: '2026-10-14T14:05Z', end: '2026-10-14T15:20Z', status: 'degraded', note: 'Elevated error rate.' },
  { start: '2026-11-28T22:00Z', end: '2026-11-29T02:00Z', status: 'maintenance', note: 'Certificate renewal.' },
];

export const samples: readonly Sample[] = [
  {
    name: 'A year by day, where a day opens into its hours and minutes',
    tag: 'cf-status-strip',
    settings: {
      label: 'Application platform, status in 2026',
      start: '2026-01-01',
      end: '2026-12-31',
      finest: 'minute',
      data: PLATFORM,
      summary: 'The platform had one outage in 2026, for 2 hours and 15 minutes on September 8.',
    },
    html: '',
  },
  {
    name: 'One day by minute, from the same data',
    tag: 'cf-status-strip',
    settings: {
      label: 'Application platform, status on September 8, 2026',
      start: '2026-09-08',
      end: '2026-09-08',
      step: 'minute',
      data: PLATFORM,
      summary: 'The platform was down from 02:10 to 04:25 UTC, and all regions worked again at 06:00 UTC.',
    },
    html: '',
  },
  {
    name: 'Three statuses, days without data, and an incident that goes on',
    tag: 'cf-status-strip',
    settings: {
      label: 'Login service, status for the last 90 days',
      start: '2026-08-03',
      end: '2026-10-31',
      statuses: ['operational', 'degraded', 'outage'],
      data: [
        { start: '2026-08-03', end: '2026-08-05', status: 'nodata', note: 'The health check did not report.' },
        { start: '2026-08-26T16:00Z', end: '2026-08-26T17:30Z', status: 'degraded', note: 'Sign-in codes delayed.' },
        { start: '2026-09-23T08:15Z', end: '2026-09-23T09:05Z', status: 'outage', note: 'Identity provider certificate expired.' },
        { start: '2026-10-31T19:35Z', status: 'degraded', note: 'Slow sign-in for some users.' },
      ],
      summary: 'The login service had one outage in 90 days, on September 23, 2026. Sign-in is slow since October 31.',
    },
    html: '',
  },
];
