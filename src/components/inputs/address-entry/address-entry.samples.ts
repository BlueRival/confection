import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Empty mailing address', tag: 'cf-address-entry', html: '' },
  {
    name: 'Filled in, with a custom legend',
    tag: 'cf-address-entry',
    settings: {
      legend: 'Billing address',
      name: 'billing',
      values: { street: '120 Main Street', unit: 'Suite 400', city: 'Springfield', state: 'CO', zip: '80104' },
    },
    html: '',
  },
  {
    name: 'With problems in two fields',
    tag: 'cf-address-entry',
    settings: {
      values: { street: '', city: 'Springfield', zip: '8010' },
      errors: { street: 'Enter a street address', zip: 'Enter a ZIP code with 5 digits, such as 80104' },
    },
    html: '',
  },
];
