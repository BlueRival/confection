import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Date of birth',
    tag: 'cf-date-input',
    settings: { label: 'Date of birth', hint: 'For example, 04 07 1986.', name: 'birth', autocomplete: 'bday' },
    html: '',
  },
  {
    name: 'With a value and limits',
    tag: 'cf-date-input',
    settings: { label: 'Start date', value: '2026-11-12', min: '2026-10-01', max: '2027-03-31', required: true },
    html: '',
  },
  {
    name: 'With an error',
    tag: 'cf-date-input',
    settings: { label: 'Renewal date', value: '2026-02-30', error: 'Enter a real date, such as 03 01 2027' },
    html: '',
  },
];
