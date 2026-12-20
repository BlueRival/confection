import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const UPDATES: SampleValue = [
  {
    stage: 'Identified',
    at: '10:20 a.m. UTC',
    datetime: '2026-10-30T10:20:00Z',
    text: 'A full disk on the payment queue is the cause. Engineers are adding capacity.',
  },
  {
    stage: 'Investigating',
    at: '9:45 a.m. UTC',
    datetime: '2026-10-30T09:45:00Z',
    text: 'Payment confirmations are slow. Engineers are looking for the cause.',
  },
];
const AFFECTED: SampleValue = [
  { name: 'Payment confirmations', status: 'Degraded' },
  { name: 'Online filing', status: 'Operational' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Identified, with updates and services',
    tag: 'cf-incident-communication',
    settings: {
      eyebrow: 'Incident on October 30, 2026',
      heading: 'Payment confirmations are slow',
      stage: 'Identified',
      action: 'You can still file. Wait for the confirmation before you pay again.',
      nextUpdate: '11:00 a.m. UTC',
      nextUpdateDatetime: '2026-10-30T11:00:00Z',
      updates: UPDATES,
      affected: AFFECTED,
    },
    html: 'Payment confirmations take up to 90 seconds. Filings are not affected.',
  },
  {
    name: 'Investigating, the first notice',
    tag: 'cf-incident-communication',
    settings: {
      heading: 'The booking phone line is down',
      stage: 'Investigating',
      headingLevel: 3,
      affected: [{ name: 'Booking phone line', status: 'Outage' }],
    },
    html: 'Callers cannot reach the booking line. The on-call team is looking for the cause.',
  },
  {
    name: 'Resolved',
    tag: 'cf-incident-communication',
    settings: {
      eyebrow: 'Incident on October 30, 2026',
      heading: 'Payment confirmations are back to normal',
      stage: 'Resolved',
      updates: [
        {
          stage: 'Resolved',
          at: '11:40 a.m. UTC',
          datetime: '2026-10-30T11:40:00Z',
          text: 'Capacity was added and confirmations take under 2 seconds again.',
        },
      ],
    },
    html: 'The incident lasted 1 hour and 55 minutes.',
  },
];
