import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Neutral', tag: 'bx-tag', settings: { label: 'Data pipeline' }, html: '' },
  { name: 'Brand, with an icon', tag: 'bx-tag', settings: { variant: 'brand', label: 'Records team', iconName: 'shield' }, html: '' },
  { name: 'Neutral, with an icon', tag: 'bx-tag', settings: { label: 'Due in March', iconName: 'calendar' }, html: '' },
];
