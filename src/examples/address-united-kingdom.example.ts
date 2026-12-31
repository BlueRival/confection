import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples } from './address-parts.ts';

const FIELDS: readonly AddressField[] = [
  { name: 'line1', label: 'Address line 1', columns: 12, autocomplete: 'address-line1', missing: 'Enter the first line of the address' },
  { name: 'line2', label: 'Address line 2', columns: 12, autocomplete: 'address-line2' },
  { name: 'town', label: 'Town or city', columns: 6, autocomplete: 'address-level2', missing: 'Enter a town or city' },
  { name: 'county', label: 'County', columns: 6, autocomplete: 'address-level1' },
  {
    name: 'postcode',
    label: 'Postcode',
    columns: 4,
    autocomplete: 'postal-code',
    missing: 'Enter a postcode',
    pattern: ['[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}', 'Enter a full UK postcode, such as SW1A 2AA'],
  },
];

export const example: Example = {
  title: 'United Kingdom',
  group: 'Address Forms',
  description:
    'No state. The county is optional, because the post does not need it. The postcode has letters and digits, and comes last. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, { line1: 'Flat 3', line2: '10 Queen Square', town: 'Bristol', postcode: 'BS1 4NT' }),
};
