import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default', tag: 'bx-spinner', html: '' },
  { name: 'Large with a label', tag: 'bx-spinner', settings: { size: 'lg', showLabel: true, label: 'Loading projects' }, html: '' },
  { name: 'Small inline', tag: 'bx-spinner', settings: { size: 'sm', label: 'Saving' }, html: '' },
];
