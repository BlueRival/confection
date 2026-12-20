import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Half done', tag: 'cf-progress-bar', settings: { label: 'Migration progress', value: 50, valueText: '7 of 14 workloads' }, html: '' },
  {
    name: 'Small, complete, success',
    tag: 'cf-progress-bar',
    settings: { label: 'Upload complete', value: 100, variant: 'success', size: 'sm' },
    html: '',
  },
  { name: 'Unknown length, error look', tag: 'cf-progress-bar', settings: { label: 'Waiting for the export', variant: 'error' }, html: '' },
];
