import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Neutral', tag: 'cf-count-pill', settings: { count: '47', counts: 'open findings' }, html: '' },
  { name: 'Brand, more than the pill shows', tag: 'cf-count-pill', settings: { count: '99+', tone: 'brand', counts: 'open findings' }, html: '' },
  { name: 'Error', tag: 'cf-count-pill', settings: { count: '3', tone: 'error', counts: 'failed jobs' }, html: '' },
];
