import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples } from './address-parts.ts';

const FIELDS: readonly AddressField[] = [
  { name: 'street', label: 'Street and number', columns: 12, autocomplete: 'address-line1', missing: 'Enter a street and a number' },
  { name: 'addition', label: 'Staircase, floor, or apartment', columns: 12, autocomplete: 'address-line2' },
  {
    name: 'postal',
    label: 'Postal code (CAP)',
    columns: 4,
    autocomplete: 'postal-code',
    digits: true,
    missing: 'Enter a postal code',
    pattern: [String.raw`\d{5}`, 'Enter a postal code with 5 digits, such as 40124'],
  },
  { name: 'city', label: 'City', columns: 5, autocomplete: 'address-level2', missing: 'Enter a city' },
  {
    name: 'province',
    label: 'Province',
    columns: 3,
    autocomplete: 'address-level1',
    missing: 'Enter a province',
    pattern: ['[A-Za-z]{2}', 'Enter the 2 letters of the province, such as BO'],
  },
];

export const example: Example = {
  title: 'Italy',
  group: 'Address Forms',
  description:
    'The postal code (CAP), the city and the province share a line, in that order. The province is its 2 letters, such as BO for Bologna. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, { street: 'Via Garibaldi 8', postal: '40124', city: 'Bologna', province: 'BO' }),
};
