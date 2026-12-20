import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Operational',
    tag: 'cf-status-card',
    settings: {
      eyebrow: 'Records team',
      heading: 'Online filing',
      state: 'Operational',
      detail: 'All checks pass',
      freshness: '2 minutes ago',
      datetime: '2026-10-31T09:40:00Z',
    },
    html: 'Filings and payments work as usual.',
  },
  {
    name: 'Degraded, elevated',
    tag: 'cf-status-card',
    settings: {
      variant: 'elevated',
      eyebrow: 'Payments team',
      heading: 'Payment confirmations',
      state: 'Degraded',
      detail: 'Slow payment confirmations',
      headingLevel: 2,
    },
    html: 'Payment confirmations take up to 90 seconds. Filings are not affected.',
  },
  {
    name: 'Outage, with a reading that is old',
    tag: 'cf-status-card',
    settings: {
      eyebrow: 'Contact center',
      heading: 'Appointment phone line',
      state: 'Outage',
      detail: 'Service unavailable',
      stale: true,
      freshness: '3 hours ago',
      datetime: '2026-10-31T06:42:00Z',
    },
    html: 'Callers cannot reach the booking line. The on-call team started a failover.',
  },
];
