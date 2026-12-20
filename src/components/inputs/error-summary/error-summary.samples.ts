import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ERRORS: SampleValue = [
  { href: '#project-name', message: 'Enter a project name' },
  { href: '#owner', message: 'Choose an owner from the list' },
  { href: '#budget', message: 'Enter a monthly budget as a number' },
];

export const samples: readonly Sample[] = [
  { name: 'Three problems', tag: 'cf-error-summary', settings: { errors: ERRORS }, html: '' },
  {
    name: 'Custom heading',
    tag: 'cf-error-summary',
    settings: {
      heading: 'Fix these before you submit',
      errors: [
        { href: '#zip', message: 'Enter a ZIP code with 5 digits' },
        { href: '#city', message: 'Enter a city' },
      ],
    },
    html: '',
  },
  {
    name: 'One problem',
    tag: 'cf-error-summary',
    settings: { heading: 'The form was not saved', errors: [{ href: '#email', message: 'Enter an email address, such as name@example.org' }] },
    html: '',
  },
];
