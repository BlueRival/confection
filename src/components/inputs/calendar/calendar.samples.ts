import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Single date', tag: 'bx-calendar', settings: { value: '2026-11-12', today: '2026-10-30', view: '2026-11-12' }, html: '' },
  { name: 'Date range over two months', tag: 'bx-calendar', settings: { range: true, months: 2, start: '2026-10-24', end: '2026-11-06', today: '2026-10-30', view: '2026-10-24' }, html: '' },
  { name: 'Earliest and latest date, no border', tag: 'bx-calendar', settings: { plain: true, min: '2026-07-01', max: '2026-10-30', today: '2026-10-15', value: '2026-10-20', view: '2026-10-20' }, html: '' },
];
