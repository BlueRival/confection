import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'A count', tag: 'cf-badge', settings: { count: 47, counts: 'open findings' }, html: '' },
  {
    name: 'A count above the highest number it shows',
    tag: 'cf-badge',
    settings: { count: 1204, max: 999, counts: 'failed jobs', tone: 'error', solid: true },
    html: '',
  },
  { name: 'A word', tag: 'cf-badge', settings: { label: 'Beta', tone: 'brand' }, html: '' },
];
