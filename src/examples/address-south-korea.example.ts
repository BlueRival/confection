import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples, named } from './address-parts.ts';

const REGIONS = named(
  'Seoul, Busan, Daegu, Incheon, Jeonnam-Gwangju, Daejeon, Ulsan, Sejong, Gyeonggi, Gangwon, Chungbuk, Chungnam, Jeonbuk, Gyeongbuk, Gyeongnam, Jeju',
);

const FIELDS: readonly AddressField[] = [
  {
    name: 'postal',
    label: 'Postal code',
    columns: 4,
    autocomplete: 'postal-code',
    digits: true,
    missing: 'Enter a postal code',
    pattern: [String.raw`\d{5}`, 'Enter a postal code with 5 digits, such as 04524'],
  },
  {
    name: 'province',
    label: 'Province or large city',
    columns: 8,
    autocomplete: 'address-level1',
    missing: 'Choose a province or a large city',
    choices: REGIONS,
  },
  { name: 'district', label: 'City, county, or district', columns: 5, autocomplete: 'address-level2', missing: 'Enter a city, county, or district' },
  { name: 'road', label: 'Road and building number', columns: 7, autocomplete: 'address-line1', missing: 'Enter a road and a building number' },
  {
    name: 'detail',
    label: 'Building, floor, and apartment',
    columns: 12,
    autocomplete: 'address-line2',
    hint: 'Such as Building 101, Apartment 1203',
  },
];

export const example: Example = {
  title: 'South Korea',
  group: 'Address Forms',
  description:
    'From the large to the small: postal code, province or large city, district, road with the number of the building. The apartment has a line of its own, because most people live in one. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, {
    postal: '04524',
    province: 'Seoul',
    district: 'Jung-gu',
    road: 'Sejong-daero 110',
    detail: 'Building 101, Apartment 1203',
  }),
};
