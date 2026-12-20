import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Normal', tag: 'cf-meter-bar', settings: { label: 'Storage used', value: '42 GB of 100 GB', percent: 42 }, html: '' },
  {
    name: 'Warning, with a status line',
    tag: 'cf-meter-bar',
    settings: { label: 'Monthly budget', value: '$8,400 of $10,000', percent: 84, state: 'warning', status: 'Close to the limit' },
    html: '',
  },
  {
    name: 'Error, small',
    tag: 'cf-meter-bar',
    settings: { label: 'API quota', value: '10,000 of 10,000 calls', percent: 100, state: 'error', status: 'Limit reached', size: 'small' },
    html: '',
  },
];
