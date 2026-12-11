import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Neutral', tag: 'bx-count-pill', settings: { count: '47', counts: 'open findings' }, html: '' },
  { name: 'Brand, more than the pill shows', tag: 'bx-count-pill', settings: { count: '99+', tone: 'brand', counts: 'open findings' }, html: '' },
  { name: 'Error', tag: 'bx-count-pill', settings: { count: '3', tone: 'error', counts: 'failed jobs' }, html: '' },
];
