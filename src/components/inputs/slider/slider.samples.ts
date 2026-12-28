import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Percent with a hint',
    tag: 'cf-slider',
    settings: {
      label: 'Alert when spending reaches',
      hint: 'We email the project owner when spending reaches this share of the monthly budget.',
      value: '80',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
    },
    html: '',
  },
  {
    name: 'With a number field',
    tag: 'cf-slider',
    settings: {
      label: 'Keep logs for',
      hint: 'Security logs need at least 30 days.',
      value: '90',
      min: 30,
      max: 365,
      step: 1,
      unit: 'days',
      showInput: true,
      hideScale: true,
    },
    html: '',
  },
  {
    name: 'Two handles, with an error',
    tag: 'cf-slider',
    settings: {
      range: true,
      label: 'Length of stay',
      hint: 'Most rooms have a shortest stay of 2 days.',
      start: '9',
      end: '21',
      min: 2,
      max: 30,
      unit: 'days',
      startLabel: 'shortest',
      endLabel: 'longest',
      error: 'Choose a range that includes 7 days, the stay you entered',
    },
    html: '',
  },
];
