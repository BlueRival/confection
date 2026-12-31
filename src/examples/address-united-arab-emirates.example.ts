import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples, named } from './address-parts.ts';

const REGIONS = named('Abu Dhabi, Ajman, Dubai, Fujairah, Ras Al Khaimah, Sharjah, Umm Al Quwain');

const FIELDS: readonly AddressField[] = [
  { name: 'building', label: 'Building or villa', columns: 8, autocomplete: 'address-line1', missing: 'Enter a building or a villa' },
  { name: 'unit', label: 'Apartment or office', columns: 4 },
  { name: 'street', label: 'Street', columns: 12, autocomplete: 'address-line2', missing: 'Enter a street' },
  { name: 'area', label: 'Area', columns: 6, autocomplete: 'address-level2', missing: 'Enter an area' },
  { name: 'emirate', label: 'Emirate', columns: 6, autocomplete: 'address-level1', missing: 'Choose an emirate', choices: REGIONS },
  { name: 'landmark', label: 'Landmark', columns: 12, hint: 'Such as: opposite the park' },
];

export const example: Example = {
  title: 'United Arab Emirates',
  group: 'Address Forms',
  description:
    'No postal code: the country has none, so a form that demands one stops everybody. The building, the area and a landmark lead the courier to the door. The emirate is chosen from a list. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, {
    building: 'Al Noor Building',
    unit: '1204',
    street: 'Al Maktoum Road',
    area: 'Deira',
    emirate: 'Dubai',
    landmark: 'Opposite the bus station',
  }),
};
