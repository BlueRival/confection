import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Closed, with a value',
    tag: 'cf-date-picker',
    settings: { label: 'Review date', hint: 'Choose a business day.', value: '2026-11-16', today: '2026-10-30' },
    html: '',
  },
  {
    name: 'Open, full width',
    tag: 'cf-date-picker',
    settings: { label: 'Due date', open: true, fullWidth: true, today: '2026-10-30', min: '2026-10-30', max: '2027-01-29' },
    html: '',
  },
  {
    name: 'Open, with an error',
    tag: 'cf-date-picker',
    settings: {
      label: 'Start date',
      open: true,
      required: true,
      value: '2026-09-01',
      today: '2026-10-30',
      min: '2026-10-30',
      error: 'Choose a date on or after October 30, 2026',
    },
    html: '',
  },
];
