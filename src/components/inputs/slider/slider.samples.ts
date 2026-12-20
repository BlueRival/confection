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
    },
    html: '',
  },
  {
    name: 'Scale hidden, with an error',
    tag: 'cf-slider',
    settings: {
      label: 'Alert when spending reaches',
      value: '10',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      hideScale: true,
      error: 'Set the alert to at least 50 percent so the owner has time to act',
    },
    html: '',
  },
];
