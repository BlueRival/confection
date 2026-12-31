import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples, named } from './address-parts.ts';

const REGIONS = named(
  'Andaman and Nicobar Islands, Andhra Pradesh, Arunachal Pradesh, Assam, Bihar, Chandigarh, Chhattisgarh, Dadra and Nagar Haveli and Daman and Diu, Delhi, Goa, Gujarat, Haryana, Himachal Pradesh, Jammu and Kashmir, Jharkhand, Karnataka, Kerala, Ladakh, Lakshadweep, Madhya Pradesh, Maharashtra, Manipur, Meghalaya, Mizoram, Nagaland, Odisha, Puducherry, Punjab, Rajasthan, Sikkim, Tamil Nadu, Telangana, Tripura, Uttar Pradesh, Uttarakhand, West Bengal',
);

const FIELDS: readonly AddressField[] = [
  {
    name: 'home',
    label: 'Flat, house number, or building',
    columns: 12,
    autocomplete: 'address-line1',
    missing: 'Enter a flat, a house number, or a building',
  },
  { name: 'area', label: 'Area, street, or village', columns: 12, autocomplete: 'address-line2', missing: 'Enter an area, a street, or a village' },
  { name: 'landmark', label: 'Landmark', columns: 12, hint: 'Such as: near the post office' },
  {
    name: 'pin',
    label: 'PIN code',
    columns: 3,
    autocomplete: 'postal-code',
    digits: true,
    missing: 'Enter a PIN code',
    pattern: [String.raw`[1-9]\d{5}`, 'Enter a PIN code with 6 digits, such as 560038'],
  },
  { name: 'city', label: 'Town or city', columns: 4, autocomplete: 'address-level2', missing: 'Enter a town or city' },
  {
    name: 'state',
    label: 'State or territory',
    columns: 5,
    autocomplete: 'address-level1',
    missing: 'Choose a state or territory',
    choices: REGIONS,
  },
];

export const example: Example = {
  title: 'India',
  group: 'Address Forms',
  description:
    'The home and the area are two lines, and a landmark helps the courier to find the place. The PIN code has 6 digits and never starts with 0. The state or union territory is chosen from a list. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, {
    home: 'Flat 12, Lotus Apartments',
    area: '100 Feet Road, Indiranagar',
    landmark: 'Near the metro station',
    pin: '560038',
    city: 'Bengaluru',
    state: 'Karnataka',
  }),
};
