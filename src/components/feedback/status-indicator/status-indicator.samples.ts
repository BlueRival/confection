import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Operational', tag: 'cf-status-indicator', settings: { status: 'operational', name: 'Request portal' }, html: '' },
  {
    name: 'Degraded with detail',
    tag: 'cf-status-indicator',
    settings: { status: 'degraded', name: 'Cost reports', detail: 'Reports may take longer than usual.' },
    html: '',
  },
  {
    name: 'Outage with own label',
    tag: 'cf-status-indicator',
    settings: { status: 'outage', name: 'Billing sync', label: 'Down since 14:32 UTC' },
    html: '',
  },
];
