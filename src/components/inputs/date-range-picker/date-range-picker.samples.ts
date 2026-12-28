import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Open, with ready ranges',
    tag: 'cf-date-range-picker',
    settings: {
      label: 'Reporting period',
      presets: 'last-7-days last-30-days this-month last-month this-fiscal-year last-fiscal-year',
      preset: 'this-month',
      open: true,
      today: '2026-10-30',
    },
    html: '',
  },
  {
    name: 'Open, empty',
    tag: 'cf-date-range-picker',
    settings: {
      label: 'Booking dates',
      hint: 'Up to 14 days.',
      open: true,
      maxDays: 14,
      maxMessage: 'Choose a range of 14 days or fewer',
      today: '2026-10-30',
      min: '2026-10-30',
    },
    html: '',
  },
  {
    name: 'Custom labels, closed',
    tag: 'cf-date-range-picker',
    settings: {
      label: 'Access window',
      startLabel: 'Opens',
      endLabel: 'Closes',
      startName: 'opens',
      endName: 'closes',
      start: '2026-11-02',
      end: '2026-11-20',
      today: '2026-10-30',
    },
    html: '',
  },
];
