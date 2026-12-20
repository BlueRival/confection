import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Sign in code',
    tag: 'cf-one-time-code-input',
    settings: { label: 'Security code', hint: 'Enter the 6 digits we sent to the phone number ending in 42.', value: '304', required: true },
    html: '',
  },
  {
    name: 'Code that has expired',
    tag: 'cf-one-time-code-input',
    settings: { label: 'Security code', value: '304118', error: 'This code has expired. Ask for a new code.' },
    html: '',
  },
  {
    name: 'Backup code of letters and digits',
    tag: 'cf-one-time-code-input',
    settings: {
      label: 'Backup code',
      hint: 'Enter one of the 8 character codes you saved.',
      length: 8,
      characters: 'letters-and-digits',
      value: 'K7QP',
    },
    html: '',
  },
];
