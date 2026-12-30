import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'A task that is complete, small',
    tag: 'cf-progress-bar',
    settings: { label: 'Migration', value: 100, valueText: '14 of 14 workloads', variant: 'success', size: 'sm' },
    html: '',
  },
  { name: 'Unknown length, error look', tag: 'cf-progress-bar', settings: { label: 'Waiting for the export', variant: 'error' }, html: '' },
  {
    name: 'A measure of a limit, close to it',
    tag: 'cf-progress-bar',
    settings: { measure: true, label: 'Monthly budget', value: 84, valueText: '$8,400 of $10,000', variant: 'warning', status: 'Close to the limit' },
    html: '',
  },
];
