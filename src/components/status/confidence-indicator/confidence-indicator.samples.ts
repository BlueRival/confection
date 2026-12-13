import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'High', tag: 'bx-confidence-indicator', settings: { level: 'high', detail: '24 months of billing data' }, html: '' },
  { name: 'Medium', tag: 'bx-confidence-indicator', settings: { level: 'medium', detail: '9 months of billing data' }, html: '' },
  { name: 'Low, with no detail', tag: 'bx-confidence-indicator', settings: { level: 'low' }, html: '' },
];
