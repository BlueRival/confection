import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Neutral and success', html: '<span class="bx-status-pill">Unknown</span> <span class="bx-status-pill bx-status-pill--success">Healthy</span>' },
  { name: 'Warning and error', html: '<span class="bx-status-pill bx-status-pill--warning">Degraded</span> <span class="bx-status-pill bx-status-pill--error">Outage</span>' },
  { name: 'Info', html: '<span class="bx-status-pill bx-status-pill--info">Maintenance</span>' },
];
