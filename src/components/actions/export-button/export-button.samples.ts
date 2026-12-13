import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Every format', tag: 'bx-export-button', settings: { formats: ['csv', 'xlsx', 'pdf'] }, html: '' },
  { name: 'One format, primary', tag: 'bx-export-button', settings: { formats: ['csv'], variant: 'primary', label: 'Export findings' }, html: '' },
  { name: 'Open, small, two formats', tag: 'bx-export-button', settings: { open: true, size: 'sm', formats: ['xlsx', 'pdf'] }, html: '' },
];
