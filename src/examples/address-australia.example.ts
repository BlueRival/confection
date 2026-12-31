import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples, named } from './address-parts.ts';

const REGIONS = named('ACT, NSW, NT, QLD, SA, TAS, VIC, WA');

const FIELDS: readonly AddressField[] = [
  { name: 'street', label: 'Street address', columns: 12, autocomplete: 'address-line1', missing: 'Enter a street address' },
  { name: 'unit', label: 'Unit, level, or building', columns: 12, autocomplete: 'address-line2' },
  { name: 'suburb', label: 'Suburb or town', columns: 6, autocomplete: 'address-level2', missing: 'Enter a suburb or town' },
  {
    name: 'state',
    label: 'State or territory',
    columns: 3,
    autocomplete: 'address-level1',
    missing: 'Choose a state or territory',
    choices: REGIONS,
  },
  {
    name: 'postcode',
    label: 'Postcode',
    columns: 3,
    autocomplete: 'postal-code',
    digits: true,
    missing: 'Enter a postcode',
    pattern: [String.raw`\d{4}`, 'Enter a postcode with 4 digits, such as 3065'],
  },
];

export const example: Example = {
  title: 'Australia',
  group: 'Address Forms',
  description:
    'The post asks for the suburb and not for the city. Suburb, state and postcode share a line, and the postcode has 4 digits. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, {
    street: '45 Smith Street',
    unit: 'Unit 7',
    suburb: 'Fitzroy',
    state: 'VIC',
    postcode: '3065',
  }),
};
