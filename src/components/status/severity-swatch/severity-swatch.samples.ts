import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Critical', html: '<span class="cf-severity-swatch cf-severity-swatch--critical">Critical</span>' },
  {
    name: 'High and medium',
    html: '<span class="cf-severity-swatch cf-severity-swatch--high">High</span> <span class="cf-severity-swatch cf-severity-swatch--medium">Medium</span>',
  },
  { name: 'Low', html: '<span class="cf-severity-swatch cf-severity-swatch--low">Low</span>' },
];
