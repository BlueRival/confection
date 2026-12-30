import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'A percentage', tag: 'cf-confidence-indicator', settings: { percent: 72, detail: 'From a sample of 400 invoices' }, html: '' },
  {
    name: 'Five levels of your own',
    tag: 'cf-confidence-indicator',
    settings: { levels: ['Remote', 'Unlikely', 'Even chance', 'Likely', 'Almost certain'], level: 'Likely', detail: 'Two sources agree' },
    html: '',
  },
  { name: 'Low, medium or high', tag: 'cf-confidence-indicator', settings: { level: 'high', detail: '24 months of billing data' }, html: '' },
];
