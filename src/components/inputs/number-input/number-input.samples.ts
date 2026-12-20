import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Money amount with prefix',
    tag: 'cf-number-input',
    settings: {
      label: 'Monthly budget, in dollars',
      hint: 'Enter the amount for one month. For example, 12,500.',
      prefixText: '$',
      width: '10',
      min: 0,
      max: 1000000,
      value: '12,500',
      required: true,
    },
    html: '',
  },
  {
    name: 'Whole number with suffix, small',
    tag: 'cf-number-input',
    settings: {
      label: 'Retention period, in days',
      hint: 'Logs are deleted after this many days.',
      suffixText: 'days',
      integer: true,
      min: 1,
      max: 3650,
      width: '10',
      size: 'sm',
      value: '90',
    },
    html: '',
  },
  {
    name: 'With an error',
    tag: 'cf-number-input',
    settings: {
      label: 'Expected uptime, in percent',
      suffixText: '%',
      width: '5',
      min: 0,
      max: 100,
      value: '12k',
      error: 'Enter a number using digits, such as 99.9',
      required: true,
    },
    html: '',
  },
];
