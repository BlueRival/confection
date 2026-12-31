import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples, named } from './address-parts.ts';

const REGIONS = named(
  'Carlow, Cavan, Clare, Cork, Donegal, Dublin, Galway, Kerry, Kildare, Kilkenny, Laois, Leitrim, Limerick, Longford, Louth, Mayo, Meath, Monaghan, Offaly, Roscommon, Sligo, Tipperary, Waterford, Westmeath, Wexford, Wicklow',
);

const FIELDS: readonly AddressField[] = [
  { name: 'line1', label: 'Address line 1', columns: 12, autocomplete: 'address-line1', missing: 'Enter the first line of the address' },
  { name: 'line2', label: 'Address line 2', columns: 12, autocomplete: 'address-line2', hint: 'Such as a townland or a district' },
  { name: 'town', label: 'Town or city', columns: 5, autocomplete: 'address-level2', missing: 'Enter a town or city' },
  { name: 'county', label: 'County', columns: 4, autocomplete: 'address-level1', missing: 'Choose a county', choices: REGIONS },
  {
    name: 'eircode',
    label: 'Eircode',
    columns: 3,
    autocomplete: 'postal-code',
    pattern: ['[A-Za-z][0-9][0-9Ww] ?[A-Za-z0-9]{4}', 'Enter an Eircode such as A65 F4E2'],
  },
];

export const example: Example = {
  title: 'Ireland',
  group: 'Address Forms',
  description:
    'The county is part of the address and is chosen from a list. The Eircode names one single home, but the post does not demand it, so it is optional. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, { line1: '12 Main Street', town: 'Kinsale', county: 'Cork', eircode: 'P17 F4E2' }),
};
