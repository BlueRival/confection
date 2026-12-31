import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples, named } from './address-parts.ts';

const REGIONS = named(
  'Hokkaido, Aomori, Iwate, Miyagi, Akita, Yamagata, Fukushima, Ibaraki, Tochigi, Gunma, Saitama, Chiba, Tokyo, Kanagawa, Niigata, Toyama, Ishikawa, Fukui, Yamanashi, Nagano, Gifu, Shizuoka, Aichi, Mie, Shiga, Kyoto, Osaka, Hyogo, Nara, Wakayama, Tottori, Shimane, Okayama, Hiroshima, Yamaguchi, Tokushima, Kagawa, Ehime, Kochi, Fukuoka, Saga, Nagasaki, Kumamoto, Oita, Miyazaki, Kagoshima, Okinawa',
);

const FIELDS: readonly AddressField[] = [
  {
    name: 'postal',
    label: 'Postal code',
    columns: 4,
    autocomplete: 'postal-code',
    digits: true,
    missing: 'Enter a postal code',
    pattern: [String.raw`\d{3}-?\d{4}`, 'Enter a postal code with 7 digits, such as 150-0001'],
  },
  { name: 'prefecture', label: 'Prefecture', columns: 8, autocomplete: 'address-level1', missing: 'Choose a prefecture', choices: REGIONS },
  { name: 'city', label: 'City, ward, or town', columns: 12, autocomplete: 'address-level2', missing: 'Enter a city, ward, or town' },
  {
    name: 'block',
    label: 'District, block, and building number',
    columns: 12,
    autocomplete: 'address-line1',
    hint: 'Such as Jingumae 1-2-3',
    missing: 'Enter a district and its numbers',
  },
  { name: 'building', label: 'Building name and room', columns: 12, autocomplete: 'address-line2' },
];

export const example: Example = {
  title: 'Japan',
  group: 'Address Forms',
  description:
    'From the large to the small: postal code, prefecture, city, block, building. Most streets have no name, so numbers of the district, the block and the building take the place of a street. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, {
    postal: '150-0001',
    prefecture: 'Tokyo',
    city: 'Shibuya-ku',
    block: 'Jingumae 1-2-3',
    building: 'Sakura Heights 405',
  }),
};
