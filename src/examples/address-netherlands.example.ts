import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples } from './address-parts.ts';

const FIELDS: readonly AddressField[] = [
  {
    name: 'postcode',
    label: 'Postcode',
    columns: 4,
    autocomplete: 'postal-code',
    missing: 'Enter a postcode',
    pattern: ['[1-9][0-9]{3} ?[A-Za-z]{2}', 'Enter 4 digits and 2 letters, such as 3512 JC'],
  },
  {
    name: 'number',
    label: 'House number',
    columns: 4,
    digits: true,
    missing: 'Enter a house number',
    pattern: [String.raw`\d+`, 'Enter digits only. A letter goes in the addition'],
  },
  { name: 'addition', label: 'Addition', columns: 4 },
  { name: 'street', label: 'Street', columns: 7, missing: 'Enter a street' },
  { name: 'city', label: 'City', columns: 5, autocomplete: 'address-level2', missing: 'Enter a city' },
];

export const example: Example = {
  title: 'Netherlands',
  group: 'Address Forms',
  description:
    'The postcode and the house number come first: together they name one address, so a page can fill in the street and the city from them. A letter or an addition to the number is a field of its own. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, { postcode: '3512 JC', number: '21', addition: 'bis', street: 'Domplein', city: 'Utrecht' }),
};
