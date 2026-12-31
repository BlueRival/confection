import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples } from './address-parts.ts';

const FIELDS: readonly AddressField[] = [
  { name: 'building', label: 'Apartment, floor, staircase or building', columns: 12, autocomplete: 'address-line2' },
  { name: 'street', label: 'Number and street', columns: 12, autocomplete: 'address-line1', missing: 'Enter a number and a street' },
  {
    name: 'postal',
    label: 'Postal code',
    columns: 4,
    autocomplete: 'postal-code',
    digits: true,
    missing: 'Enter a postal code',
    pattern: [String.raw`\d{5}`, 'Enter a postal code with 5 digits, such as 31000'],
  },
  { name: 'city', label: 'City', columns: 8, autocomplete: 'address-level2', missing: 'Enter a city' },
];

export const example: Example = {
  title: 'France',
  group: 'Address Forms',
  description:
    'The number stands before the street. The building, the staircase and the apartment have a line of their own above it. The postal code stands before the city, and there is no region. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, {
    building: 'Apartment 12, Building B',
    street: '24 rue des Lilas',
    postal: '31000',
    city: 'Toulouse',
  }),
};
