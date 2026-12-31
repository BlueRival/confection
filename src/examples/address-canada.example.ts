import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples } from './address-parts.ts';

const PROVINCES: NonNullable<AddressField['choices']> = [
  ['AB', 'Alberta'],
  ['BC', 'British Columbia'],
  ['MB', 'Manitoba'],
  ['NB', 'New Brunswick'],
  ['NL', 'Newfoundland and Labrador'],
  ['NT', 'Northwest Territories'],
  ['NS', 'Nova Scotia'],
  ['NU', 'Nunavut'],
  ['ON', 'Ontario'],
  ['PE', 'Prince Edward Island'],
  ['QC', 'Quebec'],
  ['SK', 'Saskatchewan'],
  ['YT', 'Yukon'],
];

const FIELDS: readonly AddressField[] = [
  { name: 'street', label: 'Street address', columns: 12, autocomplete: 'address-line1', missing: 'Enter a street address' },
  { name: 'unit', label: 'Apartment, suite, or unit', columns: 12, autocomplete: 'address-line2' },
  { name: 'city', label: 'City', columns: 5, autocomplete: 'address-level2', missing: 'Enter a city' },
  {
    name: 'province',
    label: 'Province or territory',
    columns: 4,
    autocomplete: 'address-level1',
    missing: 'Choose a province or territory',
    choices: PROVINCES,
  },
  {
    name: 'postal',
    label: 'Postal code',
    columns: 3,
    autocomplete: 'postal-code',
    missing: 'Enter a postal code',
    pattern: [String.raw`[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d`, 'Enter a postal code such as K1A 0B1'],
  },
];

export const example: Example = {
  title: 'Canada',
  group: 'Address Forms',
  description:
    'Close to the form of the United States, with a province or territory, and a postal code of letters and digits in turn, such as K1A 0B1. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Mailing address', FIELDS, {
    street: '350 Sparks Street',
    unit: 'Suite 210',
    city: 'Ottawa',
    province: 'ON',
    postal: 'K1R 7S8',
  }),
};
