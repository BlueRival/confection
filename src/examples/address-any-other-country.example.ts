import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples, named } from './address-parts.ts';

const COUNTRIES = named(
  'Argentina, Chile, Denmark, Egypt, Ghana, Indonesia, Kenya, Morocco, New Zealand, Norway, Poland, South Africa, Turkey, Vietnam',
);

const FIELDS: readonly AddressField[] = [
  { name: 'country', label: 'Country', columns: 12, autocomplete: 'country-name', missing: 'Choose a country', choices: COUNTRIES },
  { name: 'line1', label: 'Address line 1', columns: 12, autocomplete: 'address-line1', missing: 'Enter the first line of the address' },
  { name: 'line2', label: 'Address line 2', columns: 12, autocomplete: 'address-line2' },
  { name: 'city', label: 'City or town', columns: 6, autocomplete: 'address-level2', missing: 'Enter a city or town' },
  { name: 'region', label: 'State, province, or region', columns: 6, autocomplete: 'address-level1' },
  { name: 'postal', label: 'Postal code', columns: 4, autocomplete: 'postal-code' },
];

export const example: Example = {
  title: 'Any other country',
  group: 'Address Forms',
  description:
    'For a country without a form of its own. The country comes first, because it settles the rest. The labels fit every country, and only the first line and the city are required: many countries have no postal code and no region. The page gives the list of all countries where it delivers; here it is short. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, { country: 'New Zealand', line1: '18 Cuba Street', city: 'Wellington', postal: '6011' }),
};
