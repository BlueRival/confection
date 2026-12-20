import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Healthy', tag: 'cf-status-dot', settings: { label: 'Healthy', tone: 'success', detail: 'No incidents in 30 days' }, html: '' },
  {
    name: 'Degraded',
    tag: 'cf-status-dot',
    settings: { label: 'Degraded', tone: 'warning', detail: 'Elevated latency since 9:40 a.m. UTC' },
    html: '',
  },
  { name: 'Outage, with no detail', tag: 'cf-status-dot', settings: { label: 'Outage', tone: 'error' }, html: '' },
];
