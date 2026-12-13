import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'High', tag: 'cf-confidence-indicator', settings: { level: 'high', detail: '24 months of billing data' }, html: '' },
  { name: 'Medium', tag: 'cf-confidence-indicator', settings: { level: 'medium', detail: '9 months of billing data' }, html: '' },
  { name: 'Low, with no detail', tag: 'cf-confidence-indicator', settings: { level: 'low' }, html: '' },
];
