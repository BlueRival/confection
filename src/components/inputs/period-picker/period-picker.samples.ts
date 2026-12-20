import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'This fiscal year', tag: 'cf-period-picker', settings: { preset: 'this-fiscal-year', today: '2026-10-30' }, html: '' },
  {
    name: 'Custom range',
    tag: 'cf-period-picker',
    settings: { preset: 'custom', start: '2026-08-01', end: '2026-10-15', today: '2026-10-30', label: 'Reporting period' },
    html: '',
  },
  {
    name: 'Last month, statement hidden',
    tag: 'cf-period-picker',
    settings: { preset: 'last-month', today: '2026-10-30', hideStatement: true, label: 'Spend period', hint: 'Choose the period the table shows.' },
    html: '',
  },
];
