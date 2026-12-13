import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default', tag: 'cf-spinner', html: '' },
  { name: 'Large with a label', tag: 'cf-spinner', settings: { size: 'lg', showLabel: true, label: 'Loading projects' }, html: '' },
  { name: 'Small inline', tag: 'cf-spinner', settings: { size: 'sm', label: 'Saving' }, html: '' },
];
