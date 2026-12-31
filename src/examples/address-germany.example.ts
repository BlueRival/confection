import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples } from './address-parts.ts';

const FIELDS: readonly AddressField[] = [
  { name: 'street', label: 'Street and house number', columns: 12, autocomplete: 'address-line1', missing: 'Enter a street and a house number' },
  { name: 'addition', label: 'Address addition', columns: 12, autocomplete: 'address-line2', hint: 'Such as a floor, or the name on the door' },
  {
    name: 'postal',
    label: 'Postal code',
    columns: 4,
    autocomplete: 'postal-code',
    digits: true,
    missing: 'Enter a postal code',
    pattern: [String.raw`\d{5}`, 'Enter a postal code with 5 digits, such as 10969'],
  },
  { name: 'city', label: 'City', columns: 8, autocomplete: 'address-level2', missing: 'Enter a city' },
];

export const example: Example = {
  title: 'Germany',
  group: 'Address Forms',
  description:
    'The number of the house follows the street in one field. The postal code stands before the city. An address has no state, so the form does not ask for one. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, { street: 'Lindenstraße 14', addition: '2nd floor', postal: '10969', city: 'Berlin' }),
};
