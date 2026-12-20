import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Increase that is good', tag: 'cf-delta-indicator', settings: { direction: 'increase', sentiment: 'positive', amount: '12.4%' }, html: '' },
  {
    name: 'Increase that is bad, small',
    tag: 'cf-delta-indicator',
    settings: { direction: 'increase', sentiment: 'negative', amount: '8 incidents', size: 'small' },
    html: '',
  },
  { name: 'Decrease that is good', tag: 'cf-delta-indicator', settings: { direction: 'decrease', sentiment: 'positive', amount: '3.1%' }, html: '' },
];
