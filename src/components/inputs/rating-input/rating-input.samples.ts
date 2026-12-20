import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'A rating the user gives',
    tag: 'cf-rating-input',
    settings: {
      label: 'How was your visit?',
      hint: 'One star is the lowest rating.',
      value: '4',
      optional: true,
      words: ['Very poor', 'Poor', 'Fair', 'Good', 'Very good'],
    },
    html: '',
  },
  { name: 'An average, shown only', tag: 'cf-rating-input', settings: { label: 'Average rating', value: '4.3', readonly: true }, html: '' },
  {
    name: 'Ten stars with an error',
    tag: 'cf-rating-input',
    settings: { label: 'How likely are you to come back?', max: 10, required: true, error: 'Choose a rating from 1 to 10' },
    html: '',
  },
];
