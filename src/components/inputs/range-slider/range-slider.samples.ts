import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Days with a hint',
    tag: 'cf-range-slider',
    settings: { label: 'Length of stay', hint: 'Most rooms have a shortest stay of 2 days.', start: '3', end: '14', min: 2, max: 30, unit: 'days' },
    html: '',
  },
  {
    name: 'Percent, with the whole track chosen',
    tag: 'cf-range-slider',
    settings: { label: 'Battery charge', min: 0, max: 100, step: 5, unit: '%' },
    html: '',
  },
  {
    name: 'Scale hidden, with an error',
    tag: 'cf-range-slider',
    settings: {
      label: 'Guests',
      start: '120',
      end: '160',
      min: 0,
      max: 200,
      step: 10,
      hideScale: true,
      error: 'Choose a range that includes 80, the number of guests you entered',
    },
    html: '',
  },
];
