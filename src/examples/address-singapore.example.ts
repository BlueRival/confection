import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples } from './address-parts.ts';

const FIELDS: readonly AddressField[] = [
  {
    name: 'postal',
    label: 'Postal code',
    columns: 4,
    autocomplete: 'postal-code',
    digits: true,
    missing: 'Enter a postal code',
    pattern: [String.raw`\d{6}`, 'Enter a postal code with 6 digits, such as 150123'],
  },
  { name: 'street', label: 'Block or house number, and street', columns: 8, autocomplete: 'address-line1', missing: 'Enter a number and a street' },
  { name: 'unit', label: 'Unit number', columns: 4, pattern: [String.raw`#?\d{2,3}-\d{1,5}`, 'Enter the floor and the door, such as #05-12'] },
  { name: 'building', label: 'Building name', columns: 8, autocomplete: 'address-line2' },
];

export const example: Example = {
  title: 'Singapore',
  group: 'Address Forms',
  description:
    'One city, so the form asks for no city and no state. The postal code has 6 digits and names one building. The unit gives the floor and the door, such as #05-12. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, { postal: '150123', street: '123 Bukit Merah Lane 1', unit: '#05-12' }),
};
