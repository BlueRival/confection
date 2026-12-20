import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Neutral and success',
    html: '<span class="cf-status-pill">Unknown</span> <span class="cf-status-pill cf-status-pill--success">Healthy</span>',
  },
  {
    name: 'Warning and error',
    html: '<span class="cf-status-pill cf-status-pill--warning">Degraded</span> <span class="cf-status-pill cf-status-pill--error">Outage</span>',
  },
  { name: 'Info', html: '<span class="cf-status-pill cf-status-pill--info">Maintenance</span>' },
];
