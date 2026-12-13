import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Neutral', tag: 'bx-tag', settings: { label: 'Data pipeline' }, html: '' },
  { name: 'Brand, with an icon and a remove button', tag: 'bx-tag', settings: { variant: 'brand', label: 'Records team', iconName: 'shield', removable: true }, html: '' },
  { name: 'Neutral, with an icon and a click', tag: 'bx-tag', settings: { label: 'Due in March', iconName: 'calendar', clickable: true }, html: '' },
];
